import { categories, fonts } from "./fonts.js?v=adb8d718ee";

const zh = navigator.language.toLowerCase().startsWith("zh");
const copy = zh
  ? {
      title: "字体样张",
      subtitle: "同一份精简样张，直接对比所有界面与代码字体效果",
      footer: "所有开源字体均与协议文件一同本地托管，无第三方请求与统计。",
      playful: "趣味",
      loading: "加载中…",
      failed: "部分字体加载失败，请刷新页面重试。",
      notInstalledBadge: "未安装",
      notInstalledWarning: (name) =>
        `当前设备未安装 ${name}，无法显示真实字形，下方预览已回退为系统默认字体。`,
      ratioLabel: (r) => `实测 ${r}:1`,
      infoAria: (name) => `为什么 ${name} 不能直接托管`,
      theme: { system: "跟随系统", light: "浅色", dark: "深色" },
    }
  : {
      title: "Font Specimen",
      subtitle: "Every interface and code typeface previewed side by side with identical text",
      footer: "All open-source fonts are self-hosted with their licenses. No third-party requests or analytics.",
      playful: "Playful",
      loading: "Loading…",
      failed: "Some web fonts failed to load. Reload the page to try again.",
      notInstalledBadge: "Not installed",
      notInstalledWarning: (name) =>
        `${name} is not installed on this device. The preview below has fallen back to the system font.`,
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

root.lang = zh ? "zh-CN" : "en";
document.title = copy.title;
document.getElementById("page-title").textContent = copy.title;
document.getElementById("page-subtitle").textContent = copy.subtitle;
document.getElementById("footer-note").textContent = copy.footer;

const categorySwitch = document.getElementById("category-switch");
const sizeSwitch = document.getElementById("size-switch");
const themeSwitch = document.getElementById("theme-switch");
const gallery = document.getElementById("gallery");
const statusEl = document.getElementById("status");
const specimenTemplate = document.getElementById("specimen-template");
const measureBox = document.getElementById("measure-box");

const state = {
  cat: categories.some((c) => c.id === params.get("cat")) ? params.get("cat") : "all",
  size: SIZES.includes(Number(params.get("size"))) ? Number(params.get("size")) : DEFAULT_SIZE,
  theme: THEMES.some((th) => th.id === params.get("theme")) ? params.get("theme") : "system",
};

function saveParam(key, value, fallback) {
  if (String(value) === String(fallback)) params.delete(key);
  else params.set(key, String(value));
  const query = params.toString();
  history.replaceState(null, "", `${location.pathname}${query ? `?${query}` : ""}${location.hash}`);
}

// Detect whether a device-only font (Charter / Optima) is actually installed locally.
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

const installedState = new Map();
for (const font of fonts) {
  if (font.installed) installedState.set(font.id, isInstalled(font.family));
}

function measureCjkRatio(stack) {
  measureBox.style.fontFamily = stack;
  measureBox.textContent = "中文等宽对齐测试样本";
  const cnW = measureBox.getBoundingClientRect().width;
  measureBox.textContent = "abcdefghij";
  const enW = measureBox.getBoundingClientRect().width;
  return enW ? cnW / enW : null;
}

function updateMonoRatios() {
  for (const font of fonts) {
    if (!font.mono) continue;
    const badge = document.getElementById(`ratio-${font.id}`);
    if (!badge) continue;
    const ratio = measureCjkRatio(font.stack);
    if (!ratio) continue;
    badge.textContent = copy.ratioLabel(ratio.toFixed(2));
    const exact = Math.abs(ratio - 2.0) <= 0.04;
    badge.classList.toggle("ok", exact);
    badge.classList.toggle("warn", !exact);
  }
}

function createCard(font) {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.id = font.id;
  if (font.mono) card.dataset.mono = "true";

  const missing = font.installed && !installedState.get(font.id);
  if (missing) card.classList.add("is-missing");

  const nameText = t(font.name);
  const subText = font.sub ? t(font.sub) : "";

  const head = document.createElement("div");
  head.className = "card-head";

  const titleWrap = document.createElement("div");
  titleWrap.className = "card-title-wrap";
  const h3 = document.createElement("h3");
  h3.className = "card-name";
  h3.textContent = nameText;
  titleWrap.append(h3);
  if (subText) {
    const sub = document.createElement("span");
    sub.className = "card-sub";
    sub.textContent = subText;
    titleWrap.append(sub);
  }

  const badges = document.createElement("div");
  badges.className = "badges";

  if (font.playful) {
    const b = document.createElement("span");
    b.className = "badge";
    b.textContent = copy.playful;
    badges.append(b);
  }

  if (font.mono) {
    const ratioBadge = document.createElement("span");
    ratioBadge.className = "badge";
    ratioBadge.id = `ratio-${font.id}`;
    ratioBadge.textContent = copy.loading;
    badges.append(ratioBadge);
  }

  if (missing) {
    const warnBadge = document.createElement("span");
    warnBadge.className = "badge warn";
    warnBadge.textContent = copy.notInstalledBadge;
    badges.append(warnBadge);
  }

  const licenseBadge = document.createElement("span");
  licenseBadge.className = "badge";
  licenseBadge.textContent = t(font.license);
  badges.append(licenseBadge);

  if (font.info) {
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
    popover.textContent = t(font.info);

    infoWrap.append(infoBtn, popover);
    badges.append(infoWrap);
  }

  if (font.web) {
    const loadBadge = document.createElement("span");
    loadBadge.className = "badge loading";
    loadBadge.id = `load-${font.id}`;
    loadBadge.textContent = copy.loading;
    badges.append(loadBadge);
  }

  head.append(titleWrap, badges);
  card.append(head);

  if (missing) {
    const warn = document.createElement("div");
    warn.className = "card-warning";
    warn.setAttribute("role", "alert");
    warn.innerHTML = WARN_ICON;
    const text = document.createElement("span");
    text.textContent = copy.notInstalledWarning(nameText);
    warn.append(text);
    card.append(warn);
  }

  const wrap = document.createElement("div");
  wrap.className = "specimen-wrap";

  const specimen = document.createElement("div");
  specimen.className = "specimen";
  specimen.lang = "zh-CN";
  specimen.style.fontFamily = font.stack;
  specimen.append(specimenTemplate.content.cloneNode(true));

  wrap.append(specimen);
  card.append(wrap);

  return card;
}

function renderGallery() {
  gallery.innerHTML = "";
  const visibleCategories =
    state.cat === "all" ? categories.filter((c) => c.id !== "all") : categories.filter((c) => c.id === state.cat);

  for (const cat of visibleCategories) {
    const list = fonts.filter((f) => f.category === cat.id);
    if (!list.length) continue;

    const group = document.createElement("section");
    group.className = "group";
    group.setAttribute("aria-label", t(cat.label));

    if (state.cat === "all") {
      const head = document.createElement("div");
      head.className = "group-head";
      const h2 = document.createElement("h2");
      h2.className = "group-title";
      h2.textContent = `${t(cat.label)} · ${list.length}`;
      head.append(h2);
      group.append(head);
    }

    const cards = document.createElement("div");
    cards.className = "cards";
    for (const font of list) cards.append(createCard(font));
    group.append(cards);
    gallery.append(group);
  }

  requestAnimationFrame(updateMonoRatios);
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

function applyCategory() {
  for (const btn of categorySwitch.querySelectorAll(".seg-btn")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.cat === state.cat));
  }
  renderGallery();
  refreshLoadBadges();
}

