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
import {
  ATTACK_IDS,
  IDLE,
  activeLabel,
  attackAnimationCount,
  companionCensus,
  openMenu,
  recordFaces,
  takeFaces,
  waitGone,
  waitIdle,
  waitSettled,
} from "./helpers.ts";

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

const center = (b: { x: number; y: number; width: number; height: number }) => ({ x: b.x + b.width / 2, y: b.y + b.height / 2 });
const dist2 = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

test("idle: only a small launcher, attack icons hidden, page not blocked", async () => {
  const { page, errors, done } = await open();
  const box = (await page.locator(".launcher").boundingBox())!;
  assert.ok(box.width >= 44 && box.width <= 48 && box.height >= 44 && box.height <= 48, JSON.stringify(box));
  assert.deepEqual(await companionCensus(page), IDLE);
  for (const id of ATTACK_IDS) assert.equal(await page.locator(`.item[data-attack="${id}"]`).isVisible(), false, `${id} hidden`);

  // The shortcut is printed under the launcher, inside the viewport, and never takes clicks.
  const hint = page.locator(".key-hint");
  assert.equal(await hint.textContent(), "Ctrl+'");
  assert.ok(await hint.isVisible());
  const hb = (await hint.boundingBox())!;
  assert.ok(hb.y >= box.y + box.height && hb.x + hb.width <= 1280 && hb.y + hb.height <= 800, `hint below the launcher, on screen: ${JSON.stringify(hb)}`);
  assert.equal(await hint.evaluate((el) => getComputedStyle(el).pointerEvents), "none");
  await openMenu(page);
  assert.equal(await hint.evaluate((el) => getComputedStyle(el).opacity), "0", "the open menu replaces the hint");
  await page.keyboard.press("Escape");

  await page.locator("#input").fill("hello");
  await page.getByRole("button", { name: "Send" }).click();
  assert.equal(await page.locator(".msg.user").last().textContent(), "hello");
  assert.deepEqual(errors, []);
  await done();
});

test("launcher fans out six labelled, non-overlapping icons around itself and folds them back", async () => {
  const { page, done } = await open();
  const launcher = page.locator(".launcher");
  await openMenu(page);
  assert.equal(await launcher.getAttribute("aria-expanded"), "true");
  for (const name of ["Boxing-glove punch", "Kung-fu kick", "Slap", "Uppercut", "Reindeer kick", "Mistletoe smash"]) {
    assert.equal(await page.getByRole("menuitem", { name, exact: true }).count(), 1, `labelled: ${name}`);
  }
  const lc = center((await launcher.boundingBox())!);
  const centers = [];
  for (const id of ATTACK_IDS) {
    const b = (await page.locator(`.item[data-attack="${id}"]`).boundingBox())!;
    assert.ok(b.width >= 43.5 && b.height >= 43.5, `${id} is a 44px target`);
    assert.ok(b.x >= 0 && b.y >= 0 && b.x + b.width <= 1280 && b.y + b.height <= 800, `${id} on screen`);
    const c = center(b);
    assert.ok(Math.abs(dist2(c, lc) - 100) < 2, `${id} sits on the ring: ${dist2(c, lc)}`);
    centers.push(c);
  }
  for (let i = 0; i < centers.length; i++) {
    for (let j = i + 1; j < centers.length; j++) assert.ok(dist2(centers[i]!, centers[j]!) >= 46, "icons do not overlap");
  }
  // Hovering shows the name.
  await page.locator('.item[data-attack="kick"]').hover();
  await page.waitForFunction(() => getComputedStyle(document.getElementById("bumbo-companion")!.shadowRoot!.querySelector('.item[data-attack="kick"] .tip')!).opacity === "1");
  assert.equal(await page.locator('.item[data-attack="kick"] .tip').textContent(), "Kick · 2");
  await launcher.click();
  await waitSettled(page, false);
  assert.equal(await launcher.getAttribute("aria-expanded"), "false");
  assert.deepEqual(await companionCensus(page), IDLE);
  await done();
});

