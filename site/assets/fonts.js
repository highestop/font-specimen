// Unified font library catalog.
// Each font declares its monospace flag and supported scripts, which determine
// which of the 4 dimensions it participates in:
//   - ui-latin   (proportional + Latin)
//   - ui-zh      (proportional + Chinese)
//   - code-latin (monospace + Latin)
//   - code-zh    (monospace + Chinese)

export const SYSTEM_UI_LATIN = '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui';
export const SYSTEM_CODE_LATIN =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "DejaVu Sans Mono", monospace';
export const SYSTEM_CHINESE =
  '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "Noto Sans SC"';

export const DIMENSIONS = [
  { id: "ui-latin", role: "ui", script: "latin", label: { zh: "UI 英文", en: "UI Latin" }, short: { zh: "UI 英", en: "UI En" } },
  { id: "ui-zh", role: "ui", script: "chinese", label: { zh: "UI 中文", en: "UI 中文" }, short: { zh: "UI 中", en: "UI Zh" } },
  { id: "code-latin", role: "code", script: "latin", label: { zh: "Code 英文", en: "Code Latin" }, short: { zh: "Code 英", en: "Code En" } },
  { id: "code-zh", role: "code", script: "chinese", label: { zh: "Code 中文", en: "Code 中文" }, short: { zh: "Code 中", en: "Code Zh" } },
];

export const systemFont = {
  id: "system",
  name: { zh: "系统", en: "System" },
  short: { zh: "系统", en: "System" },
  system: true,
  license: { zh: "系统默认", en: "System" },
};

