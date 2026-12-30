import {
  DIMENSIONS,
  SYSTEM_CHINESE,
  SYSTEM_CODE_LATIN,
  SYSTEM_UI_LATIN,
  fontsForDimension,
  library,
  systemFont,
} from "./fonts.js?v=48427412f3";
import { fontSizes } from "./font-sizes.js?v=85075f1209";

const zh = navigator.language.toLowerCase().startsWith("zh");
const copy = zh
  ? {
      title: "字体样张",
      subtitle: "入库字体总览 · 4 维度独立选择 · 左 UI 右 Code 同步预览",
      footer: "所有开源字体均与协议文件一同本地托管，无第三方请求与统计。",
      libraryTitle: "入库字体",
      libraryCount: (n) => `共 ${n} 款`,
      collapse: "收起",
      expand: "展开",
      uiPane: "UI · 非等宽",
      codePane: "Code · 等宽",
      commercialYes: "可公开 / 商用",
      commercialNo: "不可公开分发",
      deviceSize: "本机 0 B",
      subsetTag: "子集",
      nativeBadge: "原配",
      loading: "加载中…",
      failed: "部分字体加载失败，请刷新页面重试。",
      notInstalledBadge: "未安装",
      notInstalledOptTitle: (name) => `此设备未安装 ${name}，点击查看说明`,
      notInstalledWarning: (name) =>
        `当前设备未安装 ${name}，无法显示真实字形，下方英文预览已回退为系统默认字体。`,
      ratioLabel: (r) => `实测 ${r}:1`,
      infoAria: (name) => `为什么 ${name} 不能直接托管`,
      theme: { system: "跟随系统", light: "浅色", dark: "深色" },
    }
  : {
      title: "Font Specimen",
      subtitle: "Library catalog with license & size · 4-dimension pickers · UI & Code side by side",
      footer: "All open-source fonts are self-hosted with their licenses. No third-party requests or analytics.",
      libraryTitle: "Font Library",
      libraryCount: (n) => `${n} fonts`,
      collapse: "Hide",
      expand: "Show",
      uiPane: "UI · Proportional",
      codePane: "Code · Monospace",
      commercialYes: "Public & Commercial",
      commercialNo: "Not redistributable",
      deviceSize: "Device 0 B",
      subsetTag: "subset",
      nativeBadge: "Native",
      loading: "Loading…",
      failed: "Some web fonts failed to load. Reload the page to try again.",
      notInstalledBadge: "Not installed",
      notInstalledOptTitle: (name) => `${name} is not installed on this device (click for details)`,
      notInstalledWarning: (name) =>
        `${name} is not installed on this device. Latin text below has fallen back to the system font.`,
      ratioLabel: (r) => `Measured ${r}:1`,
      infoAria: (name) => `Why ${name} uses a device copy`,
      theme: { system: "System", light: "Light", dark: "Dark" },
    };

const SIZES = [14, 16, 18, 20];
const DEFAULT_SIZE = 16;
const THEMES = [
  {
    id: "system",
    svg: '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2" y="2.5" width="12" height="8.5" rx="1.5"/><path d="M5.5 13.5h5M8 11v2.5"/></svg>',
  },
  {
    id: "light",
    svg: '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="2.7"/><path d="M8 1.8v1.4M8 12.8v1.4M1.8 8h1.4M12.8 8h1.4M3.6 3.6l1 1M11.4 11.4l1 1M12.4 3.6l-1 1M4.6 11.4l-1 1"/></svg>',
  },
  {
    id: "dark",
    svg: '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12.8 9.8A5.2 5.2 0 0 1 6.2 3.2a5.2 5.2 0 1 0 6.6 6.6Z"/></svg>',
  },
];

const INFO_ICON =
  '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M8 7.2v3.6M8 5h.01" stroke-linecap="round"/></svg>';
const WARN_ICON =
  '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 2.2 14.2 13H1.8L8 2.2Z" stroke-linejoin="round"/><path d="M8 6.3v3.2M8 11.3h.01" stroke-linecap="round"/></svg>';

const root = document.documentElement;
const params = new URLSearchParams(location.search);
const t = (v) => (typeof v === "string" ? v : v[zh ? "zh" : "en"]);
const shortLabel = (font) => t(font.short ?? font.name);
const dimById = Object.fromEntries(DIMENSIONS.map((d) => [d.id, d]));