test("each attack plays a distinct animation on a transparent, click-through layer and then disappears by itself", async () => {
  const { page, errors, done } = await open();
  await recordFaces(page);
  const signatures = new Set<string>();
  for (const id of ATTACK_IDS) {
    await openMenu(page);
    await page.locator(`.item[data-attack="${id}"]`).click();
    const menu = await page.evaluate(() => {
      const root = document.getElementById("bumbo-companion")!.shadowRoot!;
      return {
        open: root.querySelector(".dock")!.getAttribute("data-open"),
        items: [...root.querySelectorAll(".item")].map((el) => {
          const cs = getComputedStyle(el);
          return `${cs.visibility}/${cs.opacity}`;
        }),
        transitions: root.querySelector(".menu")!.getAnimations({ subtree: true }).length,
      };
    });
    assert.deepEqual(menu, { open: "false", items: ATTACK_IDS.map(() => "hidden/0"), transitions: 0 }, `${id}: the menu is gone the moment the attack starts`);
    await page.locator(`.stage[data-attack="${id}"]`).waitFor();
    const layer = await page.evaluate(() => {
      const el = document.getElementById("bumbo-companion")!.shadowRoot!.querySelector(".layer")!;
      const cs = getComputedStyle(el);
      return { background: cs.backgroundColor, pointerEvents: cs.pointerEvents };
    });
    assert.deepEqual(layer, { background: "rgba(0, 0, 0, 0)", pointerEvents: "none" }, `${id}: layer is transparent and click-through`);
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
    assert.ok(await page.locator(".caption").isVisible(), `${id}: canned-joke caption shown`);
    await waitIdle(page);
    await waitGone(page);
    const faces = await takeFaces(page);
    assert.deepEqual([faces[0], faces[1], faces.at(-2), faces.at(-1)], ["scared", "hit", "dizzy", "sorry"], `${id}: anticipation, impact, recoil, recovery: ${faces}`);
    assert.deepEqual(await companionCensus(page), IDLE, `${id}: nothing left behind, menu folded`);
  }
  assert.equal(signatures.size, ATTACK_IDS.length, "a distinct animation per attack");
  assert.deepEqual(errors, []);
  await done();
});

test("the page stays fully usable while the character is on screen", async () => {
  const { page, errors, done } = await open();
  await openMenu(page);
  await page.locator('.item[data-attack="uppercut"]').click();
  await page.locator('.stage[data-phase="anticipation"]').waitFor();
  // Hit-testing at the character's position reaches the page, not the overlay.
  const hit = await page.evaluate(() => {
    const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    return el?.id === "bumbo-companion" ? "companion" : el?.tagName;
  });
  assert.notEqual(hit, "companion");
  // Real clicks and typing, mid-animation.
  await page.locator("#input").click();
  await page.keyboard.type("typed during the fight");
  await page.getByRole("button", { name: "Send" }).click();
  assert.equal(await page.locator(".msg.user").last().textContent(), "typed during the fight");
  const census = await companionCensus(page);
  assert.equal(census.layers, 1, "the animation keeps playing");
  assert.equal(census.menuOpen, false, "a click on the page folds the menu");
  await waitGone(page);
  assert.deepEqual(errors, []);
  await done();
});

