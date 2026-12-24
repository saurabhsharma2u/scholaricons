# Codepoint Allocation

ScholarIcons assigns each icon a **permanent** Unicode codepoint inside the
Private Use Area (PUA). Codepoints are allocated in one of two ranges:

| Range | Purpose | Status |
|-------|---------|--------|
| `U+E900` – `U+E9FE` | All icons shipped by Academicons 1.9.x (legacy) | **Frozen** — never reuse or renumber |
| `U+F100` + | Newly added icons | Unassigned, allocated upward from `U+F100` |

## Rules

1. **Never change or remove** an existing icon's codepoint. These are part of
   the public API (`css/scholaricons.css` sets `content: "...\\e9xx"`) and apps
   depend on them. Treat the legacy `U+E900–U+E9FE` range as permanently
   reserved.

2. **New icons must not reuse** any codepoint, legacy or newly allocated.

3. **New icons get the next free codepoint starting at `U+F100`**, allocated
   upward. New codepoints are assigned automatically by the build (via the
   `codepoints` pinning in `.fantasticonrc.js`), starting just after the
   current high-water mark.

## Current high-water mark

The highest codepoint allocated so far is **`U+F18C`** *(decimal 61836)*,
assigned to the new icons added after the fantasticon pipeline migration:

| Icon class | Codepoint |
|------------|-----------|
| `ai-preregistered-de-plus-square` | `U+F101` |
| `ai-preregistered-de-plus`        | `U+F102` |
| `ai-preregistered-de-square`      | `U+F103` |
| `ai-preregistered-de-tc-plus-square` | `U+F104` |
| `ai-preregistered-de-tc-plus`     | `U+F105` |
| `ai-preregistered-de-tc-square`   | `U+F106` |
| `ai-preregistered-de-tc`          | `U+F107` |
| `ai-preregistered-de`             | `U+F108` |
| `ai-preregistered-tc-plus-square` | `U+F109` |
| `ai-preregistered-tc-plus`        | `U+F10A` |
| `ai-preregistered-tc-square`      | `U+F10B` |
| `ai-preregistered-tc`             | `U+F10C` |
| `ai-software-heritage`            | `U+F10D` |
| `ai-software-heritage-square`     | `U+F10E` |
| `ai-openalex`                     | `U+F10F` |
| `ai-openalex-square`              | `U+F110` |
| `ai-wikidata`                     | `U+F111` |
| `ai-wikidata-square`              | `U+F112` |
| `ai-acl-anthology`                | `U+F113` |
| `ai-acl-anthology-square`         | `U+F114` |
| `ai-lacuna`                           | `U+F115` |
| `ai-lacuna-square`                    | `U+F116` |
| `ai-gbif`                             | `U+F117` |
| `ai-gbif-square`                      | `U+F118` |
| `ai-vde`                              | `U+F119` |
| `ai-vde-square`                       | `U+F11A` |
| `ai-seamless-access`                  | `U+F11B` |
| `ai-seamless-access-square`           | `U+F11C` |
| `ai-mathscinet`                       | `U+F11D` |
| `ai-mathscinet-square`                | `U+F11E` |
| `ai-orkg`                             | `U+F11F` |
| `ai-orkg-square`                      | `U+F120` |
| `ai-perma-cc`                         | `U+F121` |
| `ai-perma-cc-square`                  | `U+F122` |
| `ai-ecoevorxiv`                       | `U+F123` |
| `ai-ecoevorxiv-square`                | `U+F124` |
| `ai-openreview`                       | `U+F125` |
| `ai-openreview-square`                | `U+F126` |
| `ai-data-stewardship-wizard`          | `U+F127` |
| `ai-data-stewardship-wizard-square`   | `U+F128` |
| `ai-acs`                              | `U+F129` |
| `ai-acs-square`                       | `U+F12A` |
| `ai-scite`                            | `U+F12B` |
| `ai-scite-square`                     | `U+F12C` |
| `ai-gnd`                              | `U+F12D` |
| `ai-gnd-square`                       | `U+F12E` |
| `ai-usenix`                           | `U+F12F` |
| `ai-usenix-square`                    | `U+F130` |
| `ai-erc`                              | `U+F131` |
| `ai-erc-square`                       | `U+F132` |
| `ai-readcube`                         | `U+F133` |
| `ai-readcube-square`                  | `U+F134` |
| `ai-plantnet`                         | `U+F135` |
| `ai-plantnet-square`                  | `U+F136` |
| `ai-sciprofiles`                      | `U+F137` |
| `ai-sciprofiles-square`               | `U+F138` |
| `ai-eurographics`                     | `U+F139` |
| `ai-eurographics-square`              | `U+F13A` |
| `ai-quarto`                           | `U+F13B` |
| `ai-quarto-square`                    | `U+F13C` |
| `ai-instructure`                      | `U+F13D` |
| `ai-instructure-square`               | `U+F13E` |
| `ai-jama-network`                     | `U+F13F` |
| `ai-jama-network-square`              | `U+F140` |
| `ai-issn`                             | `U+F141` |
| `ai-issn-square`                      | `U+F142` |
| `ai-frontiers`                        | `U+F143` |
| `ai-frontiers-square`                 | `U+F144` |
| `ai-idiv`                             | `U+F145` |
| `ai-idiv-square`                      | `U+F146` |
| `ai-etis`                             | `U+F147` |
| `ai-etis-square`                      | `U+F148` |
| `ai-aps`                              | `U+F149` |
| `ai-aps-square`                       | `U+F14A` |
| `ai-medrxiv`                          | `U+F14B` |
| `ai-medrxiv-square`                   | `U+F14C` |
| `ai-eartharxiv`                       | `U+F14D` |
| `ai-eartharxiv-square`                | `U+F14E` |
| `ai-science-explorer`                  | `U+F151` |
| `ai-science-explorer-square`           | `U+F152` |
| `ai-csauthors`                         | `U+F153` |
| `ai-csauthors-square`                  | `U+F154` |
| `ai-zbmath`                            | `U+F155` |
| `ai-zbmath-square`                     | `U+F156` |
| `ai-math-genealogy`                   | `U+F157` |
| `ai-math-genealogy-square`            | `U+F158` |
| `ai-dialnet`                            | `U+F159` |
| `ai-dialnet-square`                     | `U+F15A` |
| `ai-cvlac`                              | `U+F15B` |
| `ai-cvlac-square`                       | `U+F15C` |
| `ai-scholia`                            | `U+F15D` |
| `ai-scholia-square`                     | `U+F15E` |
| `ai-sinta`                              | `U+F15F` |
| `ai-sinta-square`                       | `U+F160` |
| `ai-academic-influence`                 | `U+F161` |
| `ai-academic-influence-square`          | `U+F162` |
| `ai-ebird`                              | `U+F163` |
| `ai-ebird-square`                       | `U+F164` |
| `ai-usp`                                | `U+F165` |
| `ai-usp-square`                         | `U+F166` |
| `ai-harvard-catalyst`                   | `U+F167` |
| `ai-harvard-catalyst-square`            | `U+F168` |
| `ai-iau`                                | `U+F169` |
| `ai-iau-square`                         | `U+F16A` |
| `ai-aiaa`                               | `U+F16B` |
| `ai-aiaa-square`                        | `U+F16C` |
| `ai-punctum-books`                      | `U+F16D` |
| `ai-punctum-books-square`               | `U+F16E` |
| `ai-cochrane`                           | `U+F16F` |
| `ai-cochrane-square`                    | `U+F170` |
| `ai-pkp`                                | `U+F171` |
| `ai-pkp-square`                         | `U+F172` |
| `ai-hipeac`                             | `U+F173` |
| `ai-hipeac-square`                      | `U+F174` |
| `ai-era-commons`                        | `U+F175` |
| `ai-era-commons-square`                 | `U+F176` |
| `ai-jca`                                | `U+F177` |
| `ai-jca-square`                         | `U+F178` |
| `ai-endnote`                            | `U+F179` |
| `ai-endnote-square`                     | `U+F17A` |
| `ai-huggingface`                        | `U+F17B` |
| `ai-huggingface-square`                 | `U+F17C` |
| `ai-kudos`                              | `U+F17D` |
| `ai-kudos-square`                       | `U+F17E` |
| `ai-altmetric`                          | `U+F17F` |
| `ai-altmetric-square`                   | `U+F180` |
| `ai-mathematica`                        | `U+F181` |
| `ai-mathematica-square`                 | `U+F182` |
| `ai-image-sc`                           | `U+F183` |
| `ai-image-sc-square`                    | `U+F184` |
| `ai-math-stackexchange`                 | `U+F185` |
| `ai-math-stackexchange-square`          | `U+F186` |
| `ai-humanities-commons`                 | `U+F187` |
| `ai-humanities-commons-square`          | `U+F188` |
| `ai-doximity`                           | `U+F189` |
| `ai-doximity-square`                    | `U+F18A` |
| `ai-wikipedia-library`                  | `U+F18B` |
| `ai-wikipedia-library-square`           | `U+F18C` |

