<img src="./site/assets/icon.svg" width="56" alt="">

# Font Specimen

See how Latin and Chinese typefaces look together, in body text and in code.

**[Open Font Specimen](https://highestop.github.io/font-specimen/)**

![Font Specimen with body text on the left and code on the right](./docs/preview.png)

## What You Can Do

- **Compare interface text and code side by side**: both fit on one screen, and each side has its own Latin and Chinese fonts.
- **Check code alignment**: code fonts are monospaced, and one Chinese character always takes two Latin columns.
- **Resize everything at once**: headings, body text and code scale with the base size.
- **Share a combination**: your choices are kept in the page address.

The interface follows your browser language and your system's light or dark appearance.

## Fonts

System fonts are the default, so the starting look depends on your device.

| Font | Script | Available for | License |
| --- | --- | --- | --- |
| [Source Serif 4](https://github.com/adobe-fonts/source-serif) | Latin | Interface | OFL 1.1 |
| [Plus Jakarta Sans](https://github.com/tokotype/PlusJakartaSans) | Latin | Interface | OFL 1.1 |
| [PT Sans](https://fonts.google.com/specimen/PT+Sans) | Latin | Interface | OFL 1.1 |
| Charter | Latin | Interface | Device copy, not included |
| Optima | Latin | Interface | Commercial, not included |
| [Nunito](https://fonts.google.com/specimen/Nunito) | Latin | Interface | OFL 1.1 |
| [Lilita One](https://fonts.google.com/specimen/Lilita+One) | Latin | Interface | OFL 1.1 |
| [Source Code Pro](https://github.com/adobe-fonts/source-code-pro) | Latin | Code | OFL 1.1 |
| [PT Mono](https://fonts.google.com/specimen/PT+Mono) | Latin | Code | OFL 1.1 |
| [Noto Sans SC](https://github.com/notofonts/noto-cjk) | Chinese | Interface | OFL 1.1 |
| [Noto Serif SC](https://github.com/notofonts/noto-cjk) | Chinese | Interface | OFL 1.1 |
| [LXGW WenKai](https://github.com/lxgw/LxgwWenKai) | Chinese | Interface | OFL 1.1 |
| [ZCOOL KuaiLe](https://fonts.google.com/specimen/ZCOOL+KuaiLe) | Chinese | Interface | OFL 1.1 |
| [LXGW WenKai Mono](https://github.com/lxgw/LxgwWenKai) | Chinese | Code | OFL 1.1 |

Charter and Optima use the copies installed on your device (such as the ones bundled with macOS and iOS) and are automatically disabled on devices without them.

All other font files are served with the site. There are no analytics and no third-party requests.

## Run Locally

```bash
npm run preview
```

Then open `http://127.0.0.1:4173`. This needs Python 3, but no install step.

To add a font or edit the sample:

1. Install the font’s npm package, or put its files and license in `vendor/`, then add it to `sources` in `scripts/build.mjs`.
2. List it in `site/assets/fonts.js`. Code fonts must be monospaced.
3. Edit `content/body.md` or `content/code.md` if you want different content.
4. Run `npm ci` and `npm run build`, then commit the updated `site/`.

## Feedback

Suggest a font or report a problem in [Issues](https://github.com/highestop/font-specimen/issues). Please use sample text only and leave out personal information. Pull requests are limited to collaborators.

## License

The code and sample content use the [MIT License](./LICENSE). Each font keeps its own license, included next to its files in `site/fonts/`.
