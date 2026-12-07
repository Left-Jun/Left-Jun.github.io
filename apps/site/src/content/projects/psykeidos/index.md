---
title: "Psykeidos"
date: 2026-10-30T10:00:00+08:00
updatedAt: 2026-12-07T22:36:00+08:00
draft: false
slug: "psykeidos"
description: "承继 Emotion Mask 的情绪切换核心，探索三域连续平台解谜、营地网络与多人竞速的融合方向；记录三维世界地图、横版玩法和创作工具的实际迭代。"
image: "cover.jpg"
weight: 25
homeHeroWeight: 15
portfolioType: "game"
status: "in-progress"
statusTags:
  - "持续开发"
  - "世界地图灰模"
  - "美术待验收"
projectFacts:
  projectType: "独立游戏 / 情绪切换平台解谜"
  developmentTime: "2026.10 起，持续迭代中"
  duration: "持续开发中"
  role: "游戏设计 / 程序 / 场景构图与迭代"
  tools: "Blender / Unity / C#"
  techNote: "2.5D 人物 / 三维地貌 / 固定镜头与选关视角"
  platform: "Windows（开发目标）"
  result: "v042 为工程阶段存档；最新规划转向分域连续探索、营地交通与情绪共享竞速，尚待玩法原型验证。"
projectLinks:
  - label: "最新开发路线"
    url: "/plans/psykeidos-roadmap/"
    icon: "link"
    kind: "report"
  - label: "Roadmap · English"
    url: "/en/plans/psykeidos-roadmap/"
    icon: "link"
    kind: "report"
  - label: "开发日志"
    url: "/projects/psykeidos/devlog/"
    icon: "link"
    kind: "report"
  - label: "Development log · English"
    url: "/en/projects/psykeidos/devlog/"
    icon: "link"
    kind: "report"
  - label: "v042 阶段记录"
    url: "/projects/psykeidos/devlog/v042/"
    icon: "link"
    kind: "report"
  - label: "v042 record · English"
    url: "/en/projects/psykeidos/devlog/v042/"
    icon: "link"
    kind: "report"
  - label: "Emotion Mask · 先前项目"
    url: "/projects/emotion-mask/"
    icon: "link"
    kind: "site"
tags:
  - "Blender"
  - "Unity"
  - "2.5D"
  - "世界地图"
  - "场景构图"
roleTags:
  - "游戏设计"
  - "程序"
  - "场景迭代"
relatedPages:
  - "projects/emotion-mask"
  - "plans/psykeidos-roadmap"
---

## 从情绪切换走向三维山川

《Psykeidos》是《Emotion Mask》下一阶段的开发方向与名称，承继以情绪改变观察与行动方式的核心设计，并探索 2D 纸片人物与三维场景结合的 2.5D 表现。两者分别记录同一游戏的不同开发阶段，并非两款独立发行的游戏。当前 Steam 商店仍使用 Emotion Mask 名称；原型、TapTap、路演和发行准备材料继续保留在[原项目页](/projects/emotion-mask/)。

当前工程保留从近景营地眺望蓝、黄、红三片独立地貌，再拉近区域查看关卡节点的流程。这是已做的阶段性实现，不代表三域已成为可自由探索的世界。

## 玩法定位补充 · 2026.12.02

保留《蔚蓝》式精密平台跳跃、一击死亡与快速重试，情绪切换和主动技能仍是核心。世界探索采用《怪物猎人》式分区域营地组织，区域内部借鉴《空洞骑士》的空间探索与能力成长；原有单关设计继续用于参考《死亡细胞》的每日挑战，多人与创意工坊继续保留。计划加入《塞尔达传说》式的冒险中间层，统一角色、技能、道具、任务与地图，卡牌仍是待验证的扩展方向。详见[完整玩法设计记录](/projects/psykeidos/devlog/v072-adventure-design/)及[工程回收、冻结规范与地图迭代](/projects/psykeidos/devlog/v072-map-and-recovery/)。以上为设计方向；工程记录按分项证据标明实现与待验证状态。

## 世界构筑方向 · 2026.11.30

新规划倾向让三个情绪域各自形成连续的横版探索空间，逐步解锁区域营地，椅子检查点提供高频重生，营地承担传送与竞速匹配。玩家无需限时完成任务或强制返回中央营地。多人暂定从一个营地竞速至另一个营地，利用友伤、冲撞与共享情绪探索同一核心规则的竞争价值。

下一阶段先制作一段完整可玩的区域灰盒，验证探索、情绪技能、重生与同地图竞速的融合，再扩展正式内容。详细取舍、存读档规则及待验证问题见[最新开发路线](/plans/psykeidos-roadmap/)。以上是设计方向，不是已实现的玩法清单。

## 世界的空间骨架