function buildControls() {
  for (const cat of categories) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seg-btn";
    btn.dataset.cat = cat.id;
    const count = cat.id === "all" ? fonts.length : fonts.filter((f) => f.category === cat.id).length;
    btn.innerHTML = `${t(cat.label)} <span class="seg-count">${count}</span>`;
    btn.addEventListener("click", () => {
      state.cat = cat.id;
      saveParam("cat", state.cat, "all");
      applyCategory();
    });
    categorySwitch.append(btn);
  }

  for (const s of SIZES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seg-btn";
    btn.dataset.size = String(s);
    btn.textContent = `${s}px`;
    btn.addEventListener("click", () => {
      state.size = s;
      saveParam("size", state.size, DEFAULT_SIZE);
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
      saveParam("theme", state.theme, "system");
      applyTheme();
    });
    themeSwitch.append(btn);
  }
}

const loadedFonts = new Set();

function refreshLoadBadges() {
  for (const font of fonts) {
    if (!font.web) continue;
    const badge = document.getElementById(`load-${font.id}`);
    if (badge && loadedFonts.has(font.id)) badge.remove();
  }
}

async function preloadWebFonts() {
  const sampleText = specimenTemplate.content.textContent || "";
  const tasks = fonts
    .filter((f) => f.web)
    .map(async (font) => {
      const styles = ["400", "700", "italic 400"];
      try {
        const faces = await Promise.all(
          styles.map((style) => document.fonts.load(`${style} 16px "${font.family}"`, sampleText)),
        );
        if (!faces.flat().length) throw new Error(`No faces for ${font.family}`);
        loadedFonts.add(font.id);
        refreshLoadBadges();
        updateMonoRatios();
      } catch {
        statusEl.textContent = copy.failed;
      }
    });
  await Promise.allSettled(tasks);
  updateMonoRatios();
}

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);

buildControls();
applyTheme();
applySize();
applyCategory();
preloadWebFonts();
