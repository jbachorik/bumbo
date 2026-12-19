# Publishing Bumbo on the Chrome Web Store and addons.mozilla.org

Everything the owner still has to do by hand to list Bumbo on the Chrome Web
Store (CWS) and on Firefox Add-ons (AMO), then how to release with the
existing workflow. Copy-paste listing text is in
[`store/LISTING.md`](../store/LISTING.md); images are in [`store/`](../store).

## How the claims here are sourced

Every store requirement below links the official page it comes from. All
pages were read on **2026-12-19**:

- **Chrome:** the live pages on developer.chrome.com and
  developers.google.com. Each claim quotes or paraphrases the page and links it.
- **Mozilla:** the live pages on extensionworkshop.com, and the
  [addons-server](https://mozilla.github.io/addons-server/) API docs and
  source. Line-level links point to the source repositories at the commit
  read: [mozilla/extension-workshop@ea3fd35][ew] and
  [mozilla/addons-server@f9154fb][as]. Spot checks against the live pages
  matched.
- **Unverified.** A claim no official page confirmed is marked
  **(unverified)**.

Store pages change. Re-read the linked page when a dashboard does not match
this guide.

Facts about this repository (file names, workflow names, sizes, test runs)
were checked directly in the repository.

---

## Part 1. Chrome Web Store

### 1.1 Register a developer account (one-time)

1. Sign in with the Google account that will own the item. The docs suggest
   "using a new email account just for publishing your Chrome Web Store
   items" because store notices go there ([register][cws-register]).
2. Open the [Developer Dashboard](https://chrome.google.com/webstore/devconsole),
   accept the developer agreement and policies, and pay the **one-time
   registration fee** ([register][cws-register]). The page does not state
   the amount; it is commonly US$5 **(unverified)**.
3. Turn on **2-step verification** for the Google account: "Developers are
   required to enable 2-step verification for their Google Account to
   publish or update an existing extension" ([using the API][cws-api]).
4. On the dashboard's **Account** page set the **Publisher name** (required)
   and add and **verify a contact email** (required). Error messages call
   this page "Settings". Until the email
   is verified, submitting any item fails with "You must verify the
   publisher's contact email before you can publish any item". A physical address is
   needed only for "items that offer functionality to purchase items,
   additional features, or subscriptions", which Bumbo does not
   ([set up account][cws-account]).
5. **Declare trader or non-trader status (EU).** Developers must
   "identify themselves as either traders or non-traders and verify their
   status". For traders, the store collects "legal name, contact details, and
   possibly other relevant identification documents", and "the verified
   information of traders is available to users"
   ([trader disclosure][cws-trader]). A hobby project published by an
   individual is usually non-trader, but the declaration is yours to make.

### 1.2 First upload (manual)

The API cannot do this step: "The API can not create new items. Upload the
first version of your extension in the Developer Dashboard and fill out the
Store listing and Privacy tabs. After that, you can upload and publish new
versions with the API" ([using the API][cws-api]).

1. Use the zip from a GitHub release, so the store gets the same CI-built
   file as the release: `gh release download v<version> --pattern
   'bumbo-chromium-*.zip' --pattern SHA256SUMS`, then check it with
   `grep chromium SHA256SUMS | shasum -a 256 -c -`. This is how 0.1.1 was
   uploaded: release first, then the manual upload, and the API takes over
   from the next version. (A local `npm ci && npm run package` also works.)
2. Dashboard → **Add new item** → choose the zip → **Upload**
   ([publish][cws-publish]).
3. Note the new item's **ID** for `CWS_EXTENSION_ID`, and the **publisher
   ID** for `CWS_PUBLISHER_ID` (§1.6). Both are in the dashboard's address
   bar while you edit the item:
   `…/devconsole/<publisher ID>/<item ID>/edit`.

The dashboard cannot be automated: Chrome refuses to let extensions (browser
automation included) read or click on Chrome Web Store pages ("The extensions
gallery cannot be scripted"). Every dashboard step here is done by hand.
4. Fill in the **Store listing**, **Privacy** and **Distribution** tabs
   ([publish][cws-publish]), as below.

### 1.3 Store listing tab

| Field | Requirement (source) | Bumbo |
| --- | --- | --- |
| Name | From the manifest; "maximum of 75 characters" ([manifest name][cws-name]) | `Bumbo: Beat a Bot` (17); test-checked |
| Summary | The manifest `description`: plain text, "no more than 132 characters" ([manifest description][cws-desc]) | 119 characters; test-checked |
| Description | Free text; "ensure it complies with the Keyword spam policy" ([listing][cws-listing]) | [`store/LISTING.md`](../store/LISTING.md) |
| Category | "The primary category under which your item should be listed" ([listing][cws-listing]); categories include Entertainment, Games and Just for Fun ([best practices][cws-cats]) | Just for Fun |
| Language | Required ([listing][cws-listing]) | English |
| Store icon | "A 128x128 px … store icon" (required); artwork "should be 96x96 (for square icons); an additional 16 pixels per side should be transparent padding" ([listing][cws-listing], [images][cws-images]) | `store/chrome/store-icon-128.png` (badge at 96x96, 16 px padding) |
| Screenshots | Required: "At least one 1280x800 px or 640x400 px screenshot, up to 5 total"; "Square corners, no padding (full bleed)" ([listing][cws-listing], [images][cws-images]) | five 1280x800 PNGs in `store/screenshots/` |
| Small promo tile | 440x280, **optional**, but "Extensions that don't have a small promotional image will be shown after extensions that do" ([listing][cws-listing], [images][cws-images]) | `store/chrome/small-promo-440x280.png` |
| Marquee promo tile | 1400x560, optional ([listing][cws-listing]) | `store/chrome/marquee-1400x560.png` |
| Homepage / support URL | Optional ([listing][cws-listing]) | <https://bumbo.dev/>, <https://github.com/jbachorik/bumbo/issues> |

**Verified homepage (Official URL).** To show `https://bumbo.dev/` as a
verified site, the publishing Google account must own `bumbo.dev` in
[Google Search Console](https://search.google.com/search-console). This was
done on 2026-12-19 with a **Domain** property verified by DNS:

1. Search Console → Add property → **Domain** → `bumbo.dev`. It offers a TXT
   record (`google-site-verification=…` on `@`) or a CNAME record (a random
   host pointing at `gv-….dv.googlehosted.com`). Either one is enough.
2. Namecheap → Domain List → bumbo.dev → **Advanced DNS** → Host Records →
   **Add New Record**, fill it in, then press the row's ✓. The new row can
   end up under the list's collapsed "Show more" part, so expand it to see
   the record.
3. Check that the record is published before you press Verify:
   `dig +short TXT bumbo.dev @dns1.registrar-servers.com` (or `CNAME
   <host>.bumbo.dev`). Compare the zone serial
   (`dig +short SOA bumbo.dev @dns1.registrar-servers.com`, third field)
   with the time you saved the record. If the serial is older than your
   change, Namecheap has not republished the zone.
4. Search Console → **Verify**. Keep both DNS records: Google checks again
   from time to time and drops the verification if they disappear.

What happened the first time: the records were saved at about 14:37 UTC, but
Namecheap kept serving the 10:45 UTC zone (serial `1797677117`) for about four
hours. Switching from TXT to CNAME changed nothing. Namecheap support then
republished the zone (serial `1797695706`), and verification passed at once.
If the serial does not move within about 30 minutes, contact Namecheap
support rather than retrying. Email forwarding was not the cause: its
locked SPF TXT record on `@` and the custom TXT record are both served now.

About the manifest icons: the manifest has 16, 32, 48 and 128 px icons
(`scripts/manifest.ts`). The docs say "You should always provide a 128x128
icon" and that extensions should also provide 48x48 and 16x16 icons
([manifest icons][cws-icons]). The manifest's `icon-128.png` fills almost the
whole square (artwork bounds x 12–115, y 0–125, measured). The separate store
icon above follows the 96x96-with-padding guidance instead. The manifest icons
were left as they are because they also draw the toolbar button.

About the promo tiles: the images guide's rules of thumb say "Avoid text"
([images][cws-images]). The tiles therefore show only the character, with no
wording.

About the screenshots: they show the **demo page** and the extension's info
screen, not a real AI site. The demo page is a local mock chat page with the
same component the extension injects, under the header "Mock Assistant
(demo page)". This keeps third parties' interfaces and branding out of the
listing. Screenshots "should demonstrate the actual user experience"
([images][cws-images]). The demo shows the real overlay, but a reviewer could
still ask for a screenshot on a supported site **(judgement, not a documented
rule)**.

### 1.4 Privacy practices tab

Source: [privacy fields][cws-privacy]. Text to paste is in
[`store/LISTING.md`](../store/LISTING.md#chrome-web-store-only).

- **Single purpose description.** The policy: "An extension must have a
  single purpose that is narrow and easy to understand"
  ([quality guidelines][cws-single]).
- **Permission justification**: "a field for you to state the justification
  for each permission". Bumbo has exactly one, `storage`. The content-script
  `matches` list seven exact hosts (`src/extension/sites.ts`; no
  `host_permissions`, no wildcards; enforced by `tests/unit/config.test.ts`).
  The dashboard does treat these content-script hosts as host permissions:
  it shows a host-permission review warning for them (§1.5). If it asks for
  a host justification, paste the text from LISTING.md.
- **Remote code**: if asked, answer "No, I am not using remote code". Under
  MV3 "the full functionality of an extension must be easily discernible
  from its submitted code" ([MV3 requirements][cws-mv3]). Bumbo ships all its
  code in the package and makes no network requests. On 2026-12-19 the
  dashboard did **not** show this question for Bumbo, an MV3 item, so there
  was nothing to answer.
- **Data usage**: tick no data types, then certify the limited-use
  statements.
- **Privacy policy URL**: <https://bumbo.dev/privacy/>. This is the path the
  build writes (`PRIVACY_URL` in `scripts/manifest.ts`); it loaded on
  2026-12-19 with the title "Bumbo: privacy policy". The User Data FAQ says
  products that handle personal or sensitive data need a policy even when the
  data stays local ([user data FAQ][cws-faq]). Bumbo stores only a shortcut
  choice, but providing the URL costs nothing.

### 1.5 Distribution tab, submit, review

- Visibility: **Public**, **Unlisted** (installable by link) or **Private**
  (trusted testers) ([distribution][cws-dist]). Unlisted or Private is a
  low-risk first trial.
- Click **Submit for review**. You can defer publishing and publish by hand
  after approval ([publish][cws-publish]).
- Review time: "For most extensions, review is completed within a few days,
  but it can take up to a few weeks". Contact developer support if review is
  pending "for more than three weeks" ([review process][cws-review]).
- Reviews take longer for "broad host permissions or sensitive execution
  permissions" ([review process][cws-review]). Bumbo's seven exact hosts are
  not broad, but the dashboard still shows this warning for them: "Due to
  the Host Permission, your extension may require an in-depth review which
  will delay publishing." As the wording says, it predicts a longer review;
  it does not reject the item. Narrowing the hosts would break the
  extension, so accept the slower first review.
- **Publishing is blocked until the publisher contact email is set and
  verified.** The dashboard says: "You must provide a contact email before
  you can publish any item. Enter the publisher's contact email on the
  Settings page." It then asks you to verify that email. The "Settings page"
  is the dashboard's account page (§1.1 step 4), listed as **Account** in
  the sidebar **(unverified: the dashboard could not be inspected)**. Set the
  email, click Verify, and open the link Google sends.
- "Obfuscation is disallowed … Minification is allowed"
  ([review process][cws-review]). Bumbo's `content.js` is minified by esbuild,
  not obfuscated, and the source is public.

### 1.6 API credentials for the release workflow

Needed only for automatic uploads of later versions. This is the setup
used on 2026-12-19 for the `bumbo-publishing` project. Google's guide
([using the API][cws-api]) uses a "Web application" client and the OAuth
Playground instead. That also works, but it needs an extra redirect URI and
a manual copy of the refresh token.

1. In the [Google Cloud Console](https://console.cloud.google.com/), create a
   project (no billing needed; we used `bumbo-publishing`) and enable the
   **Chrome Web Store API** (APIs & Services → Library).
2. **Google Auth Platform → Overview → Get started** (the OAuth consent
   screen): app name (we used "bumbo publisher"), user support email,
   audience **External**, developer contact email, and accept the Google API
   Services User Data Policy. Add no scopes and **no logo**: a logo triggers
   Google's app verification.
3. **Branding:** application home page `https://bumbo.dev/`, privacy policy
   `https://bumbo.dev/privacy/`, authorized domain `bumbo.dev`. **Publish
   app** on the Audience page stays greyed out until these are filled in.
4. **Audience → Publish app → Confirm.** The status changes from "Testing"
   to **In production**. "A Google Cloud Platform project with an OAuth
   consent screen configured for an external user type and a publishing
   status of 'Testing' is issued a refresh token expiring in 7 days"
   ([Google OAuth 2.0][g-oauth]), and the `chromewebstore` scope is not
   exempt, so without this step uploads fail with `invalid_grant` after a
   week. The confirmation dialog says verification is needed only for a
   logo, more than 10 domains, or sensitive or restricted scopes. With none
   of those, the app went to production without review.
5. **Clients → Create client:** type **Desktop app** (we named it "bumbo
   release"). The dialog then shows the client ID and secret; keep it open
   for the next step. Google notes that new client settings can take "5
   minutes to a few hours" to apply.
6. Run `scripts/cws-auth.sh` (needs `gh` logged in with access to the
   repository's secrets). It asks for the client ID and secret, opens Google
   sign-in for the `chromewebstore` scope, exchanges the code for a refresh
   token, and stores `CWS_CLIENT_ID`, `CWS_CLIENT_SECRET` and
   `CWS_REFRESH_TOKEN` as repository secrets. Nothing is echoed or saved.
   - Sign in as the account that owns the store item.
   - Google warns that the app is unverified, because it is your own,
     unreviewed client: **Advanced → continue**.
   - Google then redirects to `http://localhost:8818`, where nothing
     listens, so the browser shows "can't connect to localhost". Copy the
     `code=` value from the address bar. Desktop clients accept any
     loopback port, so no redirect URI has to be registered.
7. **Publisher and item IDs:** read them from the dashboard URL
   (`…/devconsole/<publisher ID>/<item ID>/edit`), or see "Publisher >
   Settings" ([using the API][cws-api]). Then:
   `gh variable set CWS_PUBLISHER_ID --body <publisher ID>` and
   `gh variable set CWS_EXTENSION_ID --body <item ID>`.

The old out-of-band copy-the-code flow (`urn:ietf:wg:oauth:2.0:oob`) seen in
older guides is deprecated: "new OAuth usage blocked" from February 28, 2022
([OOB migration][g-oob]). The V2 API "also accepts service accounts"
([using the API][cws-api]), an alternative to a refresh token that the
workflow does not implement. V1 was to be supported "until 15th October 2026"
([V2 announcement][cws-v2]). The workflow already uses V2.

The workflow expects exactly these names (from `.github/workflows/release.yml`,
step "Upload to the Chrome Web Store"):

| Kind | Name | Value |
| --- | --- | --- |
| Secret | `CWS_CLIENT_ID` | OAuth client ID (step 5, stored by `scripts/cws-auth.sh`) |
| Secret | `CWS_CLIENT_SECRET` | OAuth client secret (step 5, stored by `scripts/cws-auth.sh`) |
| Secret | `CWS_REFRESH_TOKEN` | Refresh token (step 6, stored by `scripts/cws-auth.sh`) |
| Variable | `CWS_PUBLISHER_ID` | Publisher ID (step 7) |
| Variable | `CWS_EXTENSION_ID` | Item ID (§1.2 step 3, step 7) |
| Variable | `CWS_PUBLISH` (optional) | `true` to submit each upload for review; otherwise it stays a draft |

Set them under GitHub → repository **Settings → Secrets and variables →
Actions** (Secrets tab and Variables tab). The step is skipped with a notice
until all five required values exist (`scripts/cws-upload.sh`).

Checked against Google's V2 reference:
- The endpoints `scripts/cws-upload.sh` calls (`upload/v2/publishers/…/items/…:upload`,
  `v2/…:fetchStatus`, `v2/…:publish`) match [using the API][cws-api] and the
  [V2 announcement][cws-v2].
- The response fields it reads (`uploadState`, and `lastAsyncUploadState` in
  `fetchStatus`) match the reference ([media.upload][cws-ref-upload],
  [fetchStatus][cws-ref-status]).
- The states it handles (`SUCCEEDED`, `IN_PROGRESS`, `FAILED`, `NOT_FOUND`)
  match [UploadState][cws-ref-state]. The reference also writes
  "UPLOAD_IN_PROGRESS" in one sentence, and the script matches `*IN_PROGRESS*`,
  so either spelling works.

The script has still never run against Google itself. It is tested only
against a local stand-in (`tests/unit/cws-upload.test.ts`).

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
(link used by the README; the page answers automated requests with a browser challenge, so its contents are **unverified**). web-ext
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
| Third-party names (ChatGPT, Claude, …) | "Don't pretend to be someone else, and don't represent that your product is authorized by, endorsed by, or produced by another company"; "Don't infringe on … trademark" ([impersonation & IP][cws-ip]) | Mozilla's own trademarks only: "\<Add-on name\> for Firefox" ([policies, L87][ew-policies]); third-party marks are not addressed in the pages read | Names are plain text, used once each to say where it runs, with a "not affiliated / not endorsed" line in the manifest description, listing text, info screen and release notes. No provider logos or artwork (`ASSETS.md`). |
| Keyword spam | "We don't allow extensions with irrelevant or excessive metadata"; examples include "Lists of sites/brands/keywords without substantial added value" and "Unnatural repetition of the same keyword more than 5 times" ([program policies][cws-policies]) | — | Each site appears once, by domain, in one sentence that says where the overlay works. That list is the only place the names appear, so it carries information. Keep it that way. |
| Single purpose / no surprises | [quality guidelines][cws-single] | "Users should be able to easily discern the functionality … based on the listing" ([policies, L51][ew-policies]) | One feature on seven sites |
| Minimum permissions | "Request access to the narrowest permissions necessary" ([permissions][cws-perms]) | "Add-ons must only request those permissions that are necessary" ([policies, L151][ew-policies]) | `storage` only; no `host_permissions`; test-enforced |
| Remote code | MV3: logic must be in the package ([MV3 requirements][cws-mv3]) | "must be self-contained and not load remote code for execution" ([policies, L152][ew-policies]) | None; no network requests |
| Data | Disclose and certify ([privacy fields][cws-privacy]) | "Transmitting … ancillary information … is prohibited" ([policies, L207][ew-policies]); manifest declares `none` | Nothing collected or sent |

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
- [ ] Account page: publisher name, verified contact email; declare trader or non-trader status.
- [ ] Trademark search for "Bumbo" (optional but advised).
- [ ] Upload `bumbo-chromium-<version>.zip` by hand (Add new item); note the item ID.
- [ ] Store listing: description, category Just for Fun, language English, store icon, 5 screenshots, small and marquee promo tiles (optional but recommended), homepage and support URLs (all in `store/`).
- [ ] Privacy tab: single purpose, `storage` justification (and host text if asked), remote code "No", no data types, certifications, privacy policy URL `https://bumbo.dev/privacy/`.
- [ ] Distribution: free, all regions, visibility; submit for review.
- [ ] Account page: contact email set **and verified** (publishing is blocked until it is).
- [ ] Search Console: verify `bumbo.dev` (Domain property, DNS record on Namecheap) to use it as the verified homepage (§1.3).
- [ ] Google Cloud: project, Chrome Web Store API, consent screen with home page, privacy policy and authorized domain, set to **In production**; **Desktop app** OAuth client (§1.6).
- [ ] Run `scripts/cws-auth.sh` (stores secrets `CWS_CLIENT_ID`, `CWS_CLIENT_SECRET`, `CWS_REFRESH_TOKEN`); set variables `CWS_PUBLISHER_ID`, `CWS_EXTENSION_ID`, optionally `CWS_PUBLISH=true`.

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
2. **Privacy-policy URL.** The task brief named `https://bumbo.dev/privacy.html`;
   the build actually publishes `https://bumbo.dev/privacy/` (it loaded on
   2026-12-19), and that is what the listing text uses.
3. **OAuth consent screen status.** Done on 2026-12-19: the
   `bumbo-publishing` consent screen is "In production" (§1.6 step 4). The
   automatic CWS upload has still never run; the first tagged release after
   0.1.1 is its first real test.
4. The **(unverified)** items above.

[cws-register]: https://developer.chrome.com/docs/webstore/register
[cws-account]: https://developer.chrome.com/docs/webstore/set-up-account
[cws-trader]: https://developer.chrome.com/docs/webstore/program-policies/trader-disclosure
[cws-api]: https://developer.chrome.com/docs/webstore/using-api
[cws-v2]: https://developer.chrome.com/blog/cws-api-v2
[cws-ref-upload]: https://developer.chrome.com/docs/webstore/api/reference/rest/v2/media/upload
[cws-ref-status]: https://developer.chrome.com/docs/webstore/api/reference/rest/v2/publishers.items/fetchStatus
[cws-ref-state]: https://developer.chrome.com/docs/webstore/api/reference/rest/v2/UploadState
[cws-publish]: https://developer.chrome.com/docs/webstore/publish
[cws-listing]: https://developer.chrome.com/docs/webstore/cws-dashboard-listing
[cws-images]: https://developer.chrome.com/docs/webstore/images
[cws-privacy]: https://developer.chrome.com/docs/webstore/cws-dashboard-privacy
[cws-dist]: https://developer.chrome.com/docs/webstore/cws-dashboard-distribution
[cws-review]: https://developer.chrome.com/docs/webstore/review-process
[cws-cats]: https://developer.chrome.com/docs/webstore/best_practices
[cws-name]: https://developer.chrome.com/docs/extensions/reference/manifest/name
[cws-desc]: https://developer.chrome.com/docs/extensions/reference/manifest/description
[cws-icons]: https://developer.chrome.com/docs/extensions/reference/manifest/icons
[cws-policies]: https://developer.chrome.com/docs/webstore/program-policies/policies
[cws-single]: https://developer.chrome.com/docs/webstore/program-policies/quality-guidelines
[cws-perms]: https://developer.chrome.com/docs/webstore/program-policies/permissions
[cws-ip]: https://developer.chrome.com/docs/webstore/program-policies/impersonation-and-intellectual-property
[cws-mv3]: https://developer.chrome.com/docs/webstore/program-policies/mv3-requirements
[cws-faq]: https://developer.chrome.com/docs/webstore/program-policies/user-data-faq
[g-oauth]: https://developers.google.com/identity/protocols/oauth2
[g-oob]: https://developers.google.com/identity/protocols/oauth2/resources/oob-migration
[ew]: https://github.com/mozilla/extension-workshop/tree/ea3fd355f2e5efe454ea7a9b55213758864c44f4
[as]: https://github.com/mozilla/addons-server/tree/f9154fb819fda20540b1157fbc93ea5f825fb245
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
