import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import ts from "typescript";
import sharp from "sharp";

const siteRoot = path.resolve(import.meta.dirname, "..");
const source = await fs.readFile(path.join(siteRoot, "src/data/psykeidos-devlogs.ts"), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext }
}).outputText;
const { psykeidosDevlogs, psykeidosDevlogUrl, devlogAsset } = await import(
  "data:text/javascript;base64," + Buffer.from(compiled).toString("base64")
);
const entry = psykeidosDevlogs.find((e) => e.id === "gameplay-workspace-audit-cleanup-20261115");

test("November workspace audit retrospective is a single bilingual historical record", () => {
  assert.equal(psykeidosDevlogs.filter((e) => e.id === entry?.id).length, 1);
  assert.equal(entry?.archive?.type, "retrospective");
  assert.equal(entry.archive.developmentStart, "2026-11-15");
  assert.equal(entry.archive.developmentEnd, entry.date);
  assert.equal(entry.archive.archivedAt, "2026-12-03");
  assert.ok(Date.parse(entry.date) < Date.parse(entry.archive.archivedAt));
  assert.equal(entry.technicalStatus, "passed");
  assert.equal(entry.artStatus, "pending");
  assert.match(entry.id, /^gameplay-/);
  assert.ok(entry.changes.length >= 14);
  assert.ok(entry.checks.length >= 5);
  assert.ok(entry.limitations.length >= 3);
  assert.equal(entry.gallery.length, 2);
  for (const lang of ["zh-cn", "en"]) {
    assert.ok(entry.title[lang] && entry.summary[lang] && entry.nextStep[lang]);
    assert.ok(entry.changes.every((x) => x[lang]?.trim()));
    assert.ok(entry.checks.every((x) => x.title[lang] && x.detail[lang]));
    assert.ok(entry.limitations.every((x) => x[lang]?.trim()));
    assert.match(psykeidosDevlogUrl(lang, entry.id), /\/projects\/psykeidos\/devlog\/gameplay-workspace-audit-cleanup-20261115\/$/);
  }
  assert.doesNotMatch(JSON.stringify(entry), /[A-Z]:[\\/]|file:\/\/|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i);
});

test("retrospective audit figures are actual assets and explicitly not screenshots", async () => {
  for (const img of entry.gallery) {
    assert.match(img.file, /^archive-workspace-.+20261115\.png$/);
    assert.deepEqual([img.width, img.height], [1600, 900]);
    const local = path.join(siteRoot, "public", devlogAsset(img.file));
    const metadata = await sharp(local).metadata();
    assert.deepEqual([metadata.width, metadata.height], [1600, 900]);
    assert.match(img.caption.en, /not.*(capture|screenshot)|visualized on/i);
    assert.match(img.caption["zh-cn"], /不是|非当时/);
  }
  const zh = entry.changes.map((x) => x["zh-cn"]).join(" ");
  const en = entry.changes.map((x) => x.en).join(" ");
  for (const phrase of ["3,308,662", "615,330", "9.762", "14.4786", "16.1856"]) {
    assert.ok(zh.includes(phrase), "Chinese missing " + phrase);
    assert.ok(en.includes(phrase), "English missing " + phrase);
  }
});