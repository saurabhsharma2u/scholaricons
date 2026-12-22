# Changelog

All notable changes to Scholaricons are documented in this file.

## [1.0.2] - 2026-12-23

### Added
- Added 56 new icons (28 base icons and their `-square` variants, bringing the total to 220 icons; codepoints `U+F113–U+F14A`): ACL Anthology (`acl-anthology`), Lacuna (`lacuna`), GBIF (`gbif`), VDE (`vde`), SeamlessAccess (`seamless-access`), MathSciNet (`mathscinet`), ORKG (`orkg`), Perma.cc (`perma-cc`), EcoEvoRxiv (`ecoevorxiv`), OpenReview (`openreview`), Data Stewardship Wizard (`data-stewardship-wizard`), ACS (`acs`), scite (`scite`), GND (`gnd`), USENIX (`usenix`), European Research Council (`erc`), ReadCube (`readcube`), Pl@ntNet (`plantnet`), SciProfiles (`sciprofiles`), Eurographics (`eurographics`), Quarto (`quarto`), Instructure (`instructure`), JAMA Network (`jama-network`), ISSN (`issn`), Frontiers (`frontiers`), iDiv (`idiv`), ETIS (`etis`), and IEEE Antennas and Propagation Society (`aps`).

### Changed
- Clarified cross-origin `sprite.svg` and Iconify JSON usage notes in the README and refreshed workflow action pin comments.
- Bumped CI Python parity dependencies (`fonttools` to `4.69.1`, `pillow` to `13.0.0`).
- Updated docs metadata, icon counts, CDN examples, and citation metadata to `1.0.2`.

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