- **蓝域：近、低、向左前展开。** 以海岸山地、灯塔山、局部高位湖盆、瀑布与最低海面形成纵向落差，后方仍保留陆地和山脊。
- **黄域：中央偏后、宽阔而有腹地。** 以丘陵高原、宽谷、台地与局部山脊组织纵深，为风车和聚落留下体量空间。
- **红域：右侧高耸、向后延伸。** 以前沿断崖、峡谷、城址台地和后峰构成复合山城轮廓。
- **营地：独立的近景观察点。** 人物和向左前伸出的悬崖尖角提供尺度参照，远方三域在同一幅 16:9 画面中形成整体。

三域在空间上分离，各有高度基准；在主镜头里通过前后错位、遮挡和轮廓呼应组成一幅山川画卷。目标气质来自国画山水的虚实、留白和概括性形体，当前仍先检查无云灰模，不用氛围效果掩盖地貌问题。

## 世界地图历史记录：v019 左前湖盆

![v019 同机位淡彩主视：实际 Blender 灰模](/content-assets/projects/psykeidos/v019-main-color.jpg)

这是保存模型的真实 Blender 渲染，颜色用于辨认区域，不代表最终材质或已完成效果。

v019 在原有网格上局部打开灯塔左前的高位湖面，修整连续低岩岸、岩槛与前向溢流口，让原前瀑随岸线前移并落入低海。左湖和右湾仍是同一水位、真实连通的上湖，右侧瀑布与低矮侧山保留，后方没有重新变成大面积湖水。

![v018 与 v019 的同机位局部对照](/content-assets/projects/psykeidos/v019-local-comparison.jpg)

本轮保持固定镜头、塔基、桥台、人物与营地，并用俯视、侧视、斜后视检查地形厚度、岸床和水位关系。保存工程的结构检查已通过，但这不等于构图、美术或用户验收通过。

## 仍在解决什么

固定总览中的左湖可见面积仍有限，长直岸墙、规则折面与瀑布占位感也没有完全消除。局部近景和俯视能证明水陆关系改善，却不能代替主镜头的整体美感。后续先继续调整湖盆占幅、连续海岸与瀑口节奏，再讨论关键建筑、材质笔触和云雾。

新的 Blender 地貌目前是独立场景美术工程；本轮没有替换 Unity 正式地图，也不将后续选区、节点预览或玩法接入计划写成已经交付的完成项。

## 最新开发进展

[2D 光照 V3.10：角色局部光与几何遮挡统一实验](/projects/psykeidos/devlog/rendering-2d-lighting-v310-unified-20261207/)记录独立候选 015 的真实 Collider 遮挡、冲刺同帧阴影对照与动作/情绪/可破坏地形运行验证。背景 Halo 的几何可见性 Mask 与美术验收仍待完成。

[v040：公共岛与创作、多人入口](/projects/psykeidos/devlog/v040/)记录世界地图的新入口流程，公共岛独立于三情绪域，目前仍为白模。

[v041：纸片与玻璃的跨页面实验](/projects/psykeidos/devlog/v041/)记录选关、排行榜、结算及浏览器的界面迭代，包括已撤回的背景覆盖实验。

[v042：标题页与四存档](/projects/psykeidos/devlog/v042/)记录原版首页的临时恢复、四张存档的展开动效，以及暂缓实现的面罩反射式标题页。当前先收束按钮视觉与交互规范，不把这些实验当作最终美术。

![四存档阶段版本的实际运行截图](/content-assets/projects/psykeidos/v042-slots.webp)

### 创作工具与审美更新

[v039：统一画布与薄玻璃工作台](/projects/psykeidos/devlog/v039/)将场景、结构视图收敛到同一画布，分离建构与演出工具。视觉方向由重复的厚玻璃边框转向深青绿工作台、无色柔焦面板、薄控件与分层文字；保留地图透射但不以灰雾遮挡画面。

![v039 关卡编辑器实际运行截图](/content-assets/projects/psykeidos/v039-scene.webp)

当前版本已获阶段性视觉认可，明亮背景的可读性及完整性能回归仍待验证。

[v037：地平线几何与连续运动](/projects/psykeidos/devlog/v037/)记录地平线、墙体、Zone、主动观察的真实运行时速度对照及待解决问题。此前的[v035 创作叙事](/projects/psykeidos/devlog/v035/)与[v036 横版镜头](/projects/psykeidos/devlog/v036/)继续保留。

## 开发日志与版本记录

[开发日志](/projects/psykeidos/devlog/)集中展示每轮实际修改、真实多视图、检查结果、未解决问题与下一步方向。[v019 详细记录](/projects/psykeidos/devlog/v019/)保留本轮主视、淡彩、俯视、侧视、斜后视和参考对照，便于持续比较，而不是只留下最有利的一张截图。
