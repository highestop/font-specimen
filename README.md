<img src="./site/assets/icon.svg" width="56" alt="">

# Font Specimen

Preview Latin and Chinese typefaces together in separate proportional UI and monospaced code scenes.

**[Open Font Specimen](https://highestop.github.io/font-specimen/)**

![Font Specimen unified preview card](./docs/preview.png)

## What You Can Do

- **Separate UI and Code scenes**: switch cleanly between proportional interface typography (`content/body.md`) and monospaced code (`content/code.md`).
- **Mix Latin and Chinese freely**: pick any Latin font and any Chinese font independently inside the unified preview card, including cross-pairing Latin monospace fonts with bilingual CJK monospace fonts.
- **Check real monospace alignment**: the code scene measures the live CJK-to-Latin width ratio (`2.00:1` for strict 2:1 pairs such as `Maple Mono CN`, `Noto Sans Mono CJK SC`, `LXGW WenKai Mono`, or `PT Mono + Maple Mono CN`).
- **Resize and switch theme**: adjust base size (`14px`–`20px`) and switch System / Light / Dark appearance; selections persist in the URL.

The interface follows your browser language and defaults to your system’s light or dark appearance.

## Fonts

System fonts are the default, so the starting look depends on your device.

| Font | Script | Available for | License |
| --- | --- | --- | --- |
| [Source Serif 4](https://github.com/adobe-fonts/source-serif) | Latin | UI | OFL 1.1 |
| [Plus Jakarta Sans](https://github.com/tokotype/PlusJakartaSans) | Latin | UI | OFL 1.1 |
| [PT Sans](https://fonts.google.com/specimen/PT+Sans) | Latin | UI | OFL 1.1 |
| Charter | Latin | UI | Device copy, not hosted |
| Optima | Latin | UI | Commercial, not hosted |
| [Nunito](https://fonts.google.com/specimen/Nunito) | Latin (Playful) | UI | OFL 1.1 |
| [Lilita One](https://fonts.google.com/specimen/Lilita+One) | Latin (Playful) | UI | OFL 1.1 |
| [Noto Sans SC](https://github.com/notofonts/noto-cjk) | Chinese | UI | OFL 1.1 |
| [Noto Serif SC](https://github.com/notofonts/noto-cjk) | Chinese | UI | OFL 1.1 |
| [LXGW WenKai](https://github.com/lxgw/LxgwWenKai) | Chinese | UI | OFL 1.1 |
| [ZCOOL KuaiLe](https://fonts.google.com/specimen/ZCOOL+KuaiLe) | Chinese (Playful) | UI | OFL 1.1 |
| [Source Code Pro](https://github.com/adobe-fonts/source-code-pro) | Latin | Code | OFL 1.1 |
| [PT Mono](https://fonts.google.com/specimen/PT+Mono) | Latin | Code | OFL 1.1 |
| [LXGW WenKai Mono](https://github.com/lxgw/LxgwWenKai) | Bilingual 2:1 | Code | OFL 1.1 |
| [Noto Sans Mono CJK SC](https://github.com/notofonts/noto-cjk) | Bilingual 2:1 | Code | OFL 1.1 |
| [Maple Mono CN](https://github.com/subframe7536/maple-font) | Bilingual 2:1 | Code | OFL 1.1 |

Charter and Optima use local copies installed on your device (such as the ones bundled with macOS and iOS). Selecting either font shows an info tooltip explaining why it cannot be hosted directly and displays a warning banner when the font is not installed on the current device.

All other font files are served with the site. There are no analytics and no third-party requests.

## Run Locally

```bash
npm run preview
```

Then open `http://127.0.0.1:4173`. This needs Python 3, but no install step.

To add a font or edit the sample:

1. Install the font’s npm package, or put its files and license in `vendor/`, then add it to `sources` in `scripts/build.mjs`.
2. List it in `site/assets/fonts.js`.
3. Edit `content/body.md` or `content/code.md` if you want different sample text.
4. Run `npm ci` and `npm run build`, then commit the updated `site/`.

## Feedback

Suggest a font or report a problem in [Issues](https://github.com/highestop/font-specimen/issues). Please use sample text only and leave out personal information. Pull requests are limited to collaborators.

## License

The code and sample content use the [MIT License](./LICENSE). Each font keeps its own license, included next to its files in `site/fonts/`.
