import { catalog } from "./fonts.js";

const zh = navigator.language.toLowerCase().startsWith("zh");
const messages = zh
  ? {
      title: "字体样张",
      body: "正文",
      code: "代码",
      latin: "英文",
      chinese: "中文",
      size: "字号",
      controls: "字体设置",
      failed: "字体加载失败，请刷新页面后重试",
    }
  : {
      title: "Font Specimen",
      body: "Body",
      code: "Code",
      latin: "Latin",
      chinese: "Chinese",
      size: "Size",
      controls: "Font settings",
      failed: "Couldn’t load the font. Reload the page to try again.",
    };

const DEFAULT_SIZE = 16;
const root = document.documentElement;
const article = document.querySelector("article");
const bar = document.querySelector("header");
const status = document.querySelector("#status");
const size = document.querySelector("#size");
const selects = [...document.querySelectorAll("select")];
const params = new URLSearchParams(location.search);

root.lang = zh ? "zh-CN" : "en";
document.title = messages.title;
document.querySelector("form").setAttribute("aria-label", messages.controls);
for (const node of document.querySelectorAll("[data-text]")) node.textContent = messages[node.dataset.text];

const optionsFor = ({ dataset }) => catalog[dataset.role][dataset.script];
const label = ({ name }) => (typeof name === "string" ? name : name[zh ? "zh" : "en"]);

function save(key, value, fallback) {
  if (value === fallback) params.delete(key);
  else params.set(key, value);
  const query = params.toString();
  history.replaceState(null, "", `${location.pathname}${query ? `?${query}` : ""}${location.hash}`);
}

// Keep the line being read in place while the text above it reflows.
function keepPosition(change) {
  const top = bar.getBoundingClientRect().bottom;
  const anchor =
    window.scrollY > 0 && [...article.children].find((node) => node.getBoundingClientRect().bottom > top);
  if (!anchor) return change();
  const before = anchor.getBoundingClientRect();
  const progress = (top - before.top) / before.height;
  change();
  const after = anchor.getBoundingClientRect();
  window.scrollBy({ top: after.top + progress * after.height - top, behavior: "instant" });
}

const applied = Object.fromEntries(selects.map((select) => [select.id, optionsFor(select)[0]]));

// The Chinese face leads because it only covers CJK characters.
// A system Chinese font also has Latin glyphs, so it follows the Latin face.
function applyFonts() {
  for (const role of ["body", "code"]) {
    const latin = applied[`${role}-latin`];
    const chinese = applied[`${role}-chinese`];
    const order = chinese.web ? [chinese, latin] : [latin, chinese];
    const stack = [...order.map((font) => font.stack), catalog[role].generic].join(", ");
    root.style.setProperty(`--${role}-font`, stack);
  }
}

// Load every glyph the page needs first, so the preview changes in one step.
async function loadFont(font) {
  if (!font.web) return;
  const text = article.textContent + label(font);
  const faces = await Promise.all([400, 700].map((weight) => document.fonts.load(`${weight} 16px ${font.stack}`, text)));
  if (!faces.flat().length) throw new Error(`No faces matched ${font.stack}`);
}

async function choose(select) {
  const font = optionsFor(select).find(({ id }) => id === select.value);
  const field = select.closest("label");
  status.textContent = "";
  field.classList.add("loading");
  try {
    await loadFont(font);
    if (select.value !== font.id) return;
    applied[select.id] = font;
    keepPosition(applyFonts);
    save(select.id, font.id, "system");
  } catch {
    if (select.value !== font.id) return;
    select.value = applied[select.id].id;
    status.textContent = messages.failed;
  }
  field.classList.remove("loading");
}

function resize() {
  document.querySelector("output").textContent = `${size.value} px`;
  keepPosition(() => root.style.setProperty("--base-size", `${size.value}px`));
}

for (const select of selects) {
  select.ariaLabel = `${messages[select.dataset.role]} · ${messages[select.dataset.script]}`;
  select.append(...optionsFor(select).map((font) => new Option(label(font), font.id)));
  const saved = params.get(select.id);
  if (optionsFor(select).some(({ id }) => id === saved)) select.value = saved;
  select.addEventListener("change", () => choose(select));
}

size.value = Number(params.get("size")) || DEFAULT_SIZE;
size.addEventListener("input", resize);
size.addEventListener("change", () => save("size", size.value, String(DEFAULT_SIZE)));

applyFonts();
resize();
for (const select of selects) if (select.value !== "system") choose(select);
