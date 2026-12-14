import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import ts from "typescript";
import sharp from "sharp";
import { buildTimelineEntries, groupTimelineByMonth, splitTimelineEntries, timelineEntryCopy } from "../src/lib/timeline.js";

const siteRoot = path.resolve(import.meta.dirname, "..");
const source = await fs.readFile(path.join(siteRoot, "src/data/psykeidos-devlogs.ts"), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext }
}).outputText;
const { psykeidosDevlogs, getPsykeidosDevlogSearchEntries, getPsykeidosDevlogTimelineEntries, psykeidosDevlogUrl, devlogAsset } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
const devlogIdPattern = /^(?:(?:worldmap-)?v\d{3}|yellowstudy\d{2,}|worldmap-manual-views\d{2,}|emotion-wave-v\d{3}|paper-ui-\d{8}|dialogue-[a-z0-9-]+|(?:gameplay|ui-(?:general|paper|glass|branding)|3c-(?:general|dash|jump)|hd-2d-(?:cinematics|world-focus|general)|modeling-(?:look|overview|blue|yellow|landmarks)|rendering-2d-lighting|emotion-vfx-(?:victory|transition)|camera-(?:general|transitions|horizon|walls|zones))-[a-z0-9]+)(?:-[a-z0-9]+)*$/;

test("published rounds have stable distinct URLs and complete localized review data", () => {
  const ids = new Set();
  for (const entry of psykeidosDevlogs) {
    // Preserve existing numbered rounds and dated design chapters.
    assert.match(entry.id, devlogIdPattern);
    assert.ok(!ids.has(entry.id), `Duplicate round: ${entry.id}`);
    ids.add(entry.id);
    assert.ok(Number.isFinite(Date.parse(entry.date)));
    assert.ok(["passed", "pending"].includes(entry.technicalStatus));
    assert.ok(["pending", "accepted", "revision-needed"].includes(entry.artStatus));
    for (const lang of ["zh-cn", "en"]) {
      for (const field of ["title", "summary", "nextStep"]) assert.ok(entry[field][lang]?.trim());
      assert.equal(psykeidosDevlogUrl(lang, entry.id), `${lang === "en" ? "/en" : ""}/projects/psykeidos/devlog/${entry.id}/`);
      assert.ok(entry.changes.every((item) => item[lang]?.trim()));
      assert.ok(entry.limitations.every((item) => item[lang]?.trim()));
    }
  }
});

test("public review data does not expose private workflow, mailbox or disk references", () => {
  const serialized = JSON.stringify(psykeidosDevlogs);
  // Match a drive letter, not the final letter of an HTTPS scheme.
  assert.doesNotMatch(serialized, /(?:^|[^A-Za-z])[A-Z]:[\\/]/i);
  assert.doesNotMatch(serialized, /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i);
  assert.doesNotMatch(serialized, /file:\/\/|psykeidos-v005|automation_id|state\.json|workflow\.md/i);
  assert.doesNotMatch(serialized, /\.blend|\.zip/);
});

test("gallery assets are real local images and preserve the declared frame ratio", async () => {
  for (const entry of psykeidosDevlogs) {
    // Historical records may have no recoverable media. The limitations
    // explain the evidence gap; every supplied image is still checked below.
    assert.ok(
      entry.gallery.length + entry.comparison.length > 0 ||
        (entry.archive?.type === "retrospective" && entry.limitations.length > 0),
      entry.id
    );
    for (const image of [...entry.comparison, ...entry.gallery]) {
      assert.match(image.file, /^[a-z0-9-]+\.(jpg|webp|png)$/);
      assert.ok(image.width > 0 && image.height > 0);
      const url = devlogAsset(image.file);
      const metadata = await sharp(path.join(siteRoot, "public", url)).metadata();
      assert.ok(metadata.width && metadata.height, `Invalid image: ${image.file}`);
      assert.ok(Math.abs(metadata.width / metadata.height - image.width / image.height) < 0.002, `Frame ratio changed: ${image.file}`);
      for (const lang of ["zh-cn", "en"]) assert.ok(image.title[lang] && image.caption[lang]);
    }
  }
});

