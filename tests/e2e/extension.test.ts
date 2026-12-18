/**
 * Loads the real unpacked extension (dist/extension) into Chromium and visits
 * each configured host.
 *
 * VERIFICATION LIMIT: the real services are not contacted. Every request is
 * answered locally by `context.route` with a representative mock chat page,
 * so this proves manifest matching, injection, isolation and behaviour under
 * a strict CSP on those URLs. It does not prove compatibility with the real
 * sites' markup, scripts or headers.
 */
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium, type BrowserContext } from "playwright";
import { SUPPORTED_SITES } from "../../src/extension/sites.ts";
import { companionCensus, waitIdle } from "./helpers.ts";

const ext = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "dist", "extension");

/** Hostile on purpose: aggressive page CSS, a strict CSP and Trusted Types enforcement. */
const MOCK_PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>mock chat</title>
<link rel="stylesheet" href="/site.css"></head>
<body><main><p class="msg">A frustrating answer.</p>
<textarea id="prompt" aria-label="prompt"></textarea><button id="send">Send</button><output id="out"></output></main>
<script src="/site.js"></script></body></html>`;
const MOCK_CSS = `
div, span, svg, p, h2 { display: none !important; }
button { font-size: 80px !important; width: 300px !important; position: static !important; opacity: 0 !important; }
* { animation: none !important; color: red !important; }
main, main * { display: revert !important; opacity: 1 !important; width: auto !important; font-size: 16px !important; }`;
const MOCK_JS = `
document.getElementById("send").addEventListener("click", () => { document.getElementById("out").textContent = "sent:" + document.getElementById("prompt").value; });
window.pageKeydowns = 0; window.addEventListener("keydown", () => window.pageKeydowns++);`;
const CSP = "default-src 'none'; script-src 'self'; style-src 'self'; require-trusted-types-for 'script'";

let context: BrowserContext;
let profile = "";
const requests: string[] = [];

before(async () => {
  profile = await mkdtemp(join(tmpdir(), "bumbo-profile-"));
  context = await chromium.launchPersistentContext(profile, {
    channel: "chromium",
    viewport: { width: 1280, height: 800 },
    // Nothing may reach the real network: anything not fulfilled by the route below fails outright.
    proxy: { server: "http://127.0.0.1:9" },
    args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`],
  });
  context.on("request", (r) => requests.push(r.url()));
  await context.route("**/*", (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/site.css") return route.fulfill({ contentType: "text/css", body: MOCK_CSS });
    if (path === "/site.js") return route.fulfill({ contentType: "text/javascript", body: MOCK_JS });
    return route.fulfill({ contentType: "text/html", headers: { "content-security-policy": CSP }, body: MOCK_PAGE });
  });
});
after(async () => {
  await context.close();
  await rm(profile, { recursive: true, force: true });
});

for (const site of SUPPORTED_SITES) {
  for (const pattern of site.matches) {
    const origin = pattern.replace("/*", "");
    test(`${site.label} (${origin}, mocked): injects, plays, closes, page stays usable`, async () => {
      const page = await context.newPage();
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      await page.goto(`${origin}/chat/abc?x=1`);

      const launcher = page.locator(".launcher");
      await launcher.waitFor({ timeout: 5000 });
      const box = (await launcher.boundingBox())!;
      assert.ok(Math.abs(box.width - 44) < 1 && Math.abs(box.height - 44) < 1, `page CSS must not restyle the launcher: ${JSON.stringify(box)}`);
      assert.equal(await page.locator(".overlay").count(), 0, "overlay is user-initiated");

      await launcher.click();
      await page.getByRole("dialog").waitFor();
      const style = await page.locator(".attack").first().evaluate((el) => {
        const cs = getComputedStyle(el);
        return { size: cs.fontSize, color: cs.color, display: cs.display };
      });
      assert.deepEqual(style, { size: "14px", color: "rgb(22, 27, 46)", display: "flex" }, "overlay styles are isolated");

      await page.locator('.attack[data-attack="punch"]').click();
      await page.locator('.stage[data-phase="recovery"]').waitFor();
      assert.ok(await page.locator(".quip").isVisible());
      await page.keyboard.press("2");
      await page.locator('.stage[data-attack="kick"]').waitFor();
      assert.equal(await page.evaluate(() => (window as any).pageKeydowns), 0, "page shortcuts do not fire while the overlay is open");
      await waitIdle(page);

      await page.keyboard.press("Escape");
      await page.getByRole("dialog").waitFor({ state: "detached" });
      assert.deepEqual(await companionCensus(page), { hosts: 1, rootChildren: 1, overlays: 0, animations: 0 });

      await page.locator("#prompt").click();
      await page.keyboard.type("after bumbo");
      await page.locator("#send").click();
      assert.equal(await page.locator("#out").textContent(), "sent:after bumbo");
      assert.equal(await page.locator(".msg").textContent(), "A frustrating answer.", "page content untouched");
      assert.deepEqual(errors, [], "no CSP or Trusted Types violations");
      await page.close();
    });
  }
}

