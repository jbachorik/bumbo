import { build } from "esbuild";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SUPPORTED_SITES } from "../src/extension/sites.ts";
import { buildFirefoxManifest, buildManifest } from "./manifest.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ext = join(dist, "extension");
const demo = join(dist, "demo");
const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8")) as { version: string };

await rm(dist, { recursive: true, force: true });
await mkdir(ext, { recursive: true });
await mkdir(demo, { recursive: true });

const common = { bundle: true, format: "iife", target: "chrome111", minify: true, legalComments: "none", logLevel: "warning" } as const;
await build({ ...common, entryPoints: [join(root, "src/extension/content.ts")], outfile: join(ext, "content.js") });
await build({ ...common, entryPoints: [join(root, "src/demo/demo.ts")], outfile: join(demo, "demo.js") });
await build({ ...common, entryPoints: [join(root, "src/extension/info.ts")], outfile: join(ext, "info.js") });

await writeFile(join(ext, "manifest.json"), JSON.stringify(buildManifest(pkg.version), null, 2) + "\n");

const esc = (t: string): string => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const sites = SUPPORTED_SITES.map(
  (s) => `<li>${esc(s.label)} <code>${esc(s.matches.map((m) => new URL(m.replace("*", "")).host).join(", "))}</code></li>`,
).join("");
const info = (await readFile(join(root, "src/extension/info.template.html"), "utf8"))
  .replace("<!--SITES-->", sites)
  .replace("<!--VERSION-->", esc(pkg.version));
await writeFile(join(ext, "info.html"), info);
await cp(join(root, "src/extension/info.css"), join(ext, "info.css"));
await cp(join(root, "assets/icons"), join(ext, "icons"), { recursive: true });
await cp(join(root, "LICENSE"), join(ext, "LICENSE"));

await cp(join(root, "src/demo/index.html"), join(demo, "index.html"));

// Firefox: identical files, different manifest.
const firefox = join(dist, "firefox");
await cp(ext, firefox, { recursive: true });
await writeFile(join(firefox, "manifest.json"), JSON.stringify(buildFirefoxManifest(pkg.version), null, 2) + "\n");

console.log("built dist/extension, dist/firefox and dist/demo");
