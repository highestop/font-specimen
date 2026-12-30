<img src="./site/assets/icon.svg" width="56" alt="">

# Font Specimen

Inspect every registered font’s license, file size, and supported dimensions, mix Latin and Chinese across 4 independent dimensions, and preview UI and Code side by side.

**[Open Font Specimen](https://highestop.github.io/font-specimen/)**

![Font Specimen with catalog overview, 4-dimension pickers, and side-by-side UI and Code preview](./docs/preview.png)

## What You Can Do

- **Browse the font inventory**: see every registered typeface at the top with its name, supported dimensions (`UI En`, `UI Zh`, `Code En`, `Code Zh`), license / public & commercial usability, and real measured font size.
- **Pick across 4 independent dimensions**: each font automatically appears in every dimension it supports (`UI Latin`, `UI 中文`, `Code Latin`, `Code 中文`), with bilingual fonts cleanly cross-pairable on both Latin and Chinese sides.
- **Compare UI and Code side by side**: proportional UI typography (`content/body.md`) on the left and syntax-highlighted monospace code (`content/code.md`) on the right, with live CJK:Latin alignment measurement.
- **Resize and switch theme**: adjust base size (`14px`–`20px`) and switch System / Light / Dark appearance; selections persist in the URL.

The interface follows your browser language and defaults to your system’s light or dark appearance.

## Fonts

System fonts are the default in all four dimensions.

| Font | Dimensions | License & Redistribution |
| --- | --- | --- |
| [Source Serif 4](https://github.com/adobe-fonts/source-serif) | UI Latin | OFL 1.1 (Public & Commercial) |
| [PT Sans](https://fonts.google.com/specimen/PT+Sans) | UI Latin | OFL 1.1 (Public & Commercial) |
| Charter | UI Latin | Device copy (Not redistributable) |
| Optima | UI Latin | Commercial (Not redistributable) |
| Chalkboard | UI Latin | Apple system (Not redistributable) |
| Avenir Next | UI Latin | Commercial (Not redistributable) |
| [Noto Sans SC](https://github.com/notofonts/noto-cjk) | UI Latin, UI 中文 | OFL 1.1 (Public & Commercial) |
| [Noto Serif SC](https://github.com/notofonts/noto-cjk) | UI Latin, UI 中文 | OFL 1.1 (Public & Commercial) |
| [LXGW WenKai](https://github.com/lxgw/LxgwWenKai) | UI Latin, UI 中文 | OFL 1.1 (Public & Commercial) |
| [Source Code Pro](https://github.com/adobe-fonts/source-code-pro) | Code Latin | OFL 1.1 (Public & Commercial) |
| [PT Mono](https://fonts.google.com/specimen/PT+Mono) | Code Latin | OFL 1.1 (Public & Commercial) |
| [LXGW WenKai Mono](https://github.com/lxgw/LxgwWenKai) | Code Latin, Code 中文 | OFL 1.1 (Public & Commercial) |
| [Noto Sans Mono CJK SC](https://github.com/notofonts/noto-cjk) | Code Latin, Code 中文 | OFL 1.1 (Public & Commercial) |
| [Maple Mono CN](https://github.com/subframe7536/maple-font) | Code Latin, Code 中文 | OFL 1.1 (Public & Commercial) |

Charter, Optima, Chalkboard, and Avenir Next use local copies installed on your device (such as the ones bundled with macOS and iOS). Each includes an info tooltip explaining why it cannot be hosted directly and displays a warning banner when selected on a device without it.

All other font files are served with the site. There are no analytics and no third-party requests.

## Run Locally

```bash
npm run preview
```

Then open `http://127.0.0.1:4173`. This needs Python 3, but no install step.

To add a font or edit the sample:

1. Install the font’s npm package, or put its files and license in `vendor/`, then add it to `sources` in `scripts/build.mjs`.
2. Add the font entry with its supported `dimensions` in `site/assets/fonts.js`.
3. Edit `content/body.md` or `content/code.md` if you want different sample text.
4. Run `npm ci` and `npm run build`, then commit the updated `site/`.

## Feedback

Suggest a font or report a problem in [Issues](https://github.com/highestop/font-specimen/issues). Please use sample text only and leave out personal information. Pull requests are limited to collaborators.

## License

The code and sample content use the [MIT License](./LICENSE). Each font keeps its own license, included next to its files in `site/fonts/`.