export const library = [
  // Proportional Latin (UI Latin)
  {
    id: "source-serif-4",
    name: "Source Serif 4",
    short: "Source Serif 4",
    mono: false,
    dimensions: ["ui-latin"],
    latinStack: '"Source Serif 4"',
    web: true,
    family: "Source Serif 4",
    license: "OFL-1.1",
    commercial: true,
  },
  {
    id: "pt-sans",
    name: "PT Sans",
    short: "PT Sans",
    mono: false,
    dimensions: ["ui-latin"],
    latinStack: '"PT Sans"',
    web: true,
    family: "PT Sans",
    license: "OFL-1.1",
    commercial: true,
  },
  {
    id: "charter",
    name: "Charter",
    short: "Charter",
    mono: false,
    dimensions: ["ui-latin"],
    latinStack: '"Charter"',
    detectFamilies: ["Charter"],
    installed: true,
    family: "Charter",
    license: { zh: "设备内置", en: "Device copy" },
    commercial: false,
    info: {
      zh: "Charter 的许可协议不允许在网页中直接打包分发，只能调用当前设备已安装的本地副本（如 macOS / iOS 系统内置）。",
      en: "Charter’s license does not allow hosting or redistributing font files on the web; it can only use a copy installed on your device (e.g. macOS/iOS).",
    },
  },
  {
    id: "optima",
    name: "Optima",
    short: "Optima",
    mono: false,
    dimensions: ["ui-latin"],
    latinStack: '"Optima"',
    detectFamilies: ["Optima"],
    installed: true,
    family: "Optima",
    license: { zh: "商业字体", en: "Commercial" },
    commercial: false,
    info: {
      zh: "Optima 是商业版权字体，不可公开或免费商用分发，仅调用当前设备已安装的本地副本（如 macOS / iOS 系统内置）。",
      en: "Optima is a commercial typeface that cannot be publicly redistributed; it can only use a copy installed on your device (e.g. macOS/iOS).",
    },
  },
  {
    id: "chalkboard",
    name: "Chalkboard",
    short: "Chalkboard",
    mono: false,
    dimensions: ["ui-latin"],
    latinStack: '"Chalkboard", "Chalkboard SE"',
    detectFamilies: ["Chalkboard", "Chalkboard SE"],
    installed: true,
    family: "Chalkboard",
    license: { zh: "Apple 系统字体", en: "Apple system" },
    commercial: false,
    info: {
      zh: "Chalkboard 为 Apple 专有系统字体，不可公开打包分发或自由商用，仅调用当前设备已安装的本地副本（macOS / iOS 内置）。",
      en: "Chalkboard is a proprietary Apple system font that cannot be publicly redistributed; it can only use the local copy bundled with macOS/iOS.",
    },
  },
  {
    id: "avenir-next",
    name: "Avenir Next",
    short: "Avenir Next",
    mono: false,
    dimensions: ["ui-latin"],
    latinStack: '"Avenir Next"',
    detectFamilies: ["Avenir Next"],
    installed: true,
    family: "Avenir Next",
    license: { zh: "商业字体", en: "Commercial" },
    commercial: false,
    info: {
      zh: "Avenir Next 为 Linotype / Monotype 商业版权字体，不可公开打包分发或免费商用，仅调用当前设备已安装的本地副本（macOS / iOS 内置）。",
      en: "Avenir Next is a commercial Linotype/Monotype typeface that cannot be publicly redistributed; it can only use the local copy bundled with macOS/iOS.",
    },
  },

  // Proportional Bilingual (UI Latin + UI Chinese)
  {
    id: "noto-sans-sc",
    name: { zh: "思源黑体", en: "Noto Sans SC" },
    short: { zh: "思源黑体", en: "Noto Sans SC" },
    mono: false,
    dimensions: ["ui-latin", "ui-zh"],
    latinStack: '"Noto Sans SC Latin"',
    cjkStack: '"Noto Sans SC CJK"',
    nativeStack: '"Noto Sans SC"',
    bilingual: true,
    web: true,
    family: "Noto Sans SC",
    license: "OFL-1.1",
    commercial: true,
  },
  {
    id: "noto-serif-sc",
    name: { zh: "思源宋体", en: "Noto Serif SC" },
    short: { zh: "思源宋体", en: "Noto Serif SC" },
    mono: false,
    dimensions: ["ui-latin", "ui-zh"],
    latinStack: '"Noto Serif SC Latin"',
    cjkStack: '"Noto Serif SC CJK"',
    nativeStack: '"Noto Serif SC"',
    bilingual: true,
    web: true,
    family: "Noto Serif SC",
    license: "OFL-1.1",
    commercial: true,
  },
  {
    id: "lxgw-wenkai",
    name: { zh: "霞鹜文楷", en: "LXGW WenKai" },
    short: { zh: "霞鹜文楷", en: "LXGW WenKai" },
    mono: false,
    dimensions: ["ui-latin", "ui-zh"],
    latinStack: '"LXGW WenKai Latin"',
    cjkStack: '"LXGW WenKai CJK"',
    nativeStack: '"LXGW WenKai"',
    bilingual: true,
    web: true,
    family: "LXGW WenKai",
    license: "OFL-1.1",
    commercial: true,
  },

  // Monospace Latin (Code Latin)
  {
    id: "source-code-pro",
    name: "Source Code Pro",
    short: "Source Code Pro",
    mono: true,
    dimensions: ["code-latin"],
    latinStack: '"Source Code Pro"',
    web: true,
    family: "Source Code Pro",
    license: "OFL-1.1",
    commercial: true,
  },
  {
    id: "pt-mono",
    name: "PT Mono",
    short: "PT Mono",
    mono: true,
    dimensions: ["code-latin"],
    latinStack: '"PT Mono"',
    web: true,
    family: "PT Mono",
    license: "OFL-1.1",
    commercial: true,
  },

  // Monospace Bilingual (Code Latin + Code Chinese)
  {
    id: "lxgw-wenkai-mono",
    name: { zh: "霞鹜文楷等宽", en: "LXGW WenKai Mono" },
    short: { zh: "霞鹜文楷等宽", en: "LXGW Mono" },
    mono: true,
    dimensions: ["code-latin", "code-zh"],
    latinStack: '"LXGW WenKai Mono Latin"',
    cjkStack: '"LXGW WenKai Mono CJK"',
    nativeStack: '"LXGW WenKai Mono"',
    bilingual: true,
    web: true,
    family: "LXGW WenKai Mono",
    license: "OFL-1.1",
    commercial: true,
  },
  {
    id: "noto-sans-mono-cjk-sc",
    name: "Noto Sans Mono CJK SC",
    short: "Noto Mono CJK",
    mono: true,
    dimensions: ["code-latin", "code-zh"],
    latinStack: '"Noto Sans Mono CJK SC Latin"',
    cjkStack: '"Noto Sans Mono CJK SC CJK"',
    nativeStack: '"Noto Sans Mono CJK SC"',
    bilingual: true,
    web: true,
    family: "Noto Sans Mono CJK SC",
    license: "OFL-1.1",
    commercial: true,
    subsetNote: { zh: "常用子集（完整单字重 ~16 MB）", en: "Subset (~16 MB/wt full)" },
  },
  {
    id: "maple-mono-cn",
    name: "Maple Mono CN",
    short: "Maple Mono",
    mono: true,
    dimensions: ["code-latin", "code-zh"],
    latinStack: '"Maple Mono CN Latin"',
    cjkStack: '"Maple Mono CN CJK"',
    nativeStack: '"Maple Mono CN"',
    bilingual: true,
    web: true,
    family: "Maple Mono CN",
    license: "OFL-1.1",
    commercial: true,
    subsetNote: { zh: "常用子集（完整单字重 ~18 MB）", en: "Subset (~18 MB/wt full)" },
  },
];

export function fontsForDimension(dimId) {
  return [systemFont, ...library.filter((font) => font.dimensions.includes(dimId))];
}