test("survives the page replacing <body> (single-page-app style)", async () => {
  const page = await context.newPage();
  await page.goto("https://claude.ai/new");
  await page.locator(".launcher").waitFor();
  await page.evaluate(() => {
    const body = document.createElement("body");
    body.appendChild(document.createElement("main"));
    document.documentElement.replaceChild(body, document.body);
  });
  await page.locator(".launcher").waitFor();
  await page.evaluate(() => document.body.replaceChildren(document.createElement("main")));
  await page.locator(".launcher").waitFor();
  assert.equal((await companionCensus(page)).hosts, 1);
  await page.close();
});

test("does not run on hosts outside the configuration", async () => {
  for (const url of ["https://example.com/", "https://www.google.com/", "https://x.com/i/grok", "https://evil-chatgpt.com/", "https://claude.ai.example.org/"]) {
    const page = await context.newPage();
    await page.goto(url);
    await page.waitForTimeout(400);
    assert.equal(await page.locator("#bumbo-companion").count(), 0, url);
    await page.close();
  }
});

test("the extension issued no network requests of its own", async () => {
  const hosts = new Set(SUPPORTED_SITES.flatMap((s) => s.matches.map((m) => new URL(m.replace("/*", "")).host)));
  const others = new Set(["example.com", "www.google.com", "x.com", "evil-chatgpt.com", "claude.ai.example.org"]);
  assert.ok(requests.length > 0);
  for (const r of requests) {
    const u = new URL(r);
    assert.equal(u.protocol, "https:", `only the pages' own https requests: ${r}`);
    assert.ok(hosts.has(u.host) || others.has(u.host), `unexpected host: ${r}`);
  }
  // Per page load: the navigation plus the mock page's own stylesheet and script, nothing more.
  const navigations = requests.filter((r) => !["/site.css", "/site.js"].includes(new URL(r).pathname)).length;
  assert.equal(requests.length, navigations * 3);
  const built = await readFile(join(ext, "content.js"), "utf8");
  for (const api of ["fetch(", "XMLHttpRequest", "WebSocket", "sendBeacon", "EventSource", "localStorage", "sessionStorage", "indexedDB", "document.cookie", "chrome.", "browser."]) {
    assert.ok(!built.includes(api), `content script must not reference ${api}`);
  }
});

test("info screen shows the independent-product disclaimer and the configured sites", async () => {
  const html = await readFile(join(ext, "info.html"), "utf8");
  assert.match(html, /not affiliated with, endorsed by, or sponsored by/);
  for (const site of SUPPORTED_SITES) assert.ok(html.includes(site.label), site.label);
  const page = await context.newPage();
  await context.unroute("**/*");
  await page.goto(`file://${join(ext, "info.html")}`);
  assert.ok(await page.getByRole("heading", { name: "Independent product" }).isVisible());
  await page.close();
});