test("search exposes each round in both languages under its own project URL", () => {
  for (const lang of ["zh-cn", "en"]) {
    const entries = getPsykeidosDevlogSearchEntries(lang);
    assert.equal(entries.length, psykeidosDevlogs.length);
    assert.deepEqual(new Set(entries.map((entry) => entry.url)),
      new Set(psykeidosDevlogs.map((entry) => psykeidosDevlogUrl(lang, entry.id))));
    for (let i = 0; i < entries.length; i++) {
      assert.equal(entries[i].section, "projects");
      assert.ok(entries[i].title.includes("Psykeidos"));
      assert.match(entries[i].url.split("/").at(-2), devlogIdPattern);
      assert.ok(entries[i].search.includes(entries[i].description.toLowerCase()));
      assert.ok(entries[i].tags.includes("Psykeidos"));
    }
  }
});

test("save-aware title menu remains a pending HD-2D design record", () => {
  const entry = psykeidosDevlogs.find((item) => item.id === "hd-2d-general-title-menu-save-context-20261207");
  assert.ok(entry);
  assert.equal(entry.designOnly, true);
  assert.equal(entry.technicalStatus, "pending");
  assert.equal(entry.artStatus, "pending");
  assert.equal(entry.comparison.length, 0);
  assert.equal(entry.gallery.length, 1);
  assert.match(entry.changes.map((item) => item["zh-cn"]).join(" "), /0\.12s.*0\.09s.*0\.12s.*0\.33s/);
  assert.match(entry.gallery[0].caption.en, /not a title-menu screenshot/);
  for (const lang of ["zh-cn", "en"]) {
    const search = getPsykeidosDevlogSearchEntries(lang).find((item) => item.url === psykeidosDevlogUrl(lang, entry.id));
    assert.ok(search?.tags.includes("HD-2D"));
    assert.ok(search?.tags.includes(lang === "en" ? "Save system" : "存档系统"));
  }
});

test("title arrival gate record preserves source-derived timing and the open visual-review boundary", () => {
  const entry = psykeidosDevlogs.find((item) => item.id === "hd-2d-cinematics-title-arrival-gate-20261212");
  assert.ok(entry);
  assert.equal(entry.technicalStatus, "passed");
  assert.equal(entry.artStatus, "pending");
  assert.equal(entry.comparison.length, 0);
  assert.equal(entry.gallery.length, 1);
  assert.match(entry.changes.map((item) => item["zh-cn"]).join(" "), /4\.128.*4\.512.*4\.800/);
  assert.match(entry.limitations.map((item) => item["zh-cn"]).join(" "), /未运行完整测试套件.*真实退出主菜单/);
  assert.match(entry.gallery[0].caption.en, /not measured frame timing or a runtime capture/);
});

