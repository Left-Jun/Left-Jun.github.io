---
title: "Emotion Mask"
date: 2026-01-25T10:00:00+08:00
draft: false
slug: "emotion-mask"
description: "从 Global Game Jam 48 小时独立原型持续推进为面向 Steam 发行与市场验证的 2D 情绪平台跳跃解谜游戏。"
image: "cover.png"
visualTheme: "emotion-mask"
featured: true
featuredWeight: 10
homeHeroWeight: 20
pinWeight: 20
weight: 20
portfolioType: "game"
status: "in-progress"
statusTags:
  - "持续开发"
  - "Steam 发行准备"
projectFacts:
  projectType: "独立游戏 / 产品化推进"
  developmentTime: "2026.1（Global Game Jam 2026 长沙线下站）"
  duration: "48h 原型，持续开发中"
  team: "独立开发"
  role: "独立开发 / 策划 / 程序 / 像素美术 / AI 辅助音乐整合"
  tools: "Unity / C#"
  platform: "Windows / TapTap / Steam 送审"
  result: "TapTap 曾获 9.4 分；参加蜀光游集及 ComiDay30 线下展出，获 Uni 游戏行业联合专题推荐并收录于 Steam ComiDay30 活动专题；Steam 本体与独立 Demo 均已提交审核。"
projectLinks:
  - label: "Steam 商店"
    url: "https://store.steampowered.com/app/4880940/_/"
    icon: "link"
    kind: "store"
  - label: "TapTap 页面"
    url: "https://www.taptap.cn/app/868040?os=pc"
    icon: "link"
    kind: "store"
  - label: "Global Game Jam"
    url: "https://globalgamejam.org/games/2026/emotion-mask-6"
    icon: "link"
    kind: "evidence"
  - label: "B站演示视频"
    url: "https://www.bilibili.com/video/BV15e6tBNEKg/"
    icon: "brand-bilibili"
    kind: "video"
  - label: "可执行版本"
    url: "https://pan.quark.cn/s/c587f493752e"
    icon: "link"
    kind: "playable"
tags:
  - "Unity"
  - "C#"
  - "Game Jam"
  - "Photoshop"
roleTags:
  - "独立开发"
  - "策划"
  - "程序"
relatedPages:
  - "retrospectives/emotion-mask-retrospective"
  - "plans/emotion-mask-roadmap"
  - "posts/shuguang-youji-roadshow"
  - "posts/comiday30-showcase"
  - "projects/psykeidos"
---

## 项目简介

《Emotion Mask》是一款以“情绪切换”为核心机制的 2D 平台跳跃解谜游戏，也是我从 Global Game Jam 2026 的 48 小时独立原型持续推进的长期项目。玩家操控一位戴着空白面具的少年，在破碎的内心世界中切换“平静”“快乐”“愤怒”三种情绪状态，用不同能力观察道路、跨越障碍、粉碎阻挡，并收集散落的情绪碎片。

项目后来发布到 TapTap 并获得 9.4 分，在成都“蜀光游集”完成近百人次线下路演。此后我继续调整角色 3C、关卡内容、手柄适配和发行配置，并将 Steam 抢先体验本体与独立 Demo 提交审核。当前定位已经从一次限时原型转为面向 Steam 发行与市场验证的独立游戏，但尚未把送审等同于正式上线。

## 设计方向的延续：Psykeidos

[《Psykeidos》](/projects/psykeidos/)是同一游戏的下一阶段开发方向与名称。当前 Steam 商店仍使用 Emotion Mask，本页继续保留原型、路演、玩家反馈及发行准备成果。新的世界构筑、横版玩法、创作工具与多人竞速方向集中在 Psykeidos 的[开发日志](/projects/psykeidos/devlog/)和[最新开发路线](/plans/psykeidos-roadmap/)；规划中的功能不代表已完成或另行发行。

## 项目时间线

