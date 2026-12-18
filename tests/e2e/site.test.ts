/**
 * The GitHub Pages site (dist/site): landing page, privacy policy and the demo.
 * Served the way Pages serves it (a path ending in "/" gives index.html), both
 * at the root (custom domain) and under /bumbo/ (project URL).
 */
import assert from "node:assert/strict";
import { cp, mkdtemp, readFile, rm } from "node:fs/promises";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium, type Browser } from "playwright";
import { serve } from "../../scripts/serve.ts";
import { SUPPORTED_SITES } from "../../src/extension/sites.ts";
import { IDLE, companionCensus, openMenu, waitGone } from "./helpers.ts";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "dist", "site");
let server: Server;
let nested: Server;
let tmp = "";
let browser: Browser;
let root = "";
let sub = "";

before(async () => {
  server = await serve(site, 0, "127.0.0.1");
  root = `http://127.0.0.1:${(server.address() as AddressInfo).port}/`;
  tmp = await mkdtemp(join(tmpdir(), "bumbo-site-"));
  await cp(site, join(tmp, "bumbo"), { recursive: true });
  nested = await serve(tmp, 0, "127.0.0.1");
  sub = `http://127.0.0.1:${(nested.address() as AddressInfo).port}/bumbo/`;
  browser = await chromium.launch();
});
after(async () => {
  await browser.close();
  server.close();
  nested.close();
  await rm(tmp, { recursive: true, force: true });
});

for (const where of ["root", "project subpath"] as const) {
  test(`every page and local link resolves, nothing external loads (${where})`, async () => {
    const base = where === "root" ? root : sub;
    const page = await browser.newPage();
    const errors: string[] = [];
    const requests: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("request", (r) => requests.push(r.url()));
    const seen = new Set<string>();
    const queue = [base];
    while (queue.length) {
      const url = queue.shift()!;
      if (seen.has(url)) continue;
      seen.add(url);
      const res = await page.goto(url);
      assert.equal(res?.status(), 200, url);
      if (!res?.headers()["content-type"]?.startsWith("text/html")) continue;
      const links = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>("[href], [src]")].map((el) => (el as HTMLAnchorElement).href || (el as HTMLImageElement).src),
      );
      for (const l of links) {
        const u = new URL(l);
        if (u.origin === new URL(base).origin) {
          assert.ok(u.pathname.startsWith(new URL(base).pathname), `link stays inside the site: ${l} on ${url}`);
          queue.push(u.href.split("#")[0]!);
        }
      }
    }
    for (const path of ["", "privacy/", "demo/", "site.css", "icons/icon-128.png"]) assert.ok(seen.has(base + path), `${path || "index"} reached`);
    for (const r of requests) assert.equal(new URL(r).origin, new URL(base).origin, `only same-origin requests: ${r}`);
    assert.deepEqual(errors, []);
    await page.close();
  });
}

test("gh_pages files: no CNAME (no custom domain, bumbo.dev redirects to github.io), .nojekyll skips Jekyll", async () => {
  await assert.rejects(readFile(join(site, "CNAME"), "utf8"), { code: "ENOENT" });
  assert.equal(await readFile(join(site, ".nojekyll"), "utf8"), "");
});

test("landing page: disclaimer, sites, privacy summary; canonical URLs on github.io", async () => {
  const page = await browser.newPage();
  await page.goto(root);
  assert.equal(await page.title(), "Bumbo: beat a bot");
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://jbachorik.github.io/bumbo/");
  assert.match(await page.locator(".disclaimer").innerText(), /not affiliated with, endorsed by, or sponsored by/);
  const sites = await page.locator(".sites").innerText();
  for (const s of SUPPORTED_SITES) assert.ok(sites.includes(s.label), s.label);
  await page.goto(root + "privacy/");
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://jbachorik.github.io/bumbo/privacy/");
  const text = await page.locator("main").innerText();
  for (const phrase of ["storage.local", "not synced", "makes no network requests of its own", "storage, for the shortcut setting"]) {
    assert.ok(text.includes(phrase), phrase);
  }
  await page.close();
});

test("demo plays from the site, and pages fit a small phone", async () => {
  const context = await browser.newContext({ viewport: { width: 320, height: 568 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  for (const path of ["", "privacy/"]) {
    await page.goto(sub + path);
    assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= 320, `${path || "index"}: no horizontal overflow`);
  }
  await page.goto(sub);
  await page.getByRole("link", { name: "Try it in your browser" }).tap();
  await page.locator(".launcher").waitFor();
  await openMenu(page);
  await page.locator('.item[data-attack="punch"]').tap();
  await page.locator('.stage[data-attack="punch"]').waitFor();
  await waitGone(page);
  assert.deepEqual(await companionCensus(page), IDLE);
  await context.close();
});