The next free codepoint for the **first** new icon added after this document
is **`U+F18D`**.

## Contributing a new icon

1. Drop the monochrome SVG into `svg/` (name it `<icon>.svg`, and
   `<icon>-square.svg` for the square variant, matching the existing pairings).
2. Run `pnpm run build` — the new icon is added to the font, its
   `content`/`.ai-<icon>` rule is emitted into the assembled CSS, and it
   receives the next free codepoint (`U+F113` and up).
3. Update the high-water-mark table above so the next contributor knows where
   to continue.

## What CI checks (GitHub Actions)

The `build-icons.yml` workflow runs on any PR/push touching `svg/**`,
`css/base.css`, `templates/**`, `.fantasticonrc.js`, or `codepoints.json`:

- **Codepoint / class parity** (`scripts/compare-classes.js`): rebuilds the font + CSS
  and asserts every icon recorded in `codepoints.json` still exists at the
  **exact same codepoint**. This is the gate that stops a silent renumber —
  exiting non-zero on a breaking change. Adding a brand-new icon that gets a
  fresh codepoint is allowed (additions pass).
- **Geometry parity** (`scripts/compare-geometry.py`): a **required gate**.
  Every icon in `baseline-geometry.json` must keep its advance width and
  bounding box within tolerance (default ±2 em units); a reshaped existing
  icon fails the build. Brand-new icons pass freely and are snapshotted on
  merge via `pnpm run update-geometry-baseline`.
