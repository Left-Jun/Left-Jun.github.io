import type { SiteLanguage } from "../lib/seo";
import type { PsykeidosDevlog, DevlogText } from "./psykeidos-devlogs";

const text = (zh: string, en: string): DevlogText => ({ "zh-cn": zh, en });
export interface DevlogSpecialty { id: string; title: DevlogText }
export interface DevlogTopic { id: string; title: DevlogText; description: DevlogText; specialties: DevlogSpecialty[] }
const specialty = (id: string, zh: string, en: string): DevlogSpecialty => ({ id, title: text(zh, en) });
export const devlogTopics: DevlogTopic[] = [
  { id: "modeling", title: text("3D 建模迭代", "3D modeling"), description: text("三域地貌、空间构图、地标建筑与 Unity 场景美术。", "Terrain, spatial composition, landmarks and Unity scene art."), specialties: [specialty("overview", "总体构图与地貌", "World composition and terrain"), specialty("blue", "蓝域地貌", "Blue region"), specialty("yellow", "黄域地貌", "Yellow region"), specialty("landmarks", "地标建筑", "Landmarks"), specialty("look", "场景着色、云与水", "Scene look, clouds and water")] },
  { id: "rendering", title: text("渲染与光照迭代", "Rendering and lighting"), description: text("关卡渲染、局部遮蔽、环境光照与动态阴影。", "Level rendering, local occlusion, ambient lighting and dynamic shadows."), specialties: [specialty("2d-lighting", "2D 关卡光照", "2D level lighting")] },
  { id: "hd-2d", title: text("HD-2D 世界地图表现与演出迭代", "HD-2D world-map presentation"), description: text("大地图眺望、分域聚焦、视角切换、场景过渡与镜头演出。", "World-map framing, regional focus, viewpoint switching, scene transitions and cinematic presentation."), specialties: [specialty("world-focus", "视角切换与分域聚焦", "Viewpoint switching and regional focus"), specialty("cinematics", "大地图演出与场景过渡", "World-map cinematics and transitions"), specialty("general", "HD-2D 综合表现", "General HD-2D presentation")] },
  { id: "emotion-vfx", title: text("关卡情绪切换及结算演出动效迭代", "Emotion transitions and victory VFX"), description: text("情绪传播、折射、通关共振与演出节奏。", "Emotion propagation, refraction and victory choreography."), specialties: [specialty("transition", "情绪切换", "Emotion transitions"), specialty("victory", "结算演出", "Victory choreography")] },
  { id: "3c", title: text("3C 系统手感及表现迭代", "3C game feel and presentation"), description: text("角色操作、动作反馈与运动表现。", "Character control, action feedback and movement presentation."), specialties: [specialty("dash", "冲刺专项", "Dash"), specialty("jump", "跳跃专项", "Jump"), specialty("general", "通用 3C", "General 3C")] },
  { id: "camera", title: text("2D 摄像机系统迭代", "2D camera systems"), description: text("专用于 2D 横版关卡的摄像机系统：跟随、地平线、镜头墙约束、Camera Zone 与构图过渡。", "Dedicated camera systems for 2D side-view levels: follow, horizon, camera walls, camera zones and framing transitions."), specialties: [specialty("horizon", "地平线专项", "Horizon"), specialty("walls", "摄像机墙与约束专项", "Camera walls and constraints"), specialty("zones", "Camera Zone 专项（区域镜头与固定构图）", "Camera zones and fixed framing"), specialty("transitions", "跟随与过渡专项", "Follow and transitions"), specialty("general", "2D 镜头系统综合记录", "General 2D camera systems")] },
  { id: "ui", title: text("UI 逻辑及审美迭代", "UI logic and aesthetics"), description: text("纸片、玻璃、交互一致性、信息层级、品牌视觉与页面构成。", "Paper, glass, interaction consistency, hierarchy, branding and composition."), specialties: [specialty("paper", "纸片 UI", "Paper UI"), specialty("glass", "玻璃 UI", "Glass UI"), specialty("branding", "品牌视觉与线下物料", "Branding and physical collateral"), specialty("general", "通用 UI 与交互", "General UI and interaction")] },
  { id: "gameplay", title: text("玩法及流程架构迭代", "Gameplay and flow architecture"), description: text("核心玩法、冒险结构、入口与关卡流程。", "Core gameplay, adventure structure, entry and level flow."), specialties: [] },
  { id: "dialogue", title: text("对话与文字系统迭代", "Dialogue and text systems"), description: text("对白、文字演出、角色立绘与本地化。", "Dialogue, text presentation, portraits and localization."), specialties: [] },
];
export type DevlogClassification = { topic: string; specialty?: string };
const c = (topic: string, specialty?: string): DevlogClassification => ({ topic, specialty });