root.lang = zh ? "zh-CN" : "en";
document.title = copy.title;
document.getElementById("page-title").textContent = copy.title;
document.getElementById("page-subtitle").textContent = copy.subtitle;
document.getElementById("footer-note").textContent = copy.footer;
document.getElementById("library-title").textContent = copy.libraryTitle;
document.getElementById("library-count").textContent = copy.libraryCount(library.length);
document.getElementById("ui-pane-title").textContent = copy.uiPane;
document.getElementById("code-pane-title").textContent = copy.codePane;
for (const d of DIMENSIONS) {
  document.getElementById(`label-${d.id}`).textContent = t(d.label);
}

const sizeSwitch = document.getElementById("size-switch");
const themeSwitch = document.getElementById("theme-switch");
const libraryPanel = document.getElementById("library-panel");
const libraryToggle = document.getElementById("library-toggle");
const libraryBody = document.getElementById("library-body");
const uiCard = document.getElementById("ui-card");
const uiPair = document.getElementById("ui-pair");
const uiBadges = document.getElementById("ui-badges");
const uiWarning = document.getElementById("ui-warning");
const uiSpecimen = document.getElementById("ui-specimen");
const codePair = document.getElementById("code-pair");
const codeBadges = document.getElementById("code-badges");
const codeSpecimen = document.getElementById("code-specimen");
const statusEl = document.getElementById("status");
const measureBox = document.getElementById("measure-box");

// Detect device-installed fonts (Charter / Optima / Chalkboard / Avenir Next).
function isAnyFamilyInstalled(families) {
  const ctx = document.createElement("canvas").getContext("2d");
  const measure = (stack) => {
    ctx.font = `72px ${stack}`;
    return ctx.measureText("Hamburgefonstiv 0123").width;
  };
  return families.some((family) =>
    ["monospace", "serif", "sans-serif"].some(
      (fallback) => measure(`"${family}", ${fallback}`) !== measure(fallback),
    ),
  );
}

const installedMap = new Map();
for (const font of library) {
  if (font.installed) {
    installedMap.set(font.id, isAnyFamilyInstalled(font.detectFamilies ?? [font.family]));
  }
}

const state = {
  "ui-latin": "system",
  "ui-zh": "system",
  "code-latin": "system",
  "code-zh": "system",
  size: SIZES.includes(Number(params.get("size"))) ? Number(params.get("size")) : DEFAULT_SIZE,
  theme: THEMES.some((th) => th.id === params.get("theme")) ? params.get("theme") : "system",
  collapsed: false,
};

for (const d of DIMENSIONS) {
  const saved = params.get(d.id);
  if (saved && fontsForDimension(d.id).some((f) => f.id === saved)) {
    state[d.id] = saved;
  }
}

function syncUrl() {
  const setOrDel = (k, v, def) => {
    if (String(v) === String(def)) params.delete(k);
    else params.set(k, String(v));
  };
  for (const d of DIMENSIONS) setOrDel(d.id, state[d.id], "system");
  setOrDel("size", state.size, DEFAULT_SIZE);
  setOrDel("theme", state.theme, "system");
  const q = params.toString();
  history.replaceState(null, "", `${location.pathname}${q ? `?${q}` : ""}${location.hash}`);
}

