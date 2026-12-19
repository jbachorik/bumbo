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
import { createHash } from "node:crypto";
import { mkdtemp, readFile, realpath, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium, type BrowserContext, type Locator, type Page } from "playwright";
import { SUPPORTED_SITES } from "../../src/extension/sites.ts";
import { IDLE, companionCensus, openMenu, waitGone } from "./helpers.ts";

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
    const url = new URL(route.request().url());
    // The extension's own pages (chrome-extension://) load from the extension.
    if (!url.protocol.startsWith("http")) return route.continue();
    const path = url.pathname;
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
      assert.deepEqual(await companionCensus(page), IDLE, "nothing shows until the user asks");

      await openMenu(page);
      const style = await page.locator('.item[data-attack="punch"]').evaluate((el) => {
        const cs = getComputedStyle(el);
        return { width: cs.width, background: cs.backgroundColor, visibility: cs.visibility, opacity: cs.opacity };
      });
      assert.deepEqual(style, { width: "44px", background: "rgb(255, 216, 77)", visibility: "visible", opacity: "1" }, "styles are isolated");

      await page.locator('.item[data-attack="punch"]').click();
      await page.locator('.stage[data-phase="recovery"]').waitFor();
      assert.ok(await page.locator(".quip").isVisible());
      await page.keyboard.press("2"); // focus is on the punch icon
      await page.locator('.stage[data-attack="kick"]').waitFor();
      assert.equal(await page.evaluate(() => (window as any).pageKeydowns), 0, "keys pressed in the companion do not reach page shortcuts");

      // The page works while the character is on screen.
      await page.locator("#prompt").click();
      await page.keyboard.type("after bumbo");
      await waitGone(page);
      assert.deepEqual(await companionCensus(page), IDLE, "the character left by itself");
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
  // Its only extension API use: read the shortcut setting and follow changes to it. It never writes.
  assert.deepEqual([...built.matchAll(/\bchrome\b/g)].length, 1);
  assert.ok(built.includes("globalThis.chrome"));
  const uses = new Set([...built.matchAll(/\.(storage|runtime|tabs|scripting|cookies|history|webRequest|permissions)\b(?:\??\.\w+)*/g)].map((m) => m[0]));
  assert.deepEqual([...uses].sort(), [".runtime?.lastError", ".storage", ".storage.local.get", ".storage?.onChanged.addListener"]);
});

/** Chromium's ID for an unpacked extension: SHA-256 of its absolute path, first 32 hex digits mapped 0-f to a-p. */
async function extensionId(): Promise<string> {
  const hex = createHash("sha256").update(await realpath(ext)).digest("hex").slice(0, 32);
  return [...hex].map((c) => String.fromCharCode(97 + parseInt(c, 16))).join("");
}

async function waitAttr(loc: Locator, name: string, want: string | null): Promise<void> {
  const deadline = Date.now() + 3000;
  let got: string | null = null;
  while (Date.now() < deadline) {
    got = await loc.getAttribute(name);
    if (got === want) return;
    await new Promise((r) => setTimeout(r, 50));
  }
  assert.equal(got, want, name);
}

const stored = (page: Page): Promise<unknown> =>
  page.evaluate(() => new Promise((r) => (globalThis as any).chrome.storage.local.get("shortcut", r)));
const menuState = (page: Page): Promise<string | null> => page.locator(".dock").getAttribute("data-open");

