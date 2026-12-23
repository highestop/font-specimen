# AGENTS

- Keep the page minimal. Fonts and size are the product; add other controls only when asked.
- System fonts stay the default. Language and appearance follow the browser and system.
- Everything in the article scales with `--base-size`, so size it in `em`.
- `site/index.html` between the sample markers and all of `site/fonts/` are generated. Edit `content/sample.md` or `scripts/build.mjs`, then run `npm run build`.
- Run `npm run stamp` after editing any file in `site/assets/`. GitHub Pages caches files for 10 minutes, so asset URLs carry a content hash. Deployment fails when a hash is out of date.
- Serve fonts from the site with their license files. Do not add third-party requests or analytics.
- Only `site/` is deployed. Pushing changes in it to `main` publishes to GitHub Pages.
- Before merging, check the page at desktop and mobile widths, in light and dark, for overflow, console errors and failed requests.
