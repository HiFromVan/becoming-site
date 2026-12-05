# becoming brand assets

## Logo: Cosmic Eye (final 2026-12-06)
An eye whose pupil is a spiral galaxy: the universe seeing itself through us. Colors follow the cyan/violet of the vmadethis main site.

| File | Use |
|---|---|
| `mark.svg` / `mark-2048.png` | Detailed (stardust spiral arms), large sizes |
| `mark-small.svg` / `mark-small-1024.png` | Simplified (solid arms) for ≤64px: header, favicon |
| `mark-dark.svg` / `mark-dark-2048.png` | For light backgrounds |
| `app-icon.svg` / `app-icon-2048.png` | Dark rounded-square icon |
| `avatar.svg` / `avatar-*.png` / `avatar-2048.jpg` | Social avatar (the JPG is ~300 KB for platforms with a 1 MB limit) |
| `wordmark-*.png` | Logo + "BECOMING" lockup |

Candidates are in `options/`.

## Regenerating (needs playwright-core and a local Chrome)
```
node brand/src/eye.mjs brand public     # SVGs; also writes public/mark.svg and public/favicon.svg
node brand/src/export-png.mjs brand     # high-res PNGs
node brand/src/icons.mjs public         # site PNG icons (favicon-32, apple-touch-icon, ...)
```
