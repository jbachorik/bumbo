import { allMatchPatterns } from "../src/extension/sites.ts";

/**
 * Builds the Chromium MV3 manifest from the site configuration.
 *
 * No `permissions`, no `host_permissions`, no background worker, no
 * web-accessible resources: the only capability is the content script on the
 * listed hosts.
 */
export function buildManifest(version: string): Record<string, unknown> {
  return {
    manifest_version: 3,
    name: "Bumbo: Beat a Bot",
    short_name: "Bumbo",
    version,
    description:
      "A cartoon bot to comically clobber when an AI chat annoys you. Independent parody; not affiliated with any AI provider.",
    icons: { "16": "icons/icon-16.png", "32": "icons/icon-32.png", "48": "icons/icon-48.png", "128": "icons/icon-128.png" },
    action: { default_title: "Bumbo: info", default_popup: "info.html" },
    options_ui: { page: "info.html", open_in_tab: true },
    content_scripts: [
      {
        matches: allMatchPatterns(),
        js: ["content.js"],
        run_at: "document_idle",
        all_frames: false,
      },
    ],
  };
}
