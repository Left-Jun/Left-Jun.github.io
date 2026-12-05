import { readdir, readFile, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Run only against generated output, never against the source/public tree.
const dist = fileURLToPath(new URL("../apps/site/dist/", import.meta.url));
const media = path.join(dist, "content-assets", "projects", "psykeidos");
const localPrefix = "/content-assets/projects/psykeidos/";
const remotePrefix = "https://assets.leftjun.com/projects/psykeidos/";
let pages = 0;
let references = 0;
const localReferences = [];

async function inspect(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await inspect(file);
    else if (entry.isFile() && /\.(?:html|json|xml|css|js)$/i.test(entry.name)) {
      const content = await readFile(file, "utf8");
      if (entry.name.endsWith(".html")) pages++;
      references += content.split(remotePrefix).length - 1;
      if (content.includes(localPrefix)) localReferences.push(path.relative(dist, file));
    }
  }
}

await inspect(dist);
if (pages === 0 || references === 0) throw new Error("Expected a generated site with R2 media references");
if (localReferences.length) {
  throw new Error(`Local Psykeidos references remain in generated output: ${localReferences.slice(0, 12).join(", ")}`);
}
let files = 0;
let bytes = 0;
async function measure(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await measure(file);
    else if (entry.isFile()) { files++; bytes += (await stat(file)).size; }
  }
}
try { await measure(media); } catch (error) { if (error.code !== "ENOENT") throw error; }
await rm(media, { recursive: true, force: true });
console.log(`[R2] ${pages} HTML pages, ${references} remote references; excluded ${files} generated media files (${(bytes / 1024 / 1024).toFixed(2)} MiB).`);
