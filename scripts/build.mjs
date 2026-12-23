// Vendors web fonts from npm and renders content/sample.md into site/index.html.
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import hljs from "highlight.js";
import MarkdownIt from "markdown-it";
import footnote from "markdown-it-footnote";
import alerts from "markdown-it-github-alerts";
import taskLists from "markdown-it-task-lists";

const root = fileURLToPath(new URL("..", import.meta.url));
const modules = path.join(root, "node_modules");
const fontsDir = path.join(root, "site/fonts");

// `family` must match the family used in site/assets/fonts.js.
const sources = [
  {
    family: "Source Serif 4",
    dir: "source-serif-4",
    package: "@fontsource-variable/source-serif-4",
    css: ["opsz.css", "opsz-italic.css"],
    license: "LICENSE",
    script: "latin",
  },
  {
    family: "Plus Jakarta Sans",
    dir: "plus-jakarta-sans",
    package: "@fontsource-variable/plus-jakarta-sans",
    css: ["wght.css", "wght-italic.css"],
    license: "LICENSE",
    script: "latin",
  },
  {
    family: "Source Code Pro",
    dir: "source-code-pro",
    package: "@fontsource-variable/source-code-pro",
    css: ["wght.css", "wght-italic.css"],
    license: "LICENSE",
    script: "latin",
  },
  {
    family: "Noto Serif SC",
    dir: "noto-serif-sc",
    package: "@fontsource-variable/noto-serif-sc",
    css: ["wght.css"],
    license: "LICENSE",
    script: "cjk",
  },
  {
    family: "LXGW WenKai",
    dir: "lxgw-wenkai",
    package: "lxgw-wenkai-webfont",
    css: ["lxgwwenkai-regular.css", "lxgwwenkai-bold.css"],
    license: "OFL.txt",
    script: "cjk",
  },
];

// Chinese faces only cover CJK, so they can sit in front of any Latin face,
// including a system font that has Chinese glyphs of its own.
const CJK = [
  [0x2e80, 0x303f],
  [0x3040, 0x312f],
  [0x3400, 0x4dbf],
  [0x4e00, 0x9fff],
  [0xf900, 0xfaff],
  [0xfe30, 0xfe4f],
  [0xff01, 0xff60],
  [0x20000, 0x323af],
];

const hex = (n) => n.toString(16).toUpperCase();

function clipToCjk(unicodeRange) {
  const clipped = [];
  for (const part of unicodeRange.split(",")) {
    const [from, to = from] = part.trim().slice(2).split("-").map((v) => parseInt(v, 16));
    for (const [low, high] of CJK) {
      const start = Math.max(from, low);
      const end = Math.min(to, high);
      if (start <= end) clipped.push(start === end ? `U+${hex(start)}` : `U+${hex(start)}-${hex(end)}`);
    }
  }
  return clipped.join(", ");
}

async function vendorFonts() {
  await rm(fontsDir, { recursive: true, force: true });
  const faces = [];
  for (const source of sources) {
    const from = path.join(modules, source.package);
    const to = path.join(fontsDir, source.dir);
    await mkdir(to, { recursive: true });
    await cp(path.join(from, source.license), path.join(to, "LICENSE.txt"));
    let count = 0;
    for (const file of source.css) {
      const css = await readFile(path.join(from, file), "utf8");
      for (const [block] of css.matchAll(/@font-face\s*\{[^}]*\}/g)) {
        const read = (name) => block.match(new RegExp(`${name}:\\s*([^;}]+)`))?.[1].trim();
        const url = block.match(/url\(['"]?\.\/files\/([^'")]+)/)[1];
        if (source.script === "latin" && !/-latin(-ext)?-/.test(url)) continue;
        const range = source.script === "cjk" ? clipToCjk(read("unicode-range")) : read("unicode-range");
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

async function renderSample() {
  const md = new MarkdownIt({
    html: true,
    highlight: (code, language) =>
      hljs.getLanguage(language) ? hljs.highlight(code, { language }).value : "",
  });
  md.use(footnote).use(taskLists, { label: true }).use(alerts);
  md.core.ruler.push("heading_ids", ({ tokens }) => {
    tokens.forEach((token, i) => {
      if (token.type !== "heading_open") return;
      token.attrSet("id", tokens[i + 1].content.toLowerCase().replaceAll(" ", "-"));
    });
  });
  // Wide tables scroll inside their own box instead of widening the page.
  md.renderer.rules.table_open = () => '<div class="table" tabindex="0">\n<table>\n';
  md.renderer.rules.table_close = () => "</table>\n</div>\n";

  const file = path.join(root, "site/index.html");
  const page = await readFile(file, "utf8");
  const slot = /(<!-- sample:start -->)[\s\S]*(<!-- sample:end -->)/;
  if (!slot.test(page)) throw new Error("Sample markers are missing from site/index.html");
  const html = md.render(await readFile(path.join(root, "content/sample.md"), "utf8"));
  await writeFile(file, page.replace(slot, (_, start, end) => `${start}\n${html}${end}`));
}

await vendorFonts();
await renderSample();
