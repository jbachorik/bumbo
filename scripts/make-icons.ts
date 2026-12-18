/** Renders the extension icons from the in-code badge artwork. Run with `npm run icons`. */
import { build } from "esbuild";
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "assets/icons");
await mkdir(out, { recursive: true });

const bundle = await build({
  stdin: {
    contents: `import { createBadge } from "./src/engine/art.ts"; const s = createBadge(document); s.style.cssText = "display:block;width:100vw;height:100vh"; document.body.appendChild(s);`,
    resolveDir: root,
    loader: "ts",
  },
  bundle: true,
  format: "iife",
  write: false,
});

const browser = await chromium.launch();
for (const size of [16, 32, 48, 128]) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<body style="margin:0;background:transparent"></body>`);
  await page.addScriptTag({ content: bundle.outputFiles[0]!.text });
  await page.screenshot({ path: join(out, `icon-${size}.png`), omitBackground: true });
  await page.close();
}
await browser.close();
console.log("icons written to assets/icons");