test("attacks come from either side at random: the weapon starts on the mirrored side", async () => {
  const { page, done } = await open();
  await page.locator(".launcher").focus();
  const seen = new Map<string, number>();
  for (let i = 0; i < 30 && seen.size < 2; i++) {
    await page.keyboard.press("1"); // punch: its own approach is from the right
    const s = await page.evaluate(() => {
      const root = document.getElementById("bumbo-companion")!.shadowRoot!;
      const center = (el: Element) => {
        const r = el.getBoundingClientRect();
        return r.left + r.width / 2;
      };
      return {
        mirrored: root.querySelector(".stage")!.getAttribute("data-mirrored")!,
        rig: getComputedStyle(root.querySelector(".rig")!).transform,
        dx: center(root.querySelector('.weapon[data-weapon="punch"]')!) - center(root.querySelector(".actor")!),
      };
    });
    if (s.mirrored === "true") {
      assert.equal(s.rig, "matrix(-1, 0, 0, 1, 0, 0)");
      assert.ok(s.dx < 0, `mirrored punch starts on the left: ${s.dx}`);
    } else {
      assert.equal(s.mirrored, "false");
      assert.equal(s.rig, "none");
      assert.ok(s.dx > 0, `unmirrored punch starts on the right: ${s.dx}`);
    }
    seen.set(s.mirrored, (seen.get(s.mirrored) ?? 0) + 1);
    await page.locator('.stage[data-phase="recovery"]').waitFor(); // past impact, so the next press starts a new attack
  }
  assert.deepEqual([...seen.keys()].sort(), ["false", "true"], "both sides within 30 attacks (chance of failing by luck: 2 in 2^30)");
  await waitGone(page);
  await done();
});

test("uppercut leaves the top of the screen and the kick tumbles past the edge, the reindeer sends it skywards, the mistletoe flattens it, then all return", async () => {
  const { page, done } = await open();
  const offscreen = (which: "top" | "side") =>
    page.waitForFunction(
      (w) => {
        const r = document.getElementById("bumbo-companion")!.shadowRoot!.querySelector(".actor")!.getBoundingClientRect();
        return w === "top" ? r.bottom < 0 : r.left > innerWidth || r.right < 0;
      },
      which,
      { polling: "raf", timeout: 4000 },
    );
  await openMenu(page);
  await page.locator('.item[data-attack="uppercut"]').click();
  await offscreen("top");
  await waitIdle(page);
  let r = (await page.locator(".actor").boundingBox())!;
  assert.ok(r.x > 0 && r.x + r.width < 1280 && r.y > 0, "back on screen after the uppercut");
  await openMenu(page); // the menu folded when the uppercut started
  await page.locator('.item[data-attack="kick"]').click();
  await offscreen("side");
  await waitIdle(page);
  r = (await page.locator(".actor").boundingBox())!;
  assert.ok(r.x > 0 && r.x + r.width < 1280 && r.y > 0, "back on screen after the kick");
  await openMenu(page);
  await page.locator('.item[data-attack="reindeer"]').click();
  await offscreen("top");
  await waitIdle(page);
  r = (await page.locator(".actor").boundingBox())!;
  assert.ok(r.x > 0 && r.x + r.width < 1280 && r.y > 0, "back on screen after the reindeer kick");
  // The mistletoe presses the robot flat: its height drops below half of the
  // resting height, then it springs back.
  const rest = r.height;
  await openMenu(page);
  await page.locator('.item[data-attack="mistletoe"]').click();
  await page.waitForFunction(
    (h) => document.getElementById("bumbo-companion")!.shadowRoot!.querySelector(".actor")!.getBoundingClientRect().height < h / 2,
    rest,
    { polling: "raf", timeout: 4000 },
  );
  await waitIdle(page);
  r = (await page.locator(".actor").boundingBox())!;
  assert.ok(Math.abs(r.height - rest) < 2, `back to full height after the mistletoe: ${r.height} vs ${rest}`);
  await waitGone(page);
  await done();
});

test("rapid repeated input chains hits, never piles up, and the character leaves once input stops", async () => {
  const { page, errors, done } = await open();
  // Mouse: reopen and pick, as fast as the menu allows.
  for (let i = 0; i < 12; i++) {
    await page.locator(".launcher").click({ delay: 0 });
    await page.locator(`.item[data-attack="${ATTACK_IDS[i % ATTACK_IDS.length]}"]`).click({ delay: 0 });
    assert.ok((await attackAnimationCount(page)) <= 4, "at most one attack's animations are alive");
  }
  // Keyboard: focus stays on the launcher, so 1-6 can be mashed.
  assert.equal(await activeLabel(page), "Bumbo: beat a cartoon bot");
  for (let i = 0; i < 28; i++) {
    await page.keyboard.press(String((i % ATTACK_IDS.length) + 1));
    assert.ok((await attackAnimationCount(page)) <= 4, "at most one attack's animations are alive");
  }
  assert.match((await page.locator(".combo").textContent()) ?? "", /×\d+ combo/);
  assert.equal((await companionCensus(page)).stages, 1, "one character, reused across the chain");
  await waitGone(page);
  assert.deepEqual(await companionCensus(page), IDLE);
  assert.deepEqual(errors, []);
  await done();
});

