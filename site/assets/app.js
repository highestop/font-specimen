import { SYSTEM_CHINESE, SYSTEM_CODE_LATIN, SYSTEM_UI_LATIN, scenes } from "./fonts.js?v=c23f312d2d";

const zh = navigator.language.toLowerCase().startsWith("zh");
const copy = zh
  ? {
      title: "字体样张",
      subtitle: "界面（非等宽）与代码（等宽）分开预览，自由搭配中英文字体",
      footer: "所有开源字体均与协议文件一同本地托管，无第三方请求与统计。",
      sceneTitle: { ui: "界面样张", code: "代码样张" },
      latinLabel: "英文",
      chineseLabel: "中文",
      nativeBadge: "原配",
      loading: "加载中…",
      failed: "部分字体加载失败，请刷新页面重试。",
      notInstalledBadge: "未安装",
      notInstalledOptTitle: (name) => `此设备未安装 ${name}，点击查看原因`,
      notInstalledWarning: (name) =>
        `当前设备未安装 ${name}，无法显示真实字形，下方英文预览已回退为系统默认字体。`,
      ratioLabel: (r) => `实测 ${r}:1`,
      infoAria: (name) => `为什么 ${name} 不能直接托管`,
      theme: { system: "跟随系统", light: "浅色", dark: "深色" },
    }
  : {
      title: "Font Specimen",
      subtitle: "Separate UI (proportional) and Code (monospace) previews with independent Latin and Chinese pickers",
      footer: "All open-source fonts are self-hosted with their licenses. No third-party requests or analytics.",
      sceneTitle: { ui: "UI Specimen", code: "Code Specimen" },
      latinLabel: "Latin",
      chineseLabel: "中文",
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

root.lang = zh ? "zh-CN" : "en";
document.title = copy.title;
document.getElementById("page-title").textContent = copy.title;
document.getElementById("page-subtitle").textContent = copy.subtitle;
document.getElementById("footer-note").textContent = copy.footer;
document.getElementById("latin-picker-label").textContent = copy.latinLabel;
document.getElementById("chinese-picker-label").textContent = copy.chineseLabel;

const sceneSwitch = document.getElementById("scene-switch");
const sizeSwitch = document.getElementById("size-switch");
const themeSwitch = document.getElementById("theme-switch");
const previewCard = document.getElementById("preview-card");
const previewTitle = document.getElementById("preview-title");
const previewPair = document.getElementById("preview-pair");
const previewBadges = document.getElementById("preview-badges");
const previewWarning = document.getElementById("preview-warning");
const previewSpecimen = document.getElementById("preview-specimen");
const latinPicker = document.getElementById("latin-picker");
const chinesePicker = document.getElementById("chinese-picker");
const statusEl = document.getElementById("status");
const bodyTemplate = document.getElementById("body-specimen");
const codeTemplate = document.getElementById("code-specimen");
const measureBox = document.getElementById("measure-box");

// Detect device-installed fonts (Charter / Optima).
function isInstalled(family) {
  const ctx = document.createElement("canvas").getContext("2d");
  const measure = (stack) => {
    ctx.font = `72px ${stack}`;
    return ctx.measureText("Hamburgefonstiv 0123").width;
  };
  return ["monospace", "serif", "sans-serif"].some(
    (fallback) => measure(`"${family}", ${fallback}`) !== measure(fallback),
  );
}

const installedMap = new Map();
for (const scene of Object.values(scenes)) {
  for (const font of [...scene.latin, ...scene.chinese]) {
    if (font.installed) installedMap.set(font.id, isInstalled(font.family));
  }
}

const sceneSelection = {
  ui: { latin: "system", chinese: "system" },
  code: { latin: "system", chinese: "system" },
};

const state = {
  scene: params.get("scene") === "code" ? "code" : "ui",
  size: SIZES.includes(Number(params.get("size"))) ? Number(params.get("size")) : DEFAULT_SIZE,
  theme: THEMES.some((th) => th.id === params.get("theme")) ? params.get("theme") : "system",
};

function currentCfg() {
  return scenes[state.scene];
}

function currentSel() {
  return sceneSelection[state.scene];
}

// Restore URL parameters for active scene.
{
  const cfg = currentCfg();
  const sel = currentSel();
  const lat = params.get("latin");
  const zhf = params.get("zh");
  if (cfg.latin.some((f) => f.id === lat)) sel.latin = lat;
  if (cfg.chinese.some((f) => f.id === zhf)) sel.chinese = zhf;
}

function syncUrl() {
  const sel = currentSel();
  const setOrDel = (k, v, def) => {
    if (String(v) === String(def)) params.delete(k);
    else params.set(k, String(v));
  };
  setOrDel("scene", state.scene, "ui");
  setOrDel("latin", sel.latin, "system");
  setOrDel("zh", sel.chinese, "system");
  setOrDel("size", state.size, DEFAULT_SIZE);
  setOrDel("theme", state.theme, "system");
  const q = params.toString();
  history.replaceState(null, "", `${location.pathname}${q ? `?${q}` : ""}${location.hash}`);
}

function buildFontStack(sceneCfg, latFont, zhFont) {
  const generic = sceneCfg.generic;
  const sysLatin = sceneCfg.id === "code" ? SYSTEM_CODE_LATIN : SYSTEM_UI_LATIN;

  if (latFont.id === zhFont.id && latFont.nativeStack) {
    return `${latFont.nativeStack}, ${generic}`;
  }
  const latStack = latFont.system ? sysLatin : latFont.stack;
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
  if (state.scene !== "code") return;
  const badge = previewBadges.querySelector(".ratio-badge");
  if (!badge) return;
  const ratio = measureCjkRatio(previewSpecimen.style.fontFamily);
  if (!ratio) return;
  badge.textContent = copy.ratioLabel(ratio.toFixed(2));
  const exact = Math.abs(ratio - 2.0) <= 0.04;
  badge.classList.toggle("ok", exact);
  badge.classList.toggle("warn", !exact);
}

const loadedFamilies = new Set();

function renderPickerGroups(container, list, selectedId, onPick) {
  container.innerHTML = "";
  const buckets = new Map();
  for (const font of list) {
    const key = font.playful ? "playful" : "main";
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(font);
  }

  for (const fontsInGroup of buckets.values()) {
    const seg = document.createElement("div");
    seg.className = "segmented";
    for (const font of fontsInGroup) {
      const missing = Boolean(font.installed && !installedMap.get(font.id));
      const loading = Boolean(font.web && !loadedFamilies.has(font.family));
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "seg-btn";
      if (missing) btn.classList.add("is-missing-opt");
      if (loading) btn.classList.add("is-loading");
      btn.dataset.fontId = font.id;
      btn.setAttribute("aria-pressed", String(selectedId === font.id));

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
      btn.addEventListener("click", () => onPick(font.id));
      seg.append(btn);
    }
    container.append(seg);
  }
}

function renderPreview() {
  const cfg = currentCfg();
  const sel = currentSel();
  const latFont = cfg.latin.find((f) => f.id === sel.latin) ?? cfg.latin[0];
  const zhFont = cfg.chinese.find((f) => f.id === sel.chinese) ?? cfg.chinese[0];
  const stack = buildFontStack(cfg, latFont, zhFont);
  const template = state.scene === "code" ? codeTemplate : bodyTemplate;
  const latMissing = Boolean(latFont.installed && !installedMap.get(latFont.id));

  previewCard.dataset.scene = state.scene;
  previewCard.classList.toggle("is-missing", latMissing);
  previewTitle.textContent = copy.sceneTitle[state.scene];
  previewPair.textContent =
    latFont.id === zhFont.id && latFont.bilingual
      ? `${shortLabel(latFont)} · ${copy.nativeBadge}`
      : `${shortLabel(latFont)} + ${shortLabel(zhFont)}`;

  // Badges & Charter/Optima info tooltip
  previewBadges.innerHTML = "";
  if (state.scene === "code") {
    const ratioBadge = document.createElement("span");
    ratioBadge.className = "badge ratio-badge";
    ratioBadge.textContent = copy.loading;
    previewBadges.append(ratioBadge);
  }

  if (latMissing) {
    const warnBadge = document.createElement("span");
    warnBadge.className = "badge warn";
    warnBadge.textContent = copy.notInstalledBadge;
    previewBadges.append(warnBadge);
  }

  const licenses = [...new Set([t(latFont.license), t(zhFont.license)])];
  for (const lic of licenses) {
    const b = document.createElement("span");
    b.className = "badge";
    b.textContent = lic;
    previewBadges.append(b);
  }

  if (latFont.info) {
    const nameText = t(latFont.name);
    const infoWrap = document.createElement("span");
    infoWrap.className = "info-wrap";

    const infoBtn = document.createElement("button");
    infoBtn.type = "button";
    infoBtn.className = "info-btn";
    infoBtn.setAttribute("aria-label", copy.infoAria(nameText));
    infoBtn.innerHTML = INFO_ICON;

    const popover = document.createElement("span");
    popover.className = "info-popover";
    popover.setAttribute("role", "tooltip");
    popover.textContent = t(latFont.info);

    infoWrap.append(infoBtn, popover);
    previewBadges.append(infoWrap);
  }

  // Pickers
  renderPickerGroups(latinPicker, cfg.latin, sel.latin, (id) => {
    sel.latin = id;
    syncUrl();
    renderPreview();
  });
  renderPickerGroups(chinesePicker, cfg.chinese, sel.chinese, (id) => {
    sel.chinese = id;
    syncUrl();
    renderPreview();
  });

  // Missing device font warning banner
  if (latMissing) {
    previewWarning.hidden = false;
    previewWarning.innerHTML = WARN_ICON;
    const span = document.createElement("span");
    span.textContent = copy.notInstalledWarning(t(latFont.name));
    previewWarning.append(span);
  } else {
    previewWarning.hidden = true;
    previewWarning.innerHTML = "";
  }

  // Specimen content (swap template only when scene changes)
  if (previewSpecimen.dataset.loadedScene !== state.scene) {
    previewSpecimen.dataset.loadedScene = state.scene;
    previewSpecimen.innerHTML = "";
    previewSpecimen.append(template.content.cloneNode(true));
  }
  previewSpecimen.style.fontFamily = stack;

  requestAnimationFrame(updateCodeRatio);
}

function applyScene() {
  for (const btn of sceneSwitch.querySelectorAll(".seg-btn")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.scene === state.scene));
  }
  renderPreview();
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
  for (const scene of Object.values(scenes)) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seg-btn";
    btn.dataset.scene = scene.id;
    btn.textContent = t(scene.label);
    btn.addEventListener("click", () => {
      if (state.scene === scene.id) return;
      state.scene = scene.id;
      syncUrl();
      applyScene();
    });
    sceneSwitch.append(btn);
  }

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
}