- **Artifact freshness** (`scripts/verify-artifacts.js`): rebuilds `.build/fonts/`,
  `.build/svg/`, and `.build/iconify/` and asserts the committed
  `css/scholaricons.css`, `css/scholaricons.min.css`, `fonts/*`, `icons/*`,
  `sprite.svg`, and `iconify.json` match byte-for-byte. PRs must run
  `pnpm run build && pnpm run deploy` and commit regenerated artifacts with
  their source changes.
- **Visual shape diff** (`scripts/visual-diff.py`): renders every common glyph and
  outputs a **median / p95 shape-diff summary** plus any glyph over the 2%
  pixel-diff threshold. Exits non-zero if any common glyph exceeds the
  threshold; on PRs the summary is posted as a comment.
- **On `master`**: if all checks pass, the docs site is deployed to the
  `gh-pages` branch. Generated `css/`, `fonts/`, `icons/`, `sprite.svg`, and
  `iconify.json` are already committed in the PR that changed the sources.

## If the codepoint-parity check fails on your PR

A red `compare-classes.js` means the build **reassigned or dropped** an icon
that already exists — never ignore it. Resume it only by restoring parity:

1. Read the failure output. It names each `MISSING` (class disappeared) or
   `CODEPOINT CHANGED` (renumbered) icon.
2. If you have a new icon that bumped into an existing codepoint, **free its
   slot**: allocate it the next free codepoint (`U+F113` and up) by
   re-accounting in `codepoints.json` / the CODEPOINTS table, then rebuild.
3. If an existing icon was accidentally deleted or its SVG edited, restore it
   and rebuild.
4. Re-run `pnpm run build` locally, then `node scripts/compare-classes.js` until it
   prints `PASS` before pushing.
5. Never force a new codepoint onto an icon that shipped before — that is the
   exact regression this pipeline exists to prevent.
