import assert from "node:assert/strict";
import { test } from "node:test";
import { buildFirefoxManifest, buildManifest } from "../../scripts/manifest.ts";
import { ATTACKS } from "../../src/engine/attacks.ts";
import { QUIPS, QuipPicker } from "../../src/engine/reactions.ts";
import { SUPPORTED_SITES, allMatchPatterns } from "../../src/extension/sites.ts";

test("manifest is MV3 and asks only for storage plus the content script on configured hosts", () => {
  const m = buildManifest("1.2.3") as Record<string, any>;
  assert.equal(m.manifest_version, 3);
  assert.deepEqual(m.permissions, ["storage"], "storage holds only the shortcut setting; it shows no install warning");
  for (const key of ["optional_permissions", "host_permissions", "optional_host_permissions", "background", "web_accessible_resources", "externally_connectable"]) {
    assert.equal(m[key], undefined, `${key} must be absent`);
  }
  assert.equal(m.content_scripts.length, 1);
  assert.deepEqual(m.content_scripts[0].matches, allMatchPatterns());
  assert.equal(m.content_scripts[0].all_frames, false);
});

test("site patterns are https, single-host, and never broad", () => {
  const ids = new Set<string>();
  for (const site of SUPPORTED_SITES) {
    assert.ok(!ids.has(site.id), `duplicate id ${site.id}`);
    ids.add(site.id);
    for (const p of site.matches) {
      assert.match(p, /^https:\/\/[a-z0-9.-]+\.[a-z]+\/\*$/, p);
      assert.ok(!p.includes("*."), `no subdomain wildcards: ${p}`);
    }
  }
  for (const id of ["chatgpt", "claude", "gemini", "grok", "deepseek", "meta-ai"]) assert.ok(ids.has(id), id);
});

test("the four required attacks exist with coherent timing and unique keys", () => {
  assert.deepEqual(ATTACKS.map((a) => a.id).sort(), ["kick", "punch", "slap", "uppercut"]);
  assert.equal(new Set(ATTACKS.map((a) => a.key)).size, ATTACKS.length);
  for (const a of ATTACKS) {
    assert.ok(a.impactAt > 0 && a.impactAt < a.duration, a.id);
    for (const poses of [a.weaponPoses, a.actorPoses]) {
      assert.equal(poses[0]?.at, 0);
      assert.equal(poses.at(-1)?.at, a.duration, `${a.id} ends at its duration`);
      assert.ok(poses.some((p) => p.at === a.impactAt), `${a.id} has a pose on the impact frame`);
      for (let i = 1; i < poses.length; i++) assert.ok(poses[i]!.at >= poses[i - 1]!.at, `${a.id} poses are ordered`);
    }
    const last = a.actorPoses.at(-1)!;
    assert.equal((last.r ?? 0) % 360, 0, `${a.id} ends upright so there is no snap`);
    assert.ok(!last.x && !last.y, `${a.id} ends at rest`);
  }
});

test("quip picker never repeats back to back", () => {
  const picker = new QuipPicker(QUIPS, () => 0.5);
  let prev = "";
  for (let i = 0; i < 20; i++) {
    const q = picker.next();
    assert.ok(q.length > 0);
    assert.notEqual(q, prev);
    prev = q;
  }
});

test("Firefox manifest adds only the Gecko block and declares no data collection", () => {
  const chromium = buildManifest("1.2.3");
  const { browser_specific_settings: bss, ...rest } = buildFirefoxManifest("1.2.3") as Record<string, any>;
  assert.deepEqual(rest, chromium);
  assert.deepEqual(Object.keys(bss), ["gecko", "gecko_android"]);
  assert.match(bss.gecko.id, /^[\w.+-]+@[\w.-]+$/);
  assert.ok(Number.parseInt(bss.gecko.strict_min_version, 10) >= 127);
  assert.deepEqual(bss.gecko.data_collection_permissions, { required: ["none"] });
});

test("project links: homepage bumbo.dev, site and privacy policy on github.io, Firefox ID", async () => {
  const { HOMEPAGE_URL, PRIVACY_URL, SITE_URL, FIREFOX_ADDON_ID } = await import("../../scripts/manifest.ts");
  assert.equal(HOMEPAGE_URL, "https://bumbo.dev/");
  assert.equal(SITE_URL, "https://jbachorik.github.io/bumbo/");
  assert.equal(PRIVACY_URL, "https://jbachorik.github.io/bumbo/privacy/", "direct link, not via the redirect");
  assert.equal((buildManifest("1.2.3") as Record<string, unknown>).homepage_url, HOMEPAGE_URL);
  // MDN: an email-shaped ID of at most 80 characters.
  assert.equal(FIREFOX_ADDON_ID, "bumbo@bumbo.dev");
  assert.match(FIREFOX_ADDON_ID, /^[a-zA-Z0-9-._]*@[a-zA-Z0-9-._]+$/);
  assert.ok(FIREFOX_ADDON_ID.length <= 80);
  const { readFile } = await import("node:fs/promises");
  const amo = JSON.parse(await readFile(new URL("../../src/extension/amo-metadata.json", import.meta.url), "utf8"));
  assert.deepEqual(amo.homepage, { "en-US": HOMEPAGE_URL });
});
