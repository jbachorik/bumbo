# Mobile integration feasibility

Status: investigation only. Nothing in this document was built or tested. No
Android SDK, emulator or device, and no Mac with Xcode, was available, so there
is **no evidence of compatibility with any native AI app** on either platform.

Source quality is marked per claim:

- **[read]** the linked primary page was read in full.
- **[extract]** the link is the official page, but only a search-engine extract
  of it was seen. Re-check the wording before relying on it.
- **[unverified]** no primary source was found. Treat as an assumption.

## Summary

| Option | Feasible? | Recommendation |
| --- | --- | --- |
| Android app drawing over native AI apps | Technically yes, with a user-granted special permission. Store approval is a judgement call. | Prototype second, user-toggled, no foreground detection. |
| iOS Safari web extension for AI websites | Yes. The existing extension code is reusable. | Do first. Lowest risk, highest reuse. |
| Overlay inside native iPhone AI apps | No public API found for it. | Do not attempt. Offer Picture in Picture only if a much weaker experience is acceptable. |
| Firefox for Android extension | Likely yes with a Firefox manifest. | Cheap follow-up to the desktop extension. |

## 1. Android: overlay above native AI apps

### Mechanism

- An app can draw over others with `SYSTEM_ALERT_WINDOW`: "Allows an app to
  create windows using the type `WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY`,
  shown on top of all other apps." **[read]**
  https://developer.android.com/reference/android/Manifest.permission#SYSTEM_ALERT_WINDOW
- It is not a normal runtime prompt. The user grants it on a system settings
  screen opened with `ACTION_MANAGE_OVERLAY_PERMISSION`; the app checks
  `Settings.canDrawOverlays()`. On Android 11 and later the intent no longer
  deep-links to the app, so the user picks it from a list. **[read]**
  https://developer.android.com/reference/android/provider/Settings#ACTION_MANAGE_OVERLAY_PERMISSION
- The overlay window must be kept alive by a foreground service. From Android
  14 every foreground service must declare a type. None of the specific types
  describes an overlay, so `specialUse` applies, with the
  `FOREGROUND_SERVICE_SPECIAL_USE` permission and a
  `PROPERTY_SPECIAL_USE_FGS_SUBTYPE` explanation that is "reviewed when you
  submit your app in the Google Play Console". **[read]**
  https://developer.android.com/develop/background-work/services/fgs/service-types

### Constraints

- **Android Go.** "Apps running on Android 10 (Go edition) devices cannot
  receive the SYSTEM_ALERT_WINDOW permission." **[read]**
  https://developer.android.com/about/versions/10/behavior-changes-all
- **No click-through.** Since Android 12 the system blocks touches that pass
  through an untrusted overlay window unless its opacity is at or below 0.8.
  **[read]** https://developer.android.com/about/versions/12/behavior-changes-all
  Consequence: the companion cannot be an opaque decoration that lets taps
  reach the chat app underneath. It has to be modal while open, which is how
  the web overlay already behaves, plus a small draggable launcher bubble that
  consumes its own touches.
- **Sideloading.** Android 13 and later lock some settings for apps installed
  outside a store until the user chooses "Allow restricted settings".
  **[extract]** https://support.google.com/android/answer/12623953
  Whether "display over other apps" is in that set is **[unverified]**.
- **Knowing which app is in front.** Showing the launcher only over supported
  AI apps needs foreground-app detection. Without an accessibility service the
  route is `UsageStatsManager` with `PACKAGE_USAGE_STATS`, another
  settings-screen grant. **[read]**
  https://developer.android.com/reference/android/app/usage/UsageStatsManager
  That reads which apps the user opens, which conflicts with this project's
  privacy stance and invites sensitive-permission review. **[extract]**
  https://support.google.com/googleplay/android-developer/answer/9888170
- **Accessibility services are out.** They are excluded by this project's
  requirements, and Google Play restricts the API to declared, disclosed uses.
  **[extract]** https://support.google.com/googleplay/android-developer/answer/10964491

### Google Play policy risks

- Device and Network Abuse prohibits "unauthorized access or interference with
  ... other apps on the device". **[extract]**
  https://support.google.com/googleplay/android-developer/answer/16559646
  Whether a user-invoked cosmetic overlay counts is a reviewer's judgement.
  **[unverified]**
- Impersonation: do not "falsely imply an affiliation or relationship with
  another company". **[extract]**
  https://support.google.com/googleplay/android-developer/answer/9888374
  The listing must not use provider logos or names as branding.
- Foreground service types must be declared in Play Console with a
  demonstration video. **[extract]**
  https://support.google.com/googleplay/android-developer/answer/13392821

### Recommended design

1. A companion app that explains itself, links to the overlay permission
   screen, and shows the independent-product disclaimer.
2. A user-added **Quick Settings tile** as the on/off switch. It needs only
   the `BIND_QUICK_SETTINGS_TILE` service declaration and no detection of what
   the user is doing. **[read]**
   https://developer.android.com/develop/ui/views/quicksettings-tiles
3. When on: a `specialUse` foreground service shows a small draggable bubble.
   Tapping it opens the modal companion; closing returns to the bubble.
4. Render the companion in a `WebView` that loads the bundled `src/engine`
   build, so the art, attacks and timing stay in one codebase.
5. No `PACKAGE_USAGE_STATS`, no accessibility service, no `INTERNET`
   permission. The bubble is "on everywhere until switched off", not
   "automatically on AI apps".

The Bubbles notification API is not a substitute: since Android 11 a
notification only bubbles if it meets the conversation requirements.
**[extract]** https://developer.android.com/develop/ui/views/notifications/bubbles

