# AGENTS

- Keep the page minimal. Fonts and size are the product; add other controls only when asked.
- Every font has its own preview card rendering the exact same concise specimen from `content/specimen.md`, so typefaces can be compared directly.
- System fonts stay the default baselines. Language and appearance follow the browser and system, with `System` first in the theme switch.
- Everything in the specimen scales with `--base-size`, so size it in `em`.
- Monospace cards display a live measured CJK-to-Latin width ratio; bilingual code fonts (`LXGW WenKai Mono`, `Noto Sans Mono CJK SC`, `Maple Mono CN`) keep a strict 2:1 ratio.
- `site/index.html` between the specimen markers and all of `site/fonts/` are generated. Edit `content/specimen.md` or `scripts/build.mjs`, then run `npm run build`.
- Run `npm run stamp` after editing any file in `site/assets/`. GitHub Pages caches files for 10 minutes, so asset URLs carry a content hash. Deployment fails when a hash is out of date.
- Host a font only when its license allows redistribution. Mark any other font as `installed` in `site/assets/fonts.js`, provide an info explanation of why it cannot be hosted, and show a clear warning when the device does not have it installed.
- Serve fonts from the site with their license files. Do not add third-party requests or analytics.
- Only `site/` is deployed. Pushing changes in it to `main` publishes to GitHub Pages.
- Before merging, check the page at desktop and mobile widths, in light and dark, for overflow, console errors and failed requests.
