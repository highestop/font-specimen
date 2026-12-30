// Copies web fonts from npm and vendor/ and renders content/specimen.md into site/index.html.
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import MarkdownIt from "markdown-it";

const root = fileURLToPath(new URL("..", import.meta.url));
const fontsDir = path.join(root, "site/fonts");

// `family` must match the family used in site/assets/fonts.js.
const sources = [
  {
    family: "Source Serif 4",
    dir: "source-serif-4",
    from: "node_modules/@fontsource-variable/source-serif-4",
    css: ["opsz.css", "opsz-italic.css"],
    license: "LICENSE",
    script: "latin",
  },
  {
    family: "Plus Jakarta Sans",
    dir: "plus-jakarta-sans",
    from: "node_modules/@fontsource-variable/plus-jakarta-sans",
    css: ["wght.css", "wght-italic.css"],
    license: "LICENSE",
    script: "latin",
  },
  {
    family: "Source Code Pro",
    dir: "source-code-pro",
    from: "node_modules/@fontsource-variable/source-code-pro",
    css: ["wght.css", "wght-italic.css"],
    license: "LICENSE",
    script: "latin",
  },
  {
    family: "PT Sans",
    dir: "pt-sans",
    from: "node_modules/@fontsource/pt-sans",
    css: ["400.css", "400-italic.css", "700.css", "700-italic.css"],
    license: "LICENSE",
    script: "latin",
  },
  {
    family: "Nunito",
    dir: "nunito",
    from: "node_modules/@fontsource-variable/nunito",
    css: ["wght.css", "wght-italic.css"],
    license: "LICENSE",
    script: "latin",
  },
  {
    family: "Lilita One",
    dir: "lilita-one",
    from: "node_modules/@fontsource/lilita-one",
    css: ["400.css"],
    license: "LICENSE",
    script: "latin",
  },
  {
    family: "PT Mono",
    dir: "pt-mono",
    from: "node_modules/@fontsource/pt-mono",
    css: ["400.css"],
    license: "LICENSE",
    script: "latin",
  },
  {
    family: "Noto Sans SC",
    dir: "noto-sans-sc",
    from: "node_modules/@fontsource-variable/noto-sans-sc",
    css: ["wght.css"],
    license: "LICENSE",
    script: "all",
  },
  {
    family: "Noto Serif SC",
    dir: "noto-serif-sc",
    from: "node_modules/@fontsource-variable/noto-serif-sc",
    css: ["wght.css"],
    license: "LICENSE",
    script: "all",
  },
  {
    family: "LXGW WenKai",
    dir: "lxgw-wenkai",
    from: "node_modules/lxgw-wenkai-webfont",
    css: ["lxgwwenkai-regular.css", "lxgwwenkai-bold.css"],
    license: "OFL.txt",
    script: "all",
  },
  {
    family: "ZCOOL KuaiLe",
    dir: "zcool-kuaile",
    from: "node_modules/@fontsource/zcool-kuaile",
    css: ["400.css"],
    license: "LICENSE",
    script: "all",
  },
  {
    family: "LXGW WenKai Mono",
    dir: "lxgw-wenkai-mono",
    from: "node_modules/lxgw-wenkai-webfont",
    css: ["lxgwwenkaimono-regular.css", "lxgwwenkaimono-bold.css"],
    license: "OFL.txt",
    script: "all",
  },
  {
    family: "Noto Sans Mono CJK SC",
    dir: "noto-sans-mono-cjk-sc",
    from: "vendor/noto-sans-mono-cjk-sc",
    css: ["400.css", "700.css"],
    license: "LICENSE.txt",
    script: "all",
  },
  {
    family: "Maple Mono CN",
    dir: "maple-mono-cn",
    from: "vendor/maple-mono-cn",
    css: ["400.css", "400-italic.css", "700.css"],
    license: "LICENSE.txt",
    script: "all",
  },
];

async function vendorFonts() {
  await rm(fontsDir, { recursive: true, force: true });
  const faces = [];
  for (const source of sources) {
    const from = path.join(root, source.from);
    const to = path.join(fontsDir, source.dir);
    await mkdir(to, { recursive: true });
    await cp(path.join(from, source.license), path.join(to, "LICENSE.txt"));
    let count = 0;
    for (const file of source.css) {
      const css = await readFile(path.join(from, file), "utf8");
      for (const [block] of css.matchAll(/@font-face\s*\{[^}]*\}/g)) {
        const read = (name) => block.match(new RegExp(`${name}:\\s*([^;}]+)`))?.[1].trim();
        const url = block.match(/url\(['"]?\.\/files\/([^'")]+)/)?.[1];
        if (!url) continue;
        if (source.script === "latin" && !/-latin(-ext)?-/.test(url)) continue;
        const range = read("unicode-range");
        if (!range) continue;
        await cp(path.join(from, "files", url), path.join(to, url));
        faces.push(
          `@font-face { font-family: "${source.family}"; font-style: ${read("font-style")}; ` +
            `font-weight: ${read("font-weight")}; font-display: swap; ` +
            `src: url("./${source.dir}/${url}") format("woff2"); unicode-range: ${range}; }`,
        );
        count += 1;
      }
    }
    if (!count) throw new Error(`No font files found for ${source.family}`);
    console.log(`${source.family}: ${count} files`);
  }
  await writeFile(path.join(fontsDir, "fonts.css"), `${faces.join("\n")}\n`);
}

async function renderSpecimen() {
  const md = new MarkdownIt({ html: false });
  const file = path.join(root, "site/index.html");
  const page = await readFile(file, "utf8");
  const slot = /(<!-- specimen:start -->)[\s\S]*(<!-- specimen:end -->)/;
  if (!slot.test(page)) throw new Error("The specimen markers are missing from site/index.html");
  const html = md.render(await readFile(path.join(root, "content/specimen.md"), "utf8"));
  await writeFile(file, page.replace(slot, (_, start, end) => `${start}\n${html}${end}`));
}

await vendorFonts();
await renderSpecimen();
