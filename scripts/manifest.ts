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

/**
 * Add-on ID for Firefox. AMO requires one for Manifest V3 and it cannot be
 * changed after the first signed upload, so settle it before submitting.
 */
export const FIREFOX_ADDON_ID = "bumbo@jbachorik.github.io";

/**
 * Minimum versions. Two things set the floor:
 *  - Firefox 127 is the first release that shows content-script hosts in the
 *    install prompt for Manifest V3. Before it they were not granted on
 *    install, so the script would not run until the user enabled each site.
 *  - `data_collection_permissions` is understood from Firefox 140 on desktop
 *    and 142 on Android (per Mozilla's addons-linter).
 */
export const FIREFOX_MIN_VERSION = "140.0";
export const FIREFOX_ANDROID_MIN_VERSION = "142.0";

/**
 * The Firefox manifest: the Chromium one plus the Gecko block. Nothing else
 * differs, because the extension has no background script and calls no
 * extension APIs.
 */
export function buildFirefoxManifest(version: string): Record<string, unknown> {
  return {
    ...buildManifest(version),
    browser_specific_settings: {
      gecko: {
        id: FIREFOX_ADDON_ID,
        strict_min_version: FIREFOX_MIN_VERSION,
        // Required by AMO for new extensions; Bumbo collects and sends nothing.
        data_collection_permissions: { required: ["none"] },
      },
      gecko_android: { strict_min_version: FIREFOX_ANDROID_MIN_VERSION },
    },
  };
}