test("keyboard: open with Enter, move with arrows, attack with Enter or 1-6, Escape clears everything", async () => {
  const { page, done } = await open();
  await page.evaluate(() => {
    (window as unknown as { pageKeys: string[] }).pageKeys = [];
    addEventListener("keydown", (e) => (window as unknown as { pageKeys: string[] }).pageKeys.push(e.key));
  });
  const pageKeys = () => page.evaluate(() => (window as unknown as { pageKeys: string[] }).pageKeys.splice(0));
  await page.locator("#input").focus();
  await page.keyboard.press("Tab"); // Send
  await page.keyboard.press("Tab"); // launcher
  assert.equal(await activeLabel(page), "Bumbo: beat a cartoon bot");
  await pageKeys();
  await page.keyboard.press("Enter");
  await waitSettled(page, true);
  assert.equal(await activeLabel(page), "Boxing-glove punch", "focus moves to the first icon");
  const moves: [string, string][] = [
    ["ArrowDown", "Kung-fu kick"],
    ["ArrowDown", "Slap"],
    ["ArrowUp", "Kung-fu kick"],
    ["End", "Mistletoe smash"],
    ["ArrowDown", "Boxing-glove punch"],
    ["ArrowUp", "Mistletoe smash"],
    ["Home", "Boxing-glove punch"],
  ];
  for (const [key, expected] of moves) {
    await page.keyboard.press(key);
    assert.equal(await activeLabel(page), expected, `after ${key}`);
  }
  await page.keyboard.press("Enter");
  await page.locator('.stage[data-attack="punch"]').waitFor();
  for (const [key, id] of [["2", "kick"], ["3", "slap"], ["4", "uppercut"], ["5", "reindeer"], ["6", "mistletoe"]] as const) {
    await waitIdle(page);
    await page.keyboard.press(key);
    await page.locator(`.stage[data-attack="${id}"]`).waitFor();
  }
  assert.deepEqual(await pageKeys(), [], "keys used by the companion do not reach the page");
  await page.keyboard.press("Escape");
  assert.deepEqual(await companionCensus(page), IDLE, "Escape removes the character and folds the menu at once");
  assert.equal(await activeLabel(page), "Bumbo: beat a cartoon bot", "focus returns to the launcher");
  assert.deepEqual(await pageKeys(), [], "Escape was consumed");

  // Leaving it alone: the character leaves and focus is not lost.
  await page.keyboard.press("Enter");
  await waitSettled(page, true);
  await page.keyboard.press("3");
  await waitGone(page);
  assert.equal(await activeLabel(page), "Bumbo: beat a cartoon bot");

  // Once idle, the page gets its keys back, Escape included.
  await page.locator("#input").focus();
  await page.keyboard.type("1234 ok");
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#input").inputValue(), "1234 ok");
  assert.ok((await pageKeys()).includes("Escape"), "no global key handler remains");
  await done();
});

