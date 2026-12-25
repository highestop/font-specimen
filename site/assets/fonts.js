// Font catalog. System entries come first and are the defaults.
// `stack` is a CSS font-family list; web fonts are declared in ../fonts/fonts.css.
// `installed` fonts cannot be hosted, so they are offered only on devices that have them.
// `group` splits options into separate visual boxes within the same single-choice switch.
// Code fonts must be monospaced, including the Chinese ones.
const system = { zh: "系统", en: "System" };

const systemChinese = {
  id: "system",
  name: system,
  stack: '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "Noto Sans SC"',
};

export const catalog = {
  body: {
    generic: "sans-serif",
    latin: [
      { id: "system", name: system, stack: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui' },
      { id: "source-serif-4", name: "Source Serif 4", stack: '"Source Serif 4"', web: true },
      { id: "plus-jakarta-sans", name: "Plus Jakarta Sans", stack: '"Plus Jakarta Sans"', web: true },
      { id: "pt-sans", name: "PT Sans", stack: '"PT Sans"', web: true },
      { id: "charter", name: "Charter", stack: '"Charter"', installed: true },
      { id: "optima", name: "Optima", stack: '"Optima"', installed: true },
      { id: "nunito", name: "Nunito", stack: '"Nunito"', web: true, group: "playful" },
      { id: "lilita-one", name: "Lilita One", stack: '"Lilita One"', web: true, group: "playful" },
    ],
    chinese: [
      systemChinese,
      {
        id: "noto-sans-sc",
        name: { zh: "思源黑体", en: "Noto Sans SC" },
        stack: '"Noto Sans SC"',
        web: true,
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
      {
        id: "zcool-kuaile",
        name: { zh: "站酷快乐体", en: "ZCOOL KuaiLe" },
        stack: '"ZCOOL KuaiLe"',
        web: true,
        group: "playful",
      },
    ],
  },
  code: {
    generic: "monospace",
    latin: [
      { id: "system", name: system, stack: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" },
      { id: "source-code-pro", name: "Source Code Pro", stack: '"Source Code Pro"', web: true },
      { id: "pt-mono", name: "PT Mono", stack: '"PT Mono"', web: true },
    ],
    chinese: [
      systemChinese,
      {
        id: "lxgw-wenkai-mono",
        name: { zh: "霞鹜文楷等宽", en: "LXGW WenKai Mono" },
        stack: '"LXGW WenKai Mono"',
        web: true,
      },
    ],
  },
};
