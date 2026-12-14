import assert from "node:assert/strict";
import fs from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

async function load(file) {
  const source = await fs.readFile(new URL(file, import.meta.url), "utf8");
  const code = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);
}
const { classifyDevlog, devlogTopics, devlogTopicUrl } = await load("../src/data/psykeidos-devlog-topics.ts");
const { psykeidosDevlogs, devlogColumns, devlogColumnUrl, psykeidosDevlogUrl } = await load("../src/data/psykeidos-devlogs.ts");

test("cross-column index preserves one article and its original primary classification", () => {
  const id = "ui-branding-limenauts-motion10-20261211";
  const entries = psykeidosDevlogs.filter(e => e.id === id);
  assert.equal(entries.length, 1);
  assert.deepEqual(entries[0].columns, ["limenauts"]);
  assert.deepEqual(classifyDevlog(entries[0]), { topic: "ui", specialty: "branding" });
  assert.ok(psykeidosDevlogs.filter(e => e.columns?.includes("limenauts")).some(e => e === entries[0]));
  for (const e of psykeidosDevlogs) {
    assert.equal(new Set(e.columns ?? []).size, (e.columns ?? []).length, e.id);
    for (const column of e.columns ?? []) assert.ok(Object.hasOwn(devlogColumns, column), e.id);
  }
  for (const lang of ["zh-cn", "en"]) {
    const prefix = lang === "en" ? "/en" : "";
    assert.equal(devlogColumnUrl(lang, "limenauts"), prefix + "/limenauts/");
    assert.equal(psykeidosDevlogUrl(lang, id), prefix + "/projects/psykeidos/devlog/" + id + "/");
    assert.ok(devlogColumns.limenauts.title[lang]);
  }
});

test("nine topic pages share one localized taxonomy and historic entries have a valid primary classification", () => {
  assert.deepEqual(devlogTopics.map(t => t.id), ["modeling", "rendering", "hd-2d", "emotion-vfx", "3c", "camera", "ui", "gameplay", "dialogue"]);
  for (const e of psykeidosDevlogs) {
    const { topic, specialty } = classifyDevlog(e);
    const t = devlogTopics.find(t => t.id === topic);
    assert.ok(t, `Classify new devlog explicitly: ${e.id}`);
    if (t.specialties.length) assert.ok(t.specialties.some(s => s.id === specialty), e.id);
    for (const lang of ["zh-cn", "en"]) {
      assert.ok(t.title[lang]);
      assert.equal(devlogTopicUrl(lang, topic), `${lang === "en" ? "/en" : ""}/projects/psykeidos/devlog/topics/${topic}/`);
    }
  }
});
test("key historical studies and future studies stay in their intended specialties", () => {
  for (const [id, topic, specialty] of [
    ["paper-ui-20261203", "ui", "paper"],
    ["rendering-2d-lighting-v290-20261207", "rendering", "2d-lighting"],
    ["ui-branding-steam-assets-20260713", "ui", "branding"],
    ["v062", "ui", "glass"],
    ["v072-map-and-recovery", "ui", "glass"],
    ["emotion-wave-v001", "emotion-vfx", "transition"],
    ["v075-victory-color-peeling", "emotion-vfx", "victory"],
    ["v073-dash-v7", "3c", "dash"],
    ["3c-jump-v1", "3c", "jump"],
    ["3c-general-locomotion-v1-20261204", "3c", "general"],
    ["3c-general-locomotion-v2-20261205", "3c", "general"],
    ["v037", "camera", "horizon"],
    ["worldmap-v066-focus07", "hd-2d", "world-focus"],
    ["worldmap-v066-focus04", "hd-2d", "world-focus"],
    ["worldmap-manual-views01", "hd-2d", "world-focus"],
    ["modeling-world-focus-v1", "hd-2d", "world-focus"],
    ["camera-world-focus-v1", "hd-2d", "world-focus"],
    ["hd-2d-world-focus-v1", "hd-2d", "world-focus"],
    ["hd-2d-cinematics-v1", "hd-2d", "cinematics"],
    ["hd-2d-cinematics-title-arrival-gate-20261212", "hd-2d", "cinematics"],
    ["worldmap-v066-scene-transition-v1", "hd-2d", "cinematics"],
    ["camera-walls-v1", "camera", "walls"],
    ["camera-zones-v1", "camera", "zones"],
    ["yellowstudy25-asymmetric-relief", "modeling", "yellow"],
    ["v072-adventure-design", "gameplay", undefined],
    ["v021", "dialogue", undefined]
  ]) assert.deepEqual(classifyDevlog({ id }), { topic, specialty }, id);
  assert.equal(classifyDevlog({ id: "unrecognized-id" }).topic, "unclassified");
});


test("November 30 gameplay retrospective preserves real chronology and links", () => {
  const e=psykeidosDevlogs.find(e=>e.id==="gameplay-world-direction-20261130");
  assert.ok(e); assert.equal(classifyDevlog(e).topic,"gameplay");
  assert.equal(e.archive.type,"retrospective");
  assert.equal(e.date.slice(0,10),"2026-11-30");
  assert.equal(e.archive.developmentStart.slice(0,10),"2026-11-30");
  assert.equal(e.archive.developmentEnd,e.date);
  assert.equal(e.archive.archivedAt.slice(0,10),"2026-12-03");
  for(const id of e.archive.relatedIds) assert.ok(psykeidosDevlogs.some(x=>x.id===id));
  for(const v of [e.title,e.summary,e.nextStep,...e.changes,...e.limitations]) assert.ok(v["zh-cn"] && v.en);
});
