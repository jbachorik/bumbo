# Bumbo: beat a bot

A small entertainment overlay for AI chat websites. When an assistant gives you
a frustrating answer, click the Bumbo button (or press Ctrl+'), clobber an
original cartoon robot with a punch, kick, slap, uppercut, reindeer kick or mistletoe smash, and carry on with
your conversation: the robot leaves by itself when the hit is over.

Bumbo is an independent parody product. It is **not affiliated with, endorsed
by, or sponsored by any AI provider**. It is not a chatbot, not a game, and it
never reads or changes what an assistant says.

## What is in this repository

| Part | Status |
| --- | --- |
| Chromium Manifest V3 extension (`dist/extension`) | Implemented; tested in headless Chromium against local mock pages served on the real hostnames. **Not tested on the live sites** (see [Compatibility](#compatibility)). |
| Firefox build (`dist/firefox`) | Manifest implemented; passes Mozilla's `addons-linter` with 0 errors and 0 warnings. **Not loaded or run in Firefox** (no Firefox binary was available). |
| Mobile-browser demo (`dist/demo`) | Implemented and tested with touch emulation at phone sizes. It is a local mock chat page. It does **not** inject anything into native mobile AI apps. |
| Native mobile integration | Investigated only: [docs/MOBILE_FEASIBILITY.md](docs/MOBILE_FEASIBILITY.md). Nothing native was built or tested. |

## Build and run

Quick start, on macOS, Linux or WSL:

```sh
./quickstart.sh            # install, build, print load instructions, serve the demo
./quickstart.sh --no-demo  # install and build only
```

It checks the Node.js version, installs dependencies if they are missing or
older than the lockfile (without downloading a test browser), builds, and
prints where the two extension builds are and how to load them. The same
steps by hand:

Requires Node.js 22.18 or newer (the scripts and tests are TypeScript run by
Node's built-in type stripping) and npm.

```sh
npm install
npm run build        # writes dist/extension, dist/firefox and dist/demo
npm run lint:firefox # builds, then runs Mozilla's addons-linter on dist/firefox
npm run demo         # builds, then serves the demo on http://localhost:5173/
npm test             # typecheck + unit tests + browser tests
```

`npm run demo` binds all interfaces and prints the LAN address, so a phone on
the same network can open the demo in its browser. Set `PORT` to change the
port. The browser tests need Playwright's Chromium (`npx playwright install
chromium` if it is not already present).

### Continuous integration

`.github/workflows/ci.yml` runs on every pull request and on pushes to `main`:
typecheck, unit tests, the Firefox manifest lint, the quick start script, and
the browser tests in Playwright's Chromium. A green run uploads
the zipped extensions as the `bumbo-dist` artifact. The browser
tests never contact the real AI sites, in CI or locally.

### Packaging and releases

Step-by-step store setup (accounts, credentials, listing, review) and the
list of manual steps are in [`docs/PUBLISHING.md`](docs/PUBLISHING.md); listing
text and images are in [`store/`](store/).

```sh
npm run package   # build, then write dist/release/
```

This writes `bumbo-chromium-<version>.zip`, `bumbo-firefox-<version>.zip` and
`SHA256SUMS`. Each archive has `manifest.json` at its root. Needs the `zip`
command.

`.github/workflows/release.yml` publishes a GitHub release with those three
files when a tag `v<version>` is pushed. The tag must equal `version` in
`package.json`, or the run fails before building. It runs the same checks as
CI first.

```sh
npm version patch          # bumps package.json and creates the tag
git push --follow-tags
```

#### Firefox signing (optional)

Release Firefox only installs add-ons signed by addons.mozilla.org (AMO). The
release workflow signs the Firefox build when two repository secrets exist:

| Secret | Value |
| --- | --- |
| `AMO_JWT_ISSUER` | "JWT issuer" from <https://addons.mozilla.org/developers/addon/api/key/> |
| `AMO_JWT_SECRET` | "JWT secret" from the same page |

Without them the step is skipped with a notice and only the unsigned zip is
published. With both set, the repository variable `AMO_CHANNEL` picks what
happens:

| `AMO_CHANNEL` | What the workflow does | Result |
| --- | --- | --- |
| unset or `unlisted` | `web-ext sign --channel unlisted`, waits up to 20 minutes | `bumbo-firefox-<version>-signed.xpi` attached to the release, for self-distribution. Nothing appears on the public AMO site. |
| `listed` | `web-ext sign --channel listed --amo-metadata src/extension/amo-metadata.json --approval-timeout 0`, after the GitHub release is published | The version is submitted for the public AMO listing and the step returns. Users get it from AMO once review passes. No signed file is attached to the release. |

Any other value fails the run before anything is submitted. Both channels
upload the tagged commit as readable source, because `content.js` is bundled
and minified.

`src/extension/amo-metadata.json` holds the listing data sent with a listed
submission: summary, homepage (`https://bumbo.dev/`), category
(`games-entertainment`), licence (`MIT`) and build notes for reviewers. web-ext requires this file for the first listed
version
([web-ext command reference](https://extensionworkshop.com/documentation/develop/web-ext-command-reference/)).
Review it before the first listed release.

Things to know before the first signed release:

- **It submits to Mozilla.** The first run registers the add-on ID
  (`FIREFOX_ADDON_ID` in `scripts/manifest.ts`) to the AMO account that owns
  the credentials. That cannot be undone or renamed.
- **Listed means public.** A listed submission goes to Mozilla's review and,
  once approved, is installable by anyone from addons.mozilla.org.
- **One submission per version.** AMO refuses a version number it has already
  seen. On the unlisted channel a re-run for the same tag reuses the signed
  file already attached to the release. On the listed channel there is no such
  file, so a re-run fails at the AMO step; the GitHub release is already
  published by then and the Chrome Web Store step still runs.
- **Untested.** No AMO credentials were available, so neither channel has ever
  run. The options used are those listed by `web-ext sign --help` (web-ext
  10.10), and web-ext's source confirms that an approval timeout of 0 skips
  the wait. The metadata field names and the `games-entertainment` and `MIT`
  values follow the AMO add-on API as used in public examples; they were not
  checked against a live submission.

#### Chrome Web Store upload (optional)

The last step of the release workflow runs `scripts/cws-upload.sh`, which
uploads `bumbo-chromium-<version>.zip` with the Chrome Web Store API V2
([Use the Chrome Web Store API](https://developer.chrome.com/docs/webstore/using-api),
[V2 announcement](https://developer.chrome.com/blog/cws-api-v2)). It is
skipped with a notice unless all of these are configured:

| Kind | Name | Value |
| --- | --- | --- |
| Secret | `CWS_CLIENT_ID`, `CWS_CLIENT_SECRET` | OAuth client in a Google Cloud project with the Chrome Web Store API enabled |
| Secret | `CWS_REFRESH_TOKEN` | Refresh token for the publisher account, with scope `https://www.googleapis.com/auth/chromewebstore`. `scripts/cws-auth.sh` gets it and stores all three secrets; setup in [docs/PUBLISHING.md](docs/PUBLISHING.md) §1.6 |
| Variable | `CWS_PUBLISHER_ID` | Publisher ID from the Developer Dashboard |
| Variable | `CWS_EXTENSION_ID` | The item's ID |
| Variable | `CWS_PUBLISH` (optional) | `true` to also submit the upload for review |

Things to know:

- **Draft by default.** The package is uploaded and nothing else. It reaches
  users only after it is submitted for review, in the dashboard or by setting
  `CWS_PUBLISH` to `true`.
- **The item must already exist.** The API cannot create items; upload the
  first version by hand in the Developer Dashboard.
- **The version must increase.** The store rejects a version it already has,
  so re-running the workflow for the same tag fails at this step. It runs
  after the GitHub release is published, so the release itself is unaffected.
- **Untested against Google.** No store credentials were available. The
  script is tested against a local stand-in server
  (`tests/unit/cws-upload.test.ts`), which checks its request sequence and
  error handling. Its endpoint paths, the response fields it reads
  (`uploadState`, `lastAsyncUploadState`) and the upload state names were
  checked against Google's V2 API reference on 2026-12-19 (links in
  [`docs/PUBLISHING.md`](docs/PUBLISHING.md#16-api-credentials-for-the-release-workflow)).

### Load the unpacked extension

1. Run `npm run build`.
2. Open `chrome://extensions` in Chrome, Edge, Brave or another Chromium browser.
3. Turn on **Developer mode**.
4. Click **Load unpacked** and choose the `dist/extension` directory.
5. Open one of the supported sites. A small round button appears near the
   lower right. Click it. The toolbar icon opens the info screen with the
   independent-product disclaimer.

## How it behaves

- **Launcher.** A 44 px round button, fixed near the lower-right corner,
  semi-transparent until hovered or focused. A small label under it shows the
  current shortcut (`Ctrl+'` by default), so the shortcut can be discovered
  without opening the info page. The label is hidden while the menu is open,
  when the shortcut is turned off, and on touch-only devices (`hover: none`
  and `pointer: coarse`); it ignores clicks. Nothing else exists on the page
  until you use it.
- **Radial menu.** Clicking the launcher fans out six 44 px attack icons on a
  100 px arc around it (above and to the left). Each icon's label ("Kick · 2")
  appears on hover or keyboard focus. Clicking the launcher again, clicking
  anywhere outside, or `Esc` folds the menu; the outside click still reaches
  the page. Picking an attack hides the menu at once, with no closing
  transition; to attack again, open it again (or press `1`–`6`, see below).
- **Animation layer.** An attack plays on a full-viewport layer with a
  transparent background and `pointer-events: none`, so the chat stays visible
  and clickable and you can keep typing while the robot is hit. About 1.2 s
  after the last attack finishes, the robot fades out (240 ms) and the layer's
  DOM is removed. There is nothing to close.
- **Random side.** Each attack picks a side at random (50/50): the robot and
  the weapon are mirrored left-right as one group, so a punch or slap comes
  from the left or the right, the kick from the other side, and the uppercut
  swings the other way. The impact burst moves with it; its text and the
  speech bubble are not mirrored.
- **Keyboard.** While focus is on the launcher or an icon: `1` punch, `2`
  kick, `3` slap, `4` uppercut, `5` reindeer kick, `6` mistletoe smash, arrow keys / `Home` / `End` move between
  icons, `Enter` fires the focused one. Picking folds the menu and moves focus
  to the launcher, so `1`–`6` keep working for the next hit. Those keys are
  not passed to the page. `Esc` stops everything:
  menu, animation and layer.
- **Shortcut.** `Ctrl+'` (Control, also on a Mac) opens the menu from anywhere
  on the page without moving the focus, and arms it for 1.2 s:
  - a digit `1`–`6` in that window fires that attack and is not typed into the
    page;
  - no key in that window fires a random attack;
  - any other key cancels without an attack and is passed to the page as usual.

  `Ctrl+'` was chosen because neither Chromium nor Firefox binds it: Chromium's
  [accelerator_table.cc](https://github.com/chromium/chromium/blob/main/chrome/browser/ui/accelerator_table.cc)
  and [accelerators_cocoa.mm](https://github.com/chromium/chromium/blob/main/chrome/browser/ui/cocoa/accelerators_cocoa.mm)
  have no entry for `VKEY_OEM_7`, and Firefox's
  [browserSets.ftl](https://github.com/mozilla-firefox/firefox/blob/main/browser/locales/en-US/browser/browserSets.ftl)
  binds no apostrophe key. Option+letter types characters on macOS and
  Ctrl+letter is used for text editing, so those were ruled out. The chat
  sites' own shortcuts were **not** checked.
- **Changing the shortcut.** The extension's info page (toolbar popup and
  options page) has a *Keyboard shortcut* section: **Change** records the
  next key combination you press, **Turn off** disables it, **Reset** goes
  back to `Ctrl+'`. A combination must include Ctrl, Alt (Option) or Cmd, so
  it can never type into the chat; it is matched by physical key
  (`KeyboardEvent.code`). Bumbo cannot know whether the browser or a site
  already uses a combination, and the page says so. The setting is saved in
  `storage.local` and open chat tabs switch to it at once. While a shortcut is
  set there is one `keydown` listener on the page's window, which reads only
  the key code and modifier flags; turned off, there is none.
- **Reindeer kick (`5`).** A cartoon reindeer with a red nose, a Santa
  hat and a red scarf with a jingle bell trots in, bucks with a hind leg ("JINGLE!"), and the robot shrinks
  away into the sky before dropping back from the top and splatting. The
  reindeer is original art (`src/engine/art.ts`) and is deliberately not a
  named character.
- **Mistletoe smash (`6`).** A bunch of mistletoe on a red ribbon swings
  down onto the robot's head ("SMOOCH!"), presses it flat as a pancake, then
  lifts away and the robot springs back up. Original art in
  `src/engine/art.ts`.
- **Reduced motion.** With `prefers-reduced-motion: reduce`, attacks play as a
  short static pose: the weapon and the impact burst fade in at the point of
  contact and the face changes. There is no travel, spin, shake or idle bob.
- **Reactions.** The speech-bubble lines are a fixed list in
  `src/engine/reactions.ts`. A caption under the robot reads: "No AIs were
  harmed. Bumbo is a cartoon stunt double; its lines are canned jokes, not
  real AI output."

### Attacks triggered during another attack

The policy is "land every hit, then cancel into the next", implemented in
`src/engine/sequencer.ts`:

| When the new input arrives | What happens |
| --- | --- |
| Nothing is playing | The attack starts immediately. |
| Before the current attack's impact (anticipation) | The input is buffered. The buffer holds one attack; a newer input replaces it. The current hit lands, and 90 ms later the buffered attack starts. |
| After the impact (recoil or recovery) | The current attack is interrupted and the new one starts immediately. |

So mashing produces a steady chain of impacts with a combo counter, at most
one attack is ever pending, and nothing keeps playing for long after you stop.

## Project structure

```
src/engine/            reusable, browser-agnostic component (no extension APIs)
  art.ts               original SVG artwork: character, weapons, burst, badge
  attacks.ts           attack definitions: labels, keys, timing, keyframes
  sequencer.ts         queue/interrupt policy and combo counter (no DOM)
  reactions.ts         canned one-liners
  stage.ts             character + animation engine (Web Animations API)
  companion.ts         launcher, radial menu, animation layer, input, cleanup
  shortcut.ts          shortcut model: default, matching, labels, recorder, stored-value parsing
  styles.ts            all CSS, applied inside a shadow root
  dom.ts               createElement helpers (no innerHTML)
src/extension/
  sites.ts             supported-site configuration (single source of truth)
  content.ts           content script: mounts the companion, re-attaches it
  settings.ts          the stored shortcut setting (storage.local read/write/watch)
  info.template.html   info/settings screen with the disclaimer
  info.ts              info page script: shortcut recorder, turn off, reset
  amo-metadata.json    listing data for a listed AMO submission (not shipped)
src/demo/              mock chat page that mounts the same companion
src/site/              website: landing page, privacy policy (built to dist/site with the demo)
.github/workflows/     ci.yml (checks on every PR), release.yml (zips on a version tag)
quickstart.sh          install + build + serve the demo, in one command
scripts/
  build.ts             esbuild bundling; generates manifest.json and info.html
  manifest.ts          manifest built from sites.ts
  serve.ts             static server for the demo
  package.sh           zips the built extensions into dist/release
  cws-upload.sh        uploads the Chromium zip to the Chrome Web Store
  cws-auth.sh          one-time: gets a CWS refresh token, stores the CWS_* secrets
  make-icons.ts        renders the PNG icons from the in-code artwork
tests/unit/            sequencer policy, manifest, site config, attack data
tests/e2e/             Playwright: demo page and the loaded extension
docs/MOBILE_FEASIBILITY.md
ASSETS.md              asset sources and licences
```

To add or change a supported site, edit `src/extension/sites.ts` and rebuild.
The manifest's match patterns and the info screen's list are generated from it.

### Load the Firefox build (untested)

1. Run `npm run build`.
2. Open `about:debugging#/runtime/this-firefox` in Firefox 140 or newer.
3. Click **Load Temporary Add-on** and choose `dist/firefox/manifest.json`.

This build has not been run in Firefox; see [Compatibility](#compatibility).

### Other browsers

The content script and the info page use no `chrome.*` or `browser.*` API and
there is no background script, so the browsers differ only in the manifest.

**Firefox.** `dist/firefox` holds the same files as `dist/extension` with a
manifest that adds `browser_specific_settings` (`scripts/manifest.ts`):

- `gecko.id`: AMO requires an ID for Manifest V3
  ([Extension Workshop](https://extensionworkshop.com/documentation/develop/extensions-and-the-add-on-id/)).
  The value is `FIREFOX_ADDON_ID`, `bumbo@bumbo.dev`. Any email-shaped string
  is valid; it does not have to be an address you own
  ([MDN](https://developer.mozilla.org/docs/Mozilla/Add-ons/WebExtensions/manifest.json/browser_specific_settings)).
  Firefox uses it to deliver updates and to tie stored data to the add-on, so
  keep it unchanged once a version has been signed.
- `gecko.data_collection_permissions: { required: ["none"] }`: required for
  new extensions since 2025-11-03
  ([Mozilla Add-ons blog](https://blog.mozilla.org/addons/2025/10/23/data-collection-consent-changes-for-new-firefox-extensions/),
  [Extension Workshop](https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/)).
- `strict_min_version` 140 (desktop) and 142 (Android): the versions from
  which the linter reports that key as supported. This is also above Firefox
  127, the first release that shows Manifest V3 content-script hosts in the
  install prompt
  ([MDN host_permissions](https://developer.mozilla.org/docs/Mozilla/Add-ons/WebExtensions/manifest.json/host_permissions)).
  Before 127 the script would not run until the user enabled each site.

**Safari** would need a containing app built with Xcode. Not implemented.

## Website

`npm run build` also writes `dist/site`: a landing page, the privacy policy
at `privacy/` and the playable demo at `demo/`. GitHub Pages serves it at
**https://bumbo.dev/** (`SITE_URL` in `scripts/manifest.ts`), published from
the `gh_pages` branch (Settings → Pages → *Deploy from a branch*, `gh_pages`,
`/ (root)`, custom domain `bumbo.dev`, *Enforce HTTPS*). GitHub redirects
https://jbachorik.github.io/bumbo/ there. All links are relative.

The workflow `.github/workflows/pages.yml` runs on every push to `main`: it
builds the site and commits `dist/site` to `gh_pages` as a normal commit (no
force push). The build writes `.nojekyll`, so the files are served as they
are, and `CNAME` with the custom domain. When publishing from a branch, GitHub
stores the custom domain in that file
([GitHub docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages)),
and the workflow replaces the branch's contents, so without it every push
would drop the domain.

The workflow leaves `.github/` on `gh_pages` alone: the token a workflow gets
has no `workflows` permission
([available permissions](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#permissions)),
so GitHub refuses a push from it that changes or deletes workflow files.

**bumbo.dev** is also the homepage in the manifest and the AMO listing
(`HOMEPAGE_URL`). Its DNS at the registrar points at GitHub Pages: `A` records
for `@` and a `CNAME` from `www` to `jbachorik.github.io`
([GitHub docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)).
A registrar URL redirect does not work unless it is served over HTTPS with a
valid certificate: `.dev` is on the browsers' HSTS preload list as a whole
top-level domain
([Chromium's list](https://github.com/chromium/chromium/blob/main/net/http/transport_security_state_static.json):
`{ "name": "dev", … "mode": "force-https", "include_subdomains": true }`), so
browsers only ever request `https://bumbo.dev`.

The privacy policy URL goes into each store's dashboard by hand: the Chrome
Web Store's *Privacy* tab and AMO's *Privacy Policy* field (AMO takes the
policy text, not a URL; its API sets it through a separate endpoint, not the
listing metadata that web-ext sends).

## Permissions and privacy

The generated manifest's only permission is `storage`, used for one value:
the keyboard-shortcut setting. It has no `host_permissions`, no background
service worker and no web-accessible resources. Its other capability is one
content script on the hosts in `sites.ts`, top frame only.

`storage` adds no install warning in either browser. Chromium's warning
rules
([chrome_permission_message_rules.cc](https://github.com/chromium/chromium/blob/main/chrome/common/extensions/permissions/chrome_permission_message_rules.cc))
have no rule for `APIPermissionID::kStorage`. Firefox's permission prompt
strings
([extensionPermissions.ftl](https://github.com/mozilla-firefox/firefox/blob/main/toolkit/locales/en-US/toolkit/global/extensionPermissions.ftl))
have no `webext-perms-description-storage` entry. Chrome
documents that content-script `matches` are what grant that host access
([content scripts](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts)).

The content script:

- does not read page text. Its only observation of the page is a
  `MutationObserver` on the direct child lists of `<html>` and `<body>`
  (no subtree, no text), used to put the launcher back if the page removes it;
- makes no network requests, and the bundle contains no `fetch`,
  `XMLHttpRequest`, `WebSocket`, web storage or cookie access (asserted by a
  test);
- uses exactly one extension API: it reads the shortcut setting from
  `storage.local` and listens for changes to it (also asserted by a test, from
  the built bundle). Only the info page writes that value;
- stores nothing else. `storage.local` stays on the device, is not synced,
  and is removed with the extension.

## Compatibility

"Implemented" means the code targets it. "Verified" means it was actually
exercised, and says how.

| Target | Implemented | Verified | Notes |
| --- | --- | --- | --- |
| Chromium desktop, MV3 extension | Yes | Yes, Playwright Chromium 1.63 (headless), extension loaded unpacked | Not run by hand in branded Chrome or Edge. |
| ChatGPT, `chatgpt.com` | Yes | **Mock only** | See below. |
| Claude, `claude.ai` | Yes | **Mock only** | |
| Gemini, `gemini.google.com` | Yes | **Mock only** | |
| Grok, `grok.com` | Yes | **Mock only** | Grok inside `x.com` is not covered, on purpose: it would put the launcher on all of X. |
| DeepSeek, `chat.deepseek.com` | Yes | **Mock only** | |
| Meta AI, `www.meta.ai`, `meta.ai` | Yes | **Mock only** | |
| Mobile browser demo (touch, 320 to 375 px wide, landscape) | Yes | Yes, Chromium touch/mobile emulation | Not run on a physical phone. |
| Firefox desktop, 140+ | Manifest only | **Lint only** (`addons-linter` 10.18: 0 errors, 0 warnings) | Never loaded in Firefox. Shadow DOM, constructable stylesheets and the Web Animations API behave per spec there as far as known, but that is an expectation, not a result. |
| Firefox for Android, 142+ | Manifest only | **Lint only** | Same build; never run. |
| Safari (macOS or iOS) | No | No | Needs Xcode and a containing app. |
| Android native overlay app | No | No | No Android SDK, emulator or device was available. |
| iOS native apps | No | No | No public API for it; see the feasibility document. |

**Mock only.** The environment this was built in blocks all six services at
the network level, so none of the live sites could be opened. The browser
tests instead load the real built extension and answer requests for each
real hostname with a local mock chat page that has hostile page CSS, a strict
Content-Security-Policy (`style-src 'self'`, no inline) and Trusted Types
enforcement. That verifies manifest matching, injection, style isolation,
behaviour under CSP, and that the page stays usable. It does **not** verify
anything about the live sites' actual markup, scripts, layout or headers.
Before publishing, load the unpacked extension and check each site by hand.

**Domains.** The hostnames come from each provider's own pages; they could not
be re-checked live from here.
[ChatGPT](https://help.openai.com/en/articles/12677804-what-is-chatgpt-faq),
[Claude](https://support.claude.com/en/articles/8114491-what-is-claude),
[Gemini](https://support.google.com/gemini/answer/13275745),
[Grok](https://x.ai/legal/faq),
[DeepSeek](https://cdn.deepseek.com/policies/en-US/cookies-policy.html)
(its cookie policy names `chat.deepseek.com`; no official "go to" help page was
found),
[Meta AI](https://www.meta.com/help/artificial-intelligence/943942350800511/).
Only the Claude pages were read in full; the others were confirmed from search
extracts of the official page. Whether `meta.ai` redirects to `www.meta.ai` is
unconfirmed, so both are matched.

## Test report

Run on 2026-12-18 with Node 22.23, Playwright 1.63, headless Chromium.

| Check | Result |
| --- | --- |
| `npm run typecheck` (strict TypeScript) | Pass |
| `npm run build` (extension, demo and website) | Pass |
| Unit tests (25): homepage `https://bumbo.dev/` in the manifest and AMO listing, site and privacy policy on bumbo.dev, Firefox ID; shortcut matching is exact on modifiers, labels per platform, the recorder waits through modifiers and refuses combinations without Ctrl/Alt/Cmd, malformed stored values fall back to the default; the Chrome Web Store upload script against a local stand-in server; Firefox manifest differs from Chromium's only by the Gecko block; sequencer policy with a fake clock, combo counter, manifest asks only for `storage`, site patterns are narrow, attack data is coherent | 25 pass |
| `npm run lint:firefox` (Mozilla `addons-linter` 10.18 on `dist/firefox`) | 0 errors, 0 warnings, 0 notices |
| Browser tests on the demo (16): idle state with the shortcut label under the launcher (hidden while the menu is open, ignores clicks); attacks come from both sides at random (mirrored rig, weapon on the matching side); radial geometry (100 px ring, 44 px icons, no overlap, hover label); the menu is hidden on the same frame an attack starts; each attack plays on a transparent click-through layer, goes through scared, hit, dizzy, sorry, then removes itself; the page can be clicked and typed into mid-animation; uppercut and reindeer kick send it off the top of the screen and the kick off the side, and it comes back; 40 rapid hits (12 reopen-and-click, 28 key presses); keyboard menu navigation and `Esc`; `Ctrl+'` then a digit, then nothing (random attack after ~1.2 s), then another key (cancel), `Esc`, and `Cmd+'` (ignored); outside click folds the menu and still reaches the page; 25 cycles with no leftover DOM, animations or listeners; reduced motion; three phone viewports with 44 px tap targets, no overflow, no shortcut label and typing mid-animation; no extra requests | 16 pass |
| Browser tests on the loaded extension (12): info page in the extension records a new shortcut (`Esc` cancels, a key without Ctrl/Alt/Cmd is refused), turns it off and resets it, and an open chat tab follows (including the label under the launcher) each change at once while a newly opened tab reads the stored value; seven mocked hostnames (menu opens, attack plays, key `2` chains a kick without reaching the page, page typable mid-animation, layer removes itself); survives `<body>` replacement; absent on five non-configured hosts including look-alikes; no requests of its own, and the content bundle's only extension API use is reading and watching the setting; disclaimer present | 12 pass |
| Browser tests on the website (5): `CNAME` (bumbo.dev) and `.nojekyll` present; every page and relative link resolves with only same-origin requests, both at the site root and under a `/bumbo/` project path; canonical URLs and the disclaimer, site list and privacy statements are present; the demo plays from the site on a 320 px phone with no horizontal overflow | 5 pass |
| Visual inspection of rendered frames at 1280x800, 375x667 and 667x375 | Done; burst placement was adjusted as a result |

Known limitations:

- No live-site verification (above). The likeliest real-world issues are the
  launcher overlapping a site's own button, and sites that handle key events
  in ways the mock does not.
- The launcher position is fixed and cannot be moved or hidden per site.
- No sound.
- Mouse, keyboard and touch were driven by automation, not by hand, and not on
  physical touch hardware.
- Screen-reader output (the dialog label and the live region) was not checked
  with a real screen reader.
- Product names in the listing are descriptive use; get a legal review of the
  store listing before publishing.

## Licence

MIT, see [LICENSE](LICENSE). Asset and dependency licences: [ASSETS.md](ASSETS.md).
