<img src="./site/assets/icon.svg" width="56" alt="">

# Font Specimen

Preview Latin, Chinese and bilingual monospace typefaces side by side in uniform cards.

**[Open Font Specimen](https://highestop.github.io/font-specimen/)**

![Font Specimen card gallery preview](./docs/preview.png)

## What You Can Do

- **Compare every font with identical text**: each typeface renders the same concise specimen covering Chinese/English mixed prose, bold/italic contrast, confusable characters (`0O 1lI`), and a 2:1 monospace alignment table.
- **Filter by category**: switch between All, UI Latin, UI 中文, and Code.
- **Check monospace alignment**: code cards measure the real CJK-to-Latin width ratio (`2.00:1` for strict bilingual monospace fonts).
- **Resize and switch theme**: adjust base size (`14px`–`20px`) and switch System / Light / Dark appearance; selections persist in the URL.

The interface follows your browser language and defaults to your system’s light or dark appearance.

## Fonts

System UI and System Mono baselines appear at the top of their sections.

| Font | Category | License |
| --- | --- | --- |
| [Source Serif 4](https://github.com/adobe-fonts/source-serif) | UI Latin | OFL 1.1 |
| [Plus Jakarta Sans](https://github.com/tokotype/PlusJakartaSans) | UI Latin | OFL 1.1 |
| [PT Sans](https://fonts.google.com/specimen/PT+Sans) | UI Latin | OFL 1.1 |
| Charter | UI Latin | Device copy, not hosted |
| Optima | UI Latin | Commercial, not hosted |
| [Nunito](https://fonts.google.com/specimen/Nunito) | UI Latin (Playful) | OFL 1.1 |
| [Lilita One](https://fonts.google.com/specimen/Lilita+One) | UI Latin (Playful) | OFL 1.1 |
| [Noto Sans SC](https://github.com/notofonts/noto-cjk) | UI 中文 | OFL 1.1 |
| [Noto Serif SC](https://github.com/notofonts/noto-cjk) | UI 中文 | OFL 1.1 |
| [LXGW WenKai](https://github.com/lxgw/LxgwWenKai) | UI 中文 | OFL 1.1 |
| [ZCOOL KuaiLe](https://fonts.google.com/specimen/ZCOOL+KuaiLe) | UI 中文 (Playful) | OFL 1.1 |
| [Source Code Pro](https://github.com/adobe-fonts/source-code-pro) | Code (Latin Mono) | OFL 1.1 |
| [PT Mono](https://fonts.google.com/specimen/PT+Mono) | Code (Latin Mono) | OFL 1.1 |
| [LXGW WenKai Mono](https://github.com/lxgw/LxgwWenKai) | Code (2:1 CJK Mono) | OFL 1.1 |
| [Noto Sans Mono CJK SC](https://github.com/notofonts/noto-cjk) | Code (2:1 CJK Mono) | OFL 1.1 |
| [Maple Mono CN](https://github.com/subframe7536/maple-font) | Code (2:1 CJK Mono) | OFL 1.1 |

Charter and Optima use local copies installed on your device (such as the ones bundled with macOS and iOS). Each card explains why the font cannot be hosted directly and displays a warning banner when the font is not installed on the current device.

All other font files are served with the site. There are no analytics and no third-party requests.

## Run Locally

```bash
npm run preview
```

Then open `http://127.0.0.1:4173`. This needs Python 3, but no install step.

To add a font or edit the sample:

1. Install the font’s npm package, or put its files and license in `vendor/`, then add it to `sources` in `scripts/build.mjs`.
2. List it in `site/assets/fonts.js`.
3. Edit `content/specimen.md` if you want different sample text.
4. Run `npm ci` and `npm run build`, then commit the updated `site/`.

## Feedback

Suggest a font or report a problem in [Issues](https://github.com/highestop/font-specimen/issues). Please use sample text only and leave out personal information. Pull requests are limited to collaborators.

## License

The code and sample content use the [MIT License](./LICENSE). Each font keeps its own license, included next to its files in `site/fonts/`.