Because the overlay window is drawn by the system above whatever is in front,
it should not depend on which AI app is underneath. That is an expectation,
not a test result. Per-app checks are still needed for apps that set
`FLAG_SECURE` or react to being obscured.

## 2. iOS and iPadOS: Safari web extension

- Supported since iOS 15. **[read]**
  https://developer.apple.com/videos/play/wwdc2021/10104/
- "Safari 15.4 and later supports manifest versions 2 and 3." **[read]**
  https://developer.apple.com/documentation/safariservices/assessing-your-safari-web-extension-s-browser-compatibility
- It ships as an app extension inside a containing app, signed and distributed
  through the App Store (TestFlight for testing), which requires a Mac with
  Xcode and Apple Developer Program membership. **[read]**
  https://developer.apple.com/documentation/safariservices/safari-web-extensions
  and https://developer.apple.com/documentation/safariservices/distributing-your-safari-web-extension
- Tooling: `xcrun safari-web-extension-packager /path/to/extension` wraps an
  existing extension directory. **[read]**
  https://developer.apple.com/documentation/safariservices/packaging-a-web-extension-for-safari
- Permissions: the content script does not run on a site until the user grants
  the extension access to it, per site, from Safari's extension menu or
  Settings. **[read]**
  https://developer.apple.com/documentation/safariservices/managing-safari-web-extension-permissions

Fit with this codebase: good. There is no background script, and the only
extension API is `storage.local`, used to read and save the keyboard-shortcut
setting. Whether Safari's `storage.local` and `storage.onChanged` behave as in
Chrome was not checked **[unverified]**. Apple makes no statement that content scripts behave
identically to Chrome's **[unverified]**, so it needs testing on a device.

Scope limit: this covers AI **websites opened in Safari** only. It does
nothing inside the providers' native apps, or in other iOS browsers.

App Review points to plan for (guidelines last updated 2026-10-16) **[read]**
https://developer.apple.com/app-store/review/guidelines/ :

- 4.4: the containing app "should include some functionality, such as help
  screens and settings interfaces"; extensions "may not interfere with System
  or Safari UI elements". Ship the info screen and a demo arena in the app.
- 4.2: must have "lasting entertainment value or adequate utility". A thin
  novelty is at risk of rejection.
- 1.1.2: "'Enemies' within the context of a game cannot solely target a
  specific ... corporation, or any other real entity." Bumbo must stay a
  generic original character and must not be presented as any named assistant.
- 4.1 and 5.2.1: no impersonation, no third-party trademarks as branding.

## 3. iOS native apps: overlay not available

No Apple API was found that lets one app draw over another, and guideline
2.5.1 limits apps to public APIs. Apple does not state "this is impossible" in
so many words, so the conclusion is an inference from the absence of any such
API. **[unverified as an explicit statement]**

What exists instead, and why each falls short:

| Mechanism | Limit | Source |
| --- | --- | --- |
| Picture in Picture | Video layers only (`AVPlayerLayer`, `AVSampleBufferDisplayLayer`); a floating window, not an interactive overlay. | [read] https://developer.apple.com/documentation/avkit/avpictureinpicturecontroller |
| Live Activities, Dynamic Island | Sandboxed, 4 KB of data, only `Button` and `Toggle` interactions, fixed small sizes. | [read] https://developer.apple.com/documentation/activitykit/displaying-live-data-with-live-activities |
| Share and Action extensions | Appear only when the user opens the share sheet from the host app; a separate sheet, not an overlay. | [read] https://developer.apple.com/library/archive/documentation/General/Conceptual/ExtensibilityPG/ExtensionOverview.html |
| Custom keyboard | "can draw only within the primary view of its UIInputViewController". | [read] https://developer.apple.com/library/archive/documentation/General/Conceptual/ExtensibilityPG/CustomKeyboard.html |
| App Intents, Shortcuts | Run actions and show snippets in Siri or Shortcuts; no overlay. | [read] https://developer.apple.com/documentation/appintents/app-intents |
| ReplayKit | Screen capture, not drawing. | [read] https://developer.apple.com/documentation/replaykit |

Recommendation: do not pursue this. If some presence beside native apps is
wanted later, the only candidate is a pre-rendered Bumbo animation in Picture
in Picture started from the containing app. It would be non-interactive while
floating and should be validated with App Review before any work is spent.

## 4. Firefox for Android (adjacent option)

Firefox for Android has had open extension availability since December 2023,
and Mozilla stated full MV3 support there from Firefox 128. **[extract]**
https://blog.mozilla.org/addons/2023/11/28/open-extensions-on-firefox-for-android-debut-december-14-but-you-can-get-a-sneak-peek-today/
and https://blog.mozilla.org/addons/2024/07/10/manifest-v3-updates-landed-in-firefox-128/
An MV3 submission needs `browser_specific_settings.gecko.id`. **[extract]**
https://extensionworkshop.com/documentation/develop/extensions-and-the-add-on-id/

Since the content script needs only the storage API and no background script,
this is mostly a second manifest plus testing. It is the cheapest way to put
the real overlay on AI **websites** on an Android phone.

Update: the manifest now exists (`dist/firefox`, with a `gecko_android`
minimum of 142) and passes Mozilla's `addons-linter`. It has not been run in
Firefox on desktop or Android, so this remains untested.

## Recommended order

1. Verify the desktop extension by hand on the six live sites.
2. Run the Firefox build (manifest done, lint clean) on desktop, then Android.
3. iOS Safari web extension with a containing app that holds the demo arena
   and the info screen. Needs a Mac, Xcode and a developer account.
4. Android overlay prototype as designed above, on a real device, and a Play
   policy pre-check before investing in polish.
5. Native iOS overlay: not planned.
