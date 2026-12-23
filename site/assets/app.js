import { catalog } from "./fonts.js?v=a3f34d2791";

const zh = navigator.language.toLowerCase().startsWith("zh");
const messages = zh
  ? {
      title: "字体样张",
      body: "正文",
      code: "代码",
      latin: "英文",
      chinese: "中文",
      size: "字号",
      failed: "字体加载失败，请刷新页面后重试",
    }
  : {
      title: "Font Specimen",
      body: "Body",
      code: "Code",
      latin: "Latin",
      chinese: "Chinese",
      size: "Size",
      failed: "Couldn’t load the font. Reload the page to try again.",
    };

const DEFAULT_SIZE = 16;
const root = document.documentElement;
const status = document.querySelector("#status");
const size = document.querySelector("#size");
const switches = [...document.querySelectorAll(".switch")];
const params = new URLSearchParams(location.search);

root.lang = zh ? "zh-CN" : "en";
document.title = messages.title;
document.querySelector('label[for="size"]').textContent = messages.size;
for (const role of ["body", "code"]) document.getElementById(role).ariaLabel = messages[role];

const optionsFor = ({ dataset }) => catalog[dataset.role][dataset.script];
const label = ({ name }) => (typeof name === "string" ? name : name[zh ? "zh" : "en"]);

function save(key, value, fallback) {
  if (value === fallback) params.delete(key);
  else params.set(key, value);
  const query = params.toString();
  history.replaceState(null, "", `${location.pathname}${query ? `?${query}` : ""}${location.hash}`);
}

const applied = Object.fromEntries(switches.map((group) => [group.id, optionsFor(group)[0]]));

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

// Load every glyph the sample needs first, so the preview changes in one step.
async function loadFont(font, role) {
  if (!font.web) return;
  const text = document.querySelector(`#${role} article`).textContent;
  const faces = await Promise.all([400, 700].map((weight) => document.fonts.load(`${weight} 16px ${font.stack}`, text)));
  if (!faces.flat().length) throw new Error(`No faces matched ${font.stack}`);
}

const checked = (group) => group.querySelector("input:checked");

function check(group, id) {
  group.querySelector(`input[value="${id}"]`).checked = true;
  moveThumb(group);
}

function moveThumb(group) {
  const { offsetLeft, offsetWidth } = checked(group).parentElement;
  group.style.setProperty("--thumb-left", `${offsetLeft}px`);
  group.style.setProperty("--thumb-width", `${offsetWidth}px`);
}

async function choose(group) {
  const font = optionsFor(group).find(({ id }) => id === checked(group).value);
  const isCurrent = () => checked(group).value === font.id;
  status.textContent = "";
  moveThumb(group);
  group.classList.add("loading");
  try {
    await loadFont(font, group.dataset.role);
    if (!isCurrent()) return;
    applied[group.id] = font;
    applyFonts();
    save(group.id, font.id, "system");
  } catch {
    if (!isCurrent()) return;
    check(group, applied[group.id].id);
    status.textContent = messages.failed;
  }
  group.classList.remove("loading");
}

function addOption(group, font) {
  const option = document.createElement("label");
  const input = document.createElement("input");
  input.type = "radio";
  input.name = group.id;
  input.value = font.id;
  option.append(input, label(font));
  group.append(option);
}

function resize() {
  document.querySelector("output").textContent = `${size.value} px`;
  root.style.setProperty("--base-size", `${size.value}px`);
}

for (const group of switches) {
  group.ariaLabel = `${messages[group.dataset.role]} · ${messages[group.dataset.script]}`;
  for (const font of optionsFor(group)) addOption(group, font);
  const saved = params.get(group.id);
  check(group, optionsFor(group).some(({ id }) => id === saved) ? saved : "system");
  group.addEventListener("change", () => choose(group));
}

const observer = new ResizeObserver((entries) => entries.forEach(({ target }) => moveThumb(target)));
for (const group of switches) observer.observe(group);

size.value = Number(params.get("size")) || DEFAULT_SIZE;
size.addEventListener("input", resize);
size.addEventListener("change", () => save("size", size.value, String(DEFAULT_SIZE)));

applyFonts();
resize();
for (const group of switches) if (checked(group).value !== "system") choose(group);
