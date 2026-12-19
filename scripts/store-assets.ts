/**
 * Renders the store listing images into store/ with Playwright. Run with
 * `npm run store-assets` (builds first).
 *
 *   store/screenshots/*.png         1280x800, for both the Chrome Web Store and AMO
 *   store/chrome/store-icon-128.png 128x128, badge art at 96x96 with 16 px transparent padding
 *   store/chrome/small-promo-440x280.png, store/chrome/marquee-1400x560.png
 *
 * Screenshots show the demo page (dist/demo), which mounts the same component
 * the extension injects, on a mock chat page: no real AI site's interface or
 * branding appears in them. The info screenshot is the extension's own
 * dist/extension/info.html. All artwork is the project's own (src/engine/art.ts).
 * Sizes are taken from docs/PUBLISHING.md, which links the store documentation.
 */
import { build } from "esbuild";
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium, type Page } from "playwright";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "store");
const shots = join(out, "screenshots");
const chrome = join(out, "chrome");
await mkdir(shots, { recursive: true });
await mkdir(chrome, { recursive: true });

const demoUrl = pathToFileURL(join(root, "dist/demo/index.html")).href;
const infoUrl = pathToFileURL(join(root, "dist/extension/info.html")).href;

const browser = await chromium.launch();
// deviceScaleFactor 1: the stores want these exact pixel sizes.
const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, reducedMotion: "no-preference" });

async function demo(): Promise<Page> {
  const page = await context.newPage();
  await page.goto(demoUrl);
  await page.locator(".launcher").waitFor();
  return page;
}

/** Freezes every animation in the companion, so the screenshot shows the frame of impact. */
async function freezeAtImpact(page: Page, attack: string): Promise<void> {
  await page.locator(".launcher").click();
  // Pause in the page itself, in the microtask right after the stage switches
  // to "recovery" (the impact frame). Pausing from the test side would lose a
  // few hundred ms, by which time fast attacks have thrown the robot off screen.
  const frozen = page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        const r = document.getElementById("bumbo-companion")!.shadowRoot!;
        new MutationObserver((_, obs) => {
          const stage = r.querySelector(".stage");
          if (stage?.getAttribute("data-phase") !== "recovery") return;
          for (const a of r.getAnimations()) a.pause();
          obs.disconnect();
          resolve();
        }).observe(r, { subtree: true, attributes: true, attributeFilter: ["data-phase"] });
      }),
  );
  await page.locator(`.item[data-attack="${attack}"]`).click();
  await frozen;
  await page.mouse.move(5, 5);
}

// 1. The page with only the launcher.
{
  const page = await demo();
  await page.locator(".launcher").hover();
  await page.screenshot({ path: join(shots, "1-launcher-1280x800.png") });
  await page.close();
}
// 2. The radial menu, one label showing.
{
  const page = await demo();
  await page.locator(".launcher").click();
  await page.locator('.item[data-attack="kick"]').hover();
  await page.waitForFunction(() => {
    const tip = document.getElementById("bumbo-companion")?.shadowRoot?.querySelector('.item[data-attack="kick"] .tip');
    return tip && getComputedStyle(tip).opacity === "1";
  });
  await page.screenshot({ path: join(shots, "2-menu-1280x800.png") });
  await page.close();
}
// 3-4. Two attacks at the moment of impact.
for (const [n, attack] of [[3, "punch"], [4, "reindeer"]] as const) {
  const page = await demo();
  await freezeAtImpact(page, attack);
  await page.screenshot({ path: join(shots, `${n}-${attack}-1280x800.png`) });
  await page.close();
}
// 5. The extension's info screen (disclaimer, sites, shortcut setting).
{
  const page = await context.newPage();
  await page.goto(infoUrl);
  await page.screenshot({ path: join(shots, "5-info-1280x800.png") });
  await page.close();
}

// Promo tiles and the store icon, drawn from the in-code artwork.
const art = await build({
  stdin: {
    contents: `import { createBadge, createCharacter } from "./src/engine/art.ts"; (window as any).art = { createBadge, createCharacter };`,
    resolveDir: root,
    loader: "ts",
  },
  bundle: true,
  format: "iife",
  write: false,
});

async function render(width: number, height: number, html: string, path: string, transparent = false): Promise<void> {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html><head><style>html,body{margin:0;width:${width}px;height:${height}px;overflow:hidden}</style></head><body>${html}</body></html>`);
  await page.addScriptTag({ content: art.outputFiles[0]!.text });
  await page.evaluate(() => {
    const w = window as unknown as { art: Record<string, (d: Document) => SVGElement> };
    for (const slot of document.querySelectorAll<HTMLElement>("[data-art]")) {
      const svg = w.art[slot.dataset.art!]!(document);
      svg.setAttribute("width", "100%");
      svg.setAttribute("height", "100%");
      slot.appendChild(svg);
    }
  });
  await page.screenshot({ path, omitBackground: transparent });
  await page.close();
}

await render(128, 128, `<div data-art="createBadge" style="position:absolute;left:16px;top:16px;width:96px;height:96px"></div>`, join(chrome, "store-icon-128.png"), true);

const tile = (w: number, h: number, charSize: number, title: number, sub: number): string => `
<div style="width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;gap:${Math.round(w * 0.04)}px;
  background:linear-gradient(135deg,#ffe9a8 0%,#ffc2a8 100%);font-family:system-ui,sans-serif;color:#1c1e26">
  <div data-art="createCharacter" style="width:${charSize}px;height:${charSize}px;flex:none"></div>
  <div>
    <div style="font-size:${title}px;font-weight:800;line-height:1">Bumbo</div>
    <div style="font-size:${sub}px;font-weight:600;margin-top:${Math.round(sub * 0.4)}px">Beat a bot. Feel better.</div>
  </div>
</div>`;
await render(440, 280, tile(440, 280, 190, 56, 20), join(chrome, "small-promo-440x280.png"));
await render(1400, 560, tile(1400, 560, 420, 150, 46), join(chrome, "marquee-1400x560.png"));

await browser.close();
console.log("store images written to store/");
