# Assets and licences

## Artwork

All artwork was created for this project and is covered by the repository's
MIT licence. No third-party artwork, fonts, sounds, logos or brand assets are
included.

| Asset | Source | Licence |
| --- | --- | --- |
| Bumbo character and its five expressions | Drawn in code, `src/engine/art.ts` (`createCharacter`) | MIT (this repository) |
| Boxing gloves, kicking foot, slapping hand | Drawn in code, `src/engine/art.ts` (`createWeapon`) | MIT (this repository) |
| Impact burst | Generated in code, `src/engine/art.ts` (`createBurst`) | MIT (this repository) |
| Launcher badge and `assets/icons/icon-{16,32,48,128}.png` | Rendered from `createBadge` by `scripts/make-icons.ts` | MIT (this repository) |
| Store images in `store/` (screenshots, promo tiles, store icon) | Rendered from the demo page, the info screen and `src/engine/art.ts` by `scripts/store-assets.ts` | MIT (this repository) |
| Reaction lines | Written for this project, `src/engine/reactions.ts` | MIT (this repository) |

Fonts: none are bundled. The overlay uses the system font stack.

The character is a speech-bubble-shaped robot with a display face, antenna and
bow tie. It is not based on any AI provider's logo or mascot. Provider names
appear only as plain text, to say where the overlay runs.

## Third-party software

There are no runtime dependencies: nothing third-party ships in
`dist/extension` or `dist/demo`. Development-only tools:

| Package | Version | Used for | Licence |
| --- | --- | --- | --- |
| [typescript](https://github.com/microsoft/TypeScript) | 5.9.x | Type checking | Apache-2.0 |
| [esbuild](https://github.com/evanw/esbuild) | 0.28.2 | Bundling | MIT |
| [playwright](https://github.com/microsoft/playwright) | 1.63.0 | Browser tests, icon rendering | Apache-2.0 |
| [@types/node](https://github.com/DefinitelyTyped/DefinitelyTyped) | 22.x | Node typings | MIT |

Fetched on demand with `npx`, not installed by `npm ci`:
[addons-linter](https://github.com/mozilla/addons-linter) (MPL-2.0), used by
`npm run lint:firefox`, and [web-ext](https://github.com/mozilla/web-ext)
(MPL-2.0), used by the release workflow to sign the Firefox build.

Licence identifiers are the `license` fields of the installed packages.
