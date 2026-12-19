# Publishing Bumbo on the Chrome Web Store and addons.mozilla.org

Everything the owner still has to do by hand to list Bumbo on the Chrome Web
Store (CWS) and on Firefox Add-ons (AMO), then how to release with the
existing workflow. Copy-paste listing text is in
[`store/LISTING.md`](../store/LISTING.md); images are in [`store/`](../store).

## How the claims here are sourced

Every store requirement below links its source. Read this first, because the
sources are not all equally fresh:

- **Mozilla (current).** extensionworkshop.com and the addons-server API docs
  could not be opened from the session that wrote this guide (the network
  blocked those hosts). They were read from their source repositories at a
  pinned commit instead: [mozilla/extension-workshop@ea3fd35][ew] and
  [mozilla/addons-server@f9154fb][as], both fetched on 2026-12-19. Each claim
  links the line it comes from, plus the live page.
- **Chrome (archived, 2023).** developer.chrome.com could not be opened
  either. Its source repository, [GoogleChrome/developer.chrome.com][cr], was
  **archived on 7 November 2023** ("we stopped merging new pull requests for
  updates to existing content", [README][cr-readme]). Claims marked
  **[CWS 2023]** come from that archive and may be out of date; the live page
  is linked next to each so you can re-check it.
- **Unverified.** Anything that could not be checked against either source
  is marked **(unverified)**.

Facts about this repository (file names, workflow names, sizes, test runs)
were checked directly in the repository.

---

## Part 1. Chrome Web Store

### 1.1 Register a developer account (one-time)

1. Sign in with the Google account that will own the item. Consider a
   dedicated account: the docs suggest "using a new email account just for
   publishing" because store notices go there
   ([register, L10–14][cws-register] **[CWS 2023]**; live:
   <https://developer.chrome.com/docs/webstore/register>).
2. Open the [Developer Dashboard](https://chrome.google.com/webstore/devconsole),
   accept the developer agreement and policies, and pay the **one-time
   registration fee** ([register, L10, L23][cws-register] **[CWS 2023]**).
   The amount is not stated on that page; it is commonly US$5 **(unverified)**.
3. Turn on **2-Step Verification** for the Google account. The API guide says
   developers "are required to enable 2-Step Verification for their Google
   account to publish or update an existing extension"
   ([using API, L120][cws-api] **[CWS 2023]**).
4. On the dashboard's **Account** page set the **Publisher name** (required)
   and add and **verify a contact email** (required). A physical address is
   required only for items that sell something, which Bumbo does not
   ([set up account, L24–31, L42][cws-account] **[CWS 2023]**; live:
   <https://developer.chrome.com/docs/webstore/set-up-account>).
5. **Trader / non-trader declaration (EU Digital Services Act).** Current
   dashboards ask whether you act as a trader; a trader's contact details are
   shown publicly on the listing. Not covered by the 2023 archive
   **(unverified)**; read the dashboard prompt and choose what applies to you.

### 1.2 First upload (manual; the API cannot do this step for us)

The workflow's upload script only updates an **existing** item
(`scripts/cws-upload.sh` header: "The API cannot create an item: the first
version has to be uploaded by hand"). Independently of that, the API guide
says that before a new item can be published "you have to fill out the Store
Listing and Privacy practices tabs in the Developer Dashboard"
([using API, L122][cws-api] **[CWS 2023]**). So the first version goes in by hand:

1. Build the zip from a clean checkout of the commit you will tag:
   `npm ci && npm run package` → `dist/release/bumbo-chromium-<version>.zip`.
   (Or download it from a GitHub release.)
2. Dashboard → **Add new item** → choose the zip → **Upload**
   ([publish, L17–18][cws-publish] **[CWS 2023]**; live:
   <https://developer.chrome.com/docs/webstore/publish>).
3. Note the new item's **ID** (shown in the dashboard) for
   `CWS_EXTENSION_ID` (§1.6).
4. Fill in the **Store listing**, **Privacy** and **Distribution** tabs
   ([publish, "Fill out information about your item"][cws-publish]
   **[CWS 2023]**), as below.

### 1.3 Store listing tab

Source for the fields: [cws-dashboard-listing][cws-listing] **[CWS 2023]**
(live: <https://developer.chrome.com/docs/webstore/cws-dashboard-listing>).

| Field | Requirement (source) | Bumbo |
| --- | --- | --- |
| Name | From the manifest; "maximum of 45 characters" ([name, L10][cws-name] **[CWS 2023]**; newer docs may allow more) | `Bumbo: Beat a Bot` (17) |
| Summary | The manifest `description`: plain text, "no more than 132 characters" ([description, L10][cws-desc] **[CWS 2023]**) | 119 characters; test-checked |
| Description | Free text; must comply with the keyword-spam policy ([listing, L23][cws-listing]) | [`store/LISTING.md`](../store/LISTING.md) |
| Category | One primary category ([listing, L23][cws-listing]); the list includes "Just for Fun: … games, interesting new tab backgrounds, quirky widgets, jokes" ([best practices, L98][cws-cats] **[CWS 2023]**) | Just for Fun |
| Language | Required ([listing, L23][cws-listing]) | English |
| Store icon | 128x128 PNG; artwork "should be 96x96" with 16 px transparent padding per side ([images, L25–31][cws-images] **[CWS 2023]**) | `store/chrome/store-icon-128.png` (badge at 96x96, 16 px padding) |
| Screenshots | "at least 1 … preferably the maximum allowed 5"; "1280x800 or 640x400 pixels", "square corners, no padding (full bleed)" ([images, L279–294][cws-images]) | five 1280x800 PNGs in `store/screenshots/` |
| Small promo tile | 440x280, "**(required)**" ([images, L202, L218][cws-images]) | `store/chrome/small-promo-440x280.png` |
| Marquee promo tile | 1400x560, optional ([images, L219][cws-images]; [listing, L35–39][cws-listing]) | `store/chrome/marquee-1400x560.png` |
| Homepage / support URL | Optional ([listing, "Additional fields"][cws-listing]) | <https://bumbo.dev/>, <https://github.com/jbachorik/bumbo/issues> |

About the manifest icons: the manifest has 16, 32, 48 and 128 px icons
(`scripts/manifest.ts`); the docs say "always provide a 128x128 icon" and
recommend 48 and 16 ([icons, L10–13][cws-icons] **[CWS 2023]**). The
manifest's `icon-128.png` fills almost the whole square (artwork bounds
x 12–115, y 0–125, measured), so the separate store icon above follows the
96x96-with-padding guidance instead; the manifest icons were left as they are
because they also draw the toolbar button.

About the screenshots: they show the **demo page** (a local mock chat page
with the same component the extension injects, header "Mock Assistant (demo
page)") and the extension's info screen, not a real AI site. That keeps third
parties' interfaces and branding out of the listing. Screenshots "should
demonstrate the actual user experience" ([images, L279][cws-images]); the
demo shows the real overlay, but a reviewer could still ask for a screenshot on
a supported site **(judgement, not a documented rule)**.

### 1.4 Privacy practices tab

Source: [cws-dashboard-privacy][cws-privacy] **[CWS 2023]** (live:
<https://developer.chrome.com/docs/webstore/cws-dashboard-privacy>). Text to
paste is in [`store/LISTING.md`](../store/LISTING.md#chrome-web-store-only).

- **Single purpose description** (L21): policy: "An extension must have a
  single purpose that is narrow and easy to understand"
  ([quality guidelines, L8][cws-single] **[CWS 2023]**).
- **Permission justification** for each manifest permission (L34): Bumbo has
  exactly one, `storage`. The dashboard also asks about the hosts in the
  content-script `matches` (seven hosts, `src/extension/sites.ts`; no
  `host_permissions`, no wildcards, enforced by `tests/unit/config.test.ts`).
  How the dashboard words the host question today **(unverified)**.
- **Remote code** (L56): answer "No, I am not using remote code." MV3 policy:
  "the full functionality of an extension must be easily discernible from its
  submitted code" ([MV3 requirements, L7][cws-mv3] **[CWS 2023]**). Bumbo ships
  all code in the package and makes no network requests.
- **Data usage** (L79): tick no data types and certify the limited-use
  statements. The disclosures "should be consistent with" your privacy policy.
- **Privacy policy URL** (L86): <https://bumbo.dev/privacy/> (the actual path
  the build writes: `PRIVACY_URL` in `scripts/manifest.ts`,
  `dist/site/privacy/index.html`). Whether the live site serves it was not
  checked from this session. The User Data FAQ says products that handle
  personal or sensitive data need a policy even when data stays local
  ([FAQ, L161–166][cws-faq] **[CWS 2023]**); Bumbo stores only a shortcut
  choice, but providing the URL costs nothing.

### 1.5 Distribution tab, submit, review

- Visibility: **Public**, **Unlisted** (installable by link) or **Private**
  (trusted testers) ([distribution, L22–26][cws-dist] **[CWS 2023]**). Unlisted
  or Private is a low-risk first trial.
- Click **Submit for review**. You can choose **deferred publishing** to
  publish by hand after approval ([publish, L48, L61][cws-publish]).
- Review time: "In early 2021, most submissions completed review in less than
  24 hours, with over 90% completed within three days"; contact support after
  three weeks ([review process, L36–41][cws-review] **[CWS 2023]**). Reviews
  take longer for "broad host permissions" such as `<all_urls>`
  ([L67–72][cws-review]); Bumbo's seven exact hosts are not broad.
  "Obfuscation is disallowed … Minification is allowed" ([L89][cws-review]);
  Bumbo's `content.js` is minified by esbuild, not obfuscated, and the source
  is public.

### 1.6 API credentials for the release workflow

Needed only for automatic uploads of later versions. Steps from
[using the API][cws-api] **[CWS 2023]** (live:
<https://developer.chrome.com/docs/webstore/using-api>):

1. In the [Google Cloud Console](https://console.cloud.google.com/), create a
   project and enable the **Chrome Web Store API** (L15–22).
2. Configure the **OAuth consent screen**: **External**, app name and the two
   emails, skip scopes, add your own address as a **test user** (L24–32).
3. **Credentials → Create credentials → OAuth client ID**, application type
   **Desktop App** (L42–47). This gives the client ID and secret.
4. Get a **refresh token** for the Google account that owns the item, with
   scope `https://www.googleapis.com/auth/chromewebstore` (L55–59). The
   archived guide uses the redirect `urn:ietf:wg:oauth:2.0:oob` (L59); Google
   has since retired that out-of-band flow, so use a loopback redirect
   (`http://127.0.0.1:<port>`) or the OAuth 2.0 Playground with your own
   client instead **(unverified: Google's OOB deprecation notice could not
   be opened from this session)**.
5. Keep the consent screen's publishing status in mind: Google documents that
   refresh tokens for an External app left in **Testing** expire after
   7 days **(unverified, from memory of Google's OAuth docs)**. If uploads
   start failing with `invalid_grant`, that is the likely cause; publish the
   consent screen app or mint a new token.
6. Find the **publisher ID** in the Developer Dashboard (Account page)
   **(unverified: location not in the 2023 archive, which predates the V2
   API the workflow uses)**.

The workflow expects exactly these names (from `.github/workflows/release.yml`,
step "Upload to the Chrome Web Store"):

| Kind | Name | Value |
| --- | --- | --- |
| Secret | `CWS_CLIENT_ID` | OAuth client ID (step 3) |
| Secret | `CWS_CLIENT_SECRET` | OAuth client secret (step 3) |
| Secret | `CWS_REFRESH_TOKEN` | Refresh token (step 4) |
| Variable | `CWS_PUBLISHER_ID` | Publisher ID (step 6) |
| Variable | `CWS_EXTENSION_ID` | Item ID (§1.2 step 3) |
| Variable | `CWS_PUBLISH` (optional) | `true` to submit each upload for review; otherwise it stays a draft |

Set them under GitHub → repository **Settings → Secrets and variables →
Actions** (Secrets tab and Variables tab). The step is skipped with a notice
until all five required values exist (`scripts/cws-upload.sh`). The V2
endpoints the script calls (`/upload/v2/publishers/…/items/…:upload`,
`:fetchStatus`, `:publish`) were not checked against Google's live reference
from this session **(unverified)**; they are tested only against a local
stand-in (`tests/unit/cws-upload.test.ts`).

---

## Part 2. Firefox Add-ons (addons.mozilla.org)

### 2.1 Developer account (one-time)

1. Log in to [addons.mozilla.org](https://addons.mozilla.org) with a Mozilla
   account, or register one ([submitting, L40–43][ew-submit]; live:
   <https://extensionworkshop.com/documentation/publish/submitting-an-add-on/>).
   No fee is mentioned anywhere in the submission or account docs; AMO
   is not known to charge one **(absence of a fee is inferred, not stated)**.
2. Read the [Add-on Policies][ew-policies-live] and the Firefox Add-on
   Distribution Agreement ([submitting, L30][ew-submit]); the Developer Hub
   asks you to accept the agreement before the first submission or API key
   **(the exact point at which it asks is unverified)**.
3. Set a **display name** on your AMO profile; it does not sync from the
   Mozilla account ([developer accounts, L30–36][ew-accounts]).
4. Do not use a disposable email address: AMO does "not accept submissions
   from accounts that use a disposable temporary email address"
   ([developer accounts, L52][ew-accounts]).
5. Two-factor authentication on the Mozilla account: AMO requires it for
   developer submissions **(unverified: not in the pages read)**.

### 2.2 API credentials

Generate them at <https://addons.mozilla.org/developers/addon/api/key/>
(link used by the README; the page needs a login and was not opened). web-ext
calls them the **API key ("JWT issuer")** and **API secret ("JWT secret")**
([web-ext reference, L623, L632][ew-webext]).

| Kind | Name | Value |
| --- | --- | --- |
| Secret | `AMO_JWT_ISSUER` | JWT issuer |
| Secret | `AMO_JWT_SECRET` | JWT secret |
| Variable | `AMO_CHANNEL` | `listed` for the public AMO listing; unset or `unlisted` for a signed self-distributed `.xpi` |

(Names from `.github/workflows/release.yml`, steps "Check whether to sign on
AMO", "Sign the Firefox build on AMO (unlisted)" and "Submit the Firefox
build to AMO (listed)".)

### 2.3 First listed submission: API or web UI

Unlike CWS, AMO's first listed version **can** be created by the workflow:
`web-ext sign` version 8 and higher supports "Initial submission and updates
for extensions listed on AMO or self-distributed (unlisted)"
([signing overview, L81][ew-signing]), and "Metadata is required for the first
version of an extension listed on AMO", with `categories`, `summary` and the
version's `license` mandatory ([web-ext reference, L698–702][ew-webext]). The
workflow pins `web-ext@10` and passes `--amo-metadata
src/extension/amo-metadata.json`, which has all three.

Choose one route:

- **A. Workflow (recommended):** set `AMO_CHANNEL=listed` and the two secrets,
  then tag a release (Part 3). The first run registers the add-on ID
  `bumbo@bumbo.dev` to your account; this cannot be undone (README, "Firefox
  signing").
- **B. Web UI:** Developer Hub → **Submit a New Add-on** → **On this site**,
  upload `bumbo-firefox-<version>.zip`, answer **Yes** to the source-code
  question and upload the source zip, then fill in the Describe page
  ([submitting, L50–107][ew-submit]). After that, later versions can come from
  the workflow. If you do this, the tag's version must not be re-submitted by
  the workflow (AMO refuses a version number it has seen; README).

Listing screenshots and the icon cannot be sent through `amo-metadata.json`
(the add-on create API takes no image fields: [addons API, Create][as-create]),
so after the first listed submission add the screenshots by hand on the
add-on's **Edit Product Page** (§2.5).

### 2.4 Manifest requirements for new add-ons (checked)

| Requirement (source) | Bumbo |
| --- | --- |
| "From November 3, 2025, all new extensions must adopt the Firefox built-in data collection consent system" ([data consent, L29][ew-consent]; live: <https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/>) | `data_collection_permissions: { required: ["none"] }` in `browser_specific_settings.gecko` |
| No data: "specifying the `none` required permission" ([data consent, L221–232][ew-consent]) | as above |
| Supported from Firefox 140 desktop / 142 Android ([data consent, L27][ew-consent]); policy 6.2.1 applies to add-ons "only compatible with Firefox 140 or later" ([policies, L224][ew-policies]) | `strict_min_version` 140.0 (gecko), 142.0 (gecko_android) |
| MV3 needs an add-on ID (comment in `scripts/manifest.ts`; source not re-checked here) | `bumbo@bumbo.dev` |
| Lint | `npm run lint:firefox` and the release workflow run `addons-linter@10` |

All of the above is asserted by `tests/unit/config.test.ts` and
`tests/unit/store.test.ts`.

### 2.5 Listing fields

| Field | Requirement (source) | Bumbo |
| --- | --- | --- |
| Name | From the manifest | `Bumbo: Beat a Bot` |
| Summary | "limited to 250 characters" ([listing guide, L100][ew-listing]); `summary = NoURLsField(max_length=250)` ([addons-server model, L488][as-model]) | 119 characters, same as the manifest description; test-checked |
| Description | Free text, "can contain some Markdown" ([addons API, Create][as-create]) | `description` in `amo-metadata.json` |
| Categories | Up to 2 ([submitting, L99][ew-submit]); slug `games-entertainment` exists ([categories, L48][as-cats]). The server reads only the `firefox` key of a categories object ("we removed the Android ones", [fields.py, L44–48][as-fields]) | `{"firefox": ["games-entertainment"]}` |
| License | Slug `MIT` is valid ([licenses, L35][as-lic]) | `MIT` |
| Homepage, support | Optional translated fields ([addons API, Create][as-create]) | <https://bumbo.dev/>, <https://github.com/jbachorik/bumbo/issues> |
| Privacy policy | Required "if any data is being transmitted from the user's device" ([submitting, L103][ew-submit]) | Not required (nothing is transmitted); optional |
| Screenshots | No practical count limit; "capture images that are 1280x800px … For other image sizes, we recommend using the 1.6:1 ratio" ([listing guide, L116–118][ew-listing]; live: <https://extensionworkshop.com/documentation/develop/create-an-appealing-listing/>) | the same five 1280x800 PNGs |
| Icon | Taken from the manifest; AMO renders 32, 64 and 128 px (`ADDON_ICON_SIZES = (32, 64, 128)`, [constants, L250][as-icons]) | manifest has 32 and 128 px |

### 2.6 Source code submission

Policy 3.1: "Add-ons may contain transpiled, minified or otherwise
machine-generated code, but Mozilla needs to review a copy of the source code
… The author must provide this information … along with instructions on how
to reproduce the build" ([policies, L123–125][ew-policies]). Include the
lockfile ([source code submission, L72][ew-source]). Reviewers diff their
build against yours, and default to Ubuntu 24.04, **ARM64**, **Node 24.14**
unless told otherwise in the README ([L101–110][ew-source]).

What the repo does: both AMO steps of the release workflow upload
`git archive` of the tagged commit (contains `README.md` with build steps and
`package-lock.json`). `approval_notes` in `amo-metadata.json` gives the build
commands and environment. Checked for this guide: building with Node 24.24
and Node 22.23 on x86_64 produced byte-identical `dist/firefox` files. An
ARM64 build was **not** checked.

### 2.7 Review

"All add-ons undergo automated validation before they are signed. It can take
up to 24 hours … or longer if your submission is selected for manual review",
and "All add-ons are subject to a manual code review at any time after
submission" ([signing overview, L135–137][ew-signing]; live:
<https://extensionworkshop.com/documentation/publish/signing-and-distribution-overview/>).

---

## Part 3. Policies that matter for this extension

| Topic | Chrome Web Store | AMO | Bumbo |
| --- | --- | --- | --- |
| Third-party names (ChatGPT, Claude, …) | "Don't pretend to be someone else, and don't represent that your product is authorized by, endorsed by, or produced by another company" ([impersonation & IP, L7][cws-ip] **[CWS 2023]**); "Don't infringe on … trademark" (L15) | Mozilla's own trademarks only: "\<Add-on name\> for Firefox" ([policies, L87][ew-policies]); third-party marks are not addressed in the pages read | Names are plain text, used once each to say where it runs, with a "not affiliated / not endorsed" line in the manifest description, listing text, info screen and release notes. No provider logos or artwork (`ASSETS.md`). |
| Keyword spam | Listing must comply with the "Keyword spam" policy ([listing, L23][cws-listing]); the policy text itself was not in the archived pages read **(unverified)** | — | Sites listed by domain, once, in one sentence |
| Single purpose / no surprises | [quality guidelines, L8][cws-single] | "Users should be able to easily discern the functionality … based on the listing" ([policies, L51][ew-policies]) | One feature on seven sites |
| Minimum permissions | "Request access to the narrowest permissions necessary" ([permissions, L7][cws-perms] **[CWS 2023]**) | "Add-ons must only request those permissions that are necessary" ([policies, L151][ew-policies]) | `storage` only; no `host_permissions`; test-enforced |
| Remote code | MV3: logic must be in the package ([MV3 requirements, L7][cws-mv3]) | "must be self-contained and not load remote code for execution" ([policies, L152][ew-policies]) | None; no network requests |
| Data | Disclose and certify ([privacy tab, L79][cws-privacy]) | "Transmitting … ancillary information … is prohibited" ([policies, L207][ew-policies]); manifest declares `none` | Nothing collected or sent |

**Name check (open question, not legal advice).** "Bumbo" is also the name of
an existing consumer brand (baby floor seats) **(unverified; from general
knowledge)**. Different goods, but worth a trademark search in your markets
before investing in the listing.

---

## Part 4. Releasing after the stores are set up

1. Bump the version and tag: `npm version patch` (or `minor`), then
   `git push --follow-tags`. The tag `v<version>` must equal `package.json`'s
   `version` or the workflow stops early (`release.yml`, "Check that the tag
   matches package.json").
2. `.github/workflows/release.yml` runs typecheck, unit and browser tests,
   lints the Firefox build and archive, zips both builds and publishes a
   GitHub release. Then, depending on configuration:
   - AMO `unlisted`: signs and attaches `bumbo-firefox-<version>-signed.xpi`.
   - AMO `listed`: submits for the public listing with
     `amo-metadata.json` and returns without waiting for review.
   - CWS: uploads the zip as a draft; submits it for review only if
     `CWS_PUBLISH` is `true`.
3. Each store refuses a version number it already has, so a re-run for the
   same tag fails at the store steps (the GitHub release is already out).
   Bump the version instead.
4. You can also start the workflow by hand for an existing tag (Actions →
   Release → Run workflow → tag).

---

## Part 5. Checklist for the owner

**Chrome Web Store**

- [ ] Register at the Developer Dashboard, pay the one-time fee, enable 2-Step Verification.
- [ ] Account page: publisher name, verified contact email; answer the trader question.
- [ ] Trademark search for "Bumbo" (optional but advised).
- [ ] Upload `bumbo-chromium-<version>.zip` by hand (Add new item); note the item ID.
- [ ] Store listing: description, category Just for Fun, language English, store icon, 5 screenshots, small promo tile (required), marquee (optional), homepage and support URLs (all in `store/`).
- [ ] Privacy tab: single purpose, `storage` and host justifications, remote code "No", no data types, certifications, privacy policy URL `https://bumbo.dev/privacy/` (confirm it loads first).
- [ ] Distribution: free, all regions, visibility; submit for review.
- [ ] Google Cloud: project, Chrome Web Store API, consent screen, Desktop OAuth client, refresh token.
- [ ] GitHub: secrets `CWS_CLIENT_ID`, `CWS_CLIENT_SECRET`, `CWS_REFRESH_TOKEN`; variables `CWS_PUBLISHER_ID`, `CWS_EXTENSION_ID`, optionally `CWS_PUBLISH=true`.

**AMO**

- [ ] Log in to AMO with a Mozilla account (non-disposable email), set a display name, accept the distribution agreement.
- [ ] Generate API credentials; GitHub secrets `AMO_JWT_ISSUER`, `AMO_JWT_SECRET`; variable `AMO_CHANNEL=listed`.
- [ ] Release (Part 4), or submit the first version by hand (§2.3 B).
- [ ] After the first listed version: add the 5 screenshots on Edit Product Page; check the summary, description, category and support links.

## Open items (not fixed in the repository)

1. **Firefox has never been run.** The README's status table says the Firefox
   build is "Not loaded or run in Firefox". Load `dist/firefox` in Firefox 140+
   (`about:debugging`) and try each supported site before the first listed
   submission; AMO reviewers will.
2. **Screenshots and listing text predate the fifth attack** being added on
   another branch. After it merges, run `npm run store-assets` and commit the
   new images. The listing text avoids naming the full attack list, but the
   info-screen screenshot shows "four attack icons" until regenerated.
3. **Privacy-policy URL.** The task brief named `https://bumbo.dev/privacy.html`;
   the build actually publishes `https://bumbo.dev/privacy/`, and that is what
   the listing text uses. Confirm the live URL loads before submitting.
4. **Chrome facts are from a 2023 archive.** Re-check the pages marked
   **[CWS 2023]** (live links given) when filling in the dashboard, especially
   the name limit, fee, trader declaration and API V2 publisher ID.
5. The **(unverified)** items above.

[ew]: https://github.com/mozilla/extension-workshop/tree/ea3fd355f2e5efe454ea7a9b55213758864c44f4
[as]: https://github.com/mozilla/addons-server/tree/f9154fb819fda20540b1157fbc93ea5f825fb245
[cr]: https://github.com/GoogleChrome/developer.chrome.com/tree/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7
[cr-readme]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/README.md
[cws-register]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/register/index.md#L10-L28
[cws-account]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/set-up-account/index.md#L24-L45
[cws-api]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/using_webstore_api/index.md#L15-L123
[cws-publish]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/publish/index.md#L10-L70
[cws-listing]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/cws-dashboard-listing/index.md#L19-L40
[cws-images]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/images/index.md#L25-L294
[cws-privacy]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/cws-dashboard-privacy/index.md#L14-L90
[cws-dist]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/cws-dashboard-distribution/index.md#L20-L30
[cws-review]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/review-process/index.md#L34-L92
[cws-cats]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/best_practices/index.md#L67-L119
[cws-name]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/extensions/mv3/manifest/name/index.md#L10
[cws-desc]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/extensions/mv3/manifest/description/index.md#L10
[cws-icons]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/extensions/mv3/manifest/icons/index.md#L10-L13
[cws-single]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/program-policies/quality-guidelines/index.md#L8
[cws-perms]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/program-policies/permissions/index.md#L7
[cws-ip]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/program-policies/impersonation-and-intellectual-property/index.md#L7-L15
[cws-mv3]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/program-policies/mv3-requirements/index.md#L7
[cws-faq]: https://github.com/GoogleChrome/developer.chrome.com/blob/51dd7dd5d510ed85d86f5a91cb8fde50b62351c7/site/en/docs/webstore/program-policies/user-data-faq/index.md#L161-L166
[ew-submit]: https://github.com/mozilla/extension-workshop/blob/ea3fd355f2e5efe454ea7a9b55213758864c44f4/src/content/documentation/publish/submitting-an-add-on.md#L30-L107
[ew-policies]: https://github.com/mozilla/extension-workshop/blob/ea3fd355f2e5efe454ea7a9b55213758864c44f4/src/content/documentation/publish/add-on-policies.md
[ew-policies-live]: https://extensionworkshop.com/documentation/publish/add-on-policies/
[ew-accounts]: https://github.com/mozilla/extension-workshop/blob/ea3fd355f2e5efe454ea7a9b55213758864c44f4/src/content/documentation/publish/developer-accounts.md#L30-L52
[ew-webext]: https://github.com/mozilla/extension-workshop/blob/ea3fd355f2e5efe454ea7a9b55213758864c44f4/src/content/documentation/develop/web-ext-command-reference.md#L620-L720
[ew-signing]: https://github.com/mozilla/extension-workshop/blob/ea3fd355f2e5efe454ea7a9b55213758864c44f4/src/content/documentation/publish/signing-and-distribution-overview.md#L78-L137
[ew-consent]: https://github.com/mozilla/extension-workshop/blob/ea3fd355f2e5efe454ea7a9b55213758864c44f4/src/content/documentation/develop/firefox-builtin-data-consent.md#L27-L232
[ew-source]: https://github.com/mozilla/extension-workshop/blob/ea3fd355f2e5efe454ea7a9b55213758864c44f4/src/content/documentation/publish/source-code-submission.md#L57-L110
[ew-listing]: https://github.com/mozilla/extension-workshop/blob/ea3fd355f2e5efe454ea7a9b55213758864c44f4/src/content/documentation/publish/create-an-appealing-listing.md#L98-L120
[as-create]: https://github.com/mozilla/addons-server/blob/f9154fb819fda20540b1157fbc93ea5f825fb245/docs/topics/api/addons.rst#L350-L385
[as-cats]: https://github.com/mozilla/addons-server/blob/f9154fb819fda20540b1157fbc93ea5f825fb245/docs/topics/api/categories.rst#L48
[as-lic]: https://github.com/mozilla/addons-server/blob/f9154fb819fda20540b1157fbc93ea5f825fb245/docs/topics/api/licenses.rst#L35
[as-fields]: https://github.com/mozilla/addons-server/blob/f9154fb819fda20540b1157fbc93ea5f825fb245/src/olympia/addons/fields.py#L43-L51
[as-model]: https://github.com/mozilla/addons-server/blob/f9154fb819fda20540b1157fbc93ea5f825fb245/src/olympia/addons/models.py#L488
[as-icons]: https://github.com/mozilla/addons-server/blob/f9154fb819fda20540b1157fbc93ea5f825fb245/src/olympia/constants/base.py#L250