test("Ctrl+' then 1-6 attacks from the keyboard without leaving the chat box; no number means a random attack", async () => {
  const { page, done } = await open();
  await page.evaluate(() => {
    (window as unknown as { pageKeys: string[] }).pageKeys = [];
    addEventListener("keydown", (e) => (window as unknown as { pageKeys: string[] }).pageKeys.push(e.key));
  });
  const pageKeys = () => page.evaluate(() => (window as unknown as { pageKeys: string[] }).pageKeys.splice(0));
  const armed = () => page.evaluate(() => document.getElementById("bumbo-companion")!.shadowRoot!.querySelector(".dock")!.getAttribute("data-armed"));
  const input = page.locator("#input");
  await input.click();
  await page.keyboard.type("hi");
  await pageKeys();

  // Shortcut, then a number: that attack.
  await page.keyboard.press("Control+Quote");
  const census = await companionCensus(page);
  assert.equal(census.menuOpen, true, "the shortcut fans out the menu");
  assert.equal(await armed(), "true", "names and numbers are shown while it waits");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "input", "focus stays in the chat box");
  await page.keyboard.press("3");
  await page.locator('.stage[data-attack="slap"]').waitFor();
  assert.equal(await armed(), null);
  assert.equal(await input.inputValue(), "hi", "the 3 picked the attack and was not typed");
  // One pick per shortcut: the next digit is ordinary typing.
  await page.keyboard.press("4");
  assert.equal(await input.inputValue(), "hi4");
  assert.equal(await page.locator('.stage[data-attack="uppercut"]').count(), 0);
  assert.deepEqual(await pageKeys(), ["Control", "4"], "the page never saw the shortcut or the 3");
  await waitGone(page);
  assert.deepEqual(await companionCensus(page), IDLE);

  // Shortcut, then nothing: a random attack after the wait.
  await page.keyboard.press("Control+Quote");
  const t0 = Date.now();
  await page.locator(".stage").waitFor();
  const waited = Date.now() - t0;
  assert.ok(waited >= 1100 && waited < 2500, `random attack after about 1200 ms, took ${waited} ms`);
  assert.ok((ATTACK_IDS as readonly string[]).includes((await page.locator(".stage").getAttribute("data-attack")) ?? ""));
  await page.keyboard.press("1");
  assert.equal(await input.inputValue(), "hi41", "after the random pick, digits are typed again");
  await waitGone(page);

  // Shortcut, then any other key: cancelled, typed, and no attack later.
  await page.keyboard.press("Control+Quote");
  await page.keyboard.press("x");
  await page.waitForTimeout(1600);
  assert.equal(await input.inputValue(), "hi41x");
  assert.equal(await page.locator(".layer").count(), 0, "no random attack after a cancel");
  await page.keyboard.press("Escape");
  assert.deepEqual(await companionCensus(page), IDLE);

  // Shortcut, then Escape: nothing at all.
  await page.keyboard.press("Control+Quote");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(1600);
  assert.deepEqual(await companionCensus(page), IDLE);

  // Cmd+' is not the shortcut.
  await page.keyboard.press("Meta+Quote");
  await page.waitForTimeout(1600);
  assert.deepEqual(await companionCensus(page), IDLE);
  await done();
});

test("a click elsewhere folds the menu and still reaches the page", async () => {
  const { page, done } = await open();
  await page.locator("#input").fill("one click");
  await openMenu(page);
  await page.getByRole("button", { name: "Send" }).click();
  assert.equal(await page.locator(".msg.user").last().textContent(), "one click", "the click was not swallowed");
  await waitSettled(page, false);
  assert.deepEqual(await companionCensus(page), IDLE);
  await done();
});

test("repeated use, including Escape mid-attack, leaves no duplicates, animations or listeners", async () => {
  const { page, errors, done } = await open();
  await page.evaluate(() => {
    (window as unknown as { pageKeys: number }).pageKeys = 0;
    addEventListener("keydown", () => (window as unknown as { pageKeys: number }).pageKeys++);
  });
  for (let i = 0; i < 25; i++) {
    await page.locator(".launcher").click();
    await page.locator(`.item[data-attack="${ATTACK_IDS[i % ATTACK_IDS.length]}"]`).click();
    if (i % 3 === 0) await page.waitForTimeout(120);
    if (i % 5 === 4) {
      await page.locator("header").click(); // fold the menu, let it finish
      await waitGone(page);
    } else {
      await page.keyboard.press("Escape");
    }
    assert.deepEqual(await companionCensus(page), IDLE, `after round ${i + 1}`);
  }
  // Timers from disposed characters must not fire into removed DOM or throw.
  await page.waitForTimeout(2500);
  assert.deepEqual(await companionCensus(page), IDLE);
  assert.deepEqual(errors, []);
  // No capture listener is left on the page.
  await page.locator("#input").click();
  const before = await page.evaluate(() => (window as unknown as { pageKeys: number }).pageKeys);
  await page.keyboard.press("Escape");
  await page.keyboard.type("still usable");
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(() => (window as unknown as { pageKeys: number }).pageKeys) - before, 1 + 12 + 1);
  assert.equal(await page.locator(".msg.user").last().textContent(), "still usable");
  await done();
});

