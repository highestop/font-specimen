// Copies web fonts from npm and vendor/, writes measured byte sizes to site/assets/font-sizes.js,
// and renders content/body.md and content/code.md into site/index.html.
import { cp, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import hljs from "highlight.js";
import MarkdownIt from "markdown-it";

const root = fileURLToPath(new URL("..", import.meta.url));
const fontsDir = path.join(root, "site/fonts");

// `id` and `family` must match site/assets/fonts.js.
const sources = [
  {
    id: "source-serif-4",
    family: "Source Serif 4",
    dir: "source-serif-4",
    from: "node_modules/@fontsource-variable/source-serif-4",
    css: ["opsz.css", "opsz-italic.css"],
    license: "LICENSE",
    script: "latin",
  },
  {
    id: "source-code-pro",
    family: "Source Code Pro",
    dir: "source-code-pro",
    from: "node_modules/@fontsource-variable/source-code-pro",
    css: ["wght.css", "wght-italic.css"],
    license: "LICENSE",
    script: "latin",
  },
  {
    id: "pt-sans",
    family: "PT Sans",
    dir: "pt-sans",
    from: "node_modules/@fontsource/pt-sans",
    css: ["400.css", "400-italic.css", "700.css", "700-italic.css"],
    license: "LICENSE",
    script: "latin",
  },
  {
    id: "pt-mono",
    family: "PT Mono",
    dir: "pt-mono",
    from: "node_modules/@fontsource/pt-mono",
    css: ["400.css"],
    license: "LICENSE",
    script: "latin",
  },
  {
    id: "noto-sans-sc",
    family: "Noto Sans SC",
    dir: "noto-sans-sc",
    from: "node_modules/@fontsource-variable/noto-sans-sc",
    css: ["wght.css"],
    license: "LICENSE",
    script: "bilingual",
  },
  {
    id: "noto-serif-sc",
    family: "Noto Serif SC",
    dir: "noto-serif-sc",
    from: "node_modules/@fontsource-variable/noto-serif-sc",
    css: ["wght.css"],
    license: "LICENSE",
    script: "bilingual",
  },
  {
    id: "lxgw-wenkai",
    family: "LXGW WenKai",
    dir: "lxgw-wenkai",
    from: "node_modules/lxgw-wenkai-webfont",
    css: ["lxgwwenkai-regular.css", "lxgwwenkai-bold.css"],
    license: "OFL.txt",
    script: "bilingual",
  },
  {
    id: "lxgw-wenkai-mono",
    family: "LXGW WenKai Mono",
    dir: "lxgw-wenkai-mono",
    from: "node_modules/lxgw-wenkai-webfont",
    css: ["lxgwwenkaimono-regular.css", "lxgwwenkaimono-bold.css"],
    license: "OFL.txt",
    script: "bilingual",
  },
  {
    id: "noto-sans-mono-cjk-sc",
    family: "Noto Sans Mono CJK SC",
    dir: "noto-sans-mono-cjk-sc",
    from: "vendor/noto-sans-mono-cjk-sc",
    css: ["400.css", "700.css"],
    license: "LICENSE.txt",
    script: "bilingual",
  },
  {
    id: "maple-mono-cn",
    family: "Maple Mono CN",
    dir: "maple-mono-cn",
    from: "vendor/maple-mono-cn",
    css: ["400.css", "400-italic.css", "700.css"],
    license: "LICENSE.txt",
    script: "bilingual",
  },
];

// CJK and full-width punctuation ranges used to emit CJK-only and Latin-only aliases
// for every bilingual font so any Latin + Chinese pair can be mixed cleanly.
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

function parseRanges(unicodeRange) {
  return unicodeRange.split(",").map((part) => {
    const [from, to = from] = part.trim().slice(2).split("-").map((v) => parseInt(v, 16));
    return [from, to];
  });
}

function formatRanges(ranges) {
  return ranges.map(([s, e]) => (s === e ? `U+${hex(s)}` : `U+${hex(s)}-${hex(e)}`)).join(", ");
}

function clipToCjk(unicodeRange) {
  const out = [];
  for (const [from, to] of parseRanges(unicodeRange)) {
    for (const [low, high] of CJK) {
      const start = Math.max(from, low);
      const end = Math.min(to, high);
      if (start <= end) out.push([start, end]);
    }
  }
  return formatRanges(out);
}

function excludeCjk(unicodeRange) {
  let parts = parseRanges(unicodeRange);
  for (const [low, high] of CJK) {
    const next = [];
    for (const [from, to] of parts) {
      if (to < low || from > high) {
        next.push([from, to]);
      } else {
        if (from < low) next.push([from, low - 1]);
        if (to > high) next.push([high + 1, to]);
      }
    }
    parts = next;
  }
  return formatRanges(parts);
}

function faceRule(family, style, weight, src, range) {
  return (
    `@font-face { font-family: "${family}"; font-style: ${style}; ` +
    `font-weight: ${weight}; font-display: swap; ` +
    `src: url("${src}") format("woff2"); unicode-range: ${range}; }`
  );
}

async function vendorFonts() {
  await rm(fontsDir, { recursive: true, force: true });
  const faces = [];
  const fontSizes = {};

  for (const source of sources) {
    const from = path.join(root, source.from);
    const to = path.join(fontsDir, source.dir);
    await mkdir(to, { recursive: true });
    await cp(path.join(from, source.license), path.join(to, "LICENSE.txt"));

    const copiedFiles = new Set();
    let totalBytes = 0;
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

        const srcPath = path.join(from, "files", url);
        const dstPath = path.join(to, url);
        if (!copiedFiles.has(url)) {
          await cp(srcPath, dstPath);
          const info = await stat(dstPath);
          totalBytes += info.size;
          copiedFiles.add(url);
        }

        const style = read("font-style");
        const weight = read("font-weight");
        const src = `./${source.dir}/${url}`;

        faces.push(faceRule(source.family, style, weight, src, range));

        if (source.script === "bilingual") {
          const cjkRange = clipToCjk(range);
          if (cjkRange) {
            faces.push(faceRule(`${source.family} CJK`, style, weight, src, cjkRange));
          }
          const latinRange = excludeCjk(range);
          if (latinRange) {
            faces.push(faceRule(`${source.family} Latin`, style, weight, src, latinRange));
          }
        }

        count += 1;
      }
    }

    if (!count) throw new Error(`No font files found for ${source.family}`);
    fontSizes[source.id] = { bytes: totalBytes, files: copiedFiles.size };
    console.log(`${source.family}: ${copiedFiles.size} files (${Math.round(totalBytes / 1024)} KB)`);
  }

  await writeFile(path.join(fontsDir, "fonts.css"), `${faces.join("\n")}\n`);
  await writeFile(
    path.join(root, "site/assets/font-sizes.js"),
    `// Generated by scripts/build.mjs. Do not edit by hand.\nexport const fontSizes = ${JSON.stringify(fontSizes, null, 2)};\n`,
  );
}

async function renderSpecimens() {
  const md = new MarkdownIt({
    highlight: (code, language) =>
      hljs.getLanguage(language) ? hljs.highlight(code, { language }).value : md.utils.escapeHtml(code),
  });
  const file = path.join(root, "site/index.html");
  let page = await readFile(file, "utf8");

  for (const name of ["body", "code"]) {
    const slot = new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*(<!-- ${name}:end -->)`);
    if (!slot.test(page)) throw new Error(`The ${name} markers are missing from site/index.html`);
    const html = md.render(await readFile(path.join(root, `content/${name}.md`), "utf8"));
    page = page.replace(slot, (_, start, end) => `${start}\n${html}${end}`);
  }

  await writeFile(file, page);
}

await vendorFonts();
await renderSpecimens();