test("info page: change, turn off and reset the shortcut; chat tabs follow", async () => {
  const chat = await context.newPage();
  await chat.goto("https://chatgpt.com/");
  const launcher = chat.locator(".launcher");
  await launcher.waitFor();
  await waitAttr(launcher, "aria-keyshortcuts", "Control+'");

  const info = await context.newPage();
  await info.goto(`chrome-extension://${await extensionId()}/info.html`);
  const current = info.locator("#sc-current");
  const status = info.locator("#sc-status");
  assert.equal(await current.innerText(), "Ctrl+'");
  assert.ok(await info.locator("#sc-reset").isDisabled(), "already the default");
  assert.deepEqual(await stored(info), {}, "nothing stored until the user changes it");

  // Esc cancels recording.
  await info.locator("#sc-change").click();
  assert.equal(await info.locator("#sc-change").getAttribute("aria-pressed"), "true");
  await info.keyboard.press("Escape");
  assert.equal(await status.innerText(), "Not changed.");
  assert.equal(await current.innerText(), "Ctrl+'");

  // A key without Ctrl/Alt/Cmd is refused; recording continues.
  await info.locator("#sc-change").click();
  await info.keyboard.press("Shift+KeyK");
  assert.match(await status.innerText(), /^Hold Ctrl, Alt \(Option\) or Cmd too/);
  await info.keyboard.press("Control+Alt+KeyK");
  assert.equal(await current.innerText(), "Ctrl+Alt+K");
  assert.match(await status.innerText(), /^Saved: Ctrl\+Alt\+K\./);
  assert.match(await info.locator("#kb-help").innerText(), /press Ctrl\+Alt\+K \(/);
  assert.deepEqual(await stored(info), { shortcut: { code: "KeyK", ctrl: true, alt: true, shift: false, meta: false } });

  // The open chat tab switches at once; the old shortcut is free again.
  await waitAttr(launcher, "aria-keyshortcuts", "Control+Alt+K");
  assert.equal(await chat.locator(".key-hint").textContent(), "Ctrl+Alt+K", "the hint under the launcher follows");
  await chat.bringToFront();
  await chat.locator("#prompt").click();
  await chat.keyboard.press("Control+Quote");
  await chat.waitForTimeout(150);
  assert.equal(await menuState(chat), "false", "Ctrl+' no longer opens the menu");
  await chat.keyboard.press("Control+Alt+KeyK");
  await chat.keyboard.press("3");
  await chat.locator('.stage[data-attack="slap"]').waitFor();
  assert.equal(await chat.locator("#prompt").inputValue(), "", "the 3 picked the attack and was not typed");
  await waitGone(chat);

  // A tab opened later reads the stored setting.
  const fresh = await context.newPage();
  await fresh.goto("https://claude.ai/new");
  await waitAttr(fresh.locator(".launcher"), "aria-keyshortcuts", "Control+Alt+K");
  await fresh.close();

  // Turned off: no shortcut, keys reach the page.
  await info.bringToFront();
  await info.locator("#sc-off").click();
  assert.equal(await current.innerText(), "Off");
  assert.ok(await info.locator("#kb-help").isHidden());
  assert.ok(await info.locator("#sc-off").isDisabled());
  assert.deepEqual(await stored(info), { shortcut: "off" });
  await waitAttr(launcher, "aria-keyshortcuts", null);
  assert.equal(await chat.locator(".key-hint").isVisible(), false, "no hint when the shortcut is off");
  await chat.bringToFront();
  await chat.locator("#prompt").click();
  const before = (await chat.evaluate(() => (window as any).pageKeydowns)) as number;
  await chat.keyboard.press("Control+Alt+KeyK");
  await chat.keyboard.press("Control+Quote");
  await chat.waitForTimeout(1600);
  assert.deepEqual(await companionCensus(chat), IDLE);
  assert.ok(((await chat.evaluate(() => (window as any).pageKeydowns)) as number) >= before + 2, "keys pass through to the page");

  // Reset: back to the default, nothing stored.
  await info.bringToFront();
  await info.locator("#sc-reset").click();
  assert.equal(await current.innerText(), "Ctrl+'");
  assert.deepEqual(await stored(info), {});
  await waitAttr(launcher, "aria-keyshortcuts", "Control+'");
  assert.equal(await chat.locator(".key-hint").textContent(), "Ctrl+'");
  await chat.bringToFront();
  await chat.keyboard.press("Control+Quote");
  await chat.locator(".stage").waitFor({ timeout: 3000 }); // no digit: random attack after 1.2 s
  await waitGone(chat);
  await info.close();
  await chat.close();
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