async function preloadWebFonts() {
  const sampleText = `${bodyTemplate.content.textContent || ""}${codeTemplate.content.textContent || ""}`;
  const seen = new Map();
  for (const scene of Object.values(scenes)) {
    for (const font of [...scene.latin, ...scene.chinese]) {
      if (!font.web) continue;
      const entry = seen.get(font.family) ?? { family: font.family, cjk: false, latin: false };
      if (font.cjkStack) entry.cjk = true;
      if (font.bilingual) entry.latin = true;
      seen.set(font.family, entry);
    }
  }

  const tasks = [...seen.values()].map(async (entry) => {
    const families = [entry.family];
    if (entry.cjk) families.push(`${entry.family} CJK`);
    if (entry.latin) families.push(`${entry.family} Latin`);
    const styles = ["400", "700", "italic 400"];
    try {
      const checks = [];
      for (const fam of families) {
        for (const style of styles) {
          checks.push(document.fonts.load(`${style} 16px "${fam}"`, sampleText));
        }
      }
      const res = await Promise.all(checks);
      if (!res.flat().length) throw new Error(`No faces for ${entry.family}`);
      loadedFamilies.add(entry.family);
      renderPreview();
    } catch {
      statusEl.textContent = copy.failed;
    }
  });
  await Promise.allSettled(tasks);
  updateCodeRatio();
}

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);

buildTopControls();
applyTheme();
applySize();
applyScene();
preloadWebFonts();
