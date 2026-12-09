import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const componentUrls = [
  "src/components/SiteTopChrome.astro",
  "src/components/Sidebar.astro",
  "src/components/ArticleLayout.astro",
  "src/components/ContactPage.astro",
  "src/lib/content.js"
].map((path) => new URL(path, root));
const components = (await Promise.all(componentUrls.map((url) => fs.readFile(url, "utf8")))).join("\n");
const primaryPdf = await fs.readFile(new URL("public/files/left-jun-ai-game-project-management.pdf", root));
const legacyPdf = await fs.readFile(new URL("public/files/left-jun-portfolio.pdf", root));
const emotionProjectSources = await Promise.all([
  "src/content/projects/emotion-mask/index.md",
  "src/content/projects/emotion-mask/index.en.md"
].map((path) => fs.readFile(new URL(path, root), "utf8")));
const sha256 = (buffer) => crypto.createHash("sha256").update(buffer).digest("hex").toUpperCase();

test("all visible PDF entry points use the resume URL and labels", () => {
  assert.match(components, /left-jun-ai-game-project-management\.pdf/);
  assert.match(components, /简历 PDF/);
  assert.match(components, /Resume PDF/);
  assert.match(components, /左涵俊_29届简历_2026\.12\.pdf/);
  assert.doesNotMatch(components, /作品集 PDF|Portfolio PDF|left-jun-portfolio\.pdf/);
});

test("legacy PDF URL remains a byte-identical alias of the published resume", () => {
  assert.equal(sha256(primaryPdf), "5706793ABC882CE65EE647AD86BBD7D7F9F98CF2757F06777DC2D2253D4A1971");
  assert.equal(sha256(legacyPdf), sha256(primaryPdf));
});

test("Emotion Mask exposes the Steam store in both project languages", () => {
  for (const source of emotionProjectSources) {
    assert.match(source, /https:\/\/store\.steampowered\.com\/app\/4880940\/_\//);
    assert.match(source, /kind: "store"/);
  }
});
