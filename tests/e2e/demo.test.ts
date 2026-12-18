/**
 * Drives the shared companion component on the local mock chat page
 * (dist/demo) in headless Chromium, at desktop and phone sizes.
 */
import assert from "node:assert/strict";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { dirname, join } from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium, type Browser, type BrowserContextOptions, type Page } from "playwright";
import { serve } from "../../scripts/serve.ts";
import { ATTACK_IDS, attackAnimationCount, companionCensus, waitIdle } from "./helpers.ts";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "dist", "demo");
let server: Server;
let browser: Browser;
let url = "";

before(async () => {
  server = await serve(dist, 0, "127.0.0.1");
  url = `http://127.0.0.1:${(server.address() as AddressInfo).port}/`;
  browser = await chromium.launch();
});
after(async () => {
  await browser.close();
  server.close();
});

async function open(options: BrowserContextOptions = {}): Promise<{ page: Page; errors: string[]; requests: string[]; done: () => Promise<void> }> {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...options });
  const page = await context.newPage();
  const errors: string[] = [];
  const requests: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("request", (r) => requests.push(r.url()));
  await page.goto(url);
  return { page, errors, requests, done: () => context.close() };
}

test("closed state: one small launcher, no overlay, page not blocked", async () => {
  const { page, errors, done } = await open();
  const launcher = page.locator(".launcher");
  await launcher.waitFor();
  const box = (await launcher.boundingBox())!;
  assert.ok(box.width >= 44 && box.width <= 48 && box.height >= 44 && box.height <= 48, JSON.stringify(box));
  assert.deepEqual(await companionCensus(page), { hosts: 1, rootChildren: 1, overlays: 0, animations: 0 });
  // The page's own controls are reachable by real hit-testing while closed.
  await page.locator("#input").fill("hello");
  await page.getByRole("button", { name: "Send" }).click();
  assert.equal(await page.locator(".msg.user").last().textContent(), "hello");
  assert.deepEqual(errors, []);
  await done();
});

test("every attack plays a distinct animation, lands, shows a canned line and recovers", async () => {
  const { page, errors, done } = await open();
  await page.locator(".launcher").click();
  await page.getByRole("dialog").waitFor();
  for (const name of ["Boxing-glove punch", "Kung-fu kick", "Slap", "Uppercut"]) {
    assert.equal(await page.getByRole("button", { name, exact: true }).count(), 1, `labelled control: ${name}`);
  }
  // Record every expression change; the states are too brief to poll for.
  await page.evaluate(() => {
    const char = document.getElementById("bumbo-companion")!.shadowRoot!.querySelector(".char")!;
    const w = window as unknown as { faces: string[] };
    w.faces = [];
    new MutationObserver(() => w.faces.push(char.getAttribute("data-face")!)).observe(char, { attributes: true, attributeFilter: ["data-face"] });
  });
  const signatures = new Set<string>();
  for (const id of ATTACK_IDS) {
    await page.evaluate(() => void ((window as unknown as { faces: string[] }).faces.length = 0));
    await page.locator(`.attack[data-attack="${id}"]`).click();
    await page.locator(`.stage[data-attack="${id}"]`).waitFor();
    assert.ok((await attackAnimationCount(page)) >= 2, `${id}: weapon and character animate`);
    signatures.add(
      await page.evaluate(() => {
        const root = document.getElementById("bumbo-companion")!.shadowRoot!;
        const frames = (sel: string) =>
          root.querySelector(sel)!.getAnimations().flatMap((a) => (a.effect as KeyframeEffect).getKeyframes().map((k) => k.transform));
        return JSON.stringify([frames(".actor"), [...root.querySelectorAll(".weapon")].filter((w) => w.getAnimations().length).map((w) => w.getAttribute("data-weapon"))]);
      }),
    );
    await page.locator('.stage[data-phase="recovery"]').waitFor();
    assert.ok(((await page.locator(".quip-text").textContent()) ?? "").length > 3, `${id}: quip shown`);
    await waitIdle(page);
    assert.equal(await attackAnimationCount(page), 0, `${id}: no animation left running`);
    const faces = await page.evaluate(() => (window as unknown as { faces: string[] }).faces.filter((f, i, all) => f !== all[i - 1]));
    assert.deepEqual([faces[0], faces[1], faces.at(-2), faces.at(-1)], ["scared", "hit", "dizzy", "sorry"], `${id}: anticipation, impact, recoil, recovery faces: ${faces}`);
  }
  assert.equal(signatures.size, 4, "four distinct animations");
  assert.deepEqual(errors, []);
  await done();
});

