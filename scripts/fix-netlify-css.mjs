import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const assetsDir = join(root, "dist/assets");

let files = [];
try {
  files = await readdir(assetsDir);
} catch {
  console.log("[css] no dist/assets, skipping");
  process.exit(0);
}

const css = files.filter((name) => /^styles-[A-Za-z0-9_-]+\.css$/.test(name));
if (css.length !== 1) {
  console.log("[css] expected one stylesheet, found", css);
  process.exit(0);
}

const target = css[0];

async function walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(path);
      continue;
    }
    if (!/\.(mjs|js|html|json)$/.test(entry.name)) continue;
    const text = await readFile(path, "utf8");
    if (!text.includes(".css") || !/styles-[A-Za-z0-9_-]+\.css/.test(text)) continue;
    const next = text.replace(/styles-[A-Za-z0-9_-]+\.css/g, target);
    if (next !== text) {
      await writeFile(path, next);
      console.log("[css] pointed", path, "at", target);
    }
  }
}

await walk(join(root, ".netlify/functions-internal"));
await walk(join(root, "dist/server"));
console.log("[css] stylesheet", target);
