# AGENTS

- Keep the page minimal. Fonts and size are the product; add other controls only when asked.
- Preload every web font. Keep its option disabled until it has loaded, so switching is always instant.
- System fonts stay the default. Language and appearance follow the browser and system.
- Body text is on the left and code is on the right. Keep the samples short enough to fit one 1280 × 720 screen at the default size.
- Every code font must be monospaced, Chinese included. One Chinese character takes exactly two Latin columns; check this for every font pair.
- Everything in the samples scales with `--base-size`, so size it in `em`.
- `site/index.html` between the content markers and all of `site/fonts/` are generated. Edit `content/*.md` or `scripts/build.mjs`, then run `npm run build`.
- Run `npm run stamp` after editing any file in `site/assets/`. GitHub Pages caches files for 10 minutes, so asset URLs carry a content hash. Deployment fails when a hash is out of date.
- Host a font only when its license allows redistribution. Mark any other font as `installed` in `site/assets/fonts.js`, so it is used only where the device has it.
- Serve fonts from the site with their license files. Do not add third-party requests or analytics.
- Only `site/` is deployed. Pushing changes in it to `main` publishes to GitHub Pages.
- Before merging, check the page at desktop and mobile widths, in light and dark, for overflow, console errors and failed requests.