test("uppercut leaves the screen and the kick tumbles past the edge, then both return", async () => {
  const { page, done } = await open();
  await page.locator(".launcher").click();
  const offscreen = (which: "top" | "side") =>
    page.waitForFunction(
      (w) => {
        const r = document.getElementById("bumbo-companion")!.shadowRoot!.querySelector(".actor")!.getBoundingClientRect();
        return w === "top" ? r.bottom < 0 : r.left > innerWidth || r.right < 0;
      },
      which,
      { polling: "raf", timeout: 4000 },
    );
  await page.locator('.attack[data-attack="uppercut"]').click();
  await offscreen("top");
  await waitIdle(page);
  await page.locator('.attack[data-attack="kick"]').click();
  await offscreen("side");
  await waitIdle(page);
  const r = (await page.locator(".actor").boundingBox())!;
  assert.ok(r.x > 0 && r.x + r.width < 1280 && r.y > 0, "character is back on stage");
  await done();
});

test("rapid repeated input chains hits, never piles up, and settles", async () => {
  const { page, errors, done } = await open();
  await page.locator(".launcher").click();
  for (let i = 0; i < 40; i++) {
    await page.locator(`.attack[data-attack="${ATTACK_IDS[i % 4]}"]`).click({ delay: 0 });
    assert.ok((await attackAnimationCount(page)) <= 4, "at most one attack's animations are alive");
  }
  assert.match((await page.locator(".combo").textContent()) ?? "", /×\d+ combo/);
  await waitIdle(page);
  await page.waitForTimeout(400);
  assert.equal(await attackAnimationCount(page), 0);
  assert.equal(await page.locator('.stage[data-phase="idle"]').count(), 1, "nothing keeps playing after input stops");
  assert.deepEqual(errors, []);
  await done();
});

test("keyboard: focus moves in, 1-4 attack, Tab stays inside, Escape closes and restores focus", async () => {
  const { page, done } = await open();
  await page.locator("#input").focus();
  await page.keyboard.press("Tab"); // Send
  await page.keyboard.press("Tab"); // launcher
  await page.keyboard.press("Enter");
  await page.getByRole("dialog").waitFor();
  const active = () => page.evaluate(() => document.getElementById("bumbo-companion")!.shadowRoot!.activeElement?.getAttribute("aria-label") ?? null);
  assert.equal(await active(), "Boxing-glove punch");
  for (const [key, id] of [["1", "punch"], ["2", "kick"], ["3", "slap"], ["4", "uppercut"]] as const) {
    await waitIdle(page);
    await page.keyboard.press(key);
    await page.locator(`.stage[data-attack="${id}"]`).waitFor();
  }
  const seen = new Set<string | null>();
  for (let i = 0; i < 7; i++) {
    await page.keyboard.press("Tab");
    seen.add(await active());
  }
  assert.equal(seen.size, 5, "Tab cycles through close + four attacks only");
  assert.ok(!seen.has(null));
  await page.keyboard.press("Shift+Tab");
  assert.notEqual(await active(), null);
  await page.keyboard.press("x"); // must not leak into the page
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "detached" });
  assert.equal(await page.locator("#input").inputValue(), "");
  assert.equal(await active(), "Open Bumbo, the cartoon punching bot");
  // Keys belong to the page again.
  await page.locator("#input").focus();
  await page.keyboard.type("1234 ok");
  assert.equal(await page.locator("#input").inputValue(), "1234 ok");
  await done();
});

test("opening and closing repeatedly (also mid-attack) leaves no duplicates, animations or listeners", async () => {
  const { page, errors, done } = await open();
  const base = await companionCensus(page);
  for (let i = 0; i < 25; i++) {
    await page.locator(".launcher").click();
    await page.locator(`.attack[data-attack="${ATTACK_IDS[i % 4]}"]`).click();
    if (i % 3 === 0) await page.waitForTimeout(120);
    if (i % 2 === 0) await page.keyboard.press("Escape");
    else await page.locator(".close").click();
    assert.deepEqual(await companionCensus(page), base, `after cycle ${i + 1}`);
  }
  // Timers from disposed stages must not fire into removed DOM or throw.
  await page.waitForTimeout(2500);
  assert.deepEqual(await companionCensus(page), base);
  assert.deepEqual(errors, []);
  // The page underneath still works, by real clicks at real coordinates.
  await page.locator("#input").click();
  await page.keyboard.type("still usable 1 2 3 4");
  await page.keyboard.press("Enter");
  assert.equal(await page.locator(".msg.user").last().textContent(), "still usable 1 2 3 4");
  await done();
});

