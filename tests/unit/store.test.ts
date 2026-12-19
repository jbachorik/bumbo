/**
 * Store listing data: lengths the stores enforce, the site list in the
 * listing text, and the sizes of the images in store/. Sources for each
 * limit are in docs/PUBLISHING.md.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { buildFirefoxManifest, buildManifest } from "../../scripts/manifest.ts";
import { allMatchPatterns } from "../../src/extension/sites.ts";

const root = new URL("../../", import.meta.url);
const text = (path: string): Promise<string> => readFile(new URL(path, root), "utf8");
const hosts = [...new Set(allMatchPatterns().map((p) => new URL(p.replace("*", "")).host))];

test("manifest name and description fit the Chrome limits", () => {
  const m = buildManifest("1.2.3") as { name: string; description: string; icons: Record<string, string> };
  assert.ok(m.name.length <= 75, `name is ${m.name.length} characters`);
  assert.ok(m.description.length <= 132, `description is ${m.description.length} characters`);
  assert.equal(m.icons["128"], "icons/icon-128.png", "a 128x128 icon is required");
});

test("AMO metadata has what a first listed submission needs, with valid values", async () => {
  const amo = JSON.parse(await text("src/extension/amo-metadata.json"));
  const summary: string = amo.summary["en-US"];
  assert.ok(summary.length >= 2 && summary.length <= 250, `summary is ${summary.length} characters`);
  assert.equal(summary, (buildManifest("1.2.3") as { description: string }).description, "summary matches the manifest description");
  // addons-server reads only the "firefox" key of a categories object; at most 2.
  const cats: string[] = amo.categories.firefox;
  assert.ok(cats.length >= 1 && cats.length <= 2);
  const slugs = ["alerts-updates", "appearance", "bookmarks", "download-management", "feeds-news-blogging", "games-entertainment", "language-support", "photos-music-videos", "privacy-security", "search-tools", "shopping", "social-communication", "tabs", "web-development", "other"];
  for (const c of cats) assert.ok(slugs.includes(c), `unknown category ${c}`);
  assert.equal(amo.version.license, "MIT");
  assert.ok(amo.version.approval_notes.length > 0);
  for (const h of hosts) assert.ok(amo.description["en-US"].includes(h), `AMO description names ${h}`);
});

test("Firefox manifest declares no data collection and the minimum versions for it", () => {
  const gecko = (buildFirefoxManifest("1.2.3") as any).browser_specific_settings;
  assert.deepEqual(gecko.gecko.data_collection_permissions, { required: ["none"] });
  assert.ok(Number.parseFloat(gecko.gecko.strict_min_version) >= 140);
  assert.ok(Number.parseFloat(gecko.gecko_android.strict_min_version) >= 142);
});

test("store/LISTING.md names every supported host", async () => {
  const listing = await text("store/LISTING.md");
  for (const h of hosts) assert.ok(listing.includes(h), `LISTING.md names ${h}`);
});

async function pngSize(path: string): Promise<[number, number]> {
  const b = await readFile(new URL(path, root));
  assert.equal(b.toString("latin1", 1, 4), "PNG", `${path} is a PNG`);
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}

test("store images have the exact sizes the stores ask for", async () => {
  const expected: Record<string, [number, number]> = {
    "store/chrome/store-icon-128.png": [128, 128],
    "store/chrome/small-promo-440x280.png": [440, 280],
    "store/chrome/marquee-1400x560.png": [1400, 560],
    "store/screenshots/1-launcher-1280x800.png": [1280, 800],
    "store/screenshots/2-menu-1280x800.png": [1280, 800],
    "store/screenshots/3-punch-1280x800.png": [1280, 800],
    "store/screenshots/4-uppercut-1280x800.png": [1280, 800],
    "store/screenshots/5-info-1280x800.png": [1280, 800],
    "assets/icons/icon-16.png": [16, 16],
    "assets/icons/icon-32.png": [32, 32],
    "assets/icons/icon-48.png": [48, 48],
    "assets/icons/icon-128.png": [128, 128],
  };
  for (const [path, size] of Object.entries(expected)) assert.deepEqual(await pngSize(path), size, path);
});