test("reduced motion: no fan-out, static hit pose with no travel or shake, no fade", async () => {
  const { page, done } = await open({ reducedMotion: "reduce" });
  await page.locator(".launcher").click();
  assert.equal(
    await page.evaluate(() => document.getElementById("bumbo-companion")!.shadowRoot!.getAnimations().length),
    0,
    "icons appear in place without transitions",
  );
  await page.locator('.item[data-attack="uppercut"]').click();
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
  // Removed without a fade animation.
  await page.waitForFunction(() => !document.getElementById("bumbo-companion")!.shadowRoot!.querySelector(".layer")?.getAnimations().length, undefined, { polling: "raf" });
  await waitGone(page);
  assert.deepEqual(await companionCensus(page), IDLE);
  await done();
});

for (const vp of [
  { name: "phone 375x667", width: 375, height: 667 },
  { name: "small phone 320x568", width: 320, height: 568 },
  { name: "phone landscape 667x375", width: 667, height: 375 },
]) {
  test(`touch, ${vp.name}: icons on screen and tappable, character fits, page usable`, async () => {
    const { page, errors, done } = await open({ viewport: { width: vp.width, height: vp.height }, hasTouch: true, isMobile: true });
    await page.locator(".launcher").tap();
    await waitSettled(page, true);
    assert.equal(await page.locator(".key-hint").isVisible(), false, "no shortcut hint without a keyboard");
    for (const id of ATTACK_IDS) {
      const b = (await page.locator(`.item[data-attack="${id}"]`).boundingBox())!;
      assert.ok(b.width >= 43.5 && b.height >= 43.5, `${id} tap target: ${JSON.stringify(b)}`);
      assert.ok(b.x >= 0 && b.y >= 0 && b.x + b.width <= vp.width && b.y + b.height <= vp.height, `${id} inside viewport: ${JSON.stringify(b)}`);
    }
    for (const [i, id] of ATTACK_IDS.entries()) {
      if (i > 0) await page.locator(".launcher").tap(); // each pick folds the menu
      await page.locator(`.item[data-attack="${id}"]`).tap();
      await page.locator(`.stage[data-attack="${id}"]`).waitFor();
      assert.equal(await page.locator(".dock").getAttribute("data-open"), "false");
    }
    const fit = await page.evaluate(() => {
      const r = document.getElementById("bumbo-companion")!.shadowRoot!.querySelector(".stage")!.getBoundingClientRect();
      return { l: r.left, r: r.right, scrollW: document.documentElement.scrollWidth };
    });
    assert.ok(fit.l >= 0 && fit.r <= vp.width, `stage fits the width: ${JSON.stringify(fit)}`);
    assert.ok(fit.scrollW <= vp.width, "no horizontal overflow");
    await page.locator("#input").tap(); // mid-animation
    await page.keyboard.type("typed while he spins");
    await page.getByRole("button", { name: "Send" }).tap();
    assert.equal(await page.locator(".msg.user").last().textContent(), "typed while he spins");
    await waitGone(page);
    assert.deepEqual(await companionCensus(page), IDLE);
    assert.deepEqual(errors, []);
    await done();
  });
}

test("demo makes no network requests beyond its own two files", async () => {
  const { page, requests, done } = await open();
  for (const id of ATTACK_IDS) {
    await openMenu(page);
    await page.locator(`.item[data-attack="${id}"]`).click();
  }
  await waitGone(page);
  assert.deepEqual(requests.map((r) => new URL(r).pathname).sort(), ["/", "/demo.js"]);
  await done();
});
