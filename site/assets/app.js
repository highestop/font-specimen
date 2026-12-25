import { catalog } from "./fonts.js?v=3672b8b2f6";

const zh = navigator.language.toLowerCase().startsWith("zh");
const messages = zh
  ? {
      title: "字体样张",
      body: "界面",
      code: "代码",
      "body-latin": "界面英文",
      "body-chinese": "界面中文",
      "code-latin": "代码英文",
      "code-chinese": "代码中文",
      size: "字号",
      missing: "此设备没有安装这款字体",
      loading: "正在加载",
      failed: "部分字体加载失败，请刷新页面后重试",
    }
  : {
      title: "Font Specimen",
      body: "UI",
      code: "Code",
      "body-latin": "UI Latin",
      "body-chinese": "UI 中文",
      "code-latin": "Code Latin",
      "code-chinese": "Code 中文",
      size: "Size",
      missing: "This font is not installed on your device",
      loading: "Loading",
      failed: "Some fonts couldn’t load. Reload the page to try again.",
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

// Loads every glyph and style the sample uses, so switching never waits or flickers.
async function loadFont(font, role) {
  const text = document.querySelector(`#${role} article`).textContent;
  const styles = role === "body" ? ["400", "700", "italic 400"] : ["400", "700"];
  const faces = await Promise.all(styles.map((style) => document.fonts.load(`${style} 16px ${font.stack}`, text)));
  if (!faces.flat().length) throw new Error(`No faces matched ${font.stack}`);
}

const checked = (group) => group.querySelector("input:checked");

function moveThumb(group) {
  const { offsetLeft, offsetTop, offsetWidth } = checked(group).parentElement;
  group.style.setProperty("--thumb-left", `${offsetLeft}px`);
  group.style.setProperty("--thumb-top", `${offsetTop}px`);
  group.style.setProperty("--thumb-width", `${offsetWidth}px`);
}

function apply(group, id) {
  group.querySelector(`input[value="${id}"]`).checked = true;
  applied[group.id] = optionsFor(group).find((font) => font.id === id);
  moveThumb(group);
  applyFonts();
}

// A missing font falls back, so its text is exactly as wide as the fallback alone.
function isInstalled(font) {
  const context = document.createElement("canvas").getContext("2d");
  const width = (family) => {
    context.font = `72px ${family}`;
    return context.measureText("Hamburgefonstiv 0123").width;
  };
  return ["monospace", "serif"].some((fallback) => width(`${font.stack}, ${fallback}`) !== width(fallback));
}

function addOption(group, container, font) {
  const option = document.createElement("label");
  const input = document.createElement("input");
  input.type = "radio";
  input.name = group.id;
  input.value = font.id;
  option.append(input, label(font));
  container.append(option);
  if (font.web) {
    unlockWhenLoaded(group, font, option, input);
  } else if (font.installed && !isInstalled(font)) {
    input.disabled = true;
    option.title = messages.missing;
  }
}

async function unlockWhenLoaded(group, font, option, input) {
  input.disabled = true;
  option.classList.add("loading");
  option.title = messages.loading;
  try {
    await loadFont(font, group.dataset.role);
    input.disabled = false;
    option.title = "";
    // The font saved in the address applies now, unless another one was picked meanwhile.
    if (params.get(group.id) === font.id) apply(group, font.id);
  } catch {
    option.title = messages.failed;
    status.textContent = messages.failed;
  }
  option.classList.remove("loading");
}

function resize() {
  document.querySelector("output").textContent = `${size.value} px`;
  root.style.setProperty("--base-size", `${size.value}px`);
}

for (const group of switches) {
  document.querySelector(`#${group.id}-label`).textContent = messages[group.id];
  const segments = new Map();
  for (const font of optionsFor(group)) {
    const key = font.group ?? "";
    if (!segments.has(key)) {
      const segment = document.createElement("div");
      segment.className = "segment";
      if (key) segment.dataset.group = key;
      group.append(segment);
      segments.set(key, segment);
    }
    addOption(group, segments.get(key), font);
  }
  // A saved web font is still loading here, and applies itself later.
  const saved = [...group.querySelectorAll("input:enabled")].find(({ value }) => value === params.get(group.id));
  apply(group, saved ? saved.value : "system");
  group.addEventListener("change", () => {
    const { value } = checked(group);
    apply(group, value);
    save(group.id, value, "system");
  });
}

const observer = new ResizeObserver((entries) =>
  entries.forEach(({ target }) => moveThumb(target.closest(".switch"))),
);
for (const group of switches) {
  observer.observe(group);
  for (const segment of group.querySelectorAll(".segment")) observer.observe(segment);
}

size.value = Number(params.get("size")) || DEFAULT_SIZE;
size.addEventListener("input", resize);
size.addEventListener("change", () => save("size", size.value, String(DEFAULT_SIZE)));

resize();
