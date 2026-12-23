<img src="./site/assets/icon.svg" width="56" alt="">

# Font Specimen

See how Latin and Chinese typefaces look together on a real Markdown page.

**[Open Font Specimen](https://highestop.github.io/font-specimen/)**

![Font Specimen showing a bilingual article in Source Serif 4 and Noto Serif SC](./docs/preview.png)

## What You Can Do

- **Mix four fonts**: choose Latin and Chinese faces separately for body text and for code.
- **Resize everything at once**: headings, tables, code and footnotes all scale with the base size.
- **Read real content**: the sample covers headings, emphasis, quotes, alerts, lists, code, tables, an image and footnotes.
- **Share a combination**: your choices are kept in the page address.

The interface follows your browser language and your system's light or dark appearance.

## Fonts

System fonts are the default, so the starting look depends on your device.

| Font | Script | Available for | License |
| --- | --- | --- | --- |
| [Source Serif 4](https://github.com/adobe-fonts/source-serif) | Latin | Body | OFL 1.1 |
| [Plus Jakarta Sans](https://github.com/tokotype/PlusJakartaSans) | Latin | Body | OFL 1.1 |
| [Source Code Pro](https://github.com/adobe-fonts/source-code-pro) | Latin | Code | OFL 1.1 |
| [Noto Serif SC](https://github.com/notofonts/noto-cjk) | Chinese | Body, code | OFL 1.1 |
| [LXGW WenKai](https://github.com/lxgw/LxgwWenKai) | Chinese | Body, code | OFL 1.1 |

Font files are served with the site. There are no analytics and no third-party requests.

## Run Locally

```bash
npm run preview
```

Then open `http://127.0.0.1:4173`. This needs Python 3, but no install step.

To add a font or edit the sample:

1. Install the font's npm package, then add it to `sources` in `scripts/build.mjs`.
2. List it in `site/assets/fonts.js`.
3. Edit `content/sample.md` if you want different content.
4. Run `npm ci` and `npm run build`, then commit the updated `site/`.

## Feedback

Suggest a font or report a problem in [Issues](https://github.com/highestop/font-specimen/issues). Please use sample text only and leave out personal information. Pull requests are limited to collaborators.

## License

The code and sample content use the [MIT License](./LICENSE). Each font keeps its own license, included next to its files in `site/fonts/`.
