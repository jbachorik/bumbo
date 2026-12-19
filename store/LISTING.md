# Store listing text

Copy-paste text for the Chrome Web Store Developer Dashboard and the
addons.mozilla.org (AMO) Developer Hub. What each field is, its limits and the
sources for them are in [`docs/PUBLISHING.md`](../docs/PUBLISHING.md).

The AMO summary, description, homepage, support URL, category, licence and
reviewer notes are also in
[`src/extension/amo-metadata.json`](../src/extension/amo-metadata.json), which
the release workflow sends with a listed submission. Keep the two in step;
`tests/unit/store.test.ts` checks the parts that can drift (summary, site list).

The site list below must match `src/extension/sites.ts`. If a site is added
there, update this file, the AMO description and the Chrome description.

## Both stores

**Name** (from the manifest, not editable in the dashboards):
`Bumbo: Beat a Bot`

**Summary / manifest description** (119 characters):

> A cartoon bot to comically clobber when an AI chat annoys you. Independent parody; not affiliated with any AI provider.

**Detailed description** (Chrome "Description"; AMO "Description"):

> When an AI chat answer makes you want to throw your laptop, throw a cartoon punch instead.
>
> Bumbo adds one small round button to the lower-right corner of a few AI chat websites. Click it (or press Ctrl+') and pick an attack, such as a punch, an uppercut, a smash with mistletoe or a kick from a reindeer in a Santa hat. Bumbo, an original cartoon robot, pops up over the page, takes the hit with a comic-book POW and a canned one-liner, and leaves by himself. The page stays visible and usable the whole time.
>
> Where it runs: chatgpt.com, claude.ai, gemini.google.com, grok.com, chat.deepseek.com, meta.ai and www.meta.ai. Nowhere else.
>
> Privacy: Bumbo reads no page content, makes no network requests and collects nothing. The only thing it stores is your keyboard-shortcut choice, on your device. Privacy policy: https://bumbo.dev/privacy/
>
> Independent parody product. Not affiliated with, endorsed by, or sponsored by any AI provider. Product names are used only to say where the overlay works and belong to their owners. Bumbo's lines are jokes bundled with the extension, not output from any AI.
>
> Open source (MIT): https://github.com/jbachorik/bumbo

The listing names the sites by **domain**, once each, in one sentence. It does
not repeat product names as keywords and uses no provider logos.

**Homepage:** https://bumbo.dev/
**Support:** https://github.com/jbachorik/bumbo/issues
**Privacy policy:** https://bumbo.dev/privacy/
**Language:** English

## Chrome Web Store only

**Category:** Just for Fun

**Images** (all in `store/`, regenerate with `npm run store-assets`):

| Field | File |
| --- | --- |
| Store icon (128x128) | `store/chrome/store-icon-128.png` |
| Screenshots (1280x800, up to 5) | `store/screenshots/1-launcher-1280x800.png` … `5-info-1280x800.png`, in that order |
| Small promo tile (440x280) | `store/chrome/small-promo-440x280.png` |
| Marquee promo tile (1400x560, optional) | `store/chrome/marquee-1400x560.png` |

**Privacy practices tab:**

*Single purpose description*

> Shows a cartoon robot that the user can comically hit, as stress relief, on a fixed list of AI chat websites. It adds one button to those pages and plays a short animation when the user picks an attack. It does nothing else.

*Permission justification: `storage`*

> Saves one setting on the user's device: the keyboard shortcut the user chose on the extension's info page (or that it is turned off). Uses storage.local only; nothing is synced or sent anywhere.

*Host permission justification* (the dashboard asks for this because the
content script matches specific hosts)

> The content script runs only on chatgpt.com, claude.ai, gemini.google.com, grok.com, chat.deepseek.com, meta.ai and www.meta.ai, which are the sites the extension is for. On those pages it adds its own button and animation layer inside a shadow root and listens for its own keyboard shortcut. It does not read or modify page content and makes no network requests. No other hosts are requested, and there are no host_permissions.

*Are you using remote code?* No, I am not using remote code.

> All code is in the package. The bundled content.js and info.js are built with esbuild from the TypeScript in the public repository (https://github.com/jbachorik/bumbo).

*Data usage:* tick **no** data categories. Bumbo does not collect or transmit
user data. (It stores a shortcut choice locally; it reads which key is
pressed on the supported sites only to recognise its shortcut and keeps
nothing.) Then tick the certification boxes (as remembered: no selling or transferring
data, no use for unrelated purposes, no use for creditworthiness or lending;
the exact wording was not verified, read it in the dashboard). They are true
for an extension that collects nothing.

**Distribution tab:** Free; all regions; visibility Public (or Unlisted or
Private for a first trial).

## AMO only

**Categories (Firefox):** Games & Entertainment (`games-entertainment`)
**License:** MIT
**This add-on has a privacy policy:** optional. AMO requires one only when
data is transmitted; Bumbo transmits nothing. If ticked, paste the text of
`src/site/privacy.html`.
**Notes for reviewers:** the `approval_notes` text in
`src/extension/amo-metadata.json`.
**Screenshots:** the same five files in `store/screenshots/`.
**Source code:** "Yes" (the bundled `content.js`/`info.js` are minified); upload
`git archive --format=zip --prefix=bumbo-<version>/ -o bumbo-source-<version>.zip v<version>`.