- Global Game Jam 2026：在 48 小时内完成核心玩法、关卡和可执行原型。
- TapTap：完成页面、构建与发布，当前商店评分为 9.4。
- 成都“蜀光游集”：进行近百人次线下路演，观察陌生玩家的教学、操作和理解问题。
- 2026.08.08—09：[ComiDay30 可米日游戏交流会](/posts/comiday30-showcase/)线下展出，入选 Uni 游戏行业联合「学生力量」推荐板块，并收录于 [Steam ComiDay30 活动专题](https://store.steampowered.com/sale/comiday30)。
- 持续开发：调整角色 3C、内容、控制器提示、手柄适配和关卡工具。
- Steam 送审：抢先体验本体与独立 Demo 均已提交审核，并处理商店资产、启动配置和审核反馈。
- 发行能力：云存档、手柄支持和创意工坊已有本地实现或测试材料，但 Steam 生产环境端到端验证仍单独记录。

## 核心玩法

游戏把“面具”设计成角色能力与关卡解法之间的转换器。每一种情绪不是单纯换皮，而是对应一套操作手感和环境反馈。

- 平静：看破隐藏路径和线索，帮助玩家理解关卡结构。
- 快乐：提升跳跃高度与移动轻盈感，用更强的机动性跨越平台。
- 愤怒：获得冲刺和破坏能力，撞开阻碍路线的障碍。

关卡设计的重点是让玩家意识到：真正的解法不是一直维持某种强能力，而是在不同情绪之间切换，选择当下最合适的状态。

## 截图与机制展示

![平静面具下可见的平台](/content-assets/projects/emotion-mask/screenshot-neutral-platform.png)

平静状态下，部分隐藏平台会被显示出来，玩家可以通过观察来找到更安全的路线。

![快乐面具下平台不可见](/content-assets/projects/emotion-mask/screenshot-happy-platform.png)

切换到快乐状态后，同一位置的平台不再可见，但角色获得更快的移动节奏。这个对比体现了项目的核心设计：状态不是单纯增益，而是会改变关卡读取方式。

![关卡中的平台跳跃与状态切换](/content-assets/projects/emotion-mask/screenshot-level.png)

关卡中把尖刺、墙面、移动平台和面具状态组合在一起，让玩家在操作和判断之间持续切换。

![面具切换教学区域](/content-assets/projects/emotion-mask/screenshot-mask-tutorial.png)

教学区域用大字提示三种面具的能力差异：平静可看见移动平台，快乐速度更快，愤怒可以破坏障碍。

![带小地图与手柄提示的持续开发版本](/content-assets/projects/emotion-mask/screenshot-controller-minimap.png)

持续开发版本补充了小地图、控制器提示和多关卡流程。截图证明这些界面已经进入本地构建，不单独证明所有 Steam 平台能力已经通过生产环境验证。

![Emotion Mask 关卡编辑器](/content-assets/projects/emotion-mask/screenshot-level-editor.png)

关卡编辑器用于整理可复用场景与关卡数据，减少后续内容迭代时的重复搭建工作。

## 主题表达

《Emotion Mask》的叙事核心是“接纳不同情绪，才可能靠近完整的自我”。平静、快乐和愤怒都不是绝对正确或错误的状态，它们分别承担观察、行动和突破的功能。玩家在不断切换面具的过程中，也是在重新理解自己与世界的关系。

因此，面具既是玩法工具，也是情绪外化的符号。它把抽象的心理状态变成了可操作、可失败、可重新尝试的游戏机制。

## 我负责的部分

- 独立完成玩法策划、程序开发、关卡设计、像素角色与动作帧绘制、音频整合、构建发布和商店页整理。
- 背景音乐使用 AI 辅助制作，由我筛选、调整并接入游戏，不将生成过程表述为完全人工作曲。
- 设计三种情绪面具的能力差异，并把状态切换接入移动速度、跳跃、二段跳、贴墙跳、冲刺次数、角色外观、背景和音乐。
- 实现“状态改变关卡读法”的核心链路：平静显示隐藏平台，快乐强化机动性，愤怒允许冲刺破坏障碍。
- 在 48 小时限制内完成开始菜单、关卡推进、检查点、死亡复活、碎片收集、计时结算和胜利画面。
- 在后续本地工程整理中，将构建场景整理为 `StartMenu -> 001 -> 002 -> 003`，并补入按关卡记录用时的排行榜、关卡完成菜单、音量按钮和触发式自动打字提示。
- 整理 TapTap、Global Game Jam、B 站演示和可执行包所需的介绍、标签、平台信息和展示素材。

## 技术实现

项目使用 Unity 与 C# 开发，重点放在角色控制、状态事件和关卡反馈的快速闭环上。
我把这个项目拆成“玩家控制、情绪状态、关卡反馈、死亡复活、结算发布”几层来讲清主线：玩家输入先进入移动和跳跃参数，`MaskControl` 再把情绪写回角色参数与场景对象，最后由陷阱、破坏物、碎片和结算系统给玩家反馈。这个拆法能让页面更清楚地说明：Emotion Mask 的核心不是三套皮肤，而是一套会改变关卡可读性的状态机。

- `MaskControl` 作为情绪状态中心，维护 `Neutral`、`Happy`、`Angry` 三种状态，并通过 `OnEmotionChangedEvent` 通知平台、音乐和其他反馈系统。
- 每个情绪都有独立的 `EmotionStats`，会同步写入 `PlayerMove`、`PlayerJump` 和 `PlayerDash`，让移动速度、跳跃力、二段跳、贴墙跳、冲刺速度、冷却和空中冲刺次数跟随状态改变。
- 平静状态通过 `neutralPlatforms` 和 `EmotionalPlatform` 控制隐藏平台的显示和碰撞；切换离开平静时会解除玩家与平台的父子关系，避免平台被隐藏后把玩家一起带走。
- 愤怒状态与冲刺系统联动：`PlayerDash` 判断当前是否为 `Angry`，`Hurtcheck` 只有在愤怒且正在冲刺时才调用 `BreakableTilemap` 或障碍动画完成破坏。
- 死亡与复活由 `Hurtcheck`、`CheckPoint`、`GetRespawn` 串起来：陷阱触发死亡动画后回到最近检查点，避免失败直接打断关卡节奏。
- 碎片收集由 `Hurtcheck` 通知 `GameManager`，达到目标数量后停止计时、记录排行榜、锁定玩家控制、切换结局音乐并显示胜利流程。

## 系统结构

项目脚本主要拆成五个模块：

- 玩家控制系统：`PlayerMove`、`PlayerJump`、`PlayerDash`、`GroundCheck`、`WallCheck`，负责平台跳跃手感和冲刺行为。
- 面具切换与表现系统：`MaskControl`、`MaskAnimator`、`EmotionalPlatform`、`MusicManager`，负责状态、外观、平台显隐和音乐切换。
- 关卡交互系统：`CheckPoint`、`GetRespawn`、`Hurtcheck`、`TrapCheck`、`PlatformMove`、`BreakableTilemap`、`CollectibleRotation`，负责失败、复活、移动平台、障碍破坏和碎片反馈。
- 流程与结算系统：`GameManager`、`GameTimer`、`LevelLeaderboard`、`LevelCompleteMenu`、`PlayerCheckpoints`，负责目标碎片、最终用时、关卡排名、关卡跳转和流程锁定。
- 菜单与界面系统：`StartMenu`、`GamingMenu`、`SceneLoadButton`、`MapSelector` 与基础 UI 动效，负责开始、暂停、选关、重开和返回。

整理成流程后，这个项目的关键不是“状态越多越好”，而是每个状态都要接回关卡反馈：

![Emotion Mask 系统流程图](/content-assets/projects/emotion-mask/flow-system.svg)

核心数据流是：玩家按键切换面具，`MaskControl` 更新当前状态和角色参数，再通过事件驱动平台显隐与音乐切换；玩家移动、跳跃和冲刺进入关卡交互，陷阱走复活链路，愤怒冲刺走破坏链路，碎片收集走结算链路。这个结构让 48 小时内的系统足够轻，但每个反馈都能回到“情绪切换”这个核心机制上。
工程取舍上，我优先保证“失败后能继续玩”和“状态切换不留下脏状态”：隐藏平台关闭前解除父子关系，陷阱死亡后回到最近检查点，胜利时锁定玩家控制并统一切到结局音乐。它们不是最炫的功能，但决定了一个 Jam 作品能不能被陌生玩家顺利试玩。

## 发布与反馈

《Emotion Mask》已发布到 TapTap，并同步提交到 Global Game Jam 2026；Steam 抢先体验本体与独立 Demo 均已提交审核。TapTap 与 GGJ 页面构成已公开证据，Steam 状态则按“已提交审核”描述，不提前写成已经上线。

这次发布让我第一次完整经历了“原型完成之后如何被别人看到”的过程：不仅要做出能玩的版本，还要思考封面、简介、标签、配置说明和下载入口如何共同呈现作品。后续本地工程里出现的多关卡流、排行榜和 UI 辅助系统会继续作为迭代基础，但是否进入公开版本仍需要后续手动 Play Mode 与打包验证。
