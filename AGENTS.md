# AGENTS

- Keep the page minimal. Fonts and size are the product; add other controls only when asked.
- Separate proportional UI (`ui`) and monospaced Code (`code`) into two scenes, each rendered in a single unified preview card with independent Latin and Chinese pickers.
- System fonts stay the default. Language and appearance follow the browser and system, with `System` first in the theme switch.
- Everything in the samples scales with `--base-size`, so size it in `em`.
- Code scene shows the real measured CJK-to-Latin width ratio; bilingual code fonts (`LXGW WenKai Mono`, `Noto Sans Mono CJK SC`, `Maple Mono CN`) keep separate Latin and CJK aliases so any Latin + Chinese code pair can be mixed freely without distorting widths.
- `site/index.html` between the `body` and `code` markers and all of `site/fonts/` are generated. Edit `content/body.md`, `content/code.md`, or `scripts/build.mjs`, then run `npm run build`.
- Run `npm run stamp` after editing any file in `site/assets/`. GitHub Pages caches files for 10 minutes, so asset URLs carry a content hash. Deployment fails when a hash is out of date.
- Host a font only when its license allows redistribution. Mark any other font as `installed` in `site/assets/fonts.js`, provide an info tooltip explaining why it cannot be hosted, and show a clear warning banner when it is selected on a device that does not have it installed.
- Serve fonts from the site with their license files. Do not add third-party requests or analytics.
- Only `site/` is deployed. Pushing changes in it to `main` publishes to GitHub Pages.
- Before merging, check the page at desktop and mobile widths, in light and dark, for overflow, console errors and failed requests.