function formatBytes(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function findFont(id) {
  if (id === "system") return systemFont;
  return library.find((f) => f.id === id) ?? systemFont;
}

function buildFontStack(role, latFont, zhFont) {
  const generic = role === "code" ? "monospace" : "sans-serif";
  const sysLatin = role === "code" ? SYSTEM_CODE_LATIN : SYSTEM_UI_LATIN;

  if (latFont.id === zhFont.id && latFont.nativeStack) {
    return `${latFont.nativeStack}, ${generic}`;
  }
  const latStack = latFont.system ? sysLatin : latFont.latinStack;
  if (zhFont.system) {
    return `${latStack}, ${SYSTEM_CHINESE}, ${generic}`;
  }
  return `${zhFont.cjkStack}, ${latStack}, ${SYSTEM_CHINESE}, ${generic}`;
}

function measureCjkRatio(stack) {
  measureBox.style.fontFamily = stack;
  measureBox.textContent = "中文等宽对齐测试样本";
  const cnW = measureBox.getBoundingClientRect().width;
  measureBox.textContent = "abcdefghij";
  const enW = measureBox.getBoundingClientRect().width;
  return enW ? cnW / enW : null;
}

function updateCodeRatio() {
  const badge = codeBadges.querySelector(".ratio-badge");
  if (!badge) return;
  const ratio = measureCjkRatio(codeSpecimen.style.fontFamily);
  if (!ratio) return;
  badge.textContent = copy.ratioLabel(ratio.toFixed(2));
  const exact = Math.abs(ratio - 2.0) <= 0.04;
  badge.classList.toggle("ok", exact);
  badge.classList.toggle("warn", !exact);
}

function createInfoTooltip(font) {
  const nameText = t(font.name);
  const wrap = document.createElement("span");
  wrap.className = "info-wrap";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "info-btn";
  btn.setAttribute("aria-label", copy.infoAria(nameText));
  btn.innerHTML = INFO_ICON;

  const pop = document.createElement("span");
  pop.className = "info-popover";
  pop.setAttribute("role", "tooltip");
  pop.textContent = t(font.info);

  wrap.append(btn, pop);
  return wrap;
}

const loadedFamilies = new Set();

function renderLibraryCatalog() {
  libraryBody.innerHTML = "";

  for (const font of library) {
    const missing = Boolean(font.installed && !installedMap.get(font.id));
    const row = document.createElement("div");
    row.className = "lib-row";

    const main = document.createElement("div");
    main.className = "lib-main";

    if (missing) {
      const dot = document.createElement("span");
      dot.className = "missing-dot";
      dot.title = copy.notInstalledOptTitle(t(font.name));
      main.append(dot);
    }

    const name = document.createElement("span");
    name.className = "lib-name";
    name.textContent = t(font.name);
    main.append(name);

    const dims = document.createElement("div");
    dims.className = "lib-dims";
    for (const dimId of font.dimensions) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "dim-chip";
      chip.textContent = t(dimById[dimId].short);
      chip.setAttribute("aria-pressed", String(state[dimId] === font.id));
      chip.addEventListener("click", () => {
        state[dimId] = font.id;
        syncUrl();
        renderAll();
      });
      dims.append(chip);
    }
    main.append(dims);

    const meta = document.createElement("div");
    meta.className = "lib-meta";

    const licBadge = document.createElement("span");
    licBadge.className = `badge ${font.commercial ? "ok" : "warn"}`;
    licBadge.textContent = `${t(font.license)} · ${font.commercial ? copy.commercialYes : copy.commercialNo}`;
    meta.append(licBadge);

    if (font.info) {
      meta.append(createInfoTooltip(font));
    }

    const sizeEl = document.createElement("span");
    sizeEl.className = "lib-size";
    if (font.installed) {
      sizeEl.textContent = copy.deviceSize;
    } else {
      const info = fontSizes[font.id];
      const formatted = info ? formatBytes(info.bytes) : "—";
      sizeEl.textContent = font.subsetNote ? `${formatted} ${copy.subsetTag}` : formatted;
      if (font.subsetNote) sizeEl.title = t(font.subsetNote);
      else if (info) sizeEl.title = `${info.files} woff2`;
    }
    meta.append(sizeEl);

    row.append(main, meta);
    libraryBody.append(row);
  }
}

function renderPickers() {
  for (const d of DIMENSIONS) {
    const container = document.getElementById(`picker-${d.id}`);
    container.innerHTML = "";
    for (const font of fontsForDimension(d.id)) {
      const missing = Boolean(font.installed && !installedMap.get(font.id));
      const loading = Boolean(font.web && !loadedFamilies.has(font.family));
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "seg-btn";
      if (missing) btn.classList.add("is-missing-opt");
      if (loading) btn.classList.add("is-loading");
      btn.setAttribute("aria-pressed", String(state[d.id] === font.id));

      if (missing) {
        const dot = document.createElement("span");
        dot.className = "missing-dot";
        dot.setAttribute("aria-hidden", "true");
        btn.append(dot);
        btn.title = copy.notInstalledOptTitle(t(font.name));
      } else if (loading) {
        btn.title = copy.loading;
      }

      btn.append(document.createTextNode(shortLabel(font)));
      btn.addEventListener("click", () => {
        state[d.id] = font.id;
        syncUrl();
        renderAll();
      });
      container.append(btn);
    }
  }
}