test("current Camera Wall contract restricts catch-up to isolated axes and preserves earlier evidence", () => {
  const current = psykeidosDevlogs.find((entry) => entry.id === "camera-walls-isolated-axis-recovery-20261214");
  const historical = psykeidosDevlogs.find((entry) => entry.id === "camera-walls-directional-distance-release-20261214");
  const fourDirections = psykeidosDevlogs.find((entry) => entry.id === "camera-walls-four-directional-bounds-20261214");
  const previous = psykeidosDevlogs.find((entry) => entry.id === "camera-walls-endpoint-distance-20261210");
  assert.ok(current && historical && fourDirections && previous);
  assert.equal(current.technicalStatus, "pending");
  assert.equal(current.artStatus, "pending");
  assert.equal(current.gallery.length, 1);
  const zh = current.changes.map((item) => item["zh-cn"]).join(" ");
  const en = current.changes.map((item) => item.en).join(" ");
  const checksZh = current.checks.map((item) => item.title["zh-cn"] + " " + item.detail["zh-cn"]).join(" ");
  const checksEn = current.checks.map((item) => item.title.en + " " + item.detail.en).join(" ");
  assert.match(zh, /远离墙时的固定构图和普通构图追上原本就存在.*朝旧墙方向实际移动/s);
  assert.match(zh, /双轴各一墙.*同轴双墙.*Boundary.*不适用/s);
  assert.match(zh, /最低优先级.*Horizon.*Camera Zone.*Level Boundary.*重生.*始终优先/s);
  assert.match(zh, /当前脚点 Y 截面.*脚点 X 截面.*X\/Y 两轴独立.*稳定摄像机构图/s);
  assert.match(zh, /v\(d\)=min\(30, 3\.2d\).*deltaTime.*不累计成镜头移动距离/s);
  assert.match(en, /current foot-Y slice.*foot-X.*first wall.*stable camera composition/s);
  assert.match(en, /v\(d\)=min\(30, 3\.2d\).*deltaTime.*not accumulated into camera travel/s);
  assert.match(checksZh, /b65a708.*重生 V1\.9/);
  assert.match(checksZh, /55\/57.*EndpointPreview_NormalDistanceFadesAtReservedViewEdge.*NarrowEntrance_SpatialEndpointWeightRestoresLensInEitherDirection/s);
  assert.match(checksEn, /55\/57.*EndpointPreview_NormalDistanceFadesAtReservedViewEdge.*NarrowEntrance_SpatialEndpointWeightRestoresLensInEitherDirection/s);
  assert.match(current.limitations.map((item) => item.en).join(" "), /not a gameplay screenshot or measured motion trajectory/);
  assert.match(current.summary.en, /nearest wall intersecting the player's current slice.*distance from the actual camera to that stable target/);
  assert.equal(historical.technicalStatus, "passed");
  assert.equal(historical.artStatus, "pending");
  assert.match(historical.title.en, /historical candidate; generalized scope withdrawn/);
  assert.match(fourDirections.title.en, /historical candidate; generalized scope withdrawn/);
  assert.match(historical.changes.map((item) => item["zh-cn"]).join(" "), /Influence=1.*区间外为 0.*实际位移.*三次剩余偏移/s);
  assert.equal(previous.archive?.supersededBy, current.id);
  assert.ok(previous.archive?.relatedIds?.includes(current.id));
  assert.ok(previous.archive?.relatedIds?.includes(historical.id));
  assert.match(previous.summary.en, /only in qualifying isolated-axis, single-wall cases.*other established paths are preserved/);
});

test("each published devlog appears once in the monthly update stream in both languages", () => {
  for (const lang of ["zh-cn", "en"]) {
    const records = getPsykeidosDevlogTimelineEntries(lang);
    const timeline = buildTimelineEntries(records);
    const { updates } = splitTimelineEntries(timeline);
    const monthEntries = groupTimelineByMonth(updates, lang).flatMap((group) => group.entries);
    assert.equal(monthEntries.length, psykeidosDevlogs.length);
    assert.equal(new Set(monthEntries.map((entry) => entry.url)).size, psykeidosDevlogs.length);
    const expected = [...psykeidosDevlogs].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
    assert.deepEqual(monthEntries.map((entry) => entry.data.date.getTime()), expected.map((entry) => Date.parse(entry.date)));
    for (const entry of monthEntries) {
      const original = psykeidosDevlogs.find((item) => entry.url === psykeidosDevlogUrl(lang, item.id));
      assert.ok(original);
      assert.equal(entry.data.description, original.summary[lang]);
      assert.equal(entry.data.date.getTime(), Date.parse(original.date));
      assert.equal(entry.filterGroup, "project-progress");
      const evidence = original.gallery[0] || original.comparison[0];
      if (evidence) assert.equal(entry.asset(entry.data.image), devlogAsset(evidence.file));
      else assert.equal(entry.data.image, "");
      assert.equal(timelineEntryCopy(entry, lang).cta, lang === "en" ? "Read development log" : "查看开发记录");
    }
  }
});


test("adventure direction and recovery record preserve the accepted boundaries and historical evidence", () => {
  const design = psykeidosDevlogs.find((entry) => entry.id === "v072-adventure-design");
  const recovery = psykeidosDevlogs.find((entry) => entry.id === "v072-map-and-recovery");
  assert.ok(design && recovery);
  assert.equal(design.technicalStatus, "pending");
  assert.equal(recovery.technicalStatus, "pending");
  assert.equal(recovery.artStatus, "pending");
  assert.ok(design.changes.length >= 16);
  assert.ok(recovery.changes.length >= 14);
  assert.equal(recovery.comparison.length + recovery.gallery.length, 4);
  assert.equal(new Set([...recovery.comparison, ...recovery.gallery].map((item) => item.file)).size, 4);
  assert.match(design.changes.map((item) => item["zh-cn"]).join(" "), /每日挑战明确参考《死亡细胞》/);
  assert.match(recovery.changes.map((item) => item["zh-cn"]).join(" "), /不强制所有局部面板 RGB\/Alpha 统一/);
  assert.match(recovery.limitations.map((item) => item.en).join(" "), /not.*final acceptance/);
  for (const lang of ["zh-cn", "en"]) {
    const result = getPsykeidosDevlogSearchEntries(lang).find((entry) => entry.url === psykeidosDevlogUrl(lang, recovery.id));
    assert.ok(result?.tags.includes("Unity"));
    assert.ok(!result?.tags.includes("Blender"));
  }
});

test("Yellow retrospective metadata preserves actual development chronology and stable references", () => {
  const record = psykeidosDevlogs.find(e => e.id === "yellowstudy14-terrain-skill-retrospective");
  assert.ok(record?.archive);
  const a = record.archive;
  assert.equal(a.type, "retrospective");
  assert.ok(Date.parse(a.developmentStart) <= Date.parse(a.developmentEnd));
  assert.ok(Date.parse(a.developmentEnd) < Date.parse(a.archivedAt));
  assert.equal(Date.parse(record.date), Date.parse(a.developmentEnd));
  assert.equal(record.artStatus, "revision-needed");
  assert.equal(record.comparison.length + record.gallery.length, 9);
  const ids = new Set(psykeidosDevlogs.map(e => e.id));
  for (const id of a.relatedIds) assert.ok(ids.has(id) && id !== record.id, id);
  for (const lang of ["zh-cn", "en"]) {
    const item = getPsykeidosDevlogTimelineEntries(lang).find(e => e.url === psykeidosDevlogUrl(lang, record.id));
    assert.equal(item.data.date.toISOString(), new Date(a.developmentEnd).toISOString());
    assert.match(item.data.title, lang === "en" ? /Retrospective/ : /历史补录/);
  }
});


test("dash and jump archive preserves chronology, reciprocal references and evidence labels", () => {
  const dash = psykeidosDevlogs.find(e => e.id === "v073-dash-v7");
  const jump = psykeidosDevlogs.find(e => e.id === "3c-jump-presets-20261203");
  assert.ok(dash?.archive && jump?.archive);
  for (const entry of [dash, jump]) {
    assert.equal(entry.archive.type, "retrospective");
    assert.ok(Date.parse(entry.archive.developmentStart) <= Date.parse(entry.archive.developmentEnd));
    assert.ok(Date.parse(entry.archive.developmentEnd) < Date.parse(entry.archive.archivedAt));
    assert.equal(Date.parse(entry.date), Date.parse(entry.archive.developmentEnd));
    assert.equal(entry.artStatus, "pending");
    for (const lang of ["zh-cn", "en"]) {
      assert.ok(entry.changes.length >= 16 && entry.changes.every(c => c[lang]));
      const item = getPsykeidosDevlogTimelineEntries(lang).find(e => e.url === psykeidosDevlogUrl(lang, entry.id));
      assert.match(item.data.title, lang === "en" ? /Retrospective/ : /历史补录/);
    }
  }
  assert.ok(dash.archive.relatedIds.includes(jump.id));
  assert.ok(jump.archive.relatedIds.includes(dash.id));
  assert.ok(dash.comparison.some(i => i.file === "dash-v1-grid-happy.webp"));
  assert.equal(jump.gallery.length, 0);
  assert.match(jump.comparison[0].caption.en, /Not a gameplay capture/);
  assert.match(jump.changes.map(c => c.en).join(" "), /uncommitted local changes/);
});

test("Locomotion V1 preserves original verification date, pending acceptance and related 3C records", () => {
  const e = psykeidosDevlogs.find(e => e.id === "3c-general-locomotion-v1-20261204");
  assert.ok(e?.archive);
  assert.equal(e.archive.type, "retrospective");
  assert.equal(e.date, "2026-12-04T01:20:49+08:00");
  assert.equal(e.date, e.archive.developmentEnd);
  assert.ok(Date.parse(e.archive.developmentStart) <= Date.parse(e.date));
  assert.ok(Date.parse(e.date) < Date.parse(e.archive.archivedAt));
  assert.equal(e.technicalStatus, "pending");
  assert.equal(e.artStatus, "pending");
  assert.equal(e.comparison.length + e.gallery.length, 0);
  assert.deepEqual(e.archive.relatedIds, ["v073-dash-v7", "3c-jump-presets-20261203"]);
  assert.ok(e.archive.relatedIds.every(id => psykeidosDevlogs.some(r => r.id === id)));
  for (const lang of ["zh-cn", "en"]) {
    assert.ok(e.changes.length >= 11 && e.changes.every(item => item[lang]));
    assert.ok(e.checks.every(item => item.title[lang] && item.detail[lang]));
    assert.ok(e.limitations.every(item => item[lang]));
    const search = getPsykeidosDevlogSearchEntries(lang).find(r => r.url === psykeidosDevlogUrl(lang, e.id));
    assert.ok(search?.tags.includes("Unity"));
    assert.ok(search.tags.includes("3C"));
  }
});


test("Locomotion V2 archives continuous feedback and unresolved final landing error without claiming acceptance", () => {
  const e = psykeidosDevlogs.find(e => e.id === "3c-general-locomotion-v2-20261205");
  assert.ok(e?.archive);
  assert.equal(e.archive.type, "retrospective");
  assert.equal(e.date, e.archive.developmentEnd);
  assert.ok(Date.parse(e.archive.developmentStart) <= Date.parse(e.date));
  assert.ok(Date.parse(e.date) < Date.parse(e.archive.archivedAt));
  assert.equal(e.technicalStatus, "pending");
  assert.equal(e.artStatus, "pending");
  assert.equal(e.gallery.length + e.comparison.length, 0);
  assert.ok(e.archive.relatedIds.includes("3c-general-locomotion-v1-20261204"));
  assert.ok(e.archive.relatedIds.every(id => psykeidosDevlogs.some(r => r.id === id)));
  assert.match(e.changes.map(c => c.en).join(" "), /normalized time/);
  assert.match(e.checks.map(c => c.detail.en).join(" "), /not run/);
  assert.match(e.limitations.map(c => c.en).join(" "), /unconfirmed/);
  for (const lang of ["zh-cn", "en"]) {
    assert.ok(e.changes.length >= 12 && e.changes.every(c => c[lang]));
    assert.ok(e.checks.every(c => c.title[lang] && c.detail[lang]));
    const search = getPsykeidosDevlogSearchEntries(lang).find(r => r.url === psykeidosDevlogUrl(lang, e.id));
    assert.ok(search?.tags.includes("Unity"));
    assert.ok(search.tags.includes("3C"));
  }
});

test("V2.9 lighting record preserves runtime evidence, provisional status and the project-wide build blocker", () => {
  const e = psykeidosDevlogs.find(e => e.id === "rendering-2d-lighting-v290-20261207");
  assert.ok(e);
  assert.equal(e.date.slice(0, 10), "2026-12-07");
  assert.equal(e.technicalStatus, "pending");
  assert.equal(e.artStatus, "pending");
  assert.equal(e.comparison.length, 4);
  assert.equal(e.gallery.length, 6);
  assert.match(e.changes.map(c => c["zh-cn"]).join(" "), /半径 6、权重 0.65/);
  assert.match(e.checks.map(c => c.detail["zh-cn"]).join(" "), /CS0136/);
  assert.match(e.limitations.map(c => c.en).join(" "), /position proxies/);
  for (const lang of ["zh-cn", "en"]) {
    assert.ok(e.title[lang] && e.summary[lang] && e.nextStep[lang]);
    assert.ok(e.changes.every(c => c[lang]));
    assert.ok(e.checks.every(c => c.title[lang] && c.detail[lang]));
    assert.ok(e.limitations.every(c => c[lang]));
    const search = getPsykeidosDevlogSearchEntries(lang).find(r => r.url === psykeidosDevlogUrl(lang, e.id));
    assert.ok(search?.tags.includes(lang === "en" ? "2D lighting" : "2D 关卡光照"));
    assert.ok(search.tags.includes("Unity"));
  }
});

test("V3.10 lighting record keeps its same-frame dash A/B evidence and candidate limits", async () => {
  const e = psykeidosDevlogs.find(e => e.id === "rendering-2d-lighting-v310-unified-20261207");
  assert.ok(e);
  assert.equal(e.technicalStatus, "passed");
  assert.equal(e.artStatus, "pending");
  assert.equal(e.comparison.length, 2);
  assert.equal(e.gallery.length, 0);
  assert.match(e.checks.map(c => c.detail["zh-cn"]).join(" "), /0\.09237/);
  assert.match(e.limitations.map(c => c["zh-cn"]).join(" "), /背景 Halo.*尚未实现/);
  for (const lang of ["zh-cn", "en"]) {
    assert.ok(e.changes.every(c => c[lang]));
    assert.ok(e.checks.every(c => c.title[lang] && c.detail[lang]));
    assert.ok(e.limitations.every(c => c[lang]));
    const search = getPsykeidosDevlogSearchEntries(lang).find(r => r.url === psykeidosDevlogUrl(lang, e.id));
    assert.ok(search?.tags.includes(lang === "en" ? "2D lighting" : "2D 关卡光照"));
    assert.ok(search.tags.includes("Unity"));
  }

  const component = await fs.readFile(path.join(siteRoot, "src/components/PsykeidosDevlogDetail.astro"), "utf8");
  assert.match(component, /const lightingUnifiedRecord = entry\.id === "rendering-2d-lighting-v310-unified-20261207"/);
  assert.match(component, /One dash frame, one light state, two shadow states\./);
  assert.match(component, /同一冲刺帧、同一光源状态，只切换阴影。/);
});
