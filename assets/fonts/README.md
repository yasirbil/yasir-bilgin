# Site font assets

These are unmodified WOFF2 webfonts from the [Fontsource font-files repository](https://github.com/fontsource/font-files/tree/29493df0bcd8724c4f566895fcd357dfb4b55044), pinned at commit `29493df0bcd8724c4f566895fcd357dfb4b55044`.

- Playfair Display and Source Serif 4 retain the existing shared serif typography.
- Cinzel, Lato and Lora retain the existing site navigation typography.
- Original SIL Open Font License notices are included individually.
- CSS family aliases match the existing website family names. Original Unicode ranges, including Latin Extended for Turkish text, are preserved. WOFF2 files are fetched only when the corresponding faces and glyphs are needed.
- The shared CSS uses `font-display: optional` as before, to avoid late font swaps. On slow first visits the browser may use fallbacks. Other article-specific fonts (including Arabic calligraphy fonts) remain unchanged.
- `manifest.json` records every upstream file path, byte length, and Git blob hash.
- `tests/fonts.py` checks exact bytes, license presence, CSS references, and WOFF2 format.