function renderPreviews() {
  // UI Pane
  const uiLat = findFont(state["ui-latin"]);
  const uiZh = findFont(state["ui-zh"]);
  const uiStack = buildFontStack("ui", uiLat, uiZh);
  const uiMissing = Boolean(uiLat.installed && !installedMap.get(uiLat.id));

  uiCard.classList.toggle("is-missing", uiMissing);
  uiPair.textContent =
    uiLat.id === uiZh.id && uiLat.bilingual
      ? `${shortLabel(uiLat)} · ${copy.nativeBadge}`
      : `${shortLabel(uiLat)} + ${shortLabel(uiZh)}`;

  uiBadges.innerHTML = "";
  if (uiMissing) {
    const b = document.createElement("span");
    b.className = "badge warn";
    b.textContent = copy.notInstalledBadge;
    uiBadges.append(b);
  }
  for (const lic of [...new Set([t(uiLat.license), t(uiZh.license)])]) {
    const b = document.createElement("span");
    b.className = "badge";
    b.textContent = lic;
    uiBadges.append(b);
  }
  if (uiLat.info) {
    uiBadges.append(createInfoTooltip(uiLat));
  }

  if (uiMissing) {
    uiWarning.hidden = false;
    uiWarning.innerHTML = WARN_ICON;
    const span = document.createElement("span");
    span.textContent = copy.notInstalledWarning(t(uiLat.name));
    uiWarning.append(span);
  } else {
    uiWarning.hidden = true;
    uiWarning.innerHTML = "";
  }
  uiSpecimen.style.fontFamily = uiStack;

  // Code Pane
  const codeLat = findFont(state["code-latin"]);
  const codeZh = findFont(state["code-zh"]);
  const codeStack = buildFontStack("code", codeLat, codeZh);

  codePair.textContent =
    codeLat.id === codeZh.id && codeLat.bilingual
      ? `${shortLabel(codeLat)} · ${copy.nativeBadge}`
      : `${shortLabel(codeLat)} + ${shortLabel(codeZh)}`;

  codeBadges.innerHTML = "";
  const ratioBadge = document.createElement("span");
  ratioBadge.className = "badge ratio-badge";
  ratioBadge.textContent = copy.loading;
  codeBadges.append(ratioBadge);

  for (const lic of [...new Set([t(codeLat.license), t(codeZh.license)])]) {
    const b = document.createElement("span");
    b.className = "badge";
    b.textContent = lic;
    codeBadges.append(b);
  }
  codeSpecimen.style.fontFamily = codeStack;

  requestAnimationFrame(updateCodeRatio);
}

function renderAll() {
  renderLibraryCatalog();
  renderPickers();
  renderPreviews();
}

function applyCollapse() {
  libraryPanel.classList.toggle("is-collapsed", state.collapsed);
  libraryBody.hidden = state.collapsed;
  libraryToggle.setAttribute("aria-expanded", String(!state.collapsed));
  libraryToggle.textContent = state.collapsed ? copy.expand : copy.collapse;
}

function applyTheme() {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved = state.theme === "system" ? (prefersDark ? "dark" : "light") : state.theme;
  root.setAttribute("data-theme", resolved);
  for (const btn of themeSwitch.querySelectorAll(".seg-btn")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.theme === state.theme));
  }
}

function applySize() {
  root.style.setProperty("--base-size", `${state.size}px`);
  for (const btn of sizeSwitch.querySelectorAll(".seg-btn")) {
    btn.setAttribute("aria-pressed", String(Number(btn.dataset.size) === state.size));
  }
}

function buildTopControls() {
  for (const s of SIZES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seg-btn";
    btn.dataset.size = String(s);
    btn.textContent = `${s}px`;
    btn.addEventListener("click", () => {
      state.size = s;
      syncUrl();
      applySize();
    });
    sizeSwitch.append(btn);
  }

  for (const th of THEMES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seg-btn";
    btn.dataset.theme = th.id;
    btn.title = copy.theme[th.id];
    btn.setAttribute("aria-label", copy.theme[th.id]);
    btn.innerHTML = th.svg;
    btn.addEventListener("click", () => {
      state.theme = th.id;
      syncUrl();
      applyTheme();
    });
    themeSwitch.append(btn);
  }

  libraryToggle.addEventListener("click", () => {
    state.collapsed = !state.collapsed;
    applyCollapse();
  });
}

async function preloadWebFonts() {
  const sampleText = `${uiSpecimen.textContent || ""}${codeSpecimen.textContent || ""}`;
  const tasks = library
    .filter((f) => f.web)
    .map(async (font) => {
      const families = [font.family];
      if (font.bilingual) families.push(`${font.family} CJK`, `${font.family} Latin`);
      const styles = ["400", "700", "italic 400"];
      try {
        const checks = [];
        for (const fam of families) {
          for (const style of styles) {
            checks.push(document.fonts.load(`${style} 16px "${fam}"`, sampleText));
          }
        }
        const res = await Promise.all(checks);
        if (!res.flat().length) throw new Error(`No faces for ${font.family}`);
        loadedFamilies.add(font.family);
        renderPickers();
        updateCodeRatio();
      } catch {
        statusEl.textContent = copy.failed;
      }
    });
  await Promise.allSettled(tasks);
  updateCodeRatio();
}

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);

buildTopControls();
applyCollapse();
applyTheme();
applySize();
renderAll();
preloadWebFonts();
