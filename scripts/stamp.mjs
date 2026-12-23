// Adds a content hash to asset URLs, so a cached file is never paired with a newer page.
// Pass --check to fail when the committed hashes are out of date.
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const site = new URL("../site/", import.meta.url);
const isCheck = process.argv.includes("--check");

async function stamp(file, assets) {
  const url = new URL(file, site);
  const source = await readFile(url, "utf8");
  let result = source;
  for (const asset of assets) {
    const hash = createHash("sha256").update(await readFile(new URL(asset, url))).digest("hex").slice(0, 10);
    const pattern = new RegExp(`"${asset.replaceAll(".", "\\.")}(\\?v=\\w+)?"`, "g");
    if (!pattern.test(result)) throw new Error(`${file} does not reference ${asset}`);
    result = result.replace(pattern, `"${asset}?v=${hash}"`);
  }
  if (result === source) return;
  if (isCheck) throw new Error(`${fileURLToPath(url)} has outdated asset hashes. Run "npm run stamp".`);
  await writeFile(url, result);
}

// The script goes first, because its own hash depends on the import inside it.
await stamp("assets/app.js", ["./fonts.js"]);
await stamp("index.html", [
  "./assets/icon.svg",
  "./assets/anatomy.svg",
  "./fonts/fonts.css",
  "./assets/style.css",
  "./assets/app.js",
]);
