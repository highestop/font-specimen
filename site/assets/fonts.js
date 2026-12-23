// Font catalog. System entries come first and are the defaults.
// `stack` is a CSS font-family list; web fonts are declared in ../fonts/fonts.css.
const systemLatin = { zh: "系统英文", en: "System Latin" };

const chinese = [
  {
    id: "system",
    name: { zh: "系统中文", en: "System Chinese" },
    stack: '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "Noto Sans SC"',
  },
  {
    id: "noto-serif-sc",
    name: { zh: "思源宋体", en: "Noto Serif SC" },
    stack: '"Noto Serif SC"',
    web: true,
  },
  {
    id: "lxgw-wenkai",
    name: { zh: "霞鹜文楷", en: "LXGW WenKai" },
    stack: '"LXGW WenKai"',
    web: true,
  },
];

export const catalog = {
  body: {
    generic: "sans-serif",
    latin: [
      { id: "system", name: systemLatin, stack: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui' },
      { id: "source-serif-4", name: "Source Serif 4", stack: '"Source Serif 4"', web: true },
      { id: "plus-jakarta-sans", name: "Plus Jakarta Sans", stack: '"Plus Jakarta Sans"', web: true },
    ],
    chinese,
  },
  code: {
    generic: "monospace",
    latin: [
      { id: "system", name: systemLatin, stack: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" },
      { id: "source-code-pro", name: "Source Code Pro", stack: '"Source Code Pro"', web: true },
    ],
    chinese,
  },
};
