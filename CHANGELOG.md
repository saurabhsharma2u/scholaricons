# Changelog

All notable changes to Scholaricons are documented in this file.

## [1.0.1] - 2026-12-17

### Changed
- Credited Katja Bercic alongside James Walsh in documentation and license headers.
- Shipped `LICENSE-MIT` in the npm package alongside `LICENSE` (SIL OFL 1.1).
- Updated package metadata (`OFL-1.1 AND MIT`), SVGO float precision (`2`), and trusted publishing docs.

## [1.0.0] - 2026-12-17

### Added
- Initial release of Scholaricons (`@scholaricons/icons`), a maintained fork of Academicons with 164 icons.
- Modernised build pipeline using `fantasticon` with preserved `ai ai-*` CSS classes and frozen `U+E900–U+E9FE` legacy codepoints.
- New icons beyond Academicons 1.9.5: Software Heritage (`ai-software-heritage`, `ai-software-heritage-square`), OpenAlex (`ai-openalex`, `ai-openalex-square`), Wikidata (`ai-wikidata`, `ai-wikidata-square`), and German/Traditional Chinese preregistered badges (`ai-preregistered-de*`, `ai-preregistered-tc*`).
- SVG-first ESM modules (`@scholaricons/icons/<name>` and `@scholaricons/icons/icons`) with TypeScript declarations.
- Consolidated SVG symbol sprite (`sprite.svg`) and Iconify JSON collection (`iconify.json`, prefix `scholaricons`).
- Automated codepoint parity, geometry parity, and visual shape-diff verification in CI.
