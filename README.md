# Scholaricons

[![npm version](https://img.shields.io/npm/v/@scholaricons/icons)](https://www.npmjs.com/package/@scholaricons/icons)
[![npm downloads](https://img.shields.io/npm/dm/@scholaricons/icons)](https://www.npmjs.com/package/@scholaricons/icons)
[![jsDelivr hits](https://data.jsdelivr.com/v1/package/npm/@scholaricons/icons/badge)](https://www.jsdelivr.com/package/npm/@scholaricons/icons)
[![License: OFL-1.1 AND MIT](https://img.shields.io/badge/license-OFL--1.1%20%26%20MIT-blue.svg)](LICENSE)
[![CI](https://github.com/saurabhsharma2u/scholaricons/actions/workflows/build-icons.yml/badge.svg)](https://github.com/saurabhsharma2u/scholaricons/actions/workflows/build-icons.yml)

Open-source icon font and tree-shakable SVG set with 164 icons for academic and scholarly websites: ORCID, Google Scholar, arXiv, Zenodo, OSF, OpenAlex, Wikidata and more. A maintained successor to [Academicons](https://github.com/jpswalsh/academicons) (inactive since September 2025), keeping the same `ai ai-*` CSS class names for drop-in compatibility.

[Website & icon browser](https://saurabh.app/scholaricons/) · [Migration guide](https://saurabh.app/scholaricons/migrate-from-academicons/) · [Changelog](https://saurabh.app/scholaricons/changelog/) · [npm](https://www.npmjs.com/package/@scholaricons/icons) · [jsDelivr](https://www.jsdelivr.com/package/npm/@scholaricons/icons)

> **Package name:** published to npm as [`@scholaricons/icons`](https://www.npmjs.com/package/@scholaricons/icons). The original `academicons` npm name remains with the upstream project (last published as `1.9.5`).

> **Credit:** thank you, [James Walsh](https://github.com/jpswalsh) and [Katja Bercic](https://github.com/katjabercic), for creating the original [Academicons](https://github.com/jpswalsh/academicons) project. The original font reserves the name "Academicons"; this fork is named Scholaricons (also styled ScholarIcons) and does not use that reserved name.

## Installation

### pnpm / npm

```sh
pnpm add @scholaricons/icons
# or
npm install @scholaricons/icons
```

### CDN (jsDelivr)

Load the stylesheet directly from [jsDelivr](https://www.jsdelivr.com/package/npm/@scholaricons/icons):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@scholaricons/icons@1.0.1/css/scholaricons.min.css"/>
```

The font files resolve relative to the stylesheet, so no extra configuration is needed. Pin the version (as above) for stable builds, or use `@scholaricons/icons@latest` to follow the latest release.

### Manual

Copy the `css/` and `fonts/` directories into your project and link the stylesheet:

```html
<link rel="stylesheet" href="/path/to/css/scholaricons.min.css"/>
```

## Migrating from Academicons

Swap the package or CDN link and keep your existing `ai ai-*` markup. All legacy `U+E900–U+E9FE` codepoints are frozen and preserved. See the full [Migration guide](https://saurabh.app/scholaricons/migrate-from-academicons/) for npm, CDN, Hugo, Jekyll, Quarto, and WordPress examples.

## Usage

Scholaricons ships an **SVG-first API** alongside the original font/CSS package. Every icon is generated from the same source (`svg/*.svg` + `codepoints.json`) into per-icon ESM modules, a tree-shakable barrel, a symbol sprite, an Iconify JSON collection, and the font/CSS bundle.

### Font / CSS (drop-in compatible)

Use the `ai` prefix (retained for compatibility with existing Academicons markup):

```html
<i class="ai ai-google-scholar" aria-hidden="true"></i>
<i class="ai ai-google-scholar-square" aria-hidden="true"></i>
<i class="ai ai-orcid" aria-hidden="true"></i>
<i class="ai ai-arxiv" aria-hidden="true"></i>
```

For icon-only links, provide an accessible label on the link:

```html
<a href="https://orcid.org/0000-0000-0000-0000" aria-label="ORCID profile">
  <i class="ai ai-orcid" aria-hidden="true"></i>
</a>
```

Each icon also has a `-square` variant.

### Per-icon ESM (recommended for bundlers)

Import only the icons you use — each module default-exports the SVG string and also exposes `name`, `className`, and `codepoint`. The package declares `sideEffects` only for `.css`/`.svg` files, so unused icons tree-shake away.

```js
import orcidSvg, { name, className, codepoint } from '@scholaricons/icons/orcid';
// or from the barrel (still tree-shakable with a modern bundler):
import { orcid, googleScholar } from '@scholaricons/icons/icons';

document.querySelector('#orcid').innerHTML = orcidSvg;
```

TypeScript declarations ship alongside every module.

### Raw SVG / sprite

Raw SVGs are available under `@scholaricons/icons/svg/<name>.svg`, and `sprite.svg` contains every icon as a `<symbol id="ai-<name>">`. Self-host `sprite.svg` on the same origin as your page:

```html
<svg aria-hidden="true" width="24" height="24">
  <use href="/path/to/sprite.svg#ai-orcid"></use>
</svg>
```

> **Important:** `<use>` cannot load a cross-origin sprite. Browsers enforce same-origin rules on `<use href="https://...">`, so referencing `sprite.svg` from jsDelivr will silently render nothing. Either self-host `sprite.svg`, or fetch it and inject it into the DOM. CDN users should use the [stylesheet](#cdn-jsdelivr) or an inline SVG (from the per-icon ESM/raw SVG API) instead.

### Iconify JSON

An Iconify JSON collection (`iconify.json`) is shipped with prefix `scholaricons` for UnoCSS, Tailwind, and Iconify utilities:

```js
import scholaricons from '@scholaricons/icons/iconify.json' with { type: 'json' };
```

> **Note:** Import attributes (`with { type: 'json' }`) still emit an `ExperimentalWarning` in some Node LTS versions and are not supported by every bundler. Use `readFileSync` + `JSON.parse`, or let your bundler import JSON natively:
>
> ```js
> import { readFileSync } from 'node:fs';
> const scholaricons = JSON.parse(
>   readFileSync('node_modules/@scholaricons/icons/iconify.json', 'utf8')
> );
> ```
>
> ```js
> // Bundler-native JSON import (e.g. Vite, webpack, esbuild)
> import scholaricons from '@scholaricons/icons/iconify.json';
> ```

All generated surfaces (`css/`, `fonts/`, `icons/`, `sprite.svg`, `iconify.json`) are committed and verified against a fresh build in CI.

## Requesting new icons

New icons can be requested by [creating an issue](https://github.com/saurabhsharma2u/scholaricons/issues). Please ensure:

- The organisation already uses a logo/icon of appropriate (roughly square) dimensions.
- A vector file (SVG, EPS, AI) or high-resolution raster image can be provided.
- The icon can be reduced to monochrome.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full contribution workflow.

## Building from source

```sh
pnpm install
pnpm run optimize:svg
pnpm run build
node scripts/finalize-cutover.js   # pnpm run deploy
```

The build compiles the font/CSS into `.build/fonts/`, the modern SVG-first surface into `.build/svg/`, and the Iconify collection into `.build/iconify/`. `node scripts/finalize-cutover.js` (or `pnpm run deploy`) promotes them into the committed `fonts/`, `css/`, `icons/`, `sprite.svg`, and `iconify.json` paths that the package ships. `pnpm run verify` confirms all committed artifacts match a fresh build. See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODEPOINTS.md](CODEPOINTS.md) for details on the build pipeline and codepoint allocation.

## License

| Asset | License |
|-------|---------|
| Icon font & SVG icon sources | [SIL OFL 1.1](LICENSE) |
| CSS, LESS, SASS & build code | [MIT License](LICENSE-MIT) |
| Documentation | [CC BY 3.0](http://creativecommons.org/licenses/by/3.0/) |
| Brand logos | Trademarks belong to their respective owners; icons identify links to those services |

## Citation

If you use Scholaricons in academic work or software, please cite it using [CITATION.cff](CITATION.cff).

## Sponsor

If you find Scholaricons useful, consider [sponsoring its development](https://github.com/sponsors/saurabhsharma2u).

## Credits

**Original project by** [James Walsh](https://github.com/jpswalsh) and [Katja Bercic](https://github.com/katjabercic) — [original website](https://jpswalsh.github.io/academicons/)

Scholaricons is not affiliated with or endorsed by the upstream Academicons project. All product names, logos, and brands are the property of their respective owners. Use of these names, logos, and brands does not imply endorsement.