// Historic IDs are stable. Classify by chapter or explicit ID, not by article order.
export function classifyDevlog(entry: Pick<PsykeidosDevlog, "id" | "chapter">): DevlogClassification {
  const id = entry.id;
  // HD-2D world-map presentation is independent of modeling and 2D level cameras.
  if (/^worldmap-(?:manual-views|v\d+-focus)|^(?:camera|modeling)-world-focus-/.test(id)) return c("hd-2d", "world-focus");
  if (/^worldmap-(?:v\d+-)?(?:cinematics?|view-transition|scene-transition)(?:-|$)/.test(id)) return c("hd-2d", "cinematics");
  // Stable historical URL: this physical-branding study predates the branding specialty name.
  if (id === "ui-general-custom-stamp-20261203") return c("ui", "branding");
  // New studies can use <topic>-<specialty>-... for explicit classification.
  for (const topic of devlogTopics) {
    for (const specialty of topic.specialties) {
      if (id.startsWith(topic.id + "-" + specialty.id + "-")) return c(topic.id, specialty.id);
    }
    if (!topic.specialties.length && id.startsWith(topic.id + "-")) return c(topic.id);
  }
  if (entry.chapter === "emotion-wave" || /^emotion-wave-/.test(id)) return c("emotion-vfx", "transition");
  if (entry.chapter === "victory-resonance" || /-victory-(?:resonance|color-peeling)/.test(id)) return c("emotion-vfx", "victory");
  if (entry.chapter === "dash-motion" || /(?:^|-)dash(?:-|$)/.test(id)) return c("3c", "dash");
  if (/(?:^|-)jump(?:-|$)/.test(id)) return c("3c", "jump");
  if (entry.chapter === "adventure-design" || ["v040", "v042", "v072-adventure-design"].includes(id)) return c("gameplay");
  if (entry.chapter === "paper-ui" || /^paper-ui-/.test(id) || /^v06[3-9]$|^v07[01]$/.test(id)) return c("ui", "paper");
  if (entry.chapter === "map-recovery" || id === "v072-map-and-recovery" || /^v(?:039|04[4-9]|05[0-9]|06[0-2])$/.test(id) || /(?:^|-)glass(?:-|$)/.test(id)) return c("ui", "glass");
  if (id === "v041" || id === "v043") return c("ui", "general");
  if (["v020", "v021", "v034", "v035"].includes(id)) return c("dialogue");
  if (id === "v036") return c("camera", "general");
  if (id === "v037") return c("camera", "horizon");
  if (id === "v038") return c("camera", "transitions");
  if (/^yellowstudy|^worldmap-.*(?:yellowstudy|facetstudy)/.test(id)) return c("modeling", "yellow");
  if (/^worldmap-.*bluestudy|^v(?:019|02[4-8]|03[0-3])$/.test(id)) return c("modeling", "blue");
  if (/^worldmap-.*landmark/.test(id)) return c("modeling", "landmarks");
  if (/^worldmap-.*-look/.test(id) || id === "worldmap-v067") return c("modeling", "look");
  if (/^worldmap-|^v02[239]$/.test(id)) return c("modeling", "overview");
  return c("unclassified");
}
export const devlogTopicUrl = (lang: SiteLanguage, topic: string): string =>
  `${lang === "en" ? "/en" : ""}/projects/psykeidos/devlog/topics/${topic}/`;
export const devlogTopicIds = ["all", ...devlogTopics.map(t => t.id), "unclassified"];