test("reduced motion: static hit pose, no travel, spin or shake, still responsive", async () => {
  const { page, done } = await open({ reducedMotion: "reduce" });
  await page.locator(".launcher").click();
  await page.locator('.attack[data-attack="uppercut"]').click();
  await page.locator('.stage[data-phase="recovery"]').waitFor();
  const info = await page.evaluate(() => {
    const root = document.getElementById("bumbo-companion")!.shadowRoot!;
    const transforms = (sel: string) =>
      new Set(root.querySelector(sel)!.getAnimations().flatMap((a) => (a.effect as KeyframeEffect).getKeyframes().map((k) => k.transform)));
    return {
      actor: root.querySelector(".actor")!.getAnimations().length,
      shaker: root.querySelector(".shaker")!.getAnimations().length,
      weaponTransforms: transforms('.weapon[data-weapon="uppercut"]').size,
      css: root.getAnimations().filter((a) => a instanceof CSSAnimation).length,
    };
  });
  assert.deepEqual(info, { actor: 0, shaker: 0, weaponTransforms: 1, css: 0 });
  assert.equal(await page.locator(".char").getAttribute("data-face"), "hit");
  assert.ok(await page.locator(".quip").isVisible());
  await waitIdle(page);
  await done();
});

for (const vp of [
  { name: "phone 375x667", width: 375, height: 667 },
  { name: "small phone 320x568", width: 320, height: 568 },
  { name: "phone landscape 667x375", width: 667, height: 375 },
]) {
  test(`touch layout, ${vp.name}: tap targets, no overflow, nothing clipped`, async () => {
    const { page, errors, done } = await open({ viewport: { width: vp.width, height: vp.height }, hasTouch: true, isMobile: true });
    await page.locator(".launcher").tap();
    await page.getByRole("dialog").waitFor();
    const boxes = await page.evaluate(() => {
      const root = document.getElementById("bumbo-companion")!.shadowRoot!;
      const rect = (el: Element) => {
        const r = el.getBoundingClientRect();
        return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height };
      };
      return {
        targets: [...root.querySelectorAll(".attack, .close")].map(rect),
        labels: [...root.querySelectorAll(".attack .label")].map((el) => ({ ...rect(el), parent: rect(el.parentElement!) })),
        stage: rect(root.querySelector(".stage")!),
        controls: rect(root.querySelector(".controls")!),
        topbar: rect(root.querySelector(".topbar")!),
        scrollW: document.documentElement.scrollWidth,
      };
    });
    assert.equal(boxes.targets.length, 5);
    for (const b of boxes.targets) {
      assert.ok(b.w >= 44 && b.h >= 44, `tap target at least 44x44: ${JSON.stringify(b)}`);
      assert.ok(b.l >= 0 && b.t >= 0 && b.r <= vp.width && b.b <= vp.height, `inside viewport: ${JSON.stringify(b)}`);
    }
    for (const l of boxes.labels) assert.ok(l.l >= l.parent.l && l.r <= l.parent.r, "label fits its button");
    // The system font differs between machines, so the labels must also fit
    // in wider faces than the one this machine happens to resolve to.
    for (const family of ["DejaVu Sans", "Liberation Sans", "serif", "monospace"]) {
      const overflow = await page.evaluate((font) => {
        const root = document.getElementById("bumbo-companion")!.shadowRoot!;
        const sheet = root.adoptedStyleSheets[0]!;
        const index = sheet.insertRule(`.root, .root * { font-family: "${font}", ${font} !important; }`, sheet.cssRules.length);
        const bad = [...root.querySelectorAll(".attack")]
          .map((btn) => {
            const b = btn.getBoundingClientRect();
            const l = btn.querySelector(".label")!.getBoundingClientRect();
            return { label: btn.textContent, over: Math.max(b.left - l.left, l.right - b.right) };
          })
          .filter((x) => x.over > 0);
        sheet.deleteRule(index);
        return bad;
      }, family);
      assert.deepEqual(overflow, [], `labels fit their buttons in ${family}`);
    }
    assert.ok(boxes.scrollW <= vp.width, "no horizontal overflow");
    assert.ok(boxes.stage.l >= 0 && boxes.stage.r <= vp.width, "stage fits the width");
    for (const id of ATTACK_IDS) {
      await page.locator(`.attack[data-attack="${id}"]`).tap();
      await page.locator(`.stage[data-attack="${id}"]`).waitFor();
    }
    await page.locator(".char").tap({ force: true }); // tapping the character also attacks
    await waitIdle(page);
    await page.locator(".close").tap();
    await page.getByRole("dialog").waitFor({ state: "detached" });
    await page.locator("#input").tap();
    await page.keyboard.type("typed after closing");
    await page.getByRole("button", { name: "Send" }).tap();
    assert.equal(await page.locator(".msg.user").last().textContent(), "typed after closing");
    assert.deepEqual(errors, []);
    await done();
  });
}

test("demo makes no network requests beyond its own two files", async () => {
  const { page, requests, done } = await open();
  await page.locator(".launcher").click();
  for (const id of ATTACK_IDS) await page.locator(`.attack[data-attack="${id}"]`).click();
  await waitIdle(page);
  await page.keyboard.press("Escape");
  assert.deepEqual(requests.map((r) => new URL(r).pathname).sort(), ["/", "/demo.js"]);
  await done();
});
