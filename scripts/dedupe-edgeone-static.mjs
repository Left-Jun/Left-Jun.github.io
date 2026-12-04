import { readdir, stat, lstat, readFile, link, rename, unlink, realpath } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

// EdgeOne copies the static build into .edgeone/assets. Avoid storing two
// identical copies of public/ assets in the temporary build workspace before
// that packaging step. Never alter the source bytes or published paths.
const root = fileURLToPath(new URL("../", import.meta.url));
const publicDir = path.join(root, "apps/site/public");
const distDir = path.join(root, "apps/site/dist");
const publicRoot = await realpath(publicDir);
const distRoot = await realpath(distDir);
if (publicRoot === distRoot || !((await stat(publicRoot)).isDirectory() && (await stat(distRoot)).isDirectory())) {
  throw new Error("Expected distinct public and dist directories");
}

let linked = 0;
let saved = 0;
async function walk(relative = "") {
  for (const entry of await readdir(path.join(publicRoot, relative), { withFileTypes: true })) {
    const rel = path.join(relative, entry.name);
    if (entry.isDirectory()) {
      await walk(rel);
      continue;
    }
    if (!entry.isFile()) continue;
    const source = path.join(publicRoot, rel);
    const target = path.join(distRoot, rel);
    const sourceStat = await lstat(source);
    let targetStat;
    try {
      targetStat = await lstat(target);
    } catch (error) {
      if (error.code === "ENOENT") continue;
      throw error;
    }
    if (!targetStat.isFile() || sourceStat.size !== targetStat.size || sourceStat.dev !== targetStat.dev) continue;
    if (sourceStat.ino === targetStat.ino) continue;
    if (!(await readFile(source)).equals(await readFile(target))) continue;
    const temp = path.join(path.dirname(target), ".edgeone-link-" + randomUUID());
    await link(source, temp);
    try {
      await rename(temp, target);
    } catch (error) {
      await unlink(temp);
      throw error;
    }
    linked++;
    saved += targetStat.size;
  }
}
await walk();
console.log("[EdgeOne] Shared " + linked + " identical public assets; avoided " + (saved / 1024 / 1024).toFixed(1) + " MiB of duplicate staging data.");
