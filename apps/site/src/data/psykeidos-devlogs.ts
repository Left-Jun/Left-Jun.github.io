import type { SiteLanguage } from "../lib/seo";
import type { SiteEntry } from "../lib/content.js";

export type DevlogText = Record<SiteLanguage, string>;
export interface DevlogImage {
  file: string;
  title: DevlogText;
  caption: DevlogText;
  width: number;
  height: number;
}
export interface DevlogArchive {
  type: "retrospective";
  developmentStart: string;
  developmentEnd: string;
  archivedAt: string;
  relatedIds?: string[];
  supersededBy?: string;
}
export interface PsykeidosDevlog {
  archive?: DevlogArchive;
  id: string;
  chapter?: "emotion-wave" | "adventure-design" | "dash-motion" | "victory-resonance" | "paper-ui" | "map-recovery";
  date: string;
  designOnly?: boolean;
  title: DevlogText;
  summary: DevlogText;
  technicalStatus: "passed" | "pending";
  artStatus: "pending" | "accepted" | "revision-needed";
  changes: DevlogText[];
  checks: { title: DevlogText; detail: DevlogText }[];
  limitations: DevlogText[];
  nextStep: DevlogText;
  comparison: DevlogImage[];
  gallery: DevlogImage[];
}

const text = (zh: string, en: string): DevlogText => ({ "zh-cn": zh, en });
const image = (file: string, zh: string, en: string, captionZh: string, captionEn: string, width = 1920, height = 1080): DevlogImage => ({
  file, title: text(zh, en), caption: text(captionZh, captionEn), width, height
});

export const psykeidosDevlogs: PsykeidosDevlog[] = [
{
  "id": "ui-general-custom-stamp-20261203",
  "date": "2026-12-03T18:11:00+08:00",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-12-03",
    "developmentEnd": "2026-12-03T18:11:00+08:00",
    "archivedAt": "2026-12-03T18:12:00+08:00"
  },
  "designOnly": true,
  "title": {
    "zh-cn": "从三分面具到角色残影：定制印章的单色视觉探索",
    "en": "From split mask to character echoes: a monochrome custom-stamp study"
  },
  "summary": {
    "zh-cn": "历史补录｜12 月 3 日围绕实体定制印章进行多轮视觉探索：三分情绪面具被否决，中心识别改为现有角色；完整人物随后收缩成半身与两层残影，且进一步从“同色相”纠正为“所有着墨区域同一深度”。等深实色圆章进入可继续深化方向，横向长方形方案已生成概念稿但尚未验收。",
    "en": "Retrospective | A December 3 physical-stamp study moved through several visual rounds. A split three-emotion mask was rejected in favour of the established character; the full figure was reduced to a half-body crop with two trailing echoes, then refined from merely sharing one hue to using exactly one solid ink density throughout. The equal-ink circular direction became viable for further work, while the horizontal rectangular concept was generated but remains unreviewed."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "问题起点｜需求是制作一枚真正可盖印的定制章，而不是把现有完整 Logo 缩小。小尺寸雕刻、单色印泥和留白都要求重新提炼识别元素；因此最初把它视为品牌衍生视觉，而非普通图片缩放。本记录仍归入现有八大一级主题中的 UI，但使用独立的 branding（品牌视觉与线下物料）专项；这不意味着印章属于游戏内 UI，也没有修改任何运行系统。",
      "en": "Starting point | The goal was a physical stamp, not a reduced copy of the existing full logo. Small-scale engraving, one-colour ink and negative space required a new visual reduction, so the work was treated as derivative brand graphics rather than image resizing. It remains under the existing top-level UI topic but uses the dedicated branding / physical-collateral specialty; it is not in-game UI and changed no runtime system."
    },
    {
      "zh-cn": "首版三分面具｜第一轮提出不规则圆章、上方 EMOTION MASK、下方 LIMENAUTS 或三情绪文字，并让一张由三块结构拼合的面具同时暗示平静、快乐、愤怒。还讨论了 25–40 mm 尺寸与约 0.6–0.8 mm 线宽等制造友好建议，但这些没有经过厂家验证，只能视为候选参数。",
      "en": "Split-mask first pass | The first round proposed an irregular circular seal with EMOTION MASK above, LIMENAUTS or emotion labels below, and a single mask split into three structures for calm, joy and anger. Manufacturing-friendly ideas such as 25–40 mm sizes and roughly 0.6–0.8 mm minimum strokes were also discussed, but no vendor validated them, so they remain provisional."
    },
    {
      "zh-cn": "明确否决｜第一张概念展示图把三分面具放在中心。开发者直接认为中心图案不好看，并上传现有 512×512 角色宣传图，要求改成角色图形。由此三分面具不再是中心标志候选；圆形徽记和外围文字本身仍可继续使用。",
      "en": "Explicit rejection | The first concept board placed the split mask in the centre. The developer disliked that central graphic and supplied the existing 512×512 character promo image as a replacement reference. The split mask therefore ceased to be a central-mark candidate, while the circular badge structure and surrounding type could still be reused."
    },
    {
      "zh-cn": "角色替换但仍过重｜第二轮把朝右奔跑的角色完整塞进圆章，并保留弹簧、下半身与外圈文字。它提高了游戏角色识别，却仍像宣传图被缩进徽章：人物过满、细节过多，也不适合小尺寸雕刻。这个版本随后被更具体的约束替代。",
      "en": "Character replacement, still too dense | The second round placed the full right-running character inside the circular seal, including the spring, lower body and surrounding type. Character recognition improved, but it still looked like a promo illustration forced into a badge: too crowded and too detailed for a small engraving. The next user constraint superseded this version."
    },
    {
      "zh-cn": "最终有效约束｜开发者明确要求只有一种颜色、不用画全身、改画半身并在后面加入残影。这使设计从黑白插画转向真正的单色章稿：有墨与无墨两态承担全部层级，白色面具用纸张负形表现；不依赖灰色、渐变或彩色情绪区分，也不再保留腿部与弹簧。",
      "en": "Lasting constraints | The developer explicitly required one colour only, a half-body crop rather than a full figure, and trailing afterimages. This shifted the work from monochrome illustration to actual stamp logic: every layer must read as ink versus paper, the white mask becomes negative space, and neither greyscale nor colour-coded emotions are allowed. Legs and the spring were removed."
    },
    {
      "zh-cn": "深浅纠错｜第一次半身残影稿虽然已经只使用单一色相，却仍用浅灰、网点密度和视觉淡化区分主角与残影。开发者再次指出实体印章“没有深浅之分”，要求颜色深度全部一致。随后一轮把主角、残影、文字和边框统一为同一实色，残影只靠位置、裁切、轮廓删减、像素碎片与遮挡建立层级；前一张带深浅的半身稿因此属于已被纠正的历史试验。",
      "en": "Density correction | The first half-body echo study used only one hue but still separated the main figure and echoes with pale grey, halftone density and visual fading. The developer clarified that a physical stamp has no such light/dark hierarchy and required every inked region to use the same density. The next circular pass therefore made character, echoes, type and border one solid ink, using only placement, cropping, reduced silhouettes, pixel fragments and occlusion for hierarchy. The tonal half-body pass is consequently a superseded experiment."
    },
    {
      "zh-cn": "残影语义｜主角置于右侧并保持前冲，左后方建议两层残影：近层保留头、耳机和肩部，远层只剩面具、眼睛和少量发型/速度信息。残影不能靠透明度变淡，而应逐层减少实体面积、断开轮廓并稀疏像素或网点。它们既承接原宣传图的三层运动感，也暗示情绪切换。",
      "en": "Echo semantics | The main figure stays on the right in a forward-running pose, with two suggested echoes behind: the nearer keeps the head, earpiece and shoulder; the far echo collapses to mask, eyes and a few hair or speed cues. Fading cannot rely on transparency, so each echo loses solid area, breaks contour and uses sparser pixels or dots. This retains the source promo's layered motion while hinting at emotion switching."
    },
    {
      "zh-cn": "圆章阶段性认可｜按单色、半身、两层残影重新生成圆形版本后，开发者回答“好的这是圆的了”，随即询问长方形印章。这个转向说明圆章已成为可继续深化的方向，但并不等于量产稿验收：字号、残影密度、线宽、实际盖印和厂家工艺仍未测试。",
      "en": "Circular direction provisionally accepted | After a new circular pass applied the one-colour, half-body and two-echo rules, the developer acknowledged the circular version and moved on to ask about a rectangular stamp. That establishes the circle as a viable direction, not a production-ready approval: type size, echo density, stroke width, physical stamping and vendor constraints were never tested."
    },
    {
      "zh-cn": "横向长方形｜为释放横向运动，候选改为约 3:1：左侧两行 EMOTION MASK 与较小 LIMENAUTS，中部由两层残影连接，右侧放大半身角色，外围使用轻微断开的粗矩形框；60×20 mm 或 70×25 mm 只是历史建议。最后一轮横向概念图已经生成，但在本次归档前没有收到用户评价，因此仍是“已生成、未验收”。",
      "en": "Horizontal rectangle | To give the motion room to travel, the candidate became roughly 3:1: two-line EMOTION MASK and smaller LIMENAUTS at left, two echoes through the middle, a large half-body figure at right, and a slightly broken heavy rectangular border. Suggested 60×20 or 70×25 mm sizes were only historical estimates. The final horizontal concept was generated but received no feedback before this archive, so it remains unreviewed."
    },
    {
      "zh-cn": "当前边界｜本轮没有 Unity、Blender、Shader、Prefab、组件、参数或代码修改，也没有真实印章打样。对话中的概念图是设计过程证据，不是实机或正式品牌资产。归档时没有重新调用生图/GIF；自动化接口无法直接导出这段会话里既有生成图原文件，因此网页不制造替代图片。",
      "en": "Current boundary | This round made no Unity, Blender, shader, prefab, component, parameter or code change, and no physical stamp was produced. The chat concepts are process evidence, not runtime captures or final brand assets. Archiving did not invoke new image/GIF generation; the current automation could not export the already-generated originals from this chat, so the public entry does not fabricate replacement media."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "已确认的设计状态",
        "en": "Confirmed design state"
      },
      "detail": {
        "zh-cn": "三分面具中心方案已否决；完整全身/弹簧圆章被后续要求替代；单一印泥颜色、所有着墨区域同一深度、半身与后方残影是本轮最后明确的有效约束；等深实色圆章为阶段性认可；长方形最终概念图未验收。",
        "en": "The split-mask centre is rejected; the full-body/spring circle is superseded; one ink colour at one solid density, half-body framing and trailing echoes are the last explicit constraints; the equal-ink circle is provisionally accepted; the final rectangle remains unreviewed."
      }
    },
    {
      "title": {
        "zh-cn": "工程与素材核查",
        "en": "Engineering and media check"
      },
      "detail": {
        "zh-cn": "没有发现与本轮对应的运行时代码、场景、Shader 或测试提交。用户提供的 512×512 参考图与工程既有 EmotionMaskAppIcon.png 一致，并可由 2026-07-18 的 Git 历史追溯；相关对话的后续概念图仍只存在于原会话语境，网站不重新生成近似图冒充历史原稿。",
        "en": "No runtime code, scene, shader or test commit belongs to this design round. The supplied 512×512 reference matches the existing EmotionMaskAppIcon.png and is traceable in Git to July 18, 2026. Later concept studies remain in their original chat context, and the site does not regenerate approximations and present them as historical originals."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "当前会话界面没有提供首条设计消息的精确分钟级导出，因此研发开始时间只可靠到 2026-12-03 当日；同日并行归档初稿约在 18:11 建立，本次合并补齐“着墨深度一致”迭代并于 18:12 记录归档时间。",
      "en": "The current conversation view does not expose a minute-precise timestamp for the first design message, so the development start is reliable only to December 3, 2026. A parallel archival draft was created at about 18:11 that day; this merge added the equal-ink-density iteration and records 18:12 as the archive time."
    },
    {
      "zh-cn": "尺寸、线宽、负形间距和材料工艺从未经过印章厂家确认；它们不能作为正式生产规范。最终验收还必须包含 1:1 打印与实体盖印。",
      "en": "Size, stroke width, negative-space clearance and material process were never confirmed with a stamp vendor. None are production specifications; final acceptance still requires 1:1 print and physical stamping tests."
    },
    {
      "zh-cn": "角色本身仍可能由后续角色视觉重设计替代。本篇只记录如何把当时提供的角色宣传形象提炼成章面，不反向冻结未来角色设定或全局品牌锁定稿。",
      "en": "The character may still be superseded by later character-art redesign. This entry records how the supplied promo character was reduced for a stamp; it does not freeze future character design or the global brand lockup."
    }
  ],
  "nextStep": {
    "zh-cn": "若继续制作，应先由开发者在圆章与长方形中选择主方向，再基于实际厂家最小线宽和目标尺寸重绘纯单色矢量稿，进行 1:1 打印与实体打样后调整负形、文字和残影密度。该步骤需要新的明确授权。",
    "en": "If production continues, first choose either the circular or rectangular direction, then redraw a true one-colour vector against the vendor's minimum stroke and target size. Use 1:1 print and physical proofs to tune negative space, typography and echo density. That work requires new explicit authorization."
  },
  "comparison": [],
  "gallery": [
    {
      "file": "retro-stamp-20261203-app-icon.png",
      "title": {
        "zh-cn": "印章提炼所依据的既有角色应用图标",
        "en": "Existing character app icon used as the stamp baseline"
      },
      "caption": {
        "zh-cn": "这不是 12 月 3 日新创作的印章稿，而是更早已经进入工程的 512×512 品牌资产，也是讨论中明确要求“换成角色图形”时所依据的参考。彩色三态、完整身体和弹簧属于源图信息，不代表最终实体章会全部保留。",
        "en": "This is not a new December 3 stamp design. It is the earlier tracked 512×512 branding asset used when the developer explicitly asked to replace the split-mask centre with the character. Its coloured states, full body and spring are source material rather than a promise to retain every element in the physical stamp."
      },
      "width": 512,
      "height": 512
    }
  ]
},
{
  "id": "gameplay-steam-depot-launch-20260807",
  "date": "2026-08-07",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-08-04",
    "developmentEnd": "2026-08-07",
    "archivedAt": "2026-12-03",
    "relatedIds": [
      "gameplay-steam-store-stage-20260806"
    ]
  },
  "designOnly": true,
  "title": {
    "zh-cn": "Steam 发行工程：Depot 与启动路径检查",
    "en": "Steam release engineering: depot and launch-path diagnosis"
  },
  "summary": {
    "zh-cn": "历史 Steamworks 检查发现默认分支启动路径未通过；补录核对8月4–7日配置与上传证据，截图讨论日期未知，修复尚未验证。",
    "en": "A historical Steamworks checklist flagged the default-branch executable path. August 4–7 configuration and upload evidence was recovered; the screenshot date and resolution remain unverified."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "截图显示安装文件夹为 Emotion Mask，Windows x64 默认启动项要求 Emotion Mask/EmotionMask.exe；宣传片仍处理中。启动项与安装目录是独立配置，路径相对于安装根目录。",
      "en": "The screenshots show an Emotion Mask installation folder, a Windows x64 default launch option expecting Emotion Mask/EmotionMask.exe, and a trailer still processing. Launch paths are relative to the installation root."
    },
    {
      "zh-cn": "当时提出文件名、旧构建、空格及重复目录四种假设。补录发现现存 Depot 映射将构建目录内容递归映射到根目录，而该目录的 exe 名为 Emotion Mask.exe（含空格），其他构建则使用 EmotionMask.exe。若远端使用该映射，前者是候选启动项。",
      "en": "The original diagnosis considered filename mismatch, stale builds, spacing and duplicated directories. The recovered depot mapping recursively maps the contents to the root; its local executable is Emotion Mask.exe, while other builds use EmotionMask.exe. The spaced filename is a candidate if the remote manifest matches."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "上传证据",
        "en": "Upload evidence"
      },
      "detail": {
        "zh-cn": "8月7日 SteamPipe 日志记录重试后成功生成 Build 和 manifest；现存 VDF 未指定 SetLive。上传成功不证明默认分支已绑定该构建。",
        "en": "August 7 SteamPipe logs record a successful build and manifest after retries. The recovered VDF has no SetLive setting; upload success does not establish default-branch assignment."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "截图日期未恢复，时间线使用可核实工程证据日期。未访问远端 manifest，未执行修复或客户端测试。原截图为后台证据，不作为实机图公开。",
      "en": "The screenshot date is unavailable; the timeline uses dated engineering evidence. No remote manifest inspection, fix or client test was performed. The administrative screenshots are not published as gameplay captures."
    }
  ],
  "nextStep": {
    "zh-cn": "核对默认分支 Build 与 manifest 文件列表，再确认相对启动路径并测试 Steam 安装启动。",
    "en": "Inspect the default-branch build and manifest, then confirm the relative executable path and test installation and launch through Steam."
  },
  "comparison": [],
  "gallery": []
},
  {
    id: "gameplay-resumption-reflection-20261008",
    date: "2026-10-08",
    archive: {
      type: "retrospective",
      developmentStart: "2026-10-08",
      developmentEnd: "2026-10-08",
      archivedAt: "2026-12-03",
      relatedIds: ["gameplay-content-first-20261130", "gameplay-world-direction-20261130", "v072-adventure-design"]
    },
    designOnly: true,
    title: text("重启开发时的方向回顾：从界面收尾走向可玩内容", "A return-to-development reflection: from interface polish to playable content"),
    summary: text(
      "2026年10月8日的一轮简短重启讨论：回应开发间隔，回顾 UI 遗留事项与三情绪玩法，提出先核对工程状态、再决定界面收尾或优先制作可玩内容。记录的是助手建议，未发生本轮实现或用户验收。",
      "One short October 8, 2026 conversation after a development gap revisited UI loose ends and three-emotion gameplay. The assistant proposed checking the project before choosing UI cleanup or playable content. These were suggestions, with no implementation or developer acceptance in this exchange."
    ),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("起点与证据｜用户只表示“很久没改游戏了”，未提出实现委托或具体新增功能。助手回顾过去的系统及 UI；这是一份当时的口头总结，不等同于工程审计。该轮对话不包含代码差异、参数、测试、运行画面或提交。", "Starting point and evidence | The developer only remarked on a long gap since working on the game, without requesting a change. The assistant offered a verbal summary, not an engineering audit. The exchange contains no code diff, tuning values, tests, captures or commits."),
      text("UI 旧事项｜助手提及设置页面层级、卡片与手柄布局、音频/键位页一致性，暂停的黑白电影定格、扇形按钮与返回时序，以及主菜单/联机大厅的悬停和选中反馈。均为过去工作的引述，不是本次制作的新版本。其后 UI、暂停冻结和审美方案另有更晚的专篇，旧概述不能代表当前状态。", "Recalled UI work | The assistant mentioned settings hierarchy, cards and gamepad navigation, audio/key-binding consistency, monochrome pause, fan buttons and return timing, and title/multiplayer selection feedback. These are references to earlier work, not a new build. Subsequent UI and pause records supersede this broad snapshot."),
      text("玩法动机｜相比重复精修 UI，助手指出独特性在三种情绪改变世界、平台跳跃及从无色到色彩的逐步揭示。旧引句“以我观物，则物皆着我之色彩”与白色房间起点只是历史开场意象，未在本轮确认剧情或关卡资产。", "Gameplay motivation | Instead of another round of UI polish, the assistant pointed to emotion-driven world changes, platforming and gradual revelation of colour. The historic white-room opening and its observer-colours-the-world line were recalled as an image, not approved here as final story or level content."),
      text("未作出的选择｜助手提出两条路径：先结束 UI 精修，或把开发焦点转回游戏主体；两者都以检查当前工程和历史遗留为前提。用户在本对话未选定路径，也未给予可执行任务。", "The choice never made | Two options were offered: complete UI polish or shift back to gameplay, preceded by an audit of the existing project. The developer did not choose either path or authorize implementation in this exchange."),
      text("后续关系｜11月30日的内容优先讨论和12月2—3日的冒险结构记录给出了更具体的营地、分域探索、技能和关卡制作路线。那些结论不倒填为10月的用户确认；10月助手所谓“UI最后一轮”也不代表12月项目状态。", "Later context | The November 30 content-first discussion and December 2–3 adventure records developed concrete camps, regional exploration, abilities and level-production priorities. Those later decisions are not attributed back to October; the old claim of a final UI pass does not describe the December project.")
    ],
    checks: [
      { title: text("本轮实际产出", "Actual output"), detail: text("只有讨论与方向建议，无源码修改、截图、测试或审美验收；网站不以其他版本实机图冒充本轮证据。", "Discussion and direction suggestions only: no code, captures, tests or art acceptance. Images from other builds are not passed off as evidence for this conversation.") },
      { title: text("后续有效性", "Current validity"), detail: text("内容优先的关注点被后续讨论延续；开场白房间、具体 UI 完成度、实际系统状态须以后续文档、源码和验收为准。", "Later discussion retained the emphasis on playable content. The white-room opening, UI completion and system state require separate later design documents and runtime evidence.") }
    ],
    limitations: [
      text("历史消息只含一次简短提问及一次助手回复；此前开发的逐轮反馈与时间均不在此对话，不能重构为本轮迭代。", "Only one brief question and response appear in this conversation. Prior design cycles and timestamps are not present and must not be reconstructed as work performed here."),
      text("同主题 UI、世界地图和内容方向已有专题记录；本篇作为恢复开发时的跨主题索引，主归玩法，不重复复制详尽技术档案。", "Detailed UI, overworld and content-design records already exist. This entry is a cross-topic resumption index, classified under gameplay, not a duplicate technical archive.")
    ],
    nextStep: text("若重启具体开发，应先核查当前场景、冻结规则及可玩内容，再以实际关卡样例验证设计；本篇不授权改动任何运行系统。", "Before practical development resumes, audit current scenes, frozen contracts and playable content, then validate with an actual level slice. This archive authorizes no runtime changes."),
    comparison: [],
    gallery: []
  },
{
  "id": "3c-general-character-identity-20261203",
  "date": "2026-12-03",
  "designOnly": true,
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-12-03",
    "developmentEnd": "2026-12-03",
    "archivedAt": "2026-12-03",
    "relatedIds": [
      "3c-general-character-pipeline-20261130",
      "gameplay-content-first-20261130",
      "hd-2d-cinematics-entry-20261201"
    ]
  },
  "title": {
    "zh-cn": "主角视觉身份：四种造型方向与三态动作表达",
    "en": "Protagonist identity: four silhouettes and emotional motion"
  },
  "summary": {
    "zh-cn": "历史补录｜在 12 月 3 日凌晨的周度回顾之后，开始讨论主角应具有怎样的形象。四种候选、综合造型及三态动作均是设计提案，未选定、未制作或验收。",
    "en": "Retrospective | After a weekly review early on December 3, the discussion turned to the protagonist’s appearance. Four directions, a hybrid design and three emotional motion languages remain proposals, not selected, produced or accepted assets."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "背景｜游戏从单关原型扩展到营地区域探索，平台动作、情绪技能与叙事需要共同的角色身份。周度回顾涉及 3C、关卡情绪动效、2D 镜头、编辑器、UI、三域建模、HD-2D 入口与音乐；这些各有独立记录，不代表本轮完成的新功能或 Git 完成量。",
      "en": "Context | The single-level prototype is expanding toward camp-based regional exploration. Platforming, emotional abilities and narrative need a shared character identity. The weekly recap touched on 3C, level VFX, 2D cameras, the editor, UI, terrain modeling, HD-2D entry and music; each has separate records, rather than constituting new implementation or Git output in this discussion."
    },
    {
      "zh-cn": "起点｜11 月 30 日已讨论角色重设计及 Dead Cells 式三渲二生产。12 月 3 日的开放问题转向造型本身：建议把原型白面具、黑发和耳机作为候选辨识元素，重新设计其关系。原素材未在本轮重新审阅，三项不是强制规范。",
      "en": "Starting point | November 30 explored character redesign and a Dead Cells-style 3D-to-2D production pipeline. On December 3 the open question shifted to appearance itself: the white mask, dark hair and headphones were suggested as candidate identity anchors. The original assets were not re-reviewed in this exchange, so none is mandatory."
    },
    {
      "zh-cn": "A 无名旅人（Journey）｜神秘、安静、弱化现实身份，便于玩家投射及宏大空间叙事，但有落入常见披风旅人造型的风险。B 情绪化身（GRIS）｜轮廓、服装与动作象征情绪，主题契合，但可能弱化独立人格。",
      "en": "A, anonymous traveler (Journey) | Quiet, mysterious and less concretely identified, supporting player projection and large-scale environmental storytelling, but risking a generic cloaked silhouette. B, embodiment of emotion (GRIS) | Shape, clothing and motion symbolize emotion, strengthening the theme while potentially weakening individual identity."
    },
    {
      "zh-cn": "C 流浪少年（Hyper Light Drifter）｜保留少年感、面具和头发，以服装及随身物品体现经历，敏捷又孤独，贴合快速动作与成长。D 非人类象征生灵（Hollow Knight）｜简化人体、物种及年龄，聚焦面具与剪影，利于小尺寸读辨，但离原型最远。",
      "en": "C, wandering youth (Hyper Light Drifter) | Youthful proportions, mask and hair, with clothing and belongings suggesting a personal history; agile yet solitary, fitting fast motion and growth. D, symbolic nonhuman being (Hollow Knight) | Simplified anatomy and ambiguous species and age emphasize mask and silhouette, supporting small-scale readability but departing furthest from the prototype."
    },
    {
      "zh-cn": "综合候选 C+B｜具有具体身份、又能表达抽象情绪的少年。现代耳机与水墨几何世界可以形成反差；白面具与黑发强对比，候选比例 4–5 头身；短外套、不对称衣摆或少量飘带突出运动方向；黑白恒定底色，蓝黄红表达状态；手绘感与少量几何切面协调世界。均为讨论建议。",
      "en": "Hybrid C+B | A youth with a concrete identity who can express abstract emotions. Modern headphones may contrast with the ink-inspired geometric world. White mask and dark hair, a candidate four-to-five-head height, short jacket, asymmetric hem or limited trailing fabric reinforce motion; black and white anchor identity, while blue, yellow and red express state. Painterly rendering and selected facets connect the character to the world. All remain proposals."
    },
    {
      "zh-cn": "三态动作｜平静舒展、重心稳定、动作内敛；快乐上扬、轻盈外放；愤怒紧绷、前倾、低重心与爆发。候选管线共用基础模型和骨骼，以差异化待机、跑步、跳跃、冲刺实现黑白条件下的情绪读辨。动画不得顺带改变现有运动参数、碰撞或情绪波几何规则。",
      "en": "Emotional motion | Calm is stable, open and restrained; Joy is light, rising and outward; Anger is tense, forward-leaning, low and explosive. A candidate shared model and rig with differentiated idle, run, jump and dash could make emotional states readable even in grayscale. Animation must not incidentally change movement parameters, collision or the established emotion-wave geometry."
    },
    {
      "zh-cn": "叙事未决｜面具是隐藏情绪、表达情绪、工具、身份还是认识世界的方式？是否有真实面孔，最终是否揭示？目标类比为 GRIS 的静态诗意、Celeste 的运动生命力、Hollow Knight 的剪影辨识，而非复制造型。",
      "en": "Narrative questions | Does the mask conceal or express emotion, act as a tool, embody identity or mediate perception? Is there a face underneath, and will it ever be revealed? The proposed targets are GRIS-like stillness, Celeste-like vitality in motion and Hollow Knight-like silhouette clarity, not copying character designs."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "既有实现与新提案分离",
        "en": "Existing implementation versus proposal"
      },
      "detail": {
        "zh-cn": "10 月 26 日角色表现已有待机、跑步、上升、下落及落地记录，相关源文件与历史截图仍可查；本轮未制作新模型、动画、Shader 或运行测试，不将旧结果当作新造型验收。",
        "en": "October 26 character presentation has historical idle, run, rise, fall and landing records; its source and historical captures remain available. This discussion produced no new model, animation, shader or runtime test, and does not reuse old results as new-character acceptance."
      }
    },
    {
      "title": {
        "zh-cn": "历史状态核查",
        "en": "Historical status"
      },
      "detail": {
        "zh-cn": "本轮只见用户开放式提问与助手方案，没有用户选择、否决、实际迭代或冻结。前序三渲二档案仍独立有效为技术探索记录。",
        "en": "The visible exchange contains an open question and assistant proposals, with no developer selection, rejection, practical iteration or freeze. The preceding 3D-to-2D archive remains a separate record of technical exploration."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "研发日期由会话日期确定，精确逐条时间未保存；第三方参考图原始文件和准确链接未恢复，聊天姿态示意不是实机。没有本轮实机截图，不以旧图代替。",
      "en": "The conversation establishes the date, not exact per-message timestamps. Original third-party reference images and exact URLs were not recovered, and the chat’s pose diagram was not runtime imagery. No new runtime capture is available; old images are not substituted."
    },
    {
      "zh-cn": "四案及综合候选均未验收；没有已否决方案或新角色代码提交。现行规范及资产保持不变。",
      "en": "None of the four directions or the hybrid has been accepted; no rejected design or new-character code commit exists in this exchange. Existing specifications and assets remain unchanged."
    }
  ],
  "nextStep": {
    "zh-cn": "待确定角色身份和面具叙事后，在真实侧视与 HD-2D 游戏尺寸中比较候选剪影；再通过小规模概念与动画样本验证共骨骼、脚底与枢轴、黑白辨识和输入响应。",
    "en": "After identity and mask narrative are decided, compare silhouettes at actual side-view and HD-2D gameplay sizes. Then validate the shared rig, grounding, pivots, grayscale readability and input response using a small set of concept and animation samples."
  },
  "comparison": [],
  "gallery": []
},
  {
    "id": "ui-paper-pause-fan-20260917",
    "date": "2026-09-17",
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-09-17",
      "developmentEnd": "2026-09-17",
      "archivedAt": "2026-12-03",
      "relatedIds": [
        "ui-general-global-back-20260917",
        "ui-paper-pause-art-20260918",
        "paper-ui-20261203"
      ]
    },
    "title": {
      "zh-cn": "暂停菜单：三色绘制、承接贴片与扇形发牌",
      "en": "Pause menu: paint strokes, bridging artwork and fan-dealt cards"
    },
    "summary": {
      "zh-cn": "9 月 17 日的历史研发：将暂停从普通弹窗变为冻结世界上的情绪化纸片界面，并通过重叠时序将背景绘制过渡到操作。",
      "en": "A September 17 retrospective: turn a conventional pause dialog into an emotional paper interface over the frozen world, using overlapping choreography to bridge painted scenery and controls."
    },
    "technicalStatus": "pending",
    "artStatus": "pending",
    "changes": [
      {
        "zh-cn": "架构｜第一层保留世界中心及右侧画面，左侧覆盖不透明三色；快捷卡包括继续、动态上下文操作、必要时教程、设置及返回。第二层采用六类别设置首页与详情，参考 RDR2 的类别入口组织。详情返回类别，再返回暂停，最后恢复游戏；主菜单设置返回其来源。",
        "en": "Architecture | Keep the centre and right of the world visible. Opaque colour strokes occupy the left. Cards provide resume, contextual actions, optional tutorial, settings and return. A six-category settings home, informed by RDR2's category navigation, leads to detail pages. Back unwinds detail, categories, pause and gameplay; main-menu settings return to their caller."
      },
      {
        "zh-cn": "三色白模｜蓝最大且填满左上，黄红逐级缩短，边缘允许断墨飞白，不做横跨中心的巨大弧形刀片。初期颜色 alpha 均为 1，右端约为屏宽 39%、32.5%、26.5%。先以多边形和碎片探索轮廓，再计划替换独立绘画 PNG。",
        "en": "Colour blockout | Blue fills the upper-left, with progressively shorter yellow and red layers. Dry-brush gaps replace the large curved blade extending into the centre. All three were opaque, extending approximately 39%, 32.5% and 26.5% across the screen. Polygon silhouettes and flecks preceded independently painted PNGs."
      },
      {
        "zh-cn": "承接态｜左上只有暂停图标及本地化文字，水平滑入且不占独立节拍。左下贴片由左下旋起并带小字提示，不是大型传统面板。最初讨论让贴片晚于卡片落稳，后来考虑选中动效，明确改为贴片先稳定。按钮保持扇形展开，否决平行滑入；选中牌抽出、放大并推开邻牌。",
        "en": "Bridge | A small localized pause label and icon slide horizontally with the first card, without a separate beat. A lower-left plate rotates into place with a short hint. An initial suggestion to settle after the fan was revised: settle before the fan finishes so later selection motion stays clear. Cards remain fan-dealt rather than sliding in parallel; selection extends and enlarges the card, displacing neighbours."
      },
      {
        "zh-cn": "当时迭代报告｜首卡约 .25s，贴片 .20s 开始/.36s 完成，随后 .19s 开始/.35s 完成；.25s 报告约76%到位。卡片398×70→430×76→448×80，字号上限30→32→34，选中倍率1.10→1.12→1.14，增加左侧楔形焦点。贴片约452×142，细线与斜切深蓝底。此为历史会话报告，不是当前参数。",
        "en": "Reported iterations | The first card began around .25s; the plate moved from .20–.36s to .19–.35s, with a reported 76% completion at .25s. Card sizes grew from 398×70 to 430×76 to 448×80; font caps 30→32→34; focus scales 1.10→1.12→1.14, with a wedge indicator. The plate reached about 452×142 with a dark-blue cut edge and accent line. These are historical reported values, not current settings."
      },
      {
        "zh-cn": "工程分工｜PauseFanPresentation 管理显现、扇形姿态和焦点过渡，SimplePauseMenu 负责输入、暂停及路由，SettingsPanelController 和类别表现组件管理设置。旧场景按钮作为功能节点保留，隐藏旧布局。历史 HUD 排序冲突通过 PauseCanvas 170→1200 修复；由横向缩放改为原比例裁切显现，为后续绘画素材留接口。",
        "en": "Implementation | PauseFanPresentation owns reveals, fan poses and focus motion; SimplePauseMenu owns input, pause and routing; settings have their own controller and category presentation. Legacy scene buttons remain functional while their old scaffold is hidden. A historical HUD sorting conflict was addressed by raising PauseCanvas from 170 to 1200. Reveals moved from horizontal scaling to proportion-preserving clipping in preparation for painted assets."
      },
      {
        "zh-cn": "后续 Git 核对｜2762c77（9月19日）已采用490×88卡片，首卡 .325s、时长 .16s，贴片 .255–.415s；蓝黄红分别从0/.075/.175s开始，时长 .175/.175/.185s。9月22日 ddfe038 恢复确认源卡运动，11月20日 0acf3b9 精修展开卡及焦点。12月2日暂停系统完全冻结，历史白模不再是现行参数。",
        "en": "Later Git evidence | September 19 commit 2762c77 already uses 490×88 cards, first-card start .325s and duration .16s, plate .255–.415s; blue/yellow/red start at 0/.075/.175s with durations .175/.175/.185s. ddfe038 restored confirmation source-card motion on September 22; 0acf3b9 refined focus and expanded cards on November 20. The complete pause system was frozen on December 2; the blockout is not the current baseline."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "历史源码与提交",
          "en": "Historical source and commits"
        },
        "detail": {
          "zh-cn": "实际 Git 文件证实后续参数及三色资产整合；历史会话报告 001 检查及菜单契约通过，原始逐帧数据和该批次独立日志未定位。",
          "en": "Git confirms later parameters and artwork integration. The conversation reported an inspection of level 001 and passing runtime menu contracts; the original frame data and independent logs for that run were not located."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "精确早期起点和白模原图未恢复。配图为9月18日后续真实整合检查，并非9月17日验收。历史插件故障曾中断验证，恢复后报告通过；本次未重跑 Unity。",
        "en": "The precise early start and original blockout capture could not be recovered. The image is a genuine September 18 integration check, not September 17 acceptance. A plugin failure interrupted historical verification; a later pass was reported. No Unity tests were rerun for this archive."
      }
    ],
    "nextStep": {
      "zh-cn": "仅作历史参考。维持12月2日冻结，任何暂停视觉或交互调整均须明确解冻。",
      "en": "Historical reference only. Preserve the December 2 freeze; any pause visual or interaction changes require explicit authorization."
    },
    "comparison": [],
    "gallery": [
      {
        "file": "retro-20260918-pause-realart-check-01.png",
        "title": {
          "zh-cn": "后续正式素材整合检查",
          "en": "Later artwork integration check"
        },
        "caption": {
          "zh-cn": "9月18日留存，复用背景美术档案证据；非白模验收。",
          "en": "Retained September 18 capture, reused from the background artwork archive; not blockout acceptance."
        },
        "width": 965,
        "height": 543
      }
    ]
  },
  {
    "id": "ui-general-global-back-20260917",
    "date": "2026-09-17",
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-09-17",
      "developmentEnd": "2026-09-17",
      "archivedAt": "2026-12-03",
      "relatedIds": [
        "ui-paper-pause-fan-20260917"
      ]
    },
    "title": {
      "zh-cn": "全局 Back：逐层返回、输入消费与手柄焦点恢复",
      "en": "Global Back: layer-by-layer navigation, input consumption and controller focus restoration"
    },
    "summary": {
      "zh-cn": "历史补录：从多人页面错误呼出暂停菜单的问题出发，将 ESC/B 定义为返回语义，统一处理弹层、详情、页面及游戏内暂停兜底。",
      "en": "Retrospective of a multiplayer navigation bug that led to semantic ESC/B handling across popovers, detail regions, pages and gameplay pause fallback."
    },
    "technicalStatus": "pending",
    "artStatus": "pending",
    "changes": [
      {
        "zh-cn": "用户要求｜ESC 始终是返回；Gameplay 最底层才进入暂停，再按返回游戏。多人房间进入右侧游玩详情后，手柄 B 回到原房间卡。鼠标有自由指针，手柄必须有可用 selection；两者不能机械套同一焦点迁移。",
        "en": "Requirement | ESC always means back. Gameplay at the bottom layer opens pause, and Back resumes it. Entering room details with a controller moves focus right; B returns to the originating room card. A mouse has a free pointer, while a controller needs a valid selection, so focus restoration is device-sensitive."
      },
      {
        "zh-cn": "路由｜GlobalBackNavigation 按 BackPriority 降序遍历活动 IGlobalBackHandler，首个 true 停止；不是独立持久化页面栈，而是各控制器保存局部状态。GameInputService 消费 Cancel/Pause，防止 ESC 双绑定穿透同帧。Start/Menu 保留独立系统菜单意图。后续 IGamepadFocusScopeProvider 为真实焦点区域建立契约。",
        "en": "Routing | GlobalBackNavigation visits active IGlobalBackHandler implementations by descending BackPriority and stops at the first true result. It is not a persistent page stack: each controller retains its local state. GameInputService suppresses Cancel/Pause to prevent a dual-bound ESC from crossing layers. Start/Menu retains separate system-menu intent. IGamepadFocusScopeProvider later identifies actual focus regions."
      },
      {
        "zh-cn": "多人及创作｜OnlineHub→ModeSelect→StartMenu，房间码弹窗优先；筛选关闭后回 Filter/MoreFilters，搜索先退出输入；详情返回原 RoomRow 或浏览卡。Workshop 发布协议与 Visibility 下拉先收。双人席位取消确认、退席及未加入设备的 B 保持席位隔离。",
        "en": "Multiplayer and creation | OnlineHub→ModeSelect→StartMenu, with room-code modal first. Filters restore Filter/MoreFilters, search exits editing first, and detail navigation returns to the original room or browser card. Workshop legal overlays and visibility dropdowns close first. Local-seat cancellation, leaving seats and unjoined devices remain seat-aware."
      },
      {
        "zh-cn": "设置｜EmotionMaskDropdown 提前执行并跟踪上一帧展开状态，处理 TMP 原生取消先关列表的时序，避免父级也返回。设置自身兼容旧下拉：分辨率、显示模式、菜单音乐先关闭；随后显示预览回滚、绑定冲突取消、手柄编辑回概览、类别详情回首页、首页回来源。",
        "en": "Settings | EmotionMaskDropdown executes early and tracks the previous frame's expanded state, addressing native TMP cancel timing and preventing a second parent-level return. Settings also handles legacy dropdowns. Resolution, display mode and menu music close first; display previews revert, binding conflicts cancel, controller editing returns to overview, details return to category home, and home returns to its caller."
      },
      {
        "zh-cn": "扩展审计｜成就（820）、排行榜（810）、关卡启动（1250）、云存档冲突（1300）、人物菜单（900）、编辑器教程（1200）、试玩起点选择（1210）已有历史源码接入。云冲突 Back 走 Later，不选择存档；人物槽位当时回首槽而非原槽。编辑器素材抽屉、画布与框选，地图及本地席位手动导航仍存在进一步核查空间。",
        "en": "Expanded audit | Historical source includes achievements (820), leaderboards (810), level launch (1250), cloud conflicts (1300), character menu (900), editor tutorial (1200), and playtest start choice (1210). Cloud Back chooses Later rather than a save; character slots then returned to the first slot rather than the originating slot. Editor drawers, canvas and marquee, map controls and local-seat manual navigation still needed further review."
      },
      {
        "zh-cn": "后续修正｜10月24日加入真实场景虚拟设备回归、文字键盘优先、同帧消费及设备归属。双人 Esc/Start 打开统一暂停，B/M/View 关闭本人地图，恢复暂停保留地图；这是后续多人例外，不应回退成9月的泛化规则。现行 UI 契约仍保留 Back 返回一层和手柄恢复合理父级，暂停于12月2日完全冻结。",
        "en": "Later refinement | October 24 added real-scene virtual-device regression, on-screen keyboard priority, same-frame consumption and device ownership. In local co-op, Esc/Start opens shared pause and B/M/View closes the player's own map; resuming preserves that map. This later multiplayer exception supersedes an overly broad September rule. Current UI contracts retain semantic Back and focus restoration; pause was fully frozen on December 2."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "9月历史验证",
          "en": "September historical verification"
        },
        "detail": {
          "zh-cn": "会话报告 OnlineHub 返回主菜单、001 ESC/B 暂停往返及模拟房间详情恢复 RoomRow0；2762c77 确认全局接口存在。逐个临时层的最终输入回归尚未完成。",
          "en": "The conversation reported OnlineHub back to main menu, level 001 pause/resume via ESC/B, and simulated room-detail focus restoration to RoomRow0. Commit 2762c77 confirms the global interface. Exhaustive transient-layer input regression was unfinished."
        }
      },
      {
        "title": {
          "zh-cn": "10月后续证据",
          "en": "October follow-up evidence"
        },
        "detail": {
          "zh-cn": "10月24日新增九项输入用例通过，最终定向10/10；全量 EditMode 608/615，PlayMode 200/211（10失败、1跳过），无新增失败。Runtime Contracts 仍有四项基线错误。",
          "en": "On October 24, nine new input tests passed and the final targeted run was 10/10. Full EditMode was 608/615 and PlayMode 200/211 (10 failures, one skipped), with no new failures. Four baseline runtime contract errors remained."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "9月逐步截图及原始日志未恢复；本页配图来自10月24日后续真实测试。虚拟设备事件不代表实体手柄验收。本次归档未重新测试或修改游戏。",
        "en": "September step-by-step screenshots and original logs were not recovered. Images show genuine later October 24 tests. Virtual-device events do not constitute physical controller acceptance. No game code was changed or retested for this archive."
      }
    ],
    "nextStep": {
      "zh-cn": "维护时以现行输入契约及冻结规范为准；只有获得对应授权后才处理仍未验证的展开态和焦点边界。",
      "en": "Maintain according to the current input contract and freeze rules. Address remaining unverified popover and focus boundaries only with appropriate authorization."
    },
    "comparison": [],
    "gallery": [
      {
        "file": "retro-20261024-back-browser.png",
        "title": {
          "zh-cn": "双席位选关",
          "en": "Two-seat level browser"
        },
        "caption": {
          "zh-cn": "10月24日后续虚拟设备回归截图。",
          "en": "Later virtual-device regression capture, October 24."
        },
        "width": 940,
        "height": 529
      },
      {
        "file": "retro-20261024-back-keyboard.png",
        "title": {
          "zh-cn": "屏幕键盘导航",
          "en": "On-screen keyboard navigation"
        },
        "caption": {
          "zh-cn": "10月24日后续文字输入与导航检查。",
          "en": "Later text input and navigation check, October 24."
        },
        "width": 940,
        "height": 529
      }
    ]
  },
  {
    "id": "ui-paper-pause-art-20260918",
    "date": "2026-09-18T10:18:00+08:00",
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-09-18T10:18:00+08:00",
      "developmentEnd": "2026-09-18T10:18:00+08:00",
      "archivedAt": "2026-12-03",
      "relatedIds": [
        "paper-ui-20261203",
        "v034"
      ]
    },
    "title": {
      "zh-cn": "暂停菜单背景美术：三色情绪墙与废墟花坡",
      "en": "Pause menu background art: three emotion colours and a ruined floral silhouette"
    },
    "summary": {
      "zh-cn": "历史补录：9 月 18 日前后的四层独立 PNG 设计与反复修正。回顾概念参考、错误的折返笔触、单层废墟剪影和后续工程整合；12 月 2 日起暂停菜单完全冻结。",
      "en": "Retrospective of four independently authored PNG layers around September 18: concept references, rejected hooked brushstrokes, a single ruin silhouette and later integration. The pause menu has been fully frozen since December 2."
    },
    "technicalStatus": "pending",
    "artStatus": "pending",
    "changes": [
      {
        "zh-cn": "设计起点｜以绘画素材替换程序几何白模，参考 RDR2 左侧大形块菜单的空间组织。两张项目概念图分别展示强烈三色刷痕和暖黄天光下的左下废墟。只拆三色背景及角块，按钮、文字和游戏场景保持独立。",
        "en": "Premise | Replace geometric placeholders with painterly artwork. RDR2 informed the large left-side menu mass. Two project concepts showed forceful three-colour strokes and ruins against warm sunset light. Separate background and corner artwork from buttons, text and the game scene."
      },
      {
        "zh-cn": "分层契约｜蓝为最大底层覆盖左上，黄为中间连接，红为更低的上层推进；三层叠压必须连续覆盖菜单预定区域。左边与底边为覆盖边，外轮廓可有飞白、刷痕和碎边。角块不是补洞层。最初提出窄根起势，后来明确取消折返三角，直接左下向上展开。",
        "en": "Layer contract | Blue owns the upper-left as the largest base, yellow connects, red advances as the lower top layer. Their overlap must cover the intended menu area continuously. Keep coverage edges solid and dry brush marks on expressive edges. The corner is not a patch for holes. The initial narrow-root idea was corrected to direct upward strokes without hooked triangles."
      },
      {
        "zh-cn": "角块 C1–C3（归档编号）｜初版是有多层远近的蓝色废墟坡。建议降低 15–25%、缩短、压暗及弱化白花；用户明确指出实际占区已经很小，保留蓝白花并提亮。下一版仍有明显分层，用户要求只保留建筑花草、去掉外部蓝色背景，尽量像直接从概念图切下。",
        "en": "Corner C1–C3 (archive labels) | Initial artwork depicted a layered ruin slope. Suggestions to reduce height 15–25%, shorten, darken and mute flowers were not accepted: the developer wanted blue-white flowers preserved, brighter artwork and no shrinkage. Subsequent depth layers still failed the reference; retain just ruins and flowers without an extra blue backdrop."
      },
      {
        "zh-cn": "角块 C4–C5｜单层深蓝剪影终于获认可：断墙、拱门与花草集中于斜边，左下大面积深蓝留给文本。用户要求保持主体并延伸余量以便旋转更顺滑。输出扩展版本后转入三色制作；未在本对话验收运行时动效。",
        "en": "Corner C4–C5 | A single deep-blue silhouette finally earned approval: broken walls, arch and plants along the diagonal, with quiet dark space for text. Preserve the approved core and extend the margins for smoother rotation. The conversation then moved to colour layers without a runtime animation acceptance."
      },
      {
        "zh-cn": "蓝 B1–B3｜首版像空心弧形笔刷，左上漏空且左下出现额外三角；第二版填实左上但仍折返。用户最后重新附图，明确只删左下起势、其余不变。最终候选维持厚实蓝面及斜向刷痕，取消卷回尾部。",
        "en": "Blue B1–B3 | The first looked like a hollow arc, leaving the top-left exposed and adding an unwanted triangle below. The second filled the corner but retained the hook. The final requested correction removed only the hooked tail while keeping the main blue mass and diagonal brushwork."
      },
      {
        "zh-cn": "黄 Y1–Y2｜第一版有金色折返楔块，用户要求去掉所谓起势、直接从左下向上画，其余透明。第二版改成单向金黄色斜刷；随后进入红层，未单独验收。",
        "en": "Yellow Y1–Y2 | The first had a hooked golden wedge. Remove the supposed anticipation shape, paint directly upward from the lower left and leave the remainder transparent. The second became a single-direction golden stroke; no independent final approval was recorded."
      },
      {
        "zh-cn": "红 R1–R2｜第一版细长、居中、与黄色抢同一主轴，像第三条平行飘带，被否决。重画为更宽、更偏右下的珊瑚红块面；叠压仍需合成验证。",
        "en": "Red R1–R2 | A narrow central stroke competed with yellow on the same axis and resembled another parallel ribbon; it was rejected. The second was broader and shifted toward the lower-right, with final overlap awaiting composition review."
      },
      {
        "zh-cn": "后续工程整合｜9 月 19 日提交 2762c77 新增四张 PNG 及 Unity 导入元数据；实存尺寸均 1254²，低于初拟 2048²。PauseFanPresentation 依次创建三层，再添加角块和牌片；Resources.Load<Sprite> 加载，白色 tint、非交互图形、归一化四顶点与显现方向。按透明像素范围定位，避免拉伸原画。",
        "en": "Later integration | Commit 2762c77 on September 19 added four PNGs and Unity import metadata. Actual dimensions are 1254² each, below the proposed 2048². PauseFanPresentation builds the three layers, then the corner and cards; sprites load through Resources.Load<Sprite>, with white tint, non-interactive graphics, normalized vertices and reveal directions. Position by painted alpha bounds to preserve proportions."
      },
      {
        "zh-cn": "历史源码参数｜蓝位置(666,854)、1452²、旋转0°；黄(412,705)、1110²、-0.709°；红(340,535)、870²、-8.543°。角块左下锚定，990²，位置从(-32,-32)到(-10,-10)，旋转-34°到0°，缩放.995到1，SmoothStep透明度与EaseOut姿态。以上是后续源码读值，不是本次新调参。",
        "en": "Historical source values | Blue position (666,854), 1452², 0°; yellow (412,705), 1110², -0.709°; red (340,535), 870², -8.543°. Corner anchored lower-left, 990², moves from (-32,-32) to (-10,-10), rotates -34° to 0°, scales .995 to 1, with SmoothStep opacity and EaseOut pose. These are later source readings, not newly tuned values."
      },
      {
        "zh-cn": "后续演变｜9 月 22 日 ddfe038 恢复暂停分支动效，11 月 20 日 0acf3b9 精修焦点和展开卡片；12 月 2 日暂停菜单完全冻结，当前视觉和交互权威优先于历史候选。",
        "en": "Later evolution | ddfe038 on September 22 restored branch motion; 0acf3b9 on November 20 refined focus and expanded cards. Full pause freeze followed on December 2; the current visual and interaction contract takes precedence over historical candidates."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "历史文件与源码核查",
          "en": "Historical files and source review"
        },
        "detail": {
          "zh-cn": "四张实际资源及 2762c77 提交记录存在；截图文件修改时间为 9 月 18 日 11:55、11:58 与 14:11。附图为留存素材和历史检查截图。",
          "en": "Four actual resources and commit 2762c77 exist. Historical capture file modification times are September 18 at 11:55, 11:58 and 14:11. Images are retained assets and historical inspection captures."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "研发日期根据对话起点及历史文件推定，逐轮时间未保留。原概念图和逐轮生成候选在聊天中，未核实其与仓库 PNG 的逐字节对应关系。",
        "en": "Development date derives from conversation start and historical files; per-round timestamps are unavailable. Concept images and intermediate generated candidates survive in chat, but byte-for-byte identity with repository PNGs is unverified."
      },
      {
        "zh-cn": "阶段性认可限于角块方向；三色最终合成、分辨率与运行时未在本对话独立验收。补录没有新 Unity 测试或美术资产修改。",
        "en": "Stage approval applies to the corner direction; final three-colour composition, resolution and runtime were not independently accepted in this conversation. No new Unity tests or art changes were made for this archive."
      }
    ],
    "nextStep": {
      "zh-cn": "仅作历史设计与维护参考；任何暂停菜单美术或动效变更必须先获得明确解冻授权。",
      "en": "Historical design and maintenance reference only. Any pause artwork or motion changes require explicit authorization to lift the freeze."
    },
    "comparison": [],
    "gallery": [
      {
        "file": "retro-20260918-pause-blue.png",
        "title": {
          "zh-cn": "蓝层 · 仓库素材",
          "en": "Blue layer · repository asset"
        },
        "caption": {
          "zh-cn": "9 月 19 日提交中的蓝色 PNG，1254×1254。不是逐轮候选验收图。",
          "en": "Blue PNG from the September 19 commit, 1254×1254; not an intermediate acceptance image."
        },
        "width": 1254,
        "height": 1254
      },
      {
        "file": "retro-20260918-pause-yellow.png",
        "title": {
          "zh-cn": "黄层 · 仓库素材",
          "en": "Yellow layer · repository asset"
        },
        "caption": {
          "zh-cn": "实际独立金黄色 PNG。",
          "en": "Actual standalone golden PNG."
        },
        "width": 1254,
        "height": 1254
      },
      {
        "file": "retro-20260918-pause-red.png",
        "title": {
          "zh-cn": "红层 · 仓库素材",
          "en": "Red layer · repository asset"
        },
        "caption": {
          "zh-cn": "实际独立红色 PNG。",
          "en": "Actual standalone red PNG."
        },
        "width": 1254,
        "height": 1254
      },
      {
        "file": "retro-20260918-pause-cornerplate.png",
        "title": {
          "zh-cn": "角块 · 仓库素材",
          "en": "Corner plate · repository asset"
        },
        "caption": {
          "zh-cn": "独立深蓝废墟与蓝白花剪影。",
          "en": "Independent dark-blue ruins and blue-white flower silhouette."
        },
        "width": 1254,
        "height": 1254
      },
      {
        "file": "retro-20260918-pause-realart-check-01.png",
        "title": {
          "zh-cn": "历史检查 01",
          "en": "Historical inspection 01"
        },
        "caption": {
          "zh-cn": "9 月 18 日 11:55 文件留存；非当前验收。",
          "en": "File retained September 18 at 11:55; not current acceptance."
        },
        "width": 965,
        "height": 543
      },
      {
        "file": "retro-20260918-pause-realart-check-02.png",
        "title": {
          "zh-cn": "历史检查 02",
          "en": "Historical inspection 02"
        },
        "caption": {
          "zh-cn": "9 月 18 日 11:58 文件留存；非当前验收。",
          "en": "File retained September 18 at 11:58; not current acceptance."
        },
        "width": 965,
        "height": 543
      },
      {
        "file": "retro-20260918-pause-cornerplate-full-check.png",
        "title": {
          "zh-cn": "角块完整展示检查",
          "en": "Full corner plate inspection"
        },
        "caption": {
          "zh-cn": "9 月 18 日 14:11 文件留存；后续整合阶段。",
          "en": "File retained September 18 at 14:11; subsequent integration stage."
        },
        "width": 967,
        "height": 544
      }
    ]
  },
  {
    "id": "ui-general-browser-preview-20260914",
    "date": "2026-09-14",
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-09-13",
      "developmentEnd": "2026-09-14",
      "archivedAt": "2026-12-03",
      "relatedIds": [
        "gameplay-creator-multiplayer-20260914",
        "v062"
      ],
      "supersededBy": "v062"
    },
    "title": {
      "zh-cn": "从关卡全貌预览到共享浏览界面：九月 UI 迭代",
      "en": "From full-level previews to a shared browser: September UI iterations"
    },
    "summary": {
      "zh-cn": "历史补录｜9 月 13–14 日，创作、本地同屏与在线大厅统一预览源、网格和列表，经历 80/20 分区、逻辑截图、圆角和视觉减法、三层工具栏与分页调整。后续视觉基线由 v062 冻结替代。",
      "en": "Retrospective | September 13–14 unified previews, grids and lists across creation, local co-op and online lobbies, moving through 80/20 cards, logical shots, rounded surfaces, visual reduction, three-tier controls and pagination. The later v062 freeze supersedes the visual baseline."
    },
    "technicalStatus": "passed",
    "artStatus": "pending",
    "changes": [
      {
        "zh-cn": "出发点｜创作模式从零搭建，三色情绪母图直接作为背景。无大型横幅、科技 HUD 或额外创作符号；左侧九格浏览、右侧固定详情。顶部常驻＋与三个一级页，母图和交互结构确定，早期生图仅作构图参考。",
        "en": "Starting point | The creator browser was built from scratch over the three-emotion world artwork, without large banners, sci-fi HUDs or extra creation symbols. Nine grid slots and a persistent detail panel form the core; a permanent plus and three tabs sit above. Early generated mockups were composition references only."
      },
      {
        "zh-cn": "地图全貌｜游戏背景根据情绪实时变化，地图块才是稳定内容。直接复用人为划定的 Level Boundary；专用正交相机以其中心取景，半高 max(h/2,w/(2×16:9))。官方读取 GameplayLevelBoundaryRuntime，社区使用现有边界构建器。底层固定完整16:9背景，再叠隔离的地图块与固定结构，按边界裁切；不新增边界、不智能推近，极端比例允许偏小。曾建议安全边距与聚焦，初版撤回。",
        "en": "Full map | Runtime scenery changes with emotion; tile geometry is the stable content. Reuse the authored Level Boundary, center an orthographic camera and set half-height to max(h/2,w/(2×16:9)). Official scenes read GameplayLevelBoundaryRuntime; community maps reuse their boundary builder. A complete fixed 16:9 image lies behind isolated map geometry clipped to the boundary. No new bounds or intelligent zoom; unusual aspect ratios may look small. Extra padding and focus heuristics were withdrawn."
      },
      {
        "zh-cn": "生成与缓存｜Master 1920×1080、Thumbnail 512×288，后者由前者缩小。LevelMapPreviewSystem、LevelMapPreviewBaker 管生成；可选 manifest.mapPreview 记录 revision、结构 hash、dirty、图像 hash。保存/发布等检查结构变化；LevelPreviewProvider、MapPreviewView 只加载合适尺寸，浏览时不渲染世界。旧截图与无新标识的远端封面弃用；新工坊封面可安装前显示缩略图，取得内容后用 master。",
        "en": "Generation and cache | A 1920×1080 master and its 512×288 derivative serve all views. LevelMapPreviewSystem and LevelMapPreviewBaker generate them; optional manifest.mapPreview tracks revision, structural hash, dirtiness and image hashes. Saving/publishing checks changes; LevelPreviewProvider and MapPreviewView load requested sizes without constructing worlds while browsing. Legacy captures and unmarked remote covers are excluded; new Workshop thumbnails may appear before installation, with the master available after acquisition."
      },
      {
        "zh-cn": "逻辑截图｜作者在编辑器调整固定16:9取景框，保存中心及正交半高而非唯一像素文件。首拖绘制、内部拖移、角柄缩放；编辑期间暂停边界手柄，Undo/Redo 保留约束。运行时编辑器也支持绘制、编辑、启用、重置、保存，旧包兼容。实际 LevelPreviewShotTool、LevelPromotionalPreviewBaker、LevelPreviewWorldText、LevelDraftPromotionalCache 已生成四语言缓存。上传图 > 当前语言取景 > 自动全图。",
        "en": "Logical shots | Authors set a fixed 16:9 frame, storing its center and orthographic half-height rather than a single definitive bitmap. First drag draws, internal drag moves, a corner scales; boundary handles are suspended during editing and Undo/Redo preserves constraints. The runtime editor supports drawing, editing, enabling, resetting and saving with old-package compatibility. LevelPreviewShotTool, LevelPromotionalPreviewBaker, LevelPreviewWorldText and LevelDraftPromotionalCache produced four locale caches. Priority is uploaded image, current-locale shot, then automatic overview."
      },
      {
        "zh-cn": "关键纠正｜关卡教学文字是人工取景特意要展示的内容，不是污染。逻辑取景用 LocalizedTextBinding 和相应字体重新渲染，保留世界内文字，排除 HUD、调试、编辑器和玩家。自动结构图历史实现排除文本；不把两种规则混用。当前背景选择、玩家姿态记录的完整实现未核实。",
        "en": "Key correction | Tutorial text was intentionally framed, not contamination. Logical shots render localized world text with LocalizedTextBinding and locale fonts while excluding HUD, debug, editor overlays and players. Historical automatic structural previews omit text; the two rules must not be confused. Full current-background selection and pose recording remain unverified."
      },
      {
        "zh-cn": "卡片取舍｜早期80/20独立信息栏及左右空条使预览显扁，讨论85/15甚至2:1后撤回硬分区：保留16:9源、整卡铺图，底部渐变覆盖两行。列表封面按行高计算16:9宽，贴左边缘并随外轮廓裁切。右栏复用同一图，不增加放大查看器。用户纠正实机已铺图、渐变并非独立黑条。",
        "en": "Card trade-offs | Early 80/20 cards, separate information strips and side bars made previews feel cramped. After considering 85/15 and even 2:1, the hard split was dropped: retain 16:9 sources, full-face images and two overlay lines. Lists derive a 16:9 cover from row height, flush left and clipped by the outer radius. Details reuse the same image; no zoom viewer. The user corrected a mistaken reading of the existing gradient as a separate black strip."
      },
      {
        "zh-cn": "共用组件｜本地同屏曾漏掉半透明浏览容器、搜索、网格/列表和贴边封面；在线也漏视图切换。BrowserCardLayout/Content、CreatorCardGradient、LevelCardInformation、SoftUiSurface/Interaction、MultiplayerBrowserLayout 共用几何与交互，Context只决定数据。CreatorCardGradient 缺 CanvasRenderer 曾使遮罩不绘制；补齐并修复 stencil 重启。历史动效：选中约5%提亮、1.012缩放，减少动效关闭缩放，详情及视图过渡180ms。",
        "en": "Shared components | Local co-op initially lost its translucent container, search, view toggle and flush covers; online also lost its view toggle. BrowserCardLayout/Content, CreatorCardGradient, LevelCardInformation, SoftUiSurface/Interaction and MultiplayerBrowserLayout share geometry and interaction while context supplies data. A missing CanvasRenderer prevented the gradient from drawing; it was added and stencil re-enable fixed. Historical feedback used about 5% brightening, 1.012 scale, reduced-motion suppression and 180 ms detail/view transitions."
      },
      {
        "zh-cn": "视觉减法｜母图与预览已很丰富，去掉默认描边、重标签及多余彩色状态，短下划线表示筛选，暖金用于主要动作与细焦点；情绪色保持语义。历史蓝灰 alpha185 只是阶段值。用户要求只修视觉边界及通用感，不改变已调好的在线逻辑。",
        "en": "Visual reduction | Background and covers are already rich; remove default outlines, heavy tags and unnecessary status colors. Short underlines identify filters; gold marks primary actions and subtle focus, while emotion colors retain meaning. Historical blue-gray alpha 185 was a trial value. The user requested visual boundaries and consistency, leaving tuned online behavior intact."
      },
      {
        "zh-cn": "在线空间｜2列大图滚动太大，改3列3行分页；网格撤回独立加入按钮，列表保留快捷加入，右栏主加入始终存在。页头返回与标题同行；第二层左游戏模式、右筛选占位与搜索；第三层左结果数及全部/官方/工坊，右网格列表及刷新。自然宽度、中等间距、不均分。结果工具栏曾移出 Panel 后又回内；分页留外，几何箭头避免字体裁切。1280×720 历史边距约28/26/22px、卡间12px。",
        "en": "Online space | Two large scrolling columns were too big, replaced by paged 3×3. Grid join buttons were removed; list shortcuts and persistent detail join remain. Back sits beside the title. The second tier has mode options on the left and filter placeholder/search on the right; the third has count and source tabs on the left and view/refresh on the right. Natural widths and moderate gaps replace equal distribution. Result controls briefly moved outside then returned inside the panel; pagination stays outside, geometric arrows avoid glyph clipping. Historical 1280×720 margins were about 28/26/22 px with 12 px gaps."
      },
      {
        "zh-cn": "末轮与后续｜用户报告62张实机检查后仍发现分页箭头与位置、三页Panel边距、本地详情留白和空状态确认权重不同。目标是共用视觉基准而非复制所有尺寸。11月30日 d3ad1a3 冻结 v062 共享玻璃及浏览布局，12月2日澄清不强制所有玻璃RGB/Alpha一致；旧参数不得恢复覆盖。",
        "en": "Final review and later state | After a reported 62 captures, pagination arrows/position, panel insets, dispersed local detail spacing and empty-state confirmation weight remained. The goal was a shared visual baseline, not identical dimensions. On November 30, d3ad1a3 froze v062 shared glass and browser geometry; December 2 clarified that not all glass must share RGB/alpha. Historical values must not override the freeze."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "历史测试与构建",
          "en": "Historical tests and builds"
        },
        "detail": {
          "zh-cn": "实际读取历史 XML：CreatorDeliveryEditMode 585/585，ShotFinalEdit 600/600，BrowserRulesTargetFinal 与 OnlineInsetsTarget 各2/2。交接记录另有605 EditMode、170 PlayMode通过及1跳过、开发构建通过；不是本次重跑。",
          "en": "Archived XML verified: CreatorDeliveryEditMode 585/585, ShotFinalEdit 600/600, BrowserRulesTargetFinal and OnlineInsetsTarget both 2/2. Handoff also records 605 EditMode passes, 170 PlayMode passes plus one skip and development builds. These were not rerun for this archive."
        }
      },
      {
        "title": {
          "zh-cn": "历史真实截图",
          "en": "Historical runtime evidence"
        },
        "detail": {
          "zh-cn": "四语言、两分辨率；OnlineInsets交接记录128张，早期CreatorDelivered 68张，和对话报告62张是不同批次。20个模拟房间分页9/9/2；截图不代表线上Steam房间、延迟或真实社区评分。",
          "en": "Four locales and two resolutions; OnlineInsets records 128 captures and early CreatorDelivered 68, distinct from the reported 62. Twenty fixture rooms paginate 9/9/2. Images are not live Steam rooms, latency or real community ratings."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "早期对话有截断，末轮验收、用户亲调具体差异与全部截图对应关系无法恢复。历史 validator 保留 QA time-scale 和003边界问题；无生产联机或实体双手柄认证。",
        "en": "Some early messages are truncated; final acceptance, exact manually adjusted diffs and mapping of all captures are unavailable. Historical validator retained QA time-scale and level 003 boundary issues; no live multiplayer or physical dual-controller certification."
      },
      {
        "zh-cn": "截图为九月测试构建，当前视觉以 v062 与冻结规范为准；未确认的面具、作者、排行和谱系数据不冒充已实现。",
        "en": "Screenshots are September test builds; current visuals follow v062 and the freeze. Unverified mask, author, ranking and lineage integration is not claimed complete."
      }
    ],
    "nextStep": {
      "zh-cn": "维护时复用统一预览与浏览组件，保留本地化文字与真实关卡语义；当前视觉按冻结约束，待授权后再细化信息与空状态。",
      "en": "Maintain shared previews and browser components, preserving localized world text and real level semantics. Follow the current freeze; refine metadata and empty states only under separate authorization."
    },
    "comparison": [
      {
        "file": "sept14-creator-early.png",
        "title": {
          "zh-cn": "早期创作网格",
          "en": "Early creator grid"
        },
        "caption": {
          "zh-cn": "9月13日 CreatorDelivered，早期测试布局，非现行视觉。",
          "en": "September 13 CreatorDelivered QA layout, not current visuals."
        },
        "width": 1920,
        "height": 1080
      },
      {
        "file": "sept14-creator-grid.png",
        "title": {
          "zh-cn": "全图覆盖式网格",
          "en": "Full-face overlay grid"
        },
        "caption": {
          "zh-cn": "9月14日 BrowserRulesFinalCreator，测试作品。",
          "en": "September 14 BrowserRulesFinalCreator, fixture works."
        },
        "width": 1280,
        "height": 720
      }
    ],
    "gallery": [
      {
        "file": "sept14-preview-frame.png",
        "title": {
          "zh-cn": "编辑器逻辑取景",
          "en": "Logical framing in the editor"
        },
        "caption": {
          "zh-cn": "9月14日 CreatorRepairDelivery 英文测试，真实编辑器截图。",
          "en": "September 14 CreatorRepairDelivery English QA, actual editor capture."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "sept14-creator-list.png",
        "title": {
          "zh-cn": "创作列表",
          "en": "Creator list"
        },
        "caption": {
          "zh-cn": "BrowserRulesFinalCreator，历史列表视图。",
          "en": "BrowserRulesFinalCreator historical list."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "sept14-local-grid.png",
        "title": {
          "zh-cn": "本地九格",
          "en": "Local grid"
        },
        "caption": {
          "zh-cn": "OnlineInsets 本地地图 QA fixture。",
          "en": "OnlineInsets local-map QA fixture."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "sept14-local-list.png",
        "title": {
          "zh-cn": "本地列表",
          "en": "Local list"
        },
        "caption": {
          "zh-cn": "OnlineInsets，本地列表封面贴边。",
          "en": "OnlineInsets, local list flush covers."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "sept14-online-grid.png",
        "title": {
          "zh-cn": "在线三层布局",
          "en": "Online three-tier layout"
        },
        "caption": {
          "zh-cn": "OnlineInsets，离线模拟房间，不是线上数据。",
          "en": "OnlineInsets offline fixture rooms, not live data."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "sept14-online-ja.png",
        "title": {
          "zh-cn": "日语在线浏览",
          "en": "Japanese online browser"
        },
        "caption": {
          "zh-cn": "OnlineInsets 日语实机测试，世界文字按语言生成。",
          "en": "OnlineInsets Japanese runtime QA, world text rendered per locale."
        },
        "width": 1280,
        "height": 720
      }
    ]
  },
  {
    "id": "gameplay-creator-multiplayer-20260914",
    "date": "2026-09-14",
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-09-13",
      "developmentEnd": "2026-09-14",
      "archivedAt": "2026-12-03",
      "relatedIds": [
        "ui-general-browser-preview-20260914",
        "v040"
      ]
    },
    "title": {
      "zh-cn": "创作模式、创意工坊与多人流程：统一关卡库和衍生关系",
      "en": "Creation, Workshop and multiplayer: shared level library and derivative relationships"
    },
    "summary": {
      "zh-cn": "历史补录｜9月13–14日，确立我的关卡、创意工坊、官方关卡的统一浏览架构，并提出可实时增长的二创谱系及多人共用关卡数据。",
      "en": "Retrospective | September 13–14 established a shared browser for My Levels, Workshop and Official Levels, proposed a growing remix lineage and reused level data in multiplayer."
    },
    "technicalStatus": "passed",
    "artStatus": "pending",
    "changes": [
      {
        "zh-cn": "三入口｜我的关卡是本地库，包含自制原创、二创、订阅和官方本地关卡；工坊负责发现社区内容，官方是同一数据的独立入口。右上＋为全局新建，适合的本地筛选保留新建卡。取消自制下的三级菜单，平铺全部/自制原创二创/已订阅收藏，保持分组。",
        "en": "Three entrances | My Levels is a local library including originals, derivatives, subscribed and official local maps; Workshop discovers community content; Official is a separate view over the same data. A global plus and an in-library creation card remain. Remove third-level navigation: All / Self-made, Original, Remix / Subscribed, Favorites form a flat grouped row."
      },
      {
        "zh-cn": "工坊浏览｜推荐/热门/最新，难度按钮右侧竖排上下三角，两暗无条件、上亮高难优先、下亮低难优先、重复点击取消；搜索与视图独立。章节由官方 catalog 动态生成，不硬编码假章节或评分。",
        "en": "Workshop browsing | Recommended, popular and recent; difficulty has vertically stacked triangles to the right: both dim is neutral, up highlights high difficulty, down low difficulty, repeat cancels. Search and view tools are separate. Official chapter labels come from catalog data, not invented chapters or scores."
      },
      {
        "zh-cn": "操作｜自制游玩/编辑/发布更新；工坊未订阅主订阅、成功安装后变游玩，次级基于此创作与收藏；官方本地直接游玩、二创与衍生谱系。订阅确认不等于安装，损坏包不能启动，二创可在同一操作获取包。官方需有可编辑包，历史缺失时提示限制。完整发布与谱系页面只预留入口。",
        "en": "Actions | Own levels play/edit/publish or update; Workshop primary action changes from subscribe to play only after successful installation, with remix and favorite secondary. Official levels play directly, with remix and descendants. Subscription acknowledgement is not installation; corrupt packages cannot launch; remix can acquire content in the same action. Official remixes require editable packages and historically report their absence. Full publisher and lineage pages were reserved."
      },
      {
        "zh-cn": "谱系｜每个衍生保存直接父 ID，所有代统一称二创；普通版本更新不生新节点。下架中间节点保留占位，不能把祖孙错误连接。官方为根，社区作品可看来源和后代；设想实时增长、横向祖先/当前/后代、作者及作品搜索、节点跳转与继续二创。CreationMetadata、CreateDerivative 已记录父关系、克隆包、新UUID并清除发布身份；实时树后端与完整UI未实现。",
        "en": "Lineage | Each derivative records its direct parent ID; all generations are remixes. Ordinary version updates do not create nodes; delisting an intermediate node preserves a tombstone instead of rewriting ancestry. Official roots and community ancestry/descendants motivate a growing tree, horizontal traversal, author/work search and node navigation. CreationMetadata and CreateDerivative already record the parent, clone the package, issue a new UUID and clear publication identity; full tree UI and real-time backend were not implemented."
      },
      {
        "zh-cn": "流程接入｜CreatorSceneSetup、CreatorLibraryView、CreatorLibraryService、CreatorOfficialCatalog 复用原 draft、Workshop 和包校验/启动接口。旧退出编辑器曾回旧库；9月14日改回正式 CreatorHub/MyLevels，空作者校验失败改为有效本地化作者，转场中防重复创建。删除与取消订阅的最终状态未验收。",
        "en": "Flow integration | CreatorSceneSetup, CreatorLibraryView, CreatorLibraryService and CreatorOfficialCatalog reuse drafts, Workshop, validation and launch. An earlier editor exit returned to a legacy library; September 14 corrected it to CreatorHub/MyLevels, supplied a valid localized self-author after validation failure and prevented duplicate creation during transitions. Final deletion/unsubscription status is unverified."
      },
      {
        "zh-cn": "多人｜本地同屏浏览 Level，保留来源、搜索、模式选择和双人确认；在线浏览 Room，引用同一个 Level 与预览，优先人数、模式、公开性及延迟。列表快捷加入与详情主加入保留，网格只选房。RoomMap按 published-file ID/content UUID 解析，刷新重试元数据；没有另造预览缓存或网络协议。",
        "en": "Multiplayer | Local co-op browses levels with source/search/mode and two-player confirmation. Online browses rooms referencing the same level and preview; population, mode, visibility and latency take priority. List quick join and detail join remain; grid selects rooms. RoomMap resolves published-file ID/content UUID and retries metadata on refresh. No separate preview cache or new networking protocol was introduced."
      },
      {
        "zh-cn": "数据语义纠正｜游戏本来就是平台跳跃，不再堆虚构类型或预计时长；用已有排行榜最快纪录及有样本的平均值，突出可扩展面具情绪、Steam作者身份、衍生树。具体字段与后端整合仍待后续；卡片布局先稳定。后续公共岛等流程另有设计记录。",
        "en": "Metadata correction | All levels already belong to the platforming game; drop invented genre and estimated duration. Use existing leaderboards' fastest times and measured averages, highlight extensible emotion masks, Steam author identity and the lineage. Specific fields and backend integration remain future work while layout stabilizes. Later public-island flow has its own record."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "历史实现验证",
          "en": "Historical implementation evidence"
        },
        "detail": {
          "zh-cn": "585/585 CreatorDeliveryEditMode；后续交接记录605 EditMode、170 PlayMode及1跳过，真实退出与两处创建入口验证。20房间fixture按9/9/2分页，定向BrowserRulesTargetFinal与OnlineInsetsTarget均2/2。",
          "en": "585/585 CreatorDeliveryEditMode; later handoff records 605 EditMode passes, 170 PlayMode passes and one skip, plus actual editor return and both creation entrances. Twenty fixture rooms paginate 9/9/2; BrowserRulesTargetFinal and OnlineInsetsTarget both passed 2/2."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "完整谱系、实际 Steam 账号事务与最终排行榜字段未获本轮验收。历史样例和离线房间不是生产数据。早期命名及标题讨论缺部分原文；当前入口与视觉须参照后续公共岛和 v062。",
        "en": "Full lineage, actual Steam account transactions and final ranking fields were not accepted in this round. Fixtures are not production data. Earlier naming/title discussions are partly missing; current entry flow and visuals follow later public-island and v062 records."
      }
    ],
    "nextStep": {
      "zh-cn": "在现行流程和冻结规范下，另行验证作者身份、排行榜、谱系检索与下架语义；不恢复九月旧UI。",
      "en": "Under current flow and freeze rules, separately validate author identity, leaderboards, lineage search and delisting semantics; do not restore September UI."
    },
    "comparison": [],
    "gallery": [
      {
        "file": "sept14-workshop.png",
        "title": {
          "zh-cn": "工坊未订阅状态",
          "en": "Unsubscribed Workshop state"
        },
        "caption": {
          "zh-cn": "9月13日 CreatorDelivered 中文测试作品；仅说明操作状态。",
          "en": "September 13 CreatorDelivered Chinese fixture; demonstrates action state only."
        },
        "width": 1920,
        "height": 1080
      },
      {
        "file": "sept14-official.png",
        "title": {
          "zh-cn": "官方关卡入口",
          "en": "Official level entrance"
        },
        "caption": {
          "zh-cn": "9月13日 CreatorDelivered 官方页历史测试。",
          "en": "September 13 CreatorDelivered historical official-page QA."
        },
        "width": 1920,
        "height": 1080
      }
    ]
  },
  {
    "id": "ui-paper-pause-presentation-20260918",
    "date": "2026-09-18T16:14:00+08:00",
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-09-18T13:50:00+08:00",
      "developmentEnd": "2026-09-18T16:14:00+08:00",
      "archivedAt": "2026-12-03",
      "relatedIds": [
        "paper-ui-20261203",
        "v034"
      ]
    },
    "title": {
      "zh-cn": "暂停页研发：世界黑白定格与三色纸片扇形",
      "en": "Pause presentation: monochrome freeze and three-colour paper fan"
    },
    "summary": {
      "zh-cn": "历史补录｜9月18日暂停菜单从原画保真、角块完整展示到世界黑白波纹、扇形撤出与按钮层级的迭代。区分当时实验、用户纠正、9月19日后续实现及12月2日完全冻结规范。",
      "en": "Retrospective | September 18 iterations from lossless artwork and full corner framing to a monochrome sweep, fan exit and card hierarchy. Distinguishes experiments, developer corrections, later September 19 implementation and the December 2 freeze."
    },
    "technicalStatus": "pending",
    "artStatus": "pending",
    "changes": [
      {
        "zh-cn": "起点｜暂停页以左侧三色绘画和斜切纸片作为操作主体，右侧保留游戏画面。原角块1155²、位置(-220,-150)故意出屏，用户要求完整展示、缩小右上收、左下贴边，最多约1%出血；不重做三色或按钮。",
        "en": "Premise | Three painted colours and angled paper cards occupy the left, preserving gameplay on the right. The original 1155-square corner at (-220,-150) was intentionally cropped. The developer wanted its complete silhouette, smaller and returned inside the lower-left edges with roughly 1% bleed, preserving the existing artwork and cards."
      },
      {
        "zh-cn": "素材保真｜原蓝图1254² RGBA、962730 B。中间调色板文件162629 B出现像素变化，弃用；无损重编码954484 B据当时像素哈希核查等价，最终直接复制原PNG并核对SHA-256。四张暂停素材当时均报告与原文件一致；Unity纹理导入压缩未专项审计，文件保真不等于GPU纹理无压缩。",
        "en": "Asset fidelity | Original blue PNG: 1254 square RGBA, 962730 bytes. A 162629-byte indexed intermediate altered pixels and was rejected. A lossless 954484-byte re-encode reportedly preserved decoded pixels, but the original PNG was ultimately copied directly and SHA-256 checked. All four assets were reported identical to their originals at the time; Unity texture import compression was not audited."
      },
      {
        "zh-cn": "角块｜1155²→1040²，位置(-220,-150)→(-10,-10)，左下锚点与pivot不变；入口(-32,-32)→(-10,-10)，-34°→0°，scale .995→1，SmoothStep alpha与EaseOut姿态。角块负责连接绘画与卡片，不是补洞层。",
        "en": "Corner | 1155² to 1040²; position (-220,-150) to (-10,-10), preserving lower-left anchors and pivot. Entrance travels (-32,-32) to (-10,-10), rotates -34° to 0°, scales .995 to 1 with SmoothStep opacity and EaseOut pose. It bridges paint and cards, not holes in coverage."
      },
      {
        "zh-cn": "黑白前置｜用户要求Pause按下高亮瞬间冻结Gameplay，原菜单不重做。柔性波前左→右抽走颜色，带轻微起伏噪声与4–8%短曝光；未到区域保留原色，UI永远彩色。三色不是同时起步，而在波前70–80%（默认75%）后启动；目标约0.10s，波纹约0.12–0.15s扫完。",
        "en": "Monochrome prelude | Freeze gameplay at Pause activation. Preserve the authored menu entrance. A softly irregular left-to-right wave removes colour with a brief 4–8% exposure lift. Unswept regions remain coloured, as does all pause UI. Start the colour fan only at 70–80% sweep coverage (default 75%), around 0.10s, with full sweep by 0.12–0.15s."
      },
      {
        "zh-cn": "技术结构｜SimplePauseMenu持有暂停与输入所有权；PauseFanPresentation管理视觉；PauseWorldTransition.cs创建sortingOrder 1150的独立全屏Canvas与非交互RawImage，采样冻结帧，暂停UI位于其上。使用UnscaledDeltaTime推进、Busy防重复、结束或销毁释放材质与截图。",
        "en": "Engineering | SimplePauseMenu owns time and input; PauseFanPresentation owns visuals. PauseWorldTransition.cs creates a full-screen canvas at sorting order 1150 with a non-interactive RawImage sampling a frozen frame below the menu. Unscaled time drives transitions, busy state guards repeated input, and textures/materials are released at cleanup."
      },
      {
        "zh-cn": "初版Shader｜PauseWorldTransition.shader按Rec.709亮度(.2126,.7152,.0722)混合灰度.94；frontier -.025→1.025，反向恢复；纵向正弦扰动振幅.009/.004，频率29/71，羽化.018。局部曝光带进入.06、宽.09，退出.032、宽.075；末端mask固定。宽度是空间参数，不等同实测曝光持续时长。",
        "en": "Prototype shader | Rec.709 luminance (.2126,.7152,.0722), grayscale mix .94, frontier -.025 to 1.025 and reversed restoration. Vertical sine perturbations use amplitudes .009/.004 and frequencies 29/71, feather .018. Exposure band: enter .06 with width .09, exit .032 with width .075. Endpoints force the mask; band width is spatial, not a measured flash duration."
      },
      {
        "zh-cn": "捕获失败及修复｜直接截图时渲染目标654×643与请求967×544不匹配，未到EndOfFrame，导致overlay inactive且texture null。改用WaitForEndOfFrame捕获，失败时退化为无截图菜单；取消协程并释放资源。复测得到967×544冻结图。",
        "en": "Capture failure and repair | An immediate screenshot requested 967×544 against a 654×643 active render target before end of frame, leaving an inactive overlay and null texture. WaitForEndOfFrame fixed capture; failure falls back to a menu without a screenshot. Cleanup cancels capture and releases resources. Retest captured a 967×544 frame."
      },
      {
        "zh-cn": "原型时间｜EnterDuration .135s，实际EnterProgress≥.74再启动原有PlayOpen（约.100s，不含捕获帧等待），.18s兜底。原OpenDuration .50s，三色开始0/.035/.075，时长.23/.23/.21；角块.19起、.16时长，卡片.25起、.16时长。退出原型.23s：UI先起撤出，.04s后右→左复色、历时.19s，最后释放暂停。",
        "en": "Prototype timing | Enter duration .135s; begin the original PlayOpen at actual progress .74 or later (about .100s excluding capture latency), timeout .18s. Original menu open .50s; colour starts 0/.035/.075 with durations .23/.23/.21; corner starts .19 for .16; cards .25 for .16. Prototype exit .23s: UI begins withdrawing, colour returns right to left after .04s over .19s, then pause ownership is released."
      },
      {
        "zh-cn": "撤出设计｜按钮沿原扇形收拢；角块取视觉左上铰点向下旋转-96°；三色共用屏幕左下顶点，用户明确蓝→黄→红，不是红→黄→蓝或平移。三层开始0/.035/.070、各.12s，末28%淡出。",
        "en": "Exit design | Cards fold along their fan. The corner rotates down -96° around its visual upper-left hinge. The three brush layers share the screen's lower-left vertex, in developer-corrected blue–yellow–red order, not red–yellow–blue or lateral translation. Starts 0/.035/.070, duration .12 each, fading in the last 28%."
      },
      {
        "zh-cn": "布局实机迭代｜初版黄(428,710)/1055²、红(320,600)/820²；用户要求黄红下延、角块略缩。黄→(405,682.5)/1110²，红→(300,575)/870²，矩形上沿近似不变而下缘延55/50单位；角块→990²（-4.8%），退出铰点y1030→980。蓝下缘越过黄色的问题留待新图，未擅自裁素材。",
        "en": "Layout refinement | Initial yellow (428,710)/1055² and red (320,600)/820². Extend both downward and shrink the corner: yellow (405,682.5)/1110², red (300,575)/870², nearly fixed upper edges and 55/50-unit lower extension. Corner to 990² (-4.8%), exit hinge y1030 to 980. Blue spill beyond yellow remained for a later image replacement rather than an unauthorized crop."
      },
      {
        "zh-cn": "角度修正｜黄→(388,705)，红→(318,555)；用户指出仍太平行，遂仅红图本体转-5°并移(340,535)，尺寸870²不变。独立原画姿态与外层旋收父节点分离。用户随后认可布局并转入退出问题。",
        "en": "Angle refinement | Yellow moved to (388,705), red to (318,555). The developer still found the strokes too parallel; rotate only the red artwork -5° and move to (340,535), preserving 870². Separate the artwork's static pose from its exit parent. Layout was then acknowledged before discussing exit motion."
      },
      {
        "zh-cn": "失败方向｜蓝色退出看似向左上，助手将+132°改为-132°，用户纠正真正问题是旋转顶点：蓝也须绕屏幕左下逆时针收，不能单独反转。该轮未执行再次修复；后续提交三层均+132°、父节点pivot=zero，但静态代码不证明实际铰点和运动正确。两张所谓midclose截图与按钮检查逐字节相同，不作中间帧证据。",
        "en": "Rejected exit fix | Blue appeared to lift upper-left. Reversing +132° to -132° was the wrong diagnosis: the developer specified the actual pivot, lower-left and counterclockwise like the others. The immediate follow-up was not executed. A later commit uses +132° for all and parent pivot zero, but source alone does not prove the visual hinge or path. Two purported mid-close captures are byte-identical to the button check, not independent motion evidence."
      },
      {
        "zh-cn": "纸片按钮｜古早概念图背景并非实机；借用其较大的操作主体、默认继续项和底部文本留白。建议整组上移80–100、右移25–35，448×80→490×88，保留扇形、抽出、选中放大及相邻反馈；未选中整卡CanvasGroup alpha .78（用户范围.75–.80），选中1.00，避免读成禁用。用户认可任务单，本对话未执行；9月19日源码证实490×88、offset(30,90)、.78/1.00落地。",
        "en": "Paper cards | The early concept's landscape was not runtime evidence; borrow its larger interaction mass, prominent Continue and bottom text space. Proposed group shift up 80–100 and right 25–35, 448×80 to 490×88, retaining fan geometry, pull-out, scaling and adjacent response. Whole-card CanvasGroup alpha .78 (requested .75–.80) versus selected 1.00, without implying disabled state. The task was agreed but not executed in this conversation; September 19 source confirms 490×88, offset (30,90), and .78/1.00."
      },
      {
        "zh-cn": "后续替代｜9月19日2762c77包含黄(412,705)/-0.709°、红(340,535)/-8.543°及角块990²；菜单开场.56s，卡片.325s、角块.255s，三色开始0/.075/.175。黑白改全屏电影式定格，进入/退出均.14s；完全黑白后才开始菜单，退出先撤菜单.23s，再复色.14s，最后恢复模拟。旧74%重叠与.23s总退出已被替代。",
        "en": "Later replacement | September 19 commit 2762c77 includes yellow (412,705)/-0.709°, red (340,535)/-8.543° and a 990² corner. Menu open .56s, cards .325s, corner .255s, colour starts 0/.075/.175. Monochrome became a full-screen cinematic freeze, .14s in and out; menu begins only after monochrome completes, and exit withdraws menu for .23s before .14s colour restoration and simulation resume. The old 74% overlap and .23s total exit are superseded."
      },
      {
        "zh-cn": "电影定格参数与后续维护｜当前Shader读值灰度1、对比1.26、黑点.085、高光.075、曝光-.075EV、进入闪动.075EV、缩放1.024/1.010、暗角.13、颗粒.10、局部对比.075；Linear项目显式解码截图。9月22日ddfe038恢复确认分支源卡运动，11月20日0acf3b9精修焦点。12月2日PAUSE完全冻结，历史补录不授权任何修改。",
        "en": "Cinematic grade and maintenance | Later shader readings: monochrome 1, contrast 1.26, black point .085, highlights .075, exposure -.075 EV, entry punch .075 EV, zoom 1.024/1.010, vignette .13, grain .10, local contrast .075; explicit screenshot decoding in Linear colour space. September 22 ddfe038 restored confirmation source-card motion; November 20 0acf3b9 refined focus. PAUSE was fully frozen December 2; this archive authorizes no changes."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "历史运行检查",
          "en": "Historical runtime checks"
        },
        "detail": {
          "zh-cn": "当时脚本调用Pause得到timeScale=0、Holding、progress=1及活动截图层；Resume后timeScale=1、overlay inactive。右侧抽样HSV平均饱和度.345→.014→.361，左侧.309→.483，支持该样本的世界去色/UI保色。最后控制台0 error/0 warning；此前一次NullReferenceException原因未定位。",
          "en": "Historical scripted Pause produced timeScale=0, Holding, progress=1 and active screenshot overlay. Resume restored timeScale=1 and hid the overlay. Sampled right-side HSV saturation .345→.014→.361; left .309→.483, supporting world desaturation and retained UI colour in that capture. Final console had no errors or warnings; an earlier NullReferenceException remained unexplained."
        }
      },
      {
        "title": {
          "zh-cn": "历史与现行区分",
          "en": "Historical versus current"
        },
        "detail": {
          "zh-cn": "核对9月19日提交、后续源码和12月2日冻结规范。附图是9月18日历史检查文件，尺寸967×544，不是今天的验收。",
          "en": "Reviewed the September 19 commit, later source and December 2 freeze contract. Images are retained September 18 inspection files, 967×544, not present-day acceptance."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "13:50为首个可核实时钟，16:14为最后已知对话时间提示；此后按钮讨论确切时间未保留。16:21是后续文件修改时间，不冒充本对话精确结束。",
        "en": "13:50 is the earliest visible clock and 16:14 the last known conversation time marker. Exact times for later button discussion are unavailable. The 16:21 file timestamp is later evidence, not an exact end time."
      },
      {
        "zh-cn": "冻结截图原件、逐轮高分辨率截图对应关系、逐帧录像和每轮独立提交未完整恢复；没有完整手柄/键盘实测、导入设置审计或退出方向最终视觉验收。补录未重跑Unity。",
        "en": "Original freeze capture, exact per-round high-resolution image correspondence, frame-by-frame video and independent commits were not fully recovered. Full controller/keyboard tests, import audit and final visual exit-path acceptance are unavailable. Unity was not rerun for this archive."
      }
    ],
    "nextStep": {
      "zh-cn": "历史参考；暂停系统保持冻结，任何进一步调整需明确解冻授权。另有同期四层背景美术专题，勿将素材生成史与运行时迭代混为一谈。",
      "en": "Historical reference only. Keep pause frozen; any further change requires explicit authorization. The companion background-art study covers the four authored layers separately from runtime presentation."
    },
    "comparison": [],
    "gallery": [
      {
        "file": "retro-20260918-pause-layout-refine.png",
        "title": {
          "zh-cn": "历史实机检查 · 黄红下延",
          "en": "Historical runtime inspection · extended yellow and red"
        },
        "caption": {
          "zh-cn": "9月18日15:18留存文件；黄红与角块布局检查阶段，非当前验收。",
          "en": "Retained September 18 at 15:18; yellow/red and corner layout inspection, not current acceptance."
        },
        "width": 967,
        "height": 544
      },
      {
        "file": "retro-20260918-pause-card-inspection.png",
        "title": {
          "zh-cn": "后续按钮检查文件",
          "en": "Later card inspection file"
        },
        "caption": {
          "zh-cn": "9月18日16:21留存。文件名为按钮检查，与两张midclose文件内容相同；不证明动画中间帧或本对话执行最后任务单。",
          "en": "Retained September 18 at 16:21, named as a button check. Identical to both mid-close files; not proof of motion or execution of the final task in this conversation."
        },
        "width": 967,
        "height": 544
      }
    ]
  },
  {
    "id": "worldmap-v060-bluestudy-retrospective",
    "date": "2026-11-15T11:04:47+08:00",
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-11-13T10:45:00+08:00",
      "developmentEnd": "2026-11-15T11:04:47+08:00",
      "archivedAt": "2026-12-03T15:49:00+08:00",
      "relatedIds": [
        "v022",
        "v023",
        "v024",
        "v025",
        "v026",
        "v027",
        "v028",
        "v029",
        "v030",
        "v031",
        "v032",
        "v033",
        "worldmap-v066-terrain-research-20261203",
        "worldmap-v066-bluestudy01",
        "worldmap-v066-bluestudy04"
      ],
      "supersededBy": "worldmap-v066-unity"
    },
    "title": {
      "zh-cn": "蓝域地貌历史档案：从水陆连续到自然岩层（V020–V060）",
      "en": "Blue-region retrospective: from water continuity to natural geology (V020–V060)"
    },
    "summary": {
      "zh-cn": "2026年11月13–15日的蓝域研发历史补录，以11月12日V020为前置基底。追溯水域连接、开放海岸、湖湾比例、岩层切片及三轮地貌重建的完整取舍。41个保存版本的证据目录与原逐轮日志互相对应；没有一版获得最终美术认可。后续正式Unity场景采用V066，本篇不代表今日新增地貌或重新验收。",
      "en": "Retrospective of the November 13–15, 2026 Blue-region work, with the November 12 V020 foundation. It traces the inlet, open coast, lake-to-river proportions, angular geology and three unsuccessful terrain rebuilds. An internal index covers 41 saved version directories and links to the original per-round records. None received final art approval; V066 later became the Unity baseline. This is not a new terrain release or renewed acceptance."
    },
    "technicalStatus": "pending",
    "artStatus": "revision-needed",
    "changes": [
      {
        "zh-cn": "设计出发点｜蓝域为营地固定眺望中左近低的海岸世界：灯塔高地、桥、后河、前湖与两道瀑布共同参与构图。最高母图提供空间和地貌语言，辅助投影不是精确测绘。初期用户指出灯塔左下水域视觉上分离；随后反对为打通而扩张外圈、缩湖，明确仅修连接处。",
        "en": "Design origin | The near-left low coastal region includes the lighthouse highland, bridge, upstream river, forelake and two waterfalls. The master composition establishes spatial and geological language, not an exact survey. Initial feedback identified a visually disconnected inlet below-left of the lighthouse; subsequent feedback prohibited exterior expansion and lake shrinkage merely to repair it."
      },
      {
        "zh-cn": "前置V020–022（11月12–13日）｜以原V020独立检查及蓝域双瀑记录为前置。V021调整三域构图，V022撤回红域前突陆地并重做；蓝水和固定相机保留。V020的闭合、自交及承托验证不能自动转移给后继网格。",
        "en": "Foundation V020–022 (November 12–13) | V020's independent inspection and two-waterfall design precede this work. V021 revises the three-region composition; V022 withdraws the protruding red foreland and reworks it while retaining blue water and cameras. V020's manifold, intersection and footing evidence does not transfer to later meshes."
      },
      {
        "zh-cn": "V023–027（11月13日11:41–11:55）｜局部湿干顶点抬升造成巨大岩帘，023/024否决；025将相同平面变形用于三个陆地对象和上水，026按干岸距离作全柱位移。026的1452处水床抽样无漏床，未进行全套自交回归；027更强水平收窄出现黑缝。暂留026只是回退选择。",
        "en": "V023–027 (November 13, 11:41–11:55) | Wet/dry vertex lifts produced vertical rock curtains, rejecting 023/024. V025 warped three land meshes and water together in plan; V026 used dry-bank whole-column displacement. Its 1,452 waterbed samples showed no missing bed but full intersection regression was not rerun. V027's stronger narrowing created gaps; 026 was only a rollback candidate."
      },
      {
        "zh-cn": "V028–035（12:19–12:41）｜028局部布尔切口、029重建单水面；030从026重新融合为单实体（34488顶点、34486面、0坏边），031重新生成水网；032改变4867顶点，033/034倒角及区分河岸。034的3190处抽样有39处穿水；035重新裁水，2837处为0漏床/0穿水。用户仍明确否决扩大外围、湖面失去原边缘的造型。技术闭合无法证明自然。",
        "en": "V028–035 (12:19–12:41) | A local Boolean cut and water rebuild (028/029) led to a unified terrain from 026 (030: 34,488 vertices, 34,486 faces, zero bad edges); 031 rebuilds water, 032 reshapes 4,867 vertices, and 033/034 bevel and distinguish banks. V034 had 39 exposed-rock hits across 3,190 samples; V035 recut water and found zero bed misses or exposed rock among 2,837 samples. The exterior expansion and lost original shoreline were rejected despite these checks."
      },
      {
        "zh-cn": "V036–040（13:19–18:06）｜回026，仅在灯塔左下短连接带切口。036/037使用局部布尔，038改用无布尔的平滑连接，2959新水点无漏床与穿插。039只新增视图指导线：黄色可编辑范围、青色连续水路、绿色外围和地标保护，非实体修改。040用BVH高程检查与约束Delaunay三角化补齐原水网漏面，实际增加4336.43平方场景单位，外围10单位网格抽查无变化。",
        "en": "V036–040 (13:19–18:06) | Return to 026 and restrict edits to the short inlet. 036/037 use local cutters, 038 uses a Boolean-free connector, with no missing bed or clashes at 2,959 new-water samples. V039 is a viewport-only guide, not a terrain revision: amber edit bounds, cyan flow direction, green protected extent and landmarks. V040 combines BVH elevation probes with constrained Delaunay triangulation to fill missing water triangles (+4,336.43 square scene units), with no exterior change at sampled 10-unit spacing."
      },
      {
        "zh-cn": "V041–043（11月14日）｜用户要求地形多变形多切面、只有水为弧形。041将29个地貌对象设为硬法线，微三角噪声被否决；042/043对15个主要地形使用可撤销的减面修改器，043蓝后岸、前岸、灯塔山比例约0.014、0.035、0.57。大切面更清晰，但机械减面不是自然岩层。水不改；旧1560处射线测试从水位附近向下，不能排除水面上方岩体。",
        "en": "V041–043 (November 14) | The developer requires angular, multi-plane land and curved water. Flat shading on 29 terrain objects (041) produced noisy microfacets. Reversible decimation on 15 major meshes (042/043) used ratios around 0.014, 0.035 and 0.57 for the back coast, near cape and lighthouse headland in 043. Larger faces did not establish natural strata. Water remained unchanged; the old 1,560-sample downward test starting near the water level could miss rocks above it."
      },
      {
        "zh-cn": "V044–046（11月15日01:04–01:15）｜用户指出湖太大太空，山显得小而素。三轮山肩挤入旧湖面，046可见湿点减少约6.58%，但反馈明确否决这种局部凸块。正确目标是左岸整段收窄，前湖宽度接近后河并向右前弯出；不是往湖中插岩石。",
        "en": "V044–046 (November 15, 01:04–01:15) | The oversized empty lake made hills look small. Three trials pushed rock shoulders into the water; 046 reduced sampled visible wet area by about 6.58%, but the inserted-looking capes were explicitly rejected. The revised goal was an entire left-bank alignment that keeps the forelake near upstream river width and turns toward the front-right, not rock inserts."
      },
      {
        "zh-cn": "V047–051（01:45–02:12）｜047抬升旧湖床、048连续水平压缩、049限制拉伸与增加岸线密度，均出现高坡、岩帘或裂缝。测得旧床约-239而上水-225后，050用最大约25.4单位浅层抬升与重新裁水，051增加不均匀斜切层面。v=-240截面约660→350，v=-300约240；高位水面积452585.9→382239.2（-15.5%），8815三角、单水网。用户随后仍否决整体人工岸坡。",
        "en": "V047–051 (01:45–02:12) | V047 uplifted the lakebed; 048 used continuous plan compression and 049 restricted warping with greater shoreline density. Wedges, curtains or tears caused rejection. A surveyed bed around -239 versus water at -225 led to the shallow ~25.4-unit uplift and water clipping of 050; 051 added uneven angled strata. At v=-240 the section narrowed ~660 to 350, and at v=-300 to ~240. Upper-water area fell from 452,585.9 to 382,239.2 (-15.5%), with 8,815 triangles in one network. The artificial slope/rim still failed the developer's visual review."
      },
      {
        "zh-cn": "V052–057（10:00–10:26）｜052干岸18117点、最大抬升67.7；053外崖16807点、最大水平移动52.9；054定向断槽、055局部崖缘剪切。056扩灯塔山产生大三角块，回退至055；057下切12745点、最大11。水域面积不再改变，C形围墙却依旧存在，用户最终明确指出完全不像自然地形。",
        "en": "V052–057 (10:00–10:26) | V052 reshaped 18,117 dry-bank vertices (max uplift 67.7); V053 sheared 16,807 cliff vertices (max horizontal shift 52.9). V054 adds erosion cuts and V055 shears the crest. V056's expanded lighthouse base creates a large triangle and is discarded; V057 restarts from 055, lowering 12,745 points by at most 11. Water is retained but the C-shaped artificial wall remains, and the developer explicitly rejects the result as unnatural."
      },
      {
        "zh-cn": "V058–060（10:55–11:04）｜全部从051独立重建。058按水岸距离生成12816面前岸，矩形接缝及悬水；059整合前后岸36590面，单调大坡，2939水面中心123处穿水；060以16站Catmull-Rom中心线、181截面生成360水面三角和58988面地貌，结果像人工深渠，出现尖刺裂口。三版全部否决，不继承到正式Unity。",
        "en": "V058–060 (10:55–11:04) | All restart independently from 051. V058 generates a 12,816-face near-bank distance field with rectangular seams and suspended water; V059 integrates both banks into 36,590 faces but creates a featureless hill and 123 exposed-rock hits among 2,939 samples. V060 uses a 16-station Catmull-Rom centerline and 181 sections, yielding 360 water triangles and 58,988 terrain faces; a dug trench, spikes and cracks remain. All three are rejected and never integrated into the production Unity scene."
      },
      {
        "zh-cn": "技术结构｜历史局部坐标以灯塔为原点、主相机水平右向和远向为两轴；上水-225、低海-320。地形为闭合实体，水为开放平面；用世界坐标BVH射线、约束三角化、共享边邻接及单连通检查验证。分色诊断、真实固定主视和俯/侧/近景分别检查对象归属、比例、承托和高差。旧报告的米数为模型单位，不是对母图的真实地理测量。",
        "en": "Implementation | Historical plan coordinates use the lighthouse origin with camera horizontal right/away axes. Upper water is -225, sea -320. Closed land solids and an open water surface are checked by world-space BVH rays, constrained triangulation and edge-connected components. Object-color diagnostics and real fixed overview, overhead, side and close-up renders distinguish ownership, massing, support and elevation. Reported metres are model units, not geographic survey measurements."
      },
      {
        "zh-cn": "可继承的设计判断｜先建立宏观山脉、河谷、台地、岩肩及真实开放海岸，再做有层次的切片；水的自然连续不能用连通分量替代。不要把规则高度场、均匀减面、圆形围墙、机械切槽、孤立凸块作为自然地质。这里没有新增Shader、玩法或Unity运行系统。",
        "en": "Transferable design lessons | Establish mountain-scale landforms, valley, terraces, shoulders and open coastal escarpments before angular detailing. Water continuity must be visually inspected as well as measured. Regular heightfields, indiscriminate decimation, retaining rings, mechanical grooves and inserted capes are not natural geology. No new shader, gameplay or Unity runtime system was implemented in this work."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "证据链与时间",
          "en": "Evidence and chronology"
        },
        "detail": {
          "zh-cn": "实际研发按历史保存与发布记录取11月13日10:45–11月15日11:04；V020的11月12日验证仅为前置。补录时间独立为12月3日。原逐轮v022–v033保持稳定URL。内部档案核对41个版本目录、原脚本和验证报告；这里复用既有公开真图。",
          "en": "Development dates use saved models and original logs: November 13 10:45 to November 15 11:04, with V020's November 12 inspection as foundation. December 3 is the separate archive date. Original v022–v033 URLs are retained. The internal archive inventories 41 version directories, scripts and validation reports; this page reuses original public evidence."
        }
      },
      {
        "title": {
          "zh-cn": "抽样与视觉验收分离",
          "en": "Sampling versus visual approval"
        },
        "detail": {
          "zh-cn": "040局部5单位湿点1084、0漏床/0露石；051/055/057报告2939中心0漏床、3旧露石；059达123露石，060仅120中心中1露石，样本不同不能等量比较。边缘裂缝及形态失真由渲染判定。未进行本次重新仿真。",
          "en": "V040 locally samples 1,084 wet points at five-unit spacing with no bed misses or exposed rock. V051/055/057 report zero bed misses and three inherited exposed-rock hits among 2,939 centers. V059 reaches 123; V060 has one hit in only 120 centers, not comparable as an equivalent regression. Renders reveal edge cracks and implausible shapes. No new simulation was run for this archive."
        }
      },
      {
        "title": {
          "zh-cn": "后续版本关系",
          "en": "Later baseline"
        },
        "detail": {
          "zh-cn": "2026年11月30日V066接入正式Unity场景，102个可见网格、18节点及3项专项PlayMode通过。12月2日BlueStudy01–04为另一工作线的自然岩岸、灯塔山和河道研究；未将它们视为本历史候选的认可。",
          "en": "On November 30 V066 was integrated into the production Unity scene with 102 visible meshes, 18 nodes and three targeted PlayMode tests. December 2 BlueStudy01–04 are later independent studies of banks, headland and river. They do not retroactively approve these candidates."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "对话早期被截断；具体网上参考、逐句讨论、未保存中间操作及部分审批无法恢复。未将早期目录、助手建议或历史抽样扩写成不存在的认可。",
        "en": "Early chat context is incomplete; exact online references, verbatim discussions, unsaved operations and some approval context could not be recovered. Earlier directories, suggestions and sampling do not establish undocumented approvals."
      },
      {
        "zh-cn": "所有V023–060候选均不构成本轮最终美术成果；部分仅为阶段比较，V046、051、057及058–060已被明确否决。历史地形没有替换Unity现行地图。",
        "en": "No V023–060 candidate constitutes final approved art. Some were comparison studies; V046, 051, 057 and 058–060 were rejected. The historical geometry did not replace the current Unity map."
      },
      {
        "zh-cn": "未重跑历史完整网格自交、碰撞、路径、动态水或Unity导入。历史截图均标记原版本；本次不是新的美术验收，也不解除冻结。",
        "en": "Historical full intersection, collision, traversal, dynamic-water and Unity-import tests were not rerun. Captures retain their original version labels; this archive neither grants art approval nor lifts freezes."
      }
    ],
    "nextStep": {
      "zh-cn": "本篇结束于失败复盘而非可交付新模型。未来研究以实际V066场景及后续用户确认规范为准，先验证母图构图与自然山川尺度，再验证水系、岩层和地标，避免继续沿废弃V060迭代。",
      "en": "This archive ends with a failure analysis, not a deliverable new model. Future work follows the actual V066 scene and later confirmed constraints, validating composition and geological massing before water, strata and landmarks. Do not continue from rejected V060."
    },
    "comparison": [
      {
        "file": "v024-12-v022-v026-top.png",
        "title": {
          "zh-cn": "早期蓝域体块：V022→V026",
          "en": "Early blue-region massing: V022→V026"
        },
        "caption": {
          "zh-cn": "历史同机位真实俯视，暂留候选而非通过。",
          "en": "Historical matching Blender views; comparison candidate, not approved."
        },
        "width": 1960,
        "height": 610
      },
      {
        "file": "v025-11-v026-v035-blue-top.png",
        "title": {
          "zh-cn": "整体融合的错误路线：V026→V035",
          "en": "Integrated terrain trial: V026→V035"
        },
        "caption": {
          "zh-cn": "实际旧渲染；用户否决扩大外围与缩湖。",
          "en": "Historical native render; exterior expansion and lake shrinkage were rejected."
        },
        "width": 1960,
        "height": 610
      },
      {
        "file": "v029-09-v041-v043-close.png",
        "title": {
          "zh-cn": "硬面试验：V041→V043",
          "en": "Faceting trial: V041→V043"
        },
        "caption": {
          "zh-cn": "密集小三角与减少面片的实拍对比。",
          "en": "Native comparison of microfacet noise and reduced geometry."
        },
        "width": 1960,
        "height": 608
      },
      {
        "file": "v031-08-v043-v051-blue-top.png",
        "title": {
          "zh-cn": "左湖整体收窄：V043→V051",
          "en": "Left-lake reshaping: V043→V051"
        },
        "caption": {
          "zh-cn": "水湾轮廓变窄，但整版仍被否决。",
          "en": "The bay narrows, but the model remains rejected."
        },
        "width": 1960,
        "height": 610
      },
      {
        "file": "v032-11-v055-v056-failure.png",
        "title": {
          "zh-cn": "V056 灯塔山脚扩展失败",
          "en": "V056 lighthouse base expansion failure"
        },
        "caption": {
          "zh-cn": "实际同机位对比；右侧三角凸块未进入V057。",
          "en": "Matching historical renders; the right-hand triangular projection was not retained in V057."
        },
        "width": 1960,
        "height": 610
      },
      {
        "file": "v033-08-v057-v060-close.png",
        "title": {
          "zh-cn": "旧围墙与新挖渠：V057/V060",
          "en": "Retaining ring versus artificial trench: V057/V060"
        },
        "caption": {
          "zh-cn": "两版均否决，展示错误路线而非进步宣告。",
          "en": "Both models rejected; illustrates failure rather than a release."
        },
        "width": 1960,
        "height": 610
      }
    ],
    "gallery": [
      {
        "file": "v033-03-v060-local-close.png",
        "title": {
          "zh-cn": "V060 最终失败近景",
          "en": "V060 final failed close-up"
        },
        "caption": {
          "zh-cn": "2026-11-15保存模型真实Blender输出，非正式Unity画面。",
          "en": "Native Blender render from November 15; not the production Unity scene."
        },
        "width": 1920,
        "height": 1080
      },
      {
        "file": "v027-01-water-boundary-top.png",
        "title": {
          "zh-cn": "V039 施工边界标注",
          "en": "V039 scope annotation"
        },
        "caption": {
          "zh-cn": "基于V038真实渲染叠加说明，非地形改动。",
          "en": "Annotation on native V038 capture; not a geometry change."
        },
        "width": 1920,
        "height": 1080
      },
      {
        "file": "v028-04-local-close.png",
        "title": {
          "zh-cn": "V040 缺水修复近景",
          "en": "V040 water-gap repair close-up"
        },
        "caption": {
          "zh-cn": "补水后仍有旧岩岸造型问题。",
          "en": "Water fill leaves earlier bank-shape problems unresolved."
        },
        "width": 1920,
        "height": 1080
      },
      {
        "file": "v030-09-v043-v046-top.png",
        "title": {
          "zh-cn": "V046 山肩试验俯视对比",
          "en": "V046 rock-shoulder trial comparison"
        },
        "caption": {
          "zh-cn": "历史被否决的岩肩方案；原图为同机位对比。",
          "en": "Rejected historical shoulder trial; same-camera comparison."
        },
        "width": 1960,
        "height": 610
      },
      {
        "file": "v031-03-v051-blue-top.png",
        "title": {
          "zh-cn": "V051 右前弧形水湾",
          "en": "V051 forward-right bay"
        },
        "caption": {
          "zh-cn": "真实俯视，后续用户仍认为不自然。",
          "en": "Actual overhead render, subsequently rejected as unnatural."
        },
        "width": 1920,
        "height": 1080
      },
      {
        "file": "v033-05-v058-failure.png",
        "title": {
          "zh-cn": "V058 拼接失败",
          "en": "V058 failed terrain join"
        },
        "caption": {
          "zh-cn": "真实重建试验渲染。",
          "en": "Actual failed rebuild render."
        },
        "width": 1920,
        "height": 1080
      },
      {
        "file": "v033-06-v059-failure.png",
        "title": {
          "zh-cn": "V059 平坡及水岸失败",
          "en": "V059 featureless slope and shore failure"
        },
        "caption": {
          "zh-cn": "真实重建试验渲染。",
          "en": "Actual failed rebuild render."
        },
        "width": 1920,
        "height": 1080
      }
    ]
  },
  {
    "id": "camera-transitions-gris-20261125",
    "date": "2026-11-25T23:59:59+08:00",
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-11-25T00:00:00+08:00",
      "developmentEnd": "2026-11-25T23:59:59+08:00",
      "archivedAt": "2026-12-03T15:48:00+08:00",
      "relatedIds": [
        "v036",
        "v037",
        "v038"
      ],
      "supersededBy": "v038"
    },
    "designOnly": true,
    "title": {
      "zh-cn": "GRIS 的运镜启发：过渡时长、运动曲线与水平基线",
      "en": "Lessons from GRIS: transition duration, motion curves and horizon framing"
    },
    "summary": {
      "zh-cn": "11 月 25 日的历史设计讨论：在已有横版摄像机系统上审视固定过渡时长、中段线性运动与水平基线的表现品质，并与 11 月 27–28 日后续真实研发对照。",
      "en": "Retrospective of the November 25 design discussion: examine fixed transition durations, sustained linear motion and horizon framing in an existing side-scrolling camera system, then compare the documented November 27–28 engineering work."
    },
    "technicalStatus": "pending",
    "artStatus": "pending",
    "changes": [
      {
        "zh-cn": "研究起点｜开发者游玩 GRIS 后关注运镜品质；讨论随即限定为关卡内 2D 摄像机。HD-2D 大地图眺望、聚焦与演出另属其他主题。已有跟随、Zone、地平线及安全保护，目标是精修而非重建。",
        "en": "Research premise | Playing GRIS drew attention to camera motion quality. Scope was explicitly narrowed to the 2D level camera, not HD-2D world-map framing or cinematics. Follow, Zones, horizons and safety mechanisms already existed; the aim was refinement."
      },
      {
        "zh-cn": "固定时长｜用户指出不同幅度的过渡使用相同时长。对位移 D 和时长 T，平均速度 D/T；同一曲线可在长距离显得急促、短距离显得拖沓。原讨论用 2 与 20 格均 1 秒、以及 0.8/2.5 秒自适应示意解释差异，均非实测参数。",
        "en": "Fixed duration | The developer noted that transitions of different magnitudes shared the same duration. With distance D and duration T, average speed is D/T; the same curve can feel rushed for long moves and sluggish for small ones. Examples of 2 and 20 units in one second and adaptive 0.8/2.5-second illustrations were hypothetical."
      },
      {
        "zh-cn": "候选策略｜按平移和缩放变化估计时长，考虑基准速度、上下限、区域独立覆盖；中断、折返继承实际机位和速度。未确认新调参字段或全局算法。平移世界距离也不能直接代表镜头的视觉倍率变化。",
        "en": "Candidate strategy | Estimate duration from pan and lens change, considering baseline speeds, bounds and local overrides; inherit actual pose and velocity on interruption or reversal. No new parameters or global algorithm were approved. World-space pan alone does not measure visual magnification."
      },
      {
        "zh-cn": "线性阶段｜GRIS 的过渡具有较长的近线性阶段。候选曲线为短缓入、长近匀速、短缓出，示意 10/80/10，未定稿。单纯延长 Ease In Out 不是同一回事；线性正交半高也不等于均匀视觉倍率。",
        "en": "Linear phase | GRIS appeared to sustain a longer near-linear phase. A short ease-in, long near-constant-speed segment and short ease-out were illustrated as 10/80/10, never approved. Stretching ease-in-out is different; linear orthographic half-height is not uniform visual magnification."
      },
      {
        "zh-cn": "水平基线｜用户欣赏 GRIS 的水平基线及类似安全域的表现。最初区分响应阈值与构图锚点，比较短跳、攀登、短暂下落、持续坠落及新平台落地。用户明确指出这些功能原本已有；撤回新增死区的建议，聚焦现有机制的响应、交接、恢复质量。",
        "en": "Horizon | The developer admired GRIS's stable horizontal baseline and apparent safety region. Initial discussion separated response thresholds from framing anchors for hops, climbing, brief drops, sustained falls and landing. The developer clarified these functions already existed. Adding dead zones was withdrawn in favour of tuning existing response, handoff and recovery."
      },
      {
        "zh-cn": "既有基础｜九月历史平台状态包含基线 H、实际跟随目标及脚底高度。安全换台区 H+2.5 至 H+8、换台 1 秒、越阈值 1.25 秒、Y 阻尼 0.20。Offset Follow 的构图软区、玩家可见性、地平线与全局边界职责不同。这些是九月基线而非 11 月 25 日实测配置。",
        "en": "Existing foundation | The September platform state tracked baseline H, ordinary follow target and actual foot height. Historical safe band H+2.5 to H+8, one-second handoff, 1.25-second threshold follow and 0.20 vertical damping. Offset Follow's shoulder, actor visibility, horizon and global bounds serve different roles. These are September settings, not measured November 25 values."
      },
      {
        "zh-cn": "后续研发｜11 月 27 日统一 handoff 与对白构图（19ec503）；28 日地平线几何与速度连续性（1ae2ca2）、旧状态收敛（ba4e1b1）、几何驱动及直接跟随（24c8aa1）。既有 v036–v038 已记录过程，不把这些后续成果算作 11 月 25 日实现。",
        "en": "Later development | Unified handoffs and dialogue framing on November 27 (19ec503); horizon geometry and continuity (1ae2ca2), legacy convergence (ba4e1b1) and geometry-driven direct follow (24c8aa1) on November 28. Existing entries v036–v038 document this work; it is not backdated as November 25 implementation."
      },
      {
        "zh-cn": "后续取舍｜曾试两端短缓动、中间线性及 0.105–0.19 秒自适应响应；独立平移/缩放仍有分段感，改为对数镜头尺度驱动的统一构图步长。当前普通 Zone 保留作者时长与 SmoothStep，复杂跨墙接管才按平移和倍率差延长时长；继承前帧速度已实现。",
        "en": "Later trade-offs | Short easing at both ends, a longer linear segment and adaptive 0.105–0.19-second response were tried. Separate pan/zoom still felt segmented and gave way to a log-lens-driven shared composition step. Ordinary Zones retain authored duration and SmoothStep; compound wall handoffs can extend duration for pan/lens gaps. Inherited rendered velocity is implemented."
      },
      {
        "zh-cn": "现行基线｜11 月 28 日认可的普通跟随读取实时脚点，默认脚下 7 格、纵向死区为零，X/Y 阻尼 0.75/0.40，地平线框以几何软约束限制画面下沿。旧平台状态机、动态死区和专用短跳增益已淘汰。历史启发不等于恢复旧机制或解除现行保护。",
        "en": "Current baseline | Accepted November 28 direct follow uses live foot position, a seven-unit foot margin, zero vertical dead zone, X/Y damping 0.75/0.40 and a geometric soft horizon constraint. Legacy platform state, dynamic dead zone and special short-hop gain were removed. This archive does not authorize restoring them or reopening the accepted contract."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "时间与范围",
          "en": "Chronology and scope"
        },
        "detail": {
          "zh-cn": "11 月 25 日为可核实讨论日期，01:37 是首条会话时间；起止按同一自然日范围记录，不表示全天研发。12 月 3 日仅补录，本会话无新实现或运行测试。",
          "en": "November 25 is the verified discussion date; 01:37 is the opening-message time. The range covers that calendar day, not a full day of work. December 3 is archival only. No new implementation or runtime tests occurred in this discussion."
        }
      },
      {
        "title": {
          "zh-cn": "后续源码与历史测试",
          "en": "Later source and historical tests"
        },
        "detail": {
          "zh-cn": "核对 GameplayCameraDirector.Transition 的前帧速度、0.30 秒末段重定向、复杂交接延时及统一构图；11 月 28 日阶段 EditMode 810/810，最终阻尼专项 PlayMode 10/10。后者并非全量回归，本次未重跑 Unity。",
          "en": "Source review confirms previous-frame velocity, the 0.30-second late-retarget minimum, compound duration extension and unified composition. November 28 intermediate EditMode 810/810 and final damping PlayMode 10/10 are historical results; the latter was not a full regression. Unity was not rerun."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "没有本会话对应实机截图、GRIS 逐帧测量或其内部算法证据。引用图片均来自明确标注的后续阶段；不将示意值写成现行参数。",
        "en": "No runtime images from this discussion, frame-by-frame GRIS measurements or evidence of its internal algorithm survive. Images are explicitly labelled later evidence; illustrative values are not current parameters."
      },
      {
        "zh-cn": "长线性曲线和全局自适应时长未被批准为统一方案；部分历史设想已被后续版本替代。Offset Follow 是否另行精修仍待核实。",
        "en": "A long linear curve and globally adaptive duration were not approved as universal solutions. Later revisions supersede parts of the historical ideas. Further independent Offset Follow refinement remains to be verified."
      }
    ],
    "nextStep": {
      "zh-cn": "如获授权继续精修，从现行契约出发实机比较不同距离的 Zone、折返、地平线和高台构图，保留已认可的统一构图与直接跟随。",
      "en": "If further refinement is authorized, compare varying Zone distances, reversals, horizon and high-platform framing using actual rendered frames; preserve accepted unified composition and direct follow."
    },
    "comparison": [],
    "gallery": [
      {
        "file": "v036-ground.webp",
        "title": {
          "zh-cn": "后续 v036 · 地平线样板",
          "en": "Later v036 · Horizon fixture"
        },
        "caption": {
          "zh-cn": "11 月 28 日发布的早期实机证据，不是 11 月 25 日截图。",
          "en": "Earlier runtime fixture published November 28, not a November 25 capture."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "v036-high.webp",
        "title": {
          "zh-cn": "后续 v036 · 高台构图",
          "en": "Later v036 · High platform"
        },
        "caption": {
          "zh-cn": "同一早期样板，历史留白规则已被替代。",
          "en": "Same early fixture; its historical clearance rules were superseded."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "v037-velocity.webp",
        "title": {
          "zh-cn": "后续 v037 · 速度连续性实测",
          "en": "Later v037 · Measured velocity continuity"
        },
        "caption": {
          "zh-cn": "11 月 28 日真实运行采样统计图，非实机截图，也不是 GRIS 测量。",
          "en": "Chart from November 28 runtime samples, not a screenshot or a GRIS measurement."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "v038-motion.webp",
        "title": {
          "zh-cn": "后续 v038 · 统一构图试验",
          "en": "Later v038 · Unified composition trials"
        },
        "caption": {
          "zh-cn": "基于后续真实跨墙测试的数据图，非当日实现。",
          "en": "Chart from later actual wall-crossing tests, not original-day implementation."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "v038-jumps.webp",
        "title": {
          "zh-cn": "后续 v038 · 最终直接跟随",
          "en": "Later v038 · Final direct follow"
        },
        "caption": {
          "zh-cn": "最终阻尼下跳跃实测图，非当前版本重新验收。",
          "en": "Jump measurements at final damping, not fresh current-build acceptance."
        },
        "width": 1280,
        "height": 720
      }
    ]
  },

  {
    id: "camera-general-foundation-20260910",
    date: "2026-09-10",
    archive: {
      type: "retrospective",
      developmentStart: "2026-08-13",
      developmentEnd: "2026-09-10",
      archivedAt: "2026-12-03",
      relatedIds: ["gameplay-moving-platforms-20260908"],
      supersededBy: "v036"
    },
    title: text("横版相机如何在区域、关卡边界与平台间交接", "How the side-view camera hands off between zones, level bounds and platforms"),
    summary: text("从一个进区后几乎看不出偏移的问题出发，逐步分清局部构图、世界边界与普通跟随。最早可核实的 Zone 提交在 8 月 13 日，这段记录截止于 9 月 10 日的反滑修复。", "A zone whose offset barely showed led to three distinct responsibilities: local framing, level bounds and ordinary follow. The earliest verifiable zone commit is August 13. This archive ends with the September 10 reverse-slide fix."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("旧版 Offset Follow 把构图中心与激活中心的差值加到跟随目标。两框同心没有效果，调整触发范围却会改变镜头。我希望玩家从左走到右时仍能不断修正构图。只采样入区位置会丢失这种动态变化，全量补偿到构图中心则会把视图锁住。", "The old Offset Follow added the difference between composition and activation centers to the follow target. Concentric rectangles produced no effect, and editing the trigger also changed framing. I wanted composition to respond as the player moved from side to side. Sampling only at entry lost that response. Full correction to the center locked the view."),
      text("最终让激活框只负责仲裁。Fixed 锁定构图中心，Offset Follow 按轴补偿中央 50% 软区外的距离，力度 50%，限幅为构图半尺寸，区内以 0.35 秒平滑。区域切换使用单独的 Blend Seconds。角色保护检查完整碰撞体和实际镜头尺寸，可对两种模式做最小构图修正。初版留白 0.25，试跑发现屏边看不到脚下地形，遂提升到 1.0。", "The activation rectangle only selects the winning zone. Fixed uses the composition center. Offset Follow corrects half the excess beyond the central 50 percent on each axis, caps the correction at the rectangle's half-size, and smooths within the zone over 0.35 seconds. A separate blend handles zone changes. Player protection checks the full collider and effective lens, applying the smallest useful correction in either mode. The margin rose from 0.25 to 1.0 world unit after testing showed too little ground beneath the player."),
      text("四面空气墙、Cinemachine Confiner 和小地图/全地图共用一个关卡矩形。墙体向外延伸一单位，内部尺寸不缩小。官方关卡可编辑四边，Workshop 沿用画布宽高和向下扩展。镜头先保证世界边界，再尽力保住玩家留白。全局矩形独立于 Zone，也独立于后来出现的局部几何摄像机墙。", "Four solid walls, the Cinemachine Confiner and both map views share one level rectangle. Wall thickness extends one unit outward, leaving interior dimensions intact. Official levels author four edges, and Workshop derives them from the canvas, including downward expansion. World bounds take precedence if they conflict with player clearance. The level rectangle is separate from both zones and later local camera walls."),
      text("相机总控把三档尺寸、跟随、观察、Zone 引导写进共享配置，场景仍可独立覆盖。早期窗口在重绘时逐个载入场景，打开就会卡死。改成缓存加显式扫描，Apply 只检查所选场景；后续修复同一会话多次 Preview，参数保留英文名，中文说明放悬停，便于对照脚本。跳跃调参和相机在同一 Git 工程整合，之后再合并多人主线。", "A tuning console gathered three lens profiles, follow, look and zone guidance in one shared asset while preserving scene overrides. The early window loaded scenes on repaint and could freeze when opened. Cached results and an explicit scan fixed the discovery path, and Apply checks only selected targets. A later fix addressed repeated Preview in one session. English parameter names match the scripts, with Chinese tooltips. Camera and jump tuning were integrated in one Git project before the multiplayer merge."),
      text("换台中途离台、越阈值上跳提前落地都会打断原曲线。修复先求当帧目标，按原剩余时间重新接入脚底或承托平台。随后将阈值基准 H、普通镜头目标与实际落脚高度拆开。九月低台小于 2.5 不重置 H，2.5–8 用 1 秒安全过渡，空中越过 8 用 1.25 秒进入跟随。静态和移动平台采用同样的高度判定，移动平台自身的垂直位移可以带动镜头。", "Leaving a platform before its blend finished, or landing early after a high jump, could interrupt the original curve. The fix resolved the current target and used the remaining blend time to rejoin the feet or supporting platform. The September rules then separated threshold height H, ordinary camera target and actual contact height. A step below 2.5 kept H, a step from 2.5 to 8 used a one-second transition, and crossing 8 in the air entered follow over 1.25 seconds. Static and moving platforms used the same height rules, while a moving support could still carry the camera vertically."),
      text("最后一个冲突出现在安全范围内跳入 Offset Follow：普通 Y 按规则保持，而上升的脚底让引导偏移减小，合成目标于是下滑。引导改读已经解析的普通目标，保持与基础纵向动作一致。Fixed 和世界边界仍由既有管线处理。开发者此前实测认可三块结构；最后一次反滑修复以自动回归为证。", "The final conflict appeared when a safe-range jump entered Offset Follow. Ordinary Y correctly held still while the rising feet reduced the guide offset, pulling the combined target down. Guidance now reads the resolved follow target and stays consistent with the base vertical motion. Fixed and world bounds stayed on the established path. The developer had approved the three-part structure in play, and the final reverse-slide fix has automated regression evidence.")
    ],
    checks: [
      { title: text("历史提交", "Historical commits"), detail: text("7ab2312 的 Zone、8f5e6f3 的边界与总控、273f964 的延迟扫描、cc913de 与 248b03e 的接续、4bf4b24 的平台规则、f146f4d 的反滑修复。", "7ab2312 zones, 8f5e6f3 bounds and tuning, 273f964 deferred scans, cc913de and 248b03e blend handoffs, 4bf4b24 platform rules, and f146f4d reverse-slide fix.") },
      { title: text("2026 年 9 月 10 日自动验证", "September 10, 2026 automated checks"), detail: text("反滑专项 1/1，Director EditMode 23/23，摄像机 PlayMode 28/28，Runtime Contracts 通过。更早几轮仍有屏幕保护时序及移动平台用例失败。", "Reverse-slide regression 1/1, Director EditMode 23/23, camera PlayMode 28/28, and Runtime Contracts passed. Earlier runs still recorded view-protection timing and moving-platform failures.") }
    ],
    limitations: [
      text("早期原始聊天、精确起始时间及九月录屏未完整保存。该图来自 11 月 30 日的编辑器指南阶段，展示继承工具，无法作为九月实机结果。", "The earliest original conversation, exact start time and September recording are incomplete. The image is from the November 30 editor guide and shows inherited authoring tools at a later stage."),
      text("九月高度区间、时间及 Y 阻尼属于历史配置。11 月几何驱动过渡与直接跟随已替代这套纵向状态规则，当前运行状态不由历史通过率推断。", "The September heights, timings and Y damping are historical. November's geometry-driven transitions and direct follow superseded that vertical state model. The historical results do not establish current runtime status.")
    ],
    nextStep: text("沿 v036 查看后续几何驱动版本。维护场景时分别复核构图、世界边界和实际输出轨迹。", "Follow v036 for the later geometry-driven version. When maintaining a scene, check framing, world bounds and rendered motion separately."),
    comparison: [],
    gallery: [image("retrospective-camera-authoring.webp", "后续创作编辑器的区域布置", "Zone authoring in the later creator editor", "2026-11-30 指南阶段的 Unity 编辑器画面。固定构图与偏移跟随延续了八月入口，图中地平线与墙为后续功能。", "Unity creator capture from the November 30 guide stage. Fixed and offset tools descend from the August work. Horizons and camera walls were added later.", 1107, 623)]
  },
  {
    id: "gameplay-moving-platforms-20260908",
    date: "2026-09-08",
    archive: {
      type: "retrospective",
      developmentStart: "2026-09-06",
      developmentEnd: "2026-09-08",
      archivedAt: "2026-12-03",
      relatedIds: ["camera-general-foundation-20260910"]
    },
    title: text("官方关卡和创作模式共用移动平台", "One moving-platform system for official and creator levels"),
    summary: text("场景 002 的旧平台和创作模式原本分开运行。这轮把路径、速度和停留交给同一套运行时，并逐步理清实体碰撞、角色承载与相机换台各自解决的问题。", "Scene 002's older platforms and creator platforms ran on different components. This iteration unified paths, speed and waits, then clarified the roles of solid contact, player carry and camera transitions."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("官方旧脚本只读两个 Transform 和全局速度，Community 已经使用网格路径。迁移保留原点位与节奏，停用兼容脚本，统一为最多八点的往返路径。全程一套速度，每点可独立等待，也可一键设为相同停留时间。出现在起点不额外等待，真正抵达后才计时。", "The official legacy script read two Transforms and one speed, while Community already used grid waypoints. Migration retained the old pacing and waypoints, disabled the compatibility script and used a shared ping-pong path of up to eight points. Speed is global, waits can differ by point or share one value, and initial spawn does not incur a stop."),
      text("不同大小的平台直接在自身 Inspector 挂载和编辑，Collider 由对象自动识别。EmotionMask 菜单只做批量迁移和校验。创作模式同样提供逐点、统一等待，旧关卡缺等待数据时补零，保存和撤销走原来的属性命令。", "Different platform sizes are authored on their own objects, with the Inspector resolving the collider. The EmotionMask menu handles migration and checks. Creator levels also expose per-point and uniform waits, default older content to zero, and use the existing property and undo workflow."),
      text("测试中发现旧根触发器仍和实体共存，角色也一度不跟随平台。最终由 Terrain 层上的一个实体承担阻挡，顶部薄 RiderSensor 只登记乘客。Groundcheck 排除触发器，角色还可从接地实体解析有效运动源。Kinematic Rigidbody2D 统一用 MovePosition，平台先更新速度，由乘客读取。标签不承担速度传递。", "Testing exposed a leftover trigger alongside the solid collider and a regression where the character did not ride along. One Terrain collider handles solid contact. A thin child RiderSensor only registers riders. Ground queries exclude triggers, and the character can resolve motion from the solid support when needed. The kinematic Rigidbody2D moves via MovePosition and publishes velocity before the rider reads it. The tag carries no velocity."),
      text("站在移动台上与抓住升降台侧面是不同的接触条件。用户分别报告了侧边不随动、旧平台停转及水平落台的 Y 抽动。实体或传感器身份切换可以制造假高度，但角色随动修好仍不能保证镜头连续。后来相机独立处理低台锚点与实际平台位移，才保住小高度差时的稳定构图。", "Standing above a platform and clinging to the side of a lift are different contact cases. Playtesting separately reported missing side carry, legacy platforms stopping, and vertical camera jitter when landing on a horizontal platform. A collider identity swap can fake a height change, but correcting player carry alone does not ensure smooth framing. Separating the low-step camera anchor from support motion restored the intended behavior.")
    ],
    checks: [
      { title: text("可追溯版本与失败证据", "Versions and failure evidence"), detail: text("3a3d545 记录相机承载连续性，4bf4b24 收录统一平台。相机平台专项一轮 2/2，传感器切换中间快照也有 0/1，后续完整摄像机专项 27/27。", "3a3d545 records camera continuity on moving support. 4bf4b24 contains the shared platform system. One camera-platform run passed 2/2, a sensor-swap snapshot failed 0/1, and the later full camera group passed 27/27.") }
    ],
    limitations: [
      text("原始录屏未恢复。后续指南画面能证明创作工具的路径与控件，无法证明九月侧边随动。当前场景的完整承载组合仍待复测。", "The original recording could not be recovered. The later editor guide shows the path and controls, but cannot establish September side carry. Full support coverage in the current scenes remains unverified.")
    ],
    nextStep: text("继续维护时分别复验水平与竖直路径、顶部与侧边承载、过渡中的接触丢失。镜头演进见关联相机档案。", "Check horizontal and vertical paths, top and side carry, and interruptions in contact separately. The related camera archive tracks the framing changes."),
    comparison: [],
    gallery: [image("retrospective-platform-authoring.webp", "后续创作编辑器的三点路径", "Three waypoints in the later creator editor", "2026-11-30 指南阶段的实际编辑器画面。选中的三点路径和统一停留控件用于说明后续作者入口。", "Actual creator capture from the November 30 guide stage. The selected three-point path and uniform wait control show the later authoring workflow.", 1107, 623)]
  },
  {
    "id": "gameplay-multiplayer-handoff-20260909",
    "date": "2026-09-09",
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-09-08",
      "developmentEnd": "2026-09-09",
      "archivedAt": "2026-12-03",
      "relatedIds": [
        "gameplay-local-race-20260815",
        "emotion-vfx-victory-local-race-20260815",
        "gameplay-multiplayer-flow-20260913"
      ]
    },
    "designOnly": true,
    "title": {
      "zh-cn": "从同屏回到主线：联机大厅与地图二创交接",
      "en": "From split-screen back to main: lobby and map remix handoff"
    },
    "summary": {
      "zh-cn": "九月初选择性迁移两项本地双人修复，并清点后续在线竞赛、内容校验与派生地图所需的合同。",
      "en": "A selective integration of two split-screen fixes, followed by an inventory of contracts for online racing, content verification and map remixing."
    },
    "technicalStatus": "pending",
    "artStatus": "pending",
    "changes": [
      {
        "zh-cn": "主线已有同屏基础，因此只带回平台真实权限与胜利扩散隔离。9月8日 c21c122 吸收早期同屏，9月9日 0701d0e 落下两项余差。在线、编辑器及输入增量另走各自合流。",
        "en": "Main already had split-screen fundamentals. The transfer isolated platform access and the independent victory wave. The September 8 merge c21c122 absorbed the earlier work, and 0701d0e added the remaining fixes on September 9. Online, editor and input changes followed separate integration paths."
      },
      {
        "zh-cn": "大厅预研把发现与传输解耦，LAN 和 Steam 各有自己的房间池；Fake 先验证生命周期。房间最多容纳8名成员，可进竞赛2–4人，内容准备和玩家 Ready 分开。Shared World、Classic 和 Free Emotion 分别对应全共享、阶段解锁和独立情绪。",
        "en": "Discovery and transport were separate, with separate LAN and Steam pools and a Fake backend to validate lifecycle. Up to eight members could occupy a lobby, with two to four runners starting a race. Content readiness was distinct from player Ready. Shared World, Classic and Free Emotion respectively shared emotions, unlocked independent switching at a phase, or started independently."
      },
      {
        "zh-cn": "同标题不能证明地图一致。官方关卡用稳定 ID 和游戏版本；自定义关卡用内容身份、哈希、大小和安全修订。传输先验包再提交，取消或不一致则放弃临时内容。房主确认关键赛事实况，可靠有序控制与高频输入/快照走不同通道。",
        "en": "Matching titles did not establish map identity. Official levels used stable IDs and game versions; community levels used content identity, hash, size and safety revision. Downloads were checked before committing, with temporary data discarded on cancellation or mismatch. A host adjudicated race events, with reliable control separated from high-frequency input and snapshots."
      },
      {
        "zh-cn": "二创候选将原始来源与直接父地图分开，保留可追溯版本快照。新派生图从独立 UUID、存档和版本起步，不沿用父图的发布标识和派生许可。导入为新图则新建谱系。创作中心按稳定身份合并草稿、工坊、订阅与收藏，不按同名归并。",
        "en": "The remix proposal distinguished the original map from its immediate parent with versioned source snapshots. Derivatives began with a new UUID, save identity and version, without inheriting the parent's publication ID or remix permission. Copy-as-new created a new lineage. The library merged drafts, Workshop items, subscriptions and favourites by stable identity rather than name."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "源码与 Git 交接",
          "en": "Source and Git handoff"
        },
        "detail": {
          "zh-cn": "本地两项变更可追到独立提交。联机及创作部分当时是有原型代码的只读交接，9月10日后续合流属于另一个阶段。",
          "en": "The two local fixes map to a scoped commit. Online play and creation were a read-only handoff of prototype code; integration from September 10 belongs to the next stage."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "本档依据压缩会话和 Git 保存设计决策，没有匹配这次只读交接的联机实机图。真实双端 Steam/LAN 与旧包兼容没有在本次交接验收。",
        "en": "This archive uses retained conversation fragments and Git. The read-only handoff produced no matching runtime images. Real two-client Steam/LAN play and legacy-package compatibility were not accepted in this handoff."
      }
    ],
    "nextStep": {
      "zh-cn": "参见九月后续多人流程记录，按合同、内容、传输、竞赛、创作分别核对实际落地。",
      "en": "See the later September archive for what shipped in the lobby flow. Verify contracts, content, transport, racing and creation independently."
    },
    "comparison": [],
    "gallery": []
  },
  {
  "id": "hd-2d-cinematics-scene-transitions-20260811",
  "date": "2026-08-11",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-08-02",
    "developmentEnd": "2026-08-11",
    "archivedAt": "2026-12-03",
    "relatedIds": [
      "hd-2d-cinematics-entry-20261201"
    ]
  },
  "title": {
    "zh-cn": "从黑色方块到情绪残影：六种场景过渡的视觉语言",
    "en": "From black tiles to emotional echoes: a visual language for six scene transitions"
  },
  "summary": {
    "zh-cn": "历史补录｜以 8 月 2–11 日工程证据为时间范围，记录快速加载遮罩、成功五角星、三色创作波浪及下一关组合过渡的形成。成功返回曾获明确认可；创作波残影及下一关组合仍待独立实机验收。",
    "en": "Retrospective | Engineering evidence from August 2–11 traces the loading mask, success star, three-colour creation waves and combined next-level transition. The success return received explicit approval; the final creation echoes and next-level sequence still await separate runtime acceptance."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "起点｜快速加载关卡需要许多黑方块从零长大，沿对角线错开而不是同时出现。初议20×12或24×14网格、约0.5秒覆盖；实际实现更快，以18列、按宽高比求行、对角距离叠加正弦及确定性抖动构成波浪。0.28秒覆盖、0.24秒同向揭开，1.04倍重叠防缝；未完成退出反向且0.24/0.20秒，保持中性。",
      "en": "Starting point | Fast level loading needed black squares growing from zero in a staggered diagonal wave. Early proposals used 20×12 or 24×14 grids and roughly half a second to cover. The implementation instead uses 18 columns, aspect-derived rows, diagonal distance, sine modulation and deterministic jitter: 0.28 s cover, 0.24 s same-direction reveal and 1.04× overlap. Incomplete exits reverse the wave at 0.24/0.20 s without celebration."
    },
    {
      "zh-cn": "成功语义｜返回菜单时以大星带小星扩散表达完成。四角星方案被用户纠正为五角星；初版黑色主体与彩色小星不协调，改用快乐黄主星，深色辅助遮罩只负责补齐屏幕并在末段接管。用户明确评价成功返回动画非常好。保留星形开口揭开菜单，未完成退出不用星星。",
      "en": "Success semantics | A large star and smaller expanding stars communicate completion. The developer corrected the proposed four-point shape to a five-point star. A black main star clashed with colourful satellites, so the revision uses joy-yellow and a dark backing that completes coverage and takes over near the end. The developer explicitly approved this return animation. A star-shaped aperture reveals the menu; incomplete exits use no celebration."
    },
    {
      "zh-cn": "成功实现｜源码默认主星 RGB(244,196,58)，底色(5,7,11)，14颗小星、3圈、16°旋转、1.08回弹；0.65秒覆盖、0.10秒停留、0.55秒揭开。程序化UI网格绘制，不要求每颗星使用独立Prefab。",
      "en": "Success implementation | Source defaults use RGB(244,196,58) for the main star and (5,7,11) for the backing, 14 satellites in three rings, 16° rotation and 1.08 overshoot; 0.65 s cover, 0.10 s hold and 0.55 s reveal. Procedural UI geometry avoids requiring a separate prefab per star."
    },
    {
      "zh-cn": "创作入口与出口｜左向右打开画布，右向左收回；固定沿用平静蓝方块、快乐黄五角星、愤怒红圆形。蓝平稳、黄弹跳旋转、红加速追赶，不以尖角替换红圆。创作星保持中小尺寸，与成功唯一大星区分。保存退出候选为规则排列和轻微确认亮起，未保存更快。",
      "en": "Creation entrance and exit | Left-to-right opens the canvas; right-to-left retracts it. Established identities remain calm-blue squares, joy-yellow five-point stars and anger-red circles. Blue is steady, yellow bounces and rotates, red accelerates and catches up without changing into a pointed shape. Creation uses only small or medium stars. Saved exits propose alignment and a subtle confirmation highlight; unsaved exits are quicker."
    },
    {
      "zh-cn": "失败与修正｜稀疏图形不能遮挡场景，故改为只在波浪最前端显示图形，后方连接连续不透明同色拖尾。三层全高交错又导致用户看到全屏红色，否决此前拒绝三色带的方案，固定上蓝、中黄、下红各约1/3，保留横向推进的错位起伏。失败版本未恢复，具体渲染层级原因尚未证实。",
      "en": "Failures and corrections | Sparse shapes could not mask the scene, so symbols became the leading edge of continuous opaque same-colour trails. Full-height overlapping layers then appeared entirely red in the developer's review. This overturned the earlier rejection of three bands: blue above, yellow in the middle, red below, roughly thirds, with staggered moving fronts. The failed version was not recovered, so the precise rendering-order cause remains unverified."
    },
    {
      "zh-cn": "残影｜用户要求保留移动前沿的历史帧、逐层变淡，形成渐变影像而不显平涂。实际 AddEchoes 重算较早进度及偏移，而不是保存截图或精确历史帧；蓝/黄/红默认4/3/3层、0.06秒采样、最大宽0.12，HSV明度增加0.08–0.18、alpha 0.75→0.35。残影下方保留不透明底色。三分区是固定比例，动态横向交界和可调区域比例只是提案。",
      "en": "Echoes | The developer requested progressively lighter previous poses to break flat colour. AddEchoes reconstructs earlier progress plus offsets rather than storing screenshots or exact historical frames. Defaults are 4/3/3 echoes, 0.06 s sampling, maximum width 0.12, HSV value increase 0.08–0.18 and alpha 0.75→0.35. Opaque underlay remains beneath echoes. Bands are fixed thirds; animated horizontal seams and adjustable band ratios were proposals."
    },
    {
      "zh-cn": "连续波实现｜SceneTransitionEmotionGraphic 使用 VertexHelper 依次绘制拖尾、残影、主图形、深色覆盖。每条拖尾36段四边形，振幅0.045/0.075/0.065、速度1/1.03/1.10、归一化延迟0.065；进入0.75/0.65秒，未保存退出0.65/0.55秒，深色接管从0.76进度开始。",
      "en": "Continuous waves | SceneTransitionEmotionGraphic uses VertexHelper to draw trails, echoes, fronts and a dark overlay in sequence. Each trail uses 36 quad segments; amplitudes are 0.045/0.075/0.065, speeds 1/1.03/1.10 and normalized delay 0.065. Entry is 0.75/0.65 s, unsaved exit 0.65/0.55 s, and dark takeover starts at progress 0.76."
    },
    {
      "zh-cn": "组合下一关｜玩家认可成功覆盖与普通入关揭开的组合：大星→深色加载→黑方块揭开。SceneTransitionType.CompleteAndEnterNextLevel 已存在，Service 在覆盖选星、揭开选网格，保持统一底色并刷新几何后揭开；0.10秒停留、0.02秒衔接。没有重新播放方块覆盖。",
      "en": "Next-level combination | The developer agreed to combine success cover with ordinary level-entry reveal: large star, dark loading, then black tiles. CompleteAndEnterNextLevel exists; the service selects the star for cover and grid for reveal, retaining a shared dark colour and refreshing geometry before reveal, with a 0.10 s hold and 0.02 s lead-in. There is no second grid cover."
    },
    {
      "zh-cn": "架构｜实际为持久化 SceneTransitionService、GridGraphic、StarGraphic、EmotionGraphic 与 VisualSettings，统一协程、非缩放时间、输入上下文、Canvas排序保护、异步激活和清理。不是早期提示词中的独立 TransitionManager 或每图形对象池。后续世界公共岛与创作入口继续复用服务。",
      "en": "Architecture | The implementation uses a persistent SceneTransitionService with grid, star and emotion graphics plus visual settings. A shared coroutine handles unscaled time, input context, canvas sorting, asynchronous activation and cleanup. This differs from the proposed independent manager and per-shape pools. Later public-island and creation routes reuse the service."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "历史代码证据",
        "en": "Historical source evidence"
      },
      "detail": {
        "zh-cn": "8月2日交接记录、8月5日 32f5ca8、8月11日 a4e0c37（已包含六种类型及残影）；8月14日 8206e37、9月9日 0701d0e、11月10日 e15b645 为后续修改。当前源码仍存在组合过渡、分区与残影。",
        "en": "August 2 handoff, August 5 commit 32f5ca8, and August 11 a4e0c37 (all six types and echoes already present); later changes include 8206e37 on August 14, 0701d0e on September 9 and e15b645 on November 10. Current source still includes the combination, bands and echoes."
      }
    },
    {
      "title": {
        "zh-cn": "历史测试",
        "en": "Historical tests"
      },
      "detail": {
        "zh-cn": "8月6日网格 EditMode 1/1、PlayMode 2/2，暂停过渡初次及复跑2/3，最终3/3；ReleasePolish EditMode 58/58。9月12日菜单入口最终3/3。均为历史结果，不是六类最终动画的全量验收。",
        "en": "August 6 grid EditMode 1/1 and PlayMode 2/2; pause-transition initial and repeat runs 2/3, final 3/3; ReleasePolish EditMode 58/58. September 12 menu-entry final 3/3. These are historical results, not comprehensive acceptance of all six final effects."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "聊天逐轮时间戳缺失，8月2–11日是可验证工程窗口，不是精确对话日期。未找到对应历史实机图像，不使用其他情绪演出截图代替。",
      "en": "Individual chat timestamps are unavailable; August 2–11 is a verifiable engineering window rather than exact conversation dates. Matching historical runtime imagery was not located; unrelated emotion effects are not substituted."
    },
    {
      "zh-cn": "成功返回有用户认可，但创作残影、保存差异、组合下一关及当前路由未获独立实机验收。本次未重新运行Unity，也不修改冻结规范。",
      "en": "Success return received user approval, but creation echoes, save distinctions, combined next-level loading and current routing lack separate runtime acceptance. Unity was not rerun for this archive, and frozen specifications remain unchanged."
    }
  ],
  "nextStep": {
    "zh-cn": "保留已认可成功星形；后续在实际运行中检查三色覆盖、残影与揭开方向、不同宽高比、暂停/Reduced Motion、下一关遮罩接力与最后一关边界。",
    "en": "Retain the accepted success star; verify three-band coverage, echoes and reveal direction, aspect ratios, pause/Reduced Motion, next-level mask handoff and final-level edge cases in runtime."
  },
  "comparison": [],
  "gallery": []
},
{
  "id": "gameplay-overworld-colour-acquisition-20260914",
  "chapter": "adventure-design",
  "date": "2026-09-14",
  "designOnly": true,
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-09-14T17:37:00+08:00",
    "developmentEnd": "2026-09-14",
    "archivedAt": "2026-12-03",
    "relatedIds": [
      "gameplay-prologue-entry-20260820",
      "hd-2d-cinematics-overworld-reveal-20260914",
      "gameplay-foundation-20260919",
      "v072-adventure-design"
    ]
  },
  "title": {
    "zh-cn": "从空间选关到三情绪着色成长",
    "en": "From spatial level entrances to three-emotion colour acquisition"
  },
  "summary": {
    "zh-cn": "历史补录｜9 月 14 日从自由移动的三维世界地图出发，重新构思白房教学、三域情绪取得和后续章节的成长逻辑。",
    "en": "Retrospective | On September 14, a freely navigable 3D overworld led to a reconsideration of white-room tutorials, acquiring emotions in three domains, and progression into later chapters."
  },
  "changes": [
    {
      "zh-cn": "原始构想｜参考《胡闹厨房》《茶杯头》的关卡外地图，点击开始游戏进入可自由移动的3D空间，到真实地点进入关卡或决斗场。统一空间承接逐渐增多的剧情、多人及创作功能，二维平台玩法仍是主体。助手建议地图负责地点、现有UI负责匹配、房间、筛选等具体业务；不撤销八月已明确的直接入口与不强制跑图原则。",
      "en": "Original premise | Inspired by the overworlds in Overcooked and Cuphead, Start Game would enter a freely navigable 3D space where locations lead to levels or arenas. A shared space could organize campaign, multiplayer and creation while the 2D platformer remains central. The proposed division assigns destinations to the map and matching, rooms and filters to existing interfaces; it does not revoke August's direct-access or optional-traversal decisions."
    },
    {
      "zh-cn": "空间组织候选｜白房为中性起点，蓝色海岸/灯塔、黄色风车/浮空建筑、红色岩壁/废墟作为地标。多人和创作建筑调用原有UI，排行榜、挑战等可扩展。助手估算环游30–60秒、中心到主要地点10–20秒、3–5个交互入口，借地标和远景营造规模；断桥、船、新道路只是扩展例子，未获逐项确认。",
      "en": "Spatial proposals | A neutral white house, blue coast and lighthouse, yellow windmills and floating structures, and red cliffs and ruins could anchor destinations. Multiplayer and creation buildings would call existing UI, with challenges and leaderboards as possible extensions. Suggested estimates were 30–60 seconds for a loop, 10–20 seconds to major locations, and 3–5 entrances. Bridges, boats and roads were illustrative expansions, not approved specifications."
    },
    {
      "zh-cn": "关键纠正｜用户确认半固定俯视与出门拉远后，进一步指出白房不能直接授予全部能力：仅演示三种情绪，进入对应区域使用并收集单个情绪，集齐三种才进入新章节。由此撤回白房一次取得全部能力的前提，把教程、成长、关卡组织和世界进度统一为染色过程。",
      "en": "Key correction | After confirming the semi-fixed overhead view and the reveal outside the house, the developer clarified that the white room should only demonstrate three emotions. Players use and collect individual emotions in their corresponding regions, then advance to a new chapter after collecting all three. This replaces the premise of granting every ability in the white room and connects teaching, growth, level organization and world progression through colouring."
    },
    {
      "zh-cn": "教学候选｜助手提出临时借用能力、离开白房后收回；区域前段基础移动，中段取得情绪，后段专项使用，永久收集后才出现持久进度变化。三域之后再逐步挑战多情绪组合。临时面具、获得时点、永久存档字段、面具数量及关卡后半段结构均未确定。",
      "en": "Teaching proposal | Temporary access in the white room could be withdrawn on departure; a region could introduce basic movement, acquisition, then focused practice, with lasting progress after collection. Later challenges could combine multiple emotions. Temporary masks, exact acquisition timing, persistent save fields, mask count and level structure were not decided."
    },
    {
      "zh-cn": "顺序比较｜固定平静→快乐→愤怒易于控制教学复杂度；三域任意顺序增加自主性，但每域须允许首次进入；首域固定、后二域自由是助手提出的折中，蓝域先行未确认。若允许自由顺序，不能假定玩家拥有某个未收集情绪。",
      "en": "Order comparison | Calm → Joy → Anger simplifies teaching progression; free ordering gives agency but every region must support first entry. A fixed first region followed by two optional regions was an assistant compromise, with Blue first unconfirmed. Free ordering cannot assume an uncollected emotion."
    },
    {
      "zh-cn": "主题延伸｜着色、混色是助手概括的候选阶段：认识、获得、使用、组合、熟练。白色可从空白转为容纳颜色；未来增加复杂情绪仅为扩展建议，未批准新增类型或正式章节命名。具体视觉揭示另见同期HD-2D记录。",
      "en": "Thematic extension | Colouring and mixing were suggested phase concepts: recognition, acquisition, use, combination and mastery. White could shift in meaning from blankness to containing colours. Additional emotions were speculative, not approved types or chapter names. The parallel HD-2D record covers the visual reveal."
    },
    {
      "zh-cn": "后续演进｜10月建立真实地图原型，11月29日公共岛复用CreatorHub与MultiplayerHub。11月30日至12月3日转向域内连续探索、营地/检查点、已有档直达恢复及区域营地竞速，独立关卡成为挑战基础；正式面罩开场暂缓、三域顺序仍未确定。逐关回图及决斗场是历史候选，不能覆盖新方向。",
      "en": "Later evolution | October established a real world-map prototype; on November 29 the public island reused CreatorHub and MultiplayerHub. November 30–December 3 discussions shifted toward connected regional exploration, camps and checkpoints, direct save restoration and camp-to-camp racing, with standalone levels serving as a challenge foundation. The formal mask opening was deferred and region order remained unsettled. Mandatory returns and arenas are historical candidates, not current rules."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "后续工程对照",
        "en": "Later engineering context"
      },
      "detail": {
        "zh-cn": "10月文档提交1835014、11月WIP提交75d3d02记录后续实际基础；现有WorldMapController、WorldChapterDefinition、WorldPublicIsland、WorldSaveService及WorldMapPlayModeTests可定位相关职责，未验证本轮情绪取得实现。",
        "en": "October documentation commit 1835014 and November WIP commit 75d3d02 record later foundations. WorldMapController, WorldChapterDefinition, WorldPublicIsland, WorldSaveService and WorldMapPlayModeTests identify related responsibilities, not a verified implementation of September's acquisition design."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "本会话仅为设计讨论，无可归属代码、Shader、实机截图、测试或实现提交。9月13–16日可见Git提交属于浏览器/多人精修。相关后续实机图见同期HD-2D记录，不能证明本轮设计。",
      "en": "This was design discussion only, without attributable code, shaders, runtime captures, tests or implementation commits. Visible September 13–16 commits concern browser and multiplayer refinements. Later runtime images in the companion HD-2D record do not prove this design."
    },
    {
      "zh-cn": "起始时间依据对话最初可见时间约17:37（UTC+8）；当日后续轮次精确时间未保留。历史补录不改变现行或冻结规则。",
      "en": "The first visible conversation timestamp is approximately 17:37 (UTC+8); exact times of subsequent exchanges that day are unavailable. This archive changes no current or frozen rules."
    }
  ],
  "nextStep": {
    "zh-cn": "继续原型前核对最新剧情、能力、存档和连续探索方向，再验证临时演示、持久取得、不同进入顺序、集齐门槛与长期进度的一致性。",
    "en": "Before prototyping, reconcile the current narrative, abilities, save and exploration directions, then validate temporary demonstrations, persistent acquisition, region order, collection gates and lasting progress."
  },
  "gallery": [],
  "technicalStatus": "pending",
  "artStatus": "pending",
  "comparison": []
},
{
  "id": "hd-2d-cinematics-overworld-reveal-20260914",
  "date": "2026-09-14",
  "designOnly": true,
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-09-14T17:37:00+08:00",
    "developmentEnd": "2026-09-14",
    "archivedAt": "2026-12-03",
    "relatedIds": [
      "gameplay-overworld-colour-acquisition-20260914",
      "gameplay-prologue-entry-20260820",
      "worldmap-v007-focus-retrospective",
      "hd-2d-cinematics-entry-20261201",
      "worldmap-v066-unity"
    ]
  },
  "title": {
    "zh-cn": "白房出门：半固定俯视与三域揭示",
    "en": "Leaving the white house: semi-fixed framing and a three-domain reveal"
  },
  "summary": {
    "zh-cn": "历史补录｜9月14日明确大地图采用类似《饥荒》的半固定俯视，从白房出门逐渐拉远展示世界，并讨论情绪成长如何成为世界视觉进度。",
    "en": "Retrospective | On September 14 the developer confirmed a semi-fixed overhead viewpoint inspired by Don't Starve, a gradual reveal outside the white house, and discussed how emotional growth might shape world progression visually."
  },
  "changes": [
    {
      "zh-cn": "视角选择｜用户参考《胡闹厨房》《茶杯头》的自由移动地图，确认类似《饥荒》的半固定俯视，以及从白房出门时视野逐渐拉远。助手建议3D舞台布景式建模与固定/半固定镜头，以限制自由第三人称的背面资产、碰撞及动画成本，并衔接二维本体。未确定正交/透视、FOV、角度与轨道。",
      "en": "Viewpoint | Inspired by Overcooked and Cuphead's navigable maps, the developer confirmed semi-fixed overhead framing reminiscent of Don't Starve and a gradual pullback when leaving the white house. Stage-like 3D scenery and constrained cameras were suggested to limit unseen assets, camera collision and animation costs while preserving continuity with 2D gameplay. Projection, FOV, angle and path remained unspecified."
    },
    {
      "zh-cn": "空间气质候选｜白色起点与三域地标；蓝为低势水岸、灯塔和长桥，黄为草坡、风车和浮空建筑，红为崖壁、断桥和废墟。空间轮廓和起伏表达情绪差异，低/中低模、手绘色块、剪纸和晕染为当时建议，不能倒写为后来严格的切削地貌规范。",
      "en": "Spatial proposals | A white origin and three distinct landmarks: low blue shores, lighthouse and bridges; yellow slopes, windmills and floating structures; red cliffs, broken bridges and ruins. Silhouette and relief communicate emotional differences. Low-to-mid-poly scenery, painted colour blocks, paper-cut forms and washes were suggestions, not the later strict planar-landform specification."
    },
    {
      "zh-cn": "镜头信息顺序｜助手建议先见门槛小路，再见房屋周围、分叉、远处地标，最后停在可游玩俯视构图。上升、后移及拉远可形成连续镜头，避免过场结束后突切；旁白、文字、音乐及具体时长未定。用户确认的是出门拉远和半固定视角。",
      "en": "Reveal order | The suggested sequence exposes the threshold and path, the house surroundings, branching routes, distant landmarks, and finally the playable overhead composition. Rising and pulling back could form a continuous transition rather than cutting after a cinematic. Narration, text, music and duration were not fixed; the confirmed points were the outward reveal and semi-fixed view."
    },
    {
      "zh-cn": "染色候选｜用户明确白房只演示、三域收集单情绪、集齐后进入新章。助手进一步建议初见灰白世界与淡色征兆，逐次取得后持久着色，最后第二次拉远呈现完整三色。白房仍可白色；两次镜头、初始色值、传播算法与状态变化时序均未确认。此为世界进度表现，不是关卡情绪切换或结算VFX。",
      "en": "Colouring proposal | The developer specified demonstrations only in the white room, acquisition of individual emotions in each domain, and a new chapter after collecting all three. Suggested visual treatments included a nearly colourless first view, faint hints, lasting regional colour as progress advances, and a second pullback after all three. The second reveal, exact colours, propagation algorithm and timing were not approved. This concerns world progression, not level-switching or victory VFX."
    },
    {
      "zh-cn": "后续对照｜10月营地固定2.5D、崖尖眺望和分域聚焦逐步实现；11月V066接入真实三域地貌并保留既有导航。12月1日进一步提出主菜单、存档选择、角色及真实三维世界的一镜到底与进度渐显；已有档直达恢复优先，白房出门不作为每次开局的强制规则。",
      "en": "Later context | October developed a fixed 2.5D camp, cliff overlook and regional focus. November's V066 integrated real domain geometry while retaining navigation. December 1 proposed a continuous shot through the real 3D title backdrop, saves and character, with progressive world-state reveals. Existing saves should restore directly; leaving the white house is not a mandatory opening every time."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "后续工程证据",
        "en": "Later engineering evidence"
      },
      "detail": {
        "zh-cn": "11月30日V066接入记录包含18节点承托检查及三项专项PlayMode通过；WorldMapCameraRig、WorldMapController及WorldMap场景是现有定位路径。这些结果只验证后续地图基础，不验证9月白房镜头或染色。",
        "en": "The November 30 V066 integration recorded support checks for 18 nodes and three targeted PlayMode passes. WorldMapCameraRig, WorldMapController and the WorldMap scene identify later implementation areas. These results cover later map foundations, not the September white-house shot or colouring."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "本会话无代码、Shader、具体相机参数、模型版本或实机验收。一次图像生成调用痕迹没有可核实输出，不作为证据。以下配图是11月29日后续真实Unity灰模，不是9月实机。",
      "en": "No code, shaders, camera settings, model revision or runtime acceptance belongs to this conversation. An image-generation call has no verifiable output and is not evidence. The image below is an actual later Unity blockout from November 29, not September footage."
    },
    {
      "zh-cn": "实际讨论起始约17:37（UTC+8），同日后续轮次精确时间缺失。当前开场方案及完整进度渐显仍需验证；不覆盖后续规范。",
      "en": "Discussion began around 17:37 (UTC+8), with later exact times unavailable. The current opening and full progression reveal still require validation; this archive does not override later specifications."
    }
  ],
  "nextStep": {
    "zh-cn": "继续前先核对最新开场与存档规则，区分首次游玩、已有档恢复和区域转场，再实测取景、输入交接、加载、遮挡及进度渐显。",
    "en": "Before continuing, reconcile opening and save rules, separate first play from restoration and regional transitions, then test framing, input handoff, loading, occlusion and progression reveals."
  },
  "gallery": [
    {
      "file": "v040-overview.webp",
      "title": {
        "zh-cn": "后续工程对照 · v040三域与公共岛",
        "en": "Later engineering context · v040 domains and public island"
      },
      "caption": {
        "zh-cn": "2026-11-29真实Unity灰模总览；非9月白房演出、染色实机或最终美术验收。",
        "en": "Actual Unity blockout overview, November 29, 2026; not a September white-house cinematic, colouring implementation or final art acceptance."
      },
      "width": 890,
      "height": 500
    }
  ],
  "technicalStatus": "pending",
  "artStatus": "pending",
  "comparison": []
},
  {
    "id": "gameplay-local-race-20260815",
    "date": "2026-08-15",
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-08-11",
      "developmentEnd": "2026-08-15",
      "archivedAt": "2026-12-03",
      "relatedIds": [
        "ui-general-local-race-20260815",
        "emotion-vfx-victory-local-race-20260815",
        "gameplay-multiplayer-handoff-20260909",
        "gameplay-multiplayer-flow-20260913"
      ]
    },
    "technicalStatus": "pending",
    "artStatus": "pending",
    "title": {
      "zh-cn": "本地双人竞速：同一关卡，两套情绪权限",
      "en": "Local split-screen racing: one course, two sets of emotion permissions"
    },
    "summary": {
      "zh-cn": "从本地竞速 V1 到真正可穿过的情绪平台。记录互穿、冲刺命中、复活和地形查询如何收敛到可维护的边界。",
      "en": "From the first local race to platforms that happy and angry players could actually pass through. How collision, dash hits, respawn and terrain queries settled into one compatible design."
    },
    "changes": [
      {
        "zh-cn": "这项研究源自 Emotion Mask。先读取已有单人和平台服务契约，再测试同屏竞速。目标是沿用同一张横版关卡、检查点和地形，让每人有自己的操作、碎片和视野。经典原型三秒发车，开始共用情绪，首次到第三检查点或满90秒进入独立切换。个人地图只冻结开图者，共享暂停才冻结比赛。",
        "en": "This research began in Emotion Mask with a review of its existing solo and platform-service contracts. The prototype ran two players through one side-scrolling course with shared terrain and checkpoints and separate controls, shards and views. A three-second countdown led into shared emotion; the first player to the third checkpoint, or a 90-second timeout, unlocked independent switching. A personal map stopped its owner; shared pause stopped the race."
      },
      {
        "zh-cn": "普通移动不能推挤或伤害同伴。逐对忽略身体 Collider 曾因切换形态重开组件而恢复碰撞；项目改用身体层禁止同层碰撞，让独立攻击 Trigger 只在愤怒冲刺窗口命中，一次冲刺每目标一次，并保留同帧互杀。用户确认互撞消失。",
        "en": "Ordinary movement should neither push nor hurt the other runner. Pairwise body ignores could be lost when emotion changes re-enabled components. A collision layer disabled body-to-body contact, while a separate trigger handled anger-dash hits once per target per dash, including simultaneous knockouts. Hands-on feedback confirmed body collisions were gone."
      },
      {
        "zh-cn": "复活一度落入地面，曾提议在检查点左右各8单位以0.5步长查找支撑。这个通用选点偏离原关卡的复活契约，用户要求撤回，并以稳定的单人行为作参照。最终调用每席自己的 GetRespawn，在已有的向下地面探测、身体底部偏移和 PlayerCollisionGuard 上恢复，地图传送保留其单独事务。后续体验确认复活位置已修好。",
        "en": "Respawns could land inside terrain. An abandoned search proposed scanning eight units each side of a checkpoint in half-unit steps. It changed where the course was designed to respawn players, so the design returned to the proven solo chain: the seat's own GetRespawn, downward ground probe, collider-bottom offset and PlayerCollisionGuard. Map travel kept its separate transaction. Later hands-on feedback confirmed the position fix."
      },
      {
        "zh-cn": "平台先遇到只隐藏图像仍可踩踏的问题。曾考虑完整复制两套运动平台，最后保留一套刚体、运动路径和骑乘逻辑，两个相机只看各自的渲染副本。任一人 Calm 时物理平台可运行。非 Calm 席位要忽略其全部固体和骑乘传感器，并立即释放当前平台引用。",
        "en": "Hiding the platform sprite still let the other player stand on it. Two full physics copies were considered; the design settled on one rigidbody, movement path and rider chain, with renderer-only copies for the two cameras. The platform runs while either seat is Calm. A non-Calm seat ignores every solid collider and rider sensor, and loses its rider reference immediately."
      },
      {
        "zh-cn": "最隐蔽的回归是玩家能站住却不能跟随。刚体碰撞 Pair 已忽略，地面/墙面探测和安全纠偏却仍把平台当作 Terrain。统一按席位过滤三条路径后，射线会越过无效平台选后方真实地面，纠偏也不再把角色抬回顶面。这比单纯增加一个忽略 Collider 更关键。",
        "en": "The subtle regression was standing still on an invisible platform without inheriting its motion. Physics pairs were already ignored, but ground/wall queries and anti-penetration correction still treated the platform as terrain. Applying the seat rule to all three paths let casts find real terrain beyond it and stopped correction from pushing the player back onto its top."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "历史证据",
          "en": "Historical evidence"
        },
        "detail": {
          "zh-cn": "8月15日 Windows Development 实机采样。以下同一轮测试连续记录非 Calm 席位接近、重叠和穿过平台，中央播报遮挡部分位置，完整几何判定另由运行测试负责。",
          "en": "15 August Windows development captures show a non-Calm seat approaching, overlapping and crossing the platform. The phase announcement obscures part of the overlap frame; runtime tests also checked the collider bounds."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "公布的是本地测试，不代表在线协议或 Xbox/DS5 硬件验证。早期逐轮日期及部分原始证据已缺失。",
        "en": "This is local testing. It does not cover live networking or physical Xbox/DS5 hardware. Some early iteration dates and original evidence are unavailable."
      }
    ],
    "nextStep": {
      "zh-cn": "九月另行发展大厅、内容选择与联网。回归历史平台能力时，应同时检查画面、站立、骑乘和查询隔离。",
      "en": "September work added lobbies, content selection and networking separately. Regression checks for platform access should cover visibility, support, riding and terrain queries together."
    },
    "comparison": [
      {
        "file": "aug15-race-platform-entry.webp",
        "title": {
          "zh-cn": "接近平台",
          "en": "Approaching the platform"
        },
        "caption": {
          "zh-cn": "2026-08-15 历史 Unity Development QA · 非 Calm P2 的穿透测试入口。",
          "en": "15 August 2026 historical Unity development QA · Entry frame of the non-Calm P2 pass-through test."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "aug15-race-platform-overlap.webp",
        "title": {
          "zh-cn": "穿入高度范围",
          "en": "Overlapping the platform height"
        },
        "caption": {
          "zh-cn": "2026-08-15 历史 Unity Development QA · 同一测试序列，中央信息遮挡部分画面。",
          "en": "15 August 2026 historical Unity development QA · Same sequence, with an announcement covering part of the view."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "aug15-race-platform-exit.webp",
        "title": {
          "zh-cn": "离开平台底面",
          "en": "Crossing below the platform"
        },
        "caption": {
          "zh-cn": "2026-08-15 历史 Unity Development QA · 测试记录非 Calm 席位通过平台后继续下落。",
          "en": "15 August 2026 historical Unity development QA · The test records the non-Calm seat continuing below the platform."
        },
        "width": 1280,
        "height": 720
      }
    ],
    "gallery": []
  },
  {
    "id": "ui-general-local-race-20260815",
    "date": "2026-08-15",
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-08-11",
      "developmentEnd": "2026-08-15",
      "archivedAt": "2026-12-03",
      "relatedIds": [
        "gameplay-local-race-20260815",
        "emotion-vfx-victory-local-race-20260815",
        "gameplay-multiplayer-flow-20260913"
      ]
    },
    "technicalStatus": "pending",
    "artStatus": "pending",
    "title": {
      "zh-cn": "同屏双人 UI：让两席都能操作",
      "en": "Split-screen UI: giving both seats control"
    },
    "summary": {
      "zh-cn": "把个人轮盘和共享菜单分开，修复入座误触、结算卡在重开、手柄失效和阶段长文本。",
      "en": "Separating per-seat wheels from shared menus, and fixing accidental starts, results navigation, controller loss and clipped race announcements."
    },
    "changes": [
      {
        "zh-cn": "初版按两次才能准备，还会自动发车。新流程让一次有效提交固定入座，两台不同设备都加入后显示开始，等一次新按键。第二席加入的当帧锁住启动；取消只撤自己的席位。方向键不是入座命令，关闭后焦点返回入口。",
        "en": "An early flow required a second ready press and then launched automatically. The revised version seated a device on its first valid submission and waited for a fresh confirmation after both seats joined. The second join could not also start the race, cancel removed only the sender's seat, and navigation did not count as joining. Closing the page restored focus."
      },
      {
        "zh-cn": "结算投票与双确认让退出很难发现。共享重开与主菜单改为两个标准按钮，任一席可导航；返回键先把焦点放到主菜单，确认才离场。重开保留设备配对。游戏内暂停的双人确认属于另一条规则。",
        "en": "Votes and two-player approvals made leaving results hard to discover. Restart and Main Menu became two standard buttons available to either seat. Back selected Main Menu and a fresh submit left the scene. Restart retained the paired devices. The in-race pause menu had its own confirmation rules."
      },
      {
        "zh-cn": "轮盘从停用模板创建，先绑定席位输入、预览和冷却，再激活。沿用单人展开、左右切换、松开确认，却不减慢比赛。560×240 根框和224×224圆框不能共用同一视觉边距，经历根锚点与运行时 Bounds 试验后，按0.63缩放离线校准，给两半屏各自约16px可见留白。",
        "en": "Each wheel was created from a disabled template and activated after its seat input, preview and cooldown were assigned. It reused solo hold, browse and release semantics while the race continued. The 560×240 root and 224×224 visible circle had different edges. After trials with root anchoring and live bounds, fixed offsets at .63 scale targeted roughly 16 px of visible margin in each half."
      },
      {
        "zh-cn": "比赛时间从发车开始向上计，准备三秒排除。共享情绪开场、15秒提醒、提前检查点与超时分别处理。固定660×86窄面板装不下长文本，于是用跨中线区域、换行、自适应高度与字号来容纳简中、英、日、韩。",
        "en": "Race time counted upward from the start, excluding the three-second countdown. The opening shared emotion, 15-second warning, early checkpoint and timeout each had a distinct announcement. The fixed 660×86 panel was too small for long text, prompting a centre band with wrapping and adaptive height and type size for Chinese, English, Japanese and Korean."
      },
      {
        "zh-cn": "独立 EXE 的另一次故障是自建 Steam 语义设备存在却不产出语义输入，而且真实 Gamepad 被全局过滤。删除自建桥和清单，清理 EventSystem 各动作引用，Unity 原生 Gamepad 恢复参与主菜单，InputUser 继续分席配对。Steam 成就、云存档、工坊和覆盖层独立保留。",
        "en": "In a separate standalone-build failure, a custom Steam semantic device could exist without producing usable actions while native Gamepads were filtered out. Removing the custom bridge and manifest and cleaning each EventSystem action reference restored native menu input. InputUser still paired each local seat. Steam achievements, cloud saves, Workshop and the overlay remained separate."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "历史测试与实机图",
          "en": "Historical tests and game captures"
        },
        "detail": {
          "zh-cn": "八月验证使用 Unity 虚拟 Input System 设备及三个分辨率。页面展示的入座、轮盘和结果来自同日历史运行采样。",
          "en": "August validation used Unity virtual Input System devices and three screen sizes. The join screen, wheel and results below come from the same historical runtime capture set."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "八月布局、映射和按钮状态属于旧版本。10月另有按住操作跨上下文丢失的确证和修复。两块实体手柄的全程验证未获得。",
        "en": "The August layout, bindings and buttons belong to that version. October separately confirmed and repaired loss of a held action when switching contexts. A complete two-controller hardware session is unverified."
      }
    ],
    "nextStep": {
      "zh-cn": "参见九月多人流程，了解后来大厅、选关和共享确认如何演进。",
      "en": "See the September multiplayer archive for the later lobby, level-selection and shared-confirmation flow."
    },
    "comparison": [],
    "gallery": [
      {
        "file": "aug15-race-join.webp",
        "title": {
          "zh-cn": "两席已入座",
          "en": "Both seats joined"
        },
        "caption": {
          "zh-cn": "2026-08-15 历史 Unity Development QA · 键盘加虚拟手柄，显式开始按钮可见。",
          "en": "15 August 2026 historical Unity development QA · Keyboard and virtual gamepad, with an explicit Start button."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "aug15-race-wheel.webp",
        "title": {
          "zh-cn": "轮盘展开",
          "en": "Expanded wheel"
        },
        "caption": {
          "zh-cn": "2026-08-15 历史 Unity Development QA · 半屏轮盘与当时的活动比赛 HUD。",
          "en": "15 August 2026 historical Unity development QA · Seat wheel and the active race HUD of that build."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "aug15-race-results.webp",
        "title": {
          "zh-cn": "共享结算",
          "en": "Shared results"
        },
        "caption": {
          "zh-cn": "2026-08-15 历史 Unity Development QA · 当时的双人结算与离场选项。",
          "en": "15 August 2026 historical Unity development QA · The historical results interface and exit choices."
        },
        "width": 1280,
        "height": 720
      }
    ]
  },
  {
    "id": "emotion-vfx-victory-local-race-20260815",
    "date": "2026-08-15",
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-08-11",
      "developmentEnd": "2026-08-15",
      "archivedAt": "2026-12-03",
      "relatedIds": [
        "gameplay-local-race-20260815",
        "ui-general-local-race-20260815",
        "v074-victory-resonance"
      ]
    },
    "technicalStatus": "passed",
    "artStatus": "pending",
    "title": {
      "zh-cn": "双人通关：把高兴扩散从转场里拆出来",
      "en": "Split-screen victory: separating the Happy wave from scene transitions"
    },
    "summary": {
      "zh-cn": "在一位玩家抵达终点时，让两边看见同一场庆祝，并保留另一席的情绪世界。",
      "en": "One finish produces a celebration visible in both views while the other player keeps their own emotional world."
    },
    "changes": [
      {
        "zh-cn": "最初 P2 经常只看到情绪背景瞬变；设计要求共享阶段由实际切换者的世界坐标发波，两席各播完整效果并共享目标和时间轴。进入独立阶段后，每席视差取自己的分屏相机，运行时铺片和背景服从本席渲染层。自由切换只动发起席位。",
        "en": "P2 initially saw abrupt background cuts. In the shared phase, the actual initiator supplied the wave origin, while both seats played the effect with the same target and timeline. During independent play, each parallax background and its generated tiles belonged to one split-screen camera. A free switch affected only the seat issuing it."
      },
      {
        "zh-cn": "死亡演出也有同类时序问题。固定0.18秒藏掉角色会裁掉片段末帧，所以等待 Animator 当前死亡片段完成再观战；权威5秒复活仍从死亡事件计。已有动画恢复取保存状态和进度，去掉额外缩放淡入。",
        "en": "Death had a similar timing problem. Hiding the character after a fixed .18 s cut off the end of the clip. Spectating moved after the actual Animator clip, while the five-second authority timer still started at death. Restoration used the saved state and progress without adding a separate scale-and-fade animation."
      },
      {
        "zh-cn": "胜者提交 Happy 并播放个人演出，另一席保留自己当时的状态。曾用 HUD 的短星形来模拟，又尝试复用场景转场图形。即使关闭黑底，通关仍显得像已经离开关卡，因此撤回。音乐则回到场景绑定的结束曲和单一播放所有者。",
        "en": "The winner commits Happy and plays the personal sequence; the other seat keeps its state. A short substitute star in the HUD and then a reused scene-transition graphic both missed the intent. Even with the dark backing disabled, the latter looked as though play was already leaving the scene. The ending cue returned to the configured scene track under one playback owner."
      },
      {
        "zh-cn": "透明共享 Canvas 改用专用 Graphic，直接吃单人星边 Sprite、加色材质、透明度和真实时间轴。胜者相机把起点投影到整屏，含右席像素偏移，2.75倍范围让星形凹侧也能扫过远角。Reduced Motion 去掉旋转并使用单调扩张。背景 SpriteMask 仍只影响胜者，平局保留两份角色演出和一份扩散。",
        "en": "A dedicated Graphic on a transparent shared Canvas used the authored solo star-edge sprite, additive material, alpha and actual timeline. The winner's camera projected the origin into screen coordinates including the right-seat offset. A 2.75× overscan carried even the concave edge past distant corners. Reduced Motion removed rotation and kept expansion monotonic. The background mask affected the winner only; a tie kept both character sequences and one expansion."
      },
      {
        "zh-cn": "全部个人演出结束后才出现 Results，并清掉共享光效。用户随后选择重开或回主菜单，才触发现有加载转场。这个区分后来仍能用于说明十二月共振演出的职责边界。",
        "en": "Results appeared after all personal sequences and cleanup. A later Restart or Main Menu submission triggered the existing loading transition. That separation also helps explain the visual responsibilities of the later December resonance work."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "原始 Unity 测试",
          "en": "Original Unity test results"
        },
        "detail": {
          "zh-cn": "8月15日原 XML 为定向 EditMode 2/2、PlayMode 4/4，全量 436/436 与 131/131；初轮并列断言取到零 alpha，复测修正过采样。历史 QA 包含 P1/P2 各三尺寸。",
          "en": "15 August XML records targeted EditMode 2/2, PlayMode 4/4 and full suites 436/436 and 131/131. An earlier tie assertion sampled zero alpha; the rerun corrected that timing. Historical QA covered three sizes for each winner."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "图片来自8月开发构建。9月续验曾停在许可启动。12月三态共振是后续设计，这组图不能用于确认其当前联机或本地双人表现。",
        "en": "The images come from the August development build. A September recheck stopped at licensing. December's three-emotion resonance is later work; these images cannot verify its current local or online behaviour."
      }
    ],
    "nextStep": {
      "zh-cn": "将该历史胜者所有权与转场隔离原则同后续共振专项对照，继续以两侧实机与败者状态作为验收依据。",
      "en": "Compare the historical ownership and scene-transition boundaries with later resonance work. Use both rendered views and loser-state checks to evaluate future changes."
    },
    "comparison": [
      {
        "file": "aug15-race-p1-before.webp",
        "title": {
          "zh-cn": "P1 通关前",
          "en": "Before the P1 finish"
        },
        "caption": {
          "zh-cn": "2026-08-15 历史 Unity Development QA · P1 方向的扩散前基线。",
          "en": "15 August 2026 historical Unity development QA · Baseline for the P1 winner run."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "aug15-race-p1-wave.webp",
        "title": {
          "zh-cn": "P1 胜利扩散",
          "en": "P1 victory expansion"
        },
        "caption": {
          "zh-cn": "2026-08-15 历史 Unity Development QA · 同一运行的跨屏扩散帧。",
          "en": "15 August 2026 historical Unity development QA · The shared expansion in the same run."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "aug15-race-p2-wave.webp",
        "title": {
          "zh-cn": "P2 胜利扩散",
          "en": "P2 victory expansion"
        },
        "caption": {
          "zh-cn": "2026-08-15 历史 Unity Development QA · 从右席触发，画面仍保留左席原背景。",
          "en": "15 August 2026 historical Unity development QA · Triggered from the right seat, with the left backdrop retained."
        },
        "width": 1280,
        "height": 720
      }
    ],
    "gallery": []
  },

  {
    "id": "gameplay-multiplayer-flow-20260913",
    "date": "2026-09-13",
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-09-11",
      "developmentEnd": "2026-09-13",
      "archivedAt": "2026-12-03",
      "relatedIds": [
        "ui-general-multiplayer-backdrop-20260913"
      ]
    },
    "title": {
      "zh-cn": "多人组队与创作流程：从白模入口到本地选关闭环",
      "en": "Multiplayer and creation flows: from wireframe entry to local level selection"
    },
    "summary": {
      "zh-cn": "历史补录｜九月多人、创作入口、房间生命周期及本地两设备流程的设计与实现。后续统一浏览器和单共享确认替代部分早期方案。",
      "en": "Retrospective | September design and implementation of multiplayer and creator entrances, room lifecycle and two-device local play. Later shared browsers and single shared confirmation supersede parts of the original design."
    },
    "technicalStatus": "pending",
    "artStatus": "pending",
    "changes": [
      {
        "zh-cn": "起点｜先完成可用白模，再替换正式美术，最后打磨动效。旧创作入口直接进编辑器、退出才进入库；多人三卡将寻找/创建与本地连接类型混在同级。改为在线、本地两卡；在线直达匹配/浏览/代码/创建共用的大厅，成功入房才显示具体 Lobby。9月11日 d370fad、12日 3faa54c 建立独立 MultiplayerHub、CreatorHub 与四页控制器，SceneTransitionService 负责场景切换。",
        "en": "Starting point | Establish usable wireframes, then formal art, then motion. The old creator flow opened the editor before its library; three multiplayer cards mixed find/create operations with local connectivity. Replace them with Online and Local cards, with online browsing, matchmaking, code and creation leading to a concrete lobby only after admission. September 11 d370fad and September 12 3faa54c established separate MultiplayerHub and CreatorHub scenes, four controller pages and SceneTransitionService."
      },
      {
        "zh-cn": "匹配与权限｜快速匹配和公开浏览共用房间池；任意模式/地图为默认，0–15/15–30/30秒后的软偏好扩展只是设计建议。公开/私人两类，朋友状态是房间属性。轻创建弹窗选权限、2–8人、初始模式/关卡；历史实现私人代码带四位ASCII密码，Fake 内保管，Steam 私密密码路径 fail closed，邀请仍可用。讨论中的好友直入规则不等于已实现。",
        "en": "Matchmaking and admission | Quick match and browsing share the public pool; any mode/map is the default. Suggested soft expansion at 0–15, 15–30 and 30+ seconds was not verified. Public/private are the two categories; friend presence belongs to room data. A light create dialog chooses access, 2–8 players, initial mode/level. Historical private-code admission required a four-digit ASCII password held inside Fake; Steam private-password operations failed closed while invites remained supported. Proposed direct friend admission was not implementation evidence."
      },
      {
        "zh-cn": "房间生命周期｜玩家角色站在场景中，一排最多4人，5–8人两排；房主、Ready、下载、重连、成员列表、聊天、邀请/转移房主等为设计构想，未逐项确认。9月12日 Create/Quick Match 更新 ContentDescriptor 与规则修订，Ready/Leave 限制在 Lobby，支持解锁，刷新补稳定模式ID；Null 后端故意离线。推荐人数不是必须满员；2–8协议容量不等同实际网络测试。",
        "en": "Room lifecycle | A character stage, up to four per row and two rows for five to eight players, host/ready/download/reconnect indicators, chat and member/invite/host-transfer tools were design concepts, not individually verified features. September 12 creation and quick match applied ContentDescriptor and configuration revisions, restricted Ready/Leave to Lobby, supported unlock, and populated stable mode IDs on refresh. Null intentionally stays offline. Recommended population is not a full-room requirement, and protocol capacity does not prove networking."
      },
      {
        "zh-cn": "三种玩法｜共享世界全程共享情绪；经典先共享后独立（90秒或检查点是历史讨论阈值，未在本次核实）；自由从开始独立。d02536b 的 LocalRaceAuthority 实现三种 phase，MatchLaunchRequest 携带 Source/GameplayModeId，WorkshopLevelShell 等待内容提交，Community 目标接竞速终点，rematch 保留选择。在线游戏同步当时尚未实现。",
        "en": "Three modes | Shared World uses shared emotion throughout; Classic moves from shared to independent (90 seconds or checkpoint was a proposed threshold, not verified here); Free Emotion begins independently. In d02536b LocalRaceAuthority implements three phases, MatchLaunchRequest carries Source/GameplayModeId, WorkshopLevelShell waits for committed content, community goals feed race finish, and rematch preserves selection. Online gameplay synchronization was not yet implemented."
      },
      {
        "zh-cn": "本地两页｜用户要求两设备先入座、未来换装/外观，再选关；模式是地图启动参数，不另设模式页。LocalCoopSelectionController 在两人入座后开放浏览，按 seat 顺序共享导航，双方各确认，3秒倒计时；改地图/模式、取消或失去设备清除审批。回选关恢复设备与模式；工坊安装显式，未就绪不可启动。最初工坊查询50条后本地分页。",
        "en": "Local two-page flow | Two devices first join seats, with future appearance customization, then select a level. Mode is a launch parameter, not a separate page. LocalCoopSelectionController enables browsing after two seats, shares navigation in seat order, requires both approvals and uses a three-second countdown; map/mode changes, cancellation or lost devices clear approval. Return restores devices and mode. Workshop installation is explicit and unresolved content cannot launch; initial queries fetched 50 items for local pagination."
      },
      {
        "zh-cn": "创作库｜我的关卡是用户库而非仅自制，订阅/下载/收藏/原作/衍生应分别记录。自己的作品游玩、编辑、发布；取得的外部作品在我的关卡中才出现基于此创作；测试游玩仅编辑器内。作者绑定 Steam 身份，发布区分更新和首次，低频操作折叠。二创独立快照，记录直接父、原始作者/ID、深度、许可，允许分叉且不依赖父图存在；谱系是设计构想。CreatorHubController 当时已支持官方/工坊/草稿、搜索、网格列表、canonical identity 去重和未安装内容拦截。",
        "en": "Creator library | My Levels is a library, not just authored work; subscriptions, downloads, favorites, originals and derivatives are separate. Own levels offer play/edit/publish; acquired works expose remix only in the library; editor testing is distinct. Steam-bound authorship, first/update publish and secondary contextual actions were planned. Remixes are independent snapshots with parent/original identity, depth and permission, allowing branches without requiring the parent to survive; lineage remained a concept. CreatorHubController already supported official/workshop/drafts, search, grid/list, canonical deduplication and blocking uninstalled content."
      },
      {
        "zh-cn": "后续替代｜9月14日95afbca/e6b5775/53fd101统一创作/本地/在线预览与浏览组件，9格分页及列表视图；11月10日7105499改成本地单共享确认、.35秒延迟，BothConfirmed仅兼容名。11月29日公共岛成为世界入口，独立大厅仍保留。11月30日玻璃布局冻结；旧流程不构成当前修改授权。",
        "en": "Later supersession | September 14 commits 95afbca/e6b5775/53fd101 unified creator/local/online previews and browsers with nine-slot pagination and list views. November 10 7105499 changed local play to one shared confirmation and .35s delay; BothConfirmed is a compatibility name. November 29 moved access into the public island while retaining separate hubs. November 30 froze glass layouts; the historical flow is not current change authorization."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "历史测试文件",
          "en": "Historical test files"
        },
        "detail": {
          "zh-cn": "本次读取原XML：9月13日ThreeStateAllEdit 576/576、ThreeStateAllPlayFinal 168/168、ThreeStateModesFinal 8/8，均0失败。交接记录当时构建、Runtime Contracts、Development Gate通过；Feature Validator仍有QA timeScale和003边界两项既存失败。",
          "en": "Original XML checked for this archive: September 13 ThreeStateAllEdit 576/576, ThreeStateAllPlayFinal 168/168 and ThreeStateModesFinal 8/8, all zero failures. The historical handoff records build, Runtime Contracts and Development Gate passes, with existing QA timeScale and 003 boundary validator failures."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "早期对话原文部分不可恢复；起点以Git和可见日期为依据。匹配扩展、换装、谱系及完整房主管理未逐项证实。历史注入设备测试和Fake房间不是物理双手柄或真实Steam在线验证。",
        "en": "Some early conversation is unavailable; dates are anchored by Git and visible timestamps. Match expansion, customization, lineage and full host management were not individually verified. Injected-device and Fake room tests do not establish physical controllers or live Steam play."
      },
      {
        "zh-cn": "本次仅归档，未重跑Unity全量；当前联网工作树处于后续开发，不能以此记录判断发行状态。",
        "en": "Documentation only; Unity suites were not rerun. Later network development is ongoing; this archive does not establish release readiness."
      }
    ],
    "nextStep": {
      "zh-cn": "沿现行多人源码、冻结索引与公共岛流程核对未完成项；保留会话语义、真实内容与逐层返回，不恢复旧双确认。",
      "en": "Check unfinished items against current multiplayer code, freeze registry and public-island flow; retain session semantics, real content and layered Back without restoring dual confirmation."
    },
    "comparison": [],
    "gallery": [
      {
        "file": "sept13-multi-entry.png",
        "title": {
          "zh-cn": "多人方式入口",
          "en": "Multiplayer mode entry"
        },
        "caption": {
          "zh-cn": "9月13日 EntryArtFinal 历史实机QA，展示在线三人/本地双人入口插画。",
          "en": "September 13 EntryArtFinal runtime QA: online three-player and local two-player entry art."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "sept13-local-bright.png",
        "title": {
          "zh-cn": "本地两设备到齐",
          "en": "Two local devices seated"
        },
        "caption": {
          "zh-cn": "9月13日 FloatingIslands QA，测试设备入座，不代表物理控制器验证。",
          "en": "September 13 FloatingIslands QA with injected devices, not physical-controller validation."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "sept13-local-browser.png",
        "title": {
          "zh-cn": "本地选关",
          "en": "Local level selection"
        },
        "caption": {
          "zh-cn": "9月13日 EntryArtFinal 实机白模；非当前最终UI。",
          "en": "September 13 EntryArtFinal runtime wireframe, not the current final UI."
        },
        "width": 1280,
        "height": 720
      }
    ]
  },
  {
    "id": "ui-general-multiplayer-backdrop-20260913",
    "date": "2026-09-13",
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-09-11",
      "developmentEnd": "2026-09-13",
      "archivedAt": "2026-12-03",
      "relatedIds": [
        "gameplay-multiplayer-flow-20260913",
        "v062"
      ]
    },
    "title": {
      "zh-cn": "多人大厅 UI 与三态心象背景：从过度绘制到会话驱动渐变",
      "en": "Multiplayer UI and three-state mindscape: from overpainting to session-driven fades"
    },
    "summary": {
      "zh-cn": "历史补录｜在线大厅与本地3×3关卡浏览的布局演进，以及蓝黄红同构图三态的审美失败、状态机与落地证据。",
      "en": "Retrospective | Online hub and local 3×3 browser layout evolution, aesthetic failures, state logic and implementation evidence for the blue/gold/red three-state backdrop."
    },
    "technicalStatus": "pending",
    "artStatus": "revision-needed",
    "changes": [
      {"zh-cn":"独立母图试验（9月12日23时许）｜同一张上传母图仅改变光照、雾、天空和发光；灯塔、风车、浮岛、桥、城堡、废墟、礁石、岸线、栏杆及两盏路灯位置、比例、轮廓锁定。左海止于左中部；中央约50%–55%为低细节、不可解释的心象雾区，禁止真实海湾或实体路面。近强远弱、前景压低、不添碎草水坑；黄域风车为第一符号，2–4个不规则远岛、2–3条细淡流星为次级。","en":"Independent master-image study (around 23:00 UTC+8, September 12) | Change lighting, fog, sky and emission only on the uploaded reference. Lock lighthouse, windmills, islands, bridges, castle, ruins, rocks, shoreline, fences and both lanterns in place, scale and silhouette. Sea ends at the left-middle; keep roughly 50–55% of the central area low-detail and ambiguous, with no literal bay or solid road. Near contrast exceeds far contrast; keep the foreground low, without extra grass or puddles. Windmills lead Joy; 2–4 irregular distant islands and 2–3 fine meteors remain secondary."},
      {"zh-cn":"三态提示词细化｜Bright柔晨光、浅蓝/浅金/柔红，灯塔与路灯关闭或近熄，星月消失；Mid灰蓝/灰金/暗粉，保三色而非灰度，灯塔约为Dark的30%–45%，更宽虚短，路灯渐弱、月星渐退；Dark深蓝/暗金/酒红，灯塔与两盏路灯柔和点亮、少量星月，黄域余辉仍在，红域余烬不似燃城。这里的比例和发光强度是历史绘制目标，不是Unity参数。","en":"Prompt refinements | Bright uses soft dawn, pale blue/gold/rose, lighthouse and lanterns off or nearly off, no moon or stars. Mid retains blue-gray, gray-gold and dusty rose rather than grayscale; lighthouse beam about 30–45% of Dark, broader, softer and shorter, lamps and moon/stars fading. Dark retains indigo, amber and wine red, with subdued lighthouse and lanterns, sparse stars/moon, a golden afterglow and red embers rather than a burning city. These are historical painting targets, not Unity parameters."},
      {"zh-cn":"候选结果｜同一轮生成Bright、Mid、Dark三张1672×941概念图。三态亮度有区分、地标总体接近；但Bright仍有明显暖色路灯、浮岛可见数量减少，Mid/Dark月亮位置有差异，灯塔光由冷白变暖。未完成逐像素几何配准、实机Crossfade或用户验收；生成工具声称同构图不能代替验证。此独立会话时间据历史索引为9月12日，9月13日工程接入属关联后续记录。","en":"Candidate results | One batch generated Bright, Mid and Dark concept images at 1672×941. Luminance is differentiated and landmarks broadly align, but Bright retains conspicuous warm lanterns and fewer visible islands; the moon shifts between Mid and Dark and the lighthouse beam changes from cool to warm. No pixel-registration, runtime crossfade or user acceptance was established. A generator's claim of identical geometry is not verification. The historical index dates this independent study to September 12; September 13 integration is related later evidence."},
      {
        "zh-cn": "视觉方向｜由旧像素菜单转为厚涂三情绪心象：左蓝海灯塔、中黄风车田野、右红断桥废墟。在线卡强调三人汇聚、本地卡强调同平台双人，用户要求本地插画更窄且不太复杂。主菜单单独中性背景。",
        "en": "Visual direction | Move from the old pixel menu toward a painted emotional mindscape: blue lighthouse coast, golden windmill fields and red broken bridges/ruins. Online art depicts three-player convergence, local art two players on one platform; the user preferred narrower local art and restrained complexity. The title menu has its own neutral backdrop."
      },
      {
        "zh-cn": "语义演进｜初始外亮内暗，后对调；用户提出本地从暗随设备加入渐亮，形成三态。Dark寻找、Mid相遇准备、Bright到齐/出发/完成。中间态绝非灰度；三色必须完整。Online匹配/创建/代码弹窗保持Dark，成功入房Mid，Ready/满员不升亮，真正出发Bright，关内独立背景，结算Bright、回房Mid、离房Dark。Local 0/1/2 seats分别Dark/Mid/Bright，断连反向，选关继承。",
        "en": "Semantic evolution | Initially bright outside/dark inside, then reversed. The user proposed a dark local entry that brightens as devices join, establishing three states: Dark searching, Mid gathering/preparing, Bright assembled/departing/completed. Mid is not grayscale. Online matching/create/code dialogs stay Dark; admission yields Mid, ready/full does not brighten, actual departure yields Bright, gameplay uses its own art, results Bright, return Mid, leave Dark. Local 0/1/2 seats map to Dark/Mid/Bright and reverse on disconnect; browsing inherits the session."
      },
      {
        "zh-cn": "原画审美｜原亮图的海仅属平静，中央雾、云、光、精神空间无法明确区分；近景对比强、远景弱，主风车仅略深于其他风车。前景低而干净，三色渗透且无唯一主角。浮空城和流星是快乐次级符号，必须小、远、淡、不规则、半隐；路灯保留近大远小，亮态熄灭。",
        "en": "Original art | The favorite bright image confines sea to Calm, leaving the center ambiguous between fog, cloud, light and mental space. Near contrast is stronger than distant contrast; the main windmill is only slightly darker than the others. Foreground stays low and clean, three colors mingle without a dominant subject. Floating city and meteors are secondary Joy symbols: small, distant, faint, irregular and partly hidden. Lanterns retain perspective and switch off in Bright."
      },
      {
        "zh-cn": "失败序列｜中间态被误做去色；日出比亮态更抢、人工灯仍全开；暗亮建筑与桥拱错位；礁石过多又删光；浮岛太规则、高、大甚至取代风车；灯塔和废墟微调变成重构；暗图浓且锐；单风车过淡同时改动全图；前景上移、碎草反光变脏；路灯过小；亮图高曝光白云、绿植与真实海湾重绘。用户多次否决并明确禁止未经请求生图。原图整体优于后续全幅重绘。",
        "en": "Failure sequence | Mid was incorrectly desaturated; dramatic sunrise outshone Bright while lamps stayed on; architecture and bridge arches drifted; reefs were overfilled then erased; islands became regular, high, large or replaced the windmill; minor lighthouse/ruin changes turned into reconstruction; night became dense and sharp; windmill fading changed the entire image; foreground rose and became noisy with grass/reflections; lantern scale failed; bright versions became overexposed real bays with white clouds and green plants. The user repeatedly rejected these and prohibited unsolicited generation. Originals were stronger than full-frame redraws."
      },
      {
        "zh-cn": "一致性与实际资产｜静态遮罩可弱化差异，却无法消除Crossfade双影。讨论过几何母图+光色母图与分层调色/发光/天空；后者是建议而非已实现Shader。9月13日实际三态PNG接入，局部浮岛复用mask，交接记录1672×941每图5092像素变化、mask外相对各自底图零变化，GUID保留；不证明三底图彼此逐像素一致。漂移的全幅候选未接入。",
        "en": "Consistency and assets | Static overlays reduce visible discrepancies but not crossfade ghosting. Shared geometry plus lighting reference and layered grading/emission/sky were proposed, not implemented shaders. September 13 installed three PNG states and reused localized island masks; the handoff reports 5,092 changed pixels per 1672×941 image and zero outside each mask against its own base, preserving GUIDs. This does not prove identical geometry between bases. Drifting full-frame variants were not installed."
      },
      {
        "zh-cn": "技术｜MultiplayerBackgroundView.Resolve 优先results/departing，其次local seat count，再online room。0.6秒unscaled SmoothStep权重插值从当前混合值出发，可中断；Dark alpha=1，Mid=y/(x+y)（分母极小为0），Bright=z，source-over避免额外压暗；三层不拦截输入，ReducedMotion立即切换。Binding LateUpdate读取会话，departureAccepted只能真实启动消费者触发，9月13日在线消费者尚缺；结算另有背景prefab。",
        "en": "Implementation | MultiplayerBackgroundView.Resolve prioritizes results/departure, then local seats, then online room. A .6s unscaled SmoothStep weight interpolation starts from the current mixture and supports interruption. Dark alpha=1, Mid=y/(x+y) or zero for a tiny denominator, Bright=z; source-over avoids additional darkening. Layers ignore raycasts and ReducedMotion switches immediately. Binding reads the session in LateUpdate; departureAccepted requires a real launch consumer, absent online at this stage. Results use a separate background prefab."
      },
      {
        "zh-cn": "Online白模｜拒绝大工具卡、均分筛选、芝麻字、Excel式面板。9月12日工具条58px级，宽300/170/180（1280），缩小padding而非字体；房间行建议72–84px、图110×60，详情约25–28%，信息按地图/模式/玩家/延迟/好友分组，空结果真实显示。最终用户要求快速匹配/代码/创建右上与标题同层，两行筛选上移，搜索刷新并入，给房间Y轴空间。黄色是按下反馈，长期选中需要独立语义；当时HubChoiceVisual仍有持久金色填充。",
        "en": "Online wireframe | Reject large tool cards, equal stretched filters, tiny text and spreadsheet panels. September 12 compact toolbar was 58px class, widths 300/170/180 at 1280. Reduce padding rather than type; proposed room rows 72–84px and preview 110×60, detail 25–28%, grouped level/mode/player/ping/friend fields and honest empty results. Final user request moved match/code/create to upper right beside the title, raised filters and integrated search/refresh to increase room height. Gold is press feedback; persistent selection should be separate, though historical HubChoiceVisual still used persistent gold fill."
      },
      {
        "zh-cn": "Local第二页｜用户澄清入座页已存在。亮背景被大深板覆盖，标题副标题与Tab占高；压缩头部，P1/P2小状态右上，左区放大。先宽2列后明确3×3，每卡不仅预览还显示实际名称、来源、人数及模式；右侧28.5%详情，模式Popover，底部轻分页。真实官方001/002由场景相机捕获，隐藏教学文字；MapPreviewView从Resources或工坊PreviewUrl加载，保持宽高比、超时和owned texture清理。没有九张真实官方地图，九格样例是fixture。",
        "en": "Local second page | The user clarified that seating already existed. A large dark panel hid Bright; header/subtitle/tabs occupied height. Compact the header, move P1/P2 status upper right and enlarge the browser. Wide two-column cards evolved into explicit 3×3 with real names, source, players and mode, 28.5% details, mode popover and compact pagination. Official 001/002 were captured from the live camera with tutorial text hidden; MapPreviewView loads Resources or Workshop PreviewUrl with aspect preservation, timeout and owned-texture cleanup. Nine slots do not mean nine real official maps; filled samples are fixtures."
      },
      {
        "zh-cn": "后续浏览统一｜9月14日BrowserCardLayout定义16:9封面、9格/页、本地列表5条、双行安全区；BrowserCardContent映射真实字段。在线20个内存测试房间分9/9/2页，grid不放加入按钮、详情主加入，list保留滚动快捷加入。Header动作/模式搜索/结果来源三级，RoomBrowser top .762→.799；外置结果控件试验撤回，恢复面板内，分页留底栏，卡间距24设计单位（1280为12px）。自然宽Tab和日语字形修复避免缩字。",
        "en": "Later browser unification | September 14 BrowserCardLayout defined 16:9 covers, nine grid slots, five local list slots and two-line safety. BrowserCardContent maps real fields. Twenty in-memory rooms occupy 9/9/2 pages; grid has no join button, detail is primary, list retains scroll and quick join. Header actions/mode-search/result-source tiers raised RoomBrowser top from .762 to .799. External result toolbar trial was reverted into the panel; pager stays in footer; card gap 24 design units (12px at 1280). Natural-width tabs and Japanese glyph fixes avoid shrinking type."
      },
      {
        "zh-cn": "后续规范｜11月30日d3ad1a3玻璃冻结（v062）替代九月深蓝板视觉；后续公共岛背景快照覆盖试验撤回，恢复原三态。三态仍可在HEAD源码中查到，但本记录不替代当前光学、色彩、布局或输入规则。",
        "en": "Later standards | November 30 d3ad1a3 glass freeze (v062) supersedes September navy-panel styling; a later public-island snapshot override was reverted to authored three-state backgrounds. The three-state code remains in HEAD, but this archive does not override current optics, color, layout or input rules."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "原始测试与后续核对",
          "en": "Original tests and later checks"
        },
        "detail": {
          "zh-cn": "读取历史XML：MapUiAllEditMode 576/576；MapUiAllPlayMode 169通过、1跳过；9月14日BrowserRulesEditFinal 605/605、PlayFinal 170通过1跳过；OnlineInsetsTarget 2/2。交接记四语言1280/1920及早期1024×768、构建成功；既存validator两问题仍在。",
          "en": "Historical XML verified: MapUiAllEditMode 576/576; MapUiAllPlayMode 169 passed, one skipped; September 14 BrowserRulesEditFinal 605/605, PlayFinal 170 passed and one skipped; OnlineInsetsTarget 2/2. Handoff records four locales at 1280/1920 and earlier 1024×768 plus successful builds, with two existing validator issues."
        }
      }
    ],
    "limitations": [
      {"zh-cn":"本独立会话四张原始PNG（母图及三候选）已在档案整理时核对尺寸与SHA-256；当前工程三张PNG哈希与对应生成候选不同，不能认定直接安装。原图未能由会话保存桥接复制到网站；本页所示三态图仍是9月13日真实实机QA，不是这次生成图。","en":"The four original PNGs (reference and three candidates) were checked for dimensions and SHA-256 during archival. The three current project PNGs have different hashes from the corresponding candidates, so direct installation is unproven. The conversation image-save bridge could not transfer the originals to the website; the three-state images shown here remain genuine September 13 runtime QA, not these generated candidates."},
      {
        "zh-cn": "未恢复所有早期生成文件，概念图不作为实机；局部mask像素计数来自原交接而非本次重算。现有三图间几何误差未测量，不能宣称完全同构图。",
        "en": "Not all early generated files were recovered; concept art is not runtime evidence. Mask counts come from the original handoff, not a new recomputation. Inter-image geometric drift was not measured and exact registration is not claimed."
      },
      {
        "zh-cn": "本次未重跑Unity，不证明当前版本验收。在线示例、测试手柄及关卡fixture不是实际在线玩家或正式地图数量。",
        "en": "Unity was not rerun; this does not establish current acceptance. Online examples, injected devices and level fixtures do not represent live players or the count of released levels."
      }
    ],
    "nextStep": {
      "zh-cn": "保留低前景、三色交汇、状态驱动与真实数据原则；任何未来视觉修改服从现行冻结规范并单独授权。",
      "en": "Retain low foreground, three-color convergence, session-driven states and real data. Future visual edits require separate authorization under current frozen contracts."
    },
    "comparison": [
      {
        "file": "sept12-online-compact.png",
        "title": {
          "zh-cn": "紧凑工具条",
          "en": "Compact action bar"
        },
        "caption": {
          "zh-cn": "9月12日OnlineHub29历史实机QA，仍是早期布局。",
          "en": "September 12 OnlineHub29 runtime QA, early layout."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "sept14-online-insets.png",
        "title": {
          "zh-cn": "后续在线布局",
          "en": "Later online insets"
        },
        "caption": {
          "zh-cn": "9月14日OnlineInsets实机QA，后续布局，不是本对话当日验收。",
          "en": "September 14 OnlineInsets runtime QA, later layout, not acceptance on the conversation date."
        },
        "width": 1280,
        "height": 720
      }
    ],
    "gallery": [
      {
        "file": "sept13-local-dark.png",
        "title": {
          "zh-cn": "暗态：0设备",
          "en": "Dark: zero devices"
        },
        "caption": {
          "zh-cn": "9月13日 FloatingIslands QA 实机历史画面。",
          "en": "September 13 FloatingIslands historical runtime QA."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "sept13-local-mid.png",
        "title": {
          "zh-cn": "中间态：1设备",
          "en": "Mid: one device"
        },
        "caption": {
          "zh-cn": "9月13日 FloatingIslands QA 实机历史画面。",
          "en": "September 13 FloatingIslands historical runtime QA."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "sept13-local-bright.png",
        "title": {
          "zh-cn": "亮态：2设备",
          "en": "Bright: two devices"
        },
        "caption": {
          "zh-cn": "同组历史QA，注入设备。",
          "en": "Same historical QA series, injected devices."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "sept14-local-grid.png",
        "title": {
          "zh-cn": "后续3×3浏览",
          "en": "Later 3×3 browser"
        },
        "caption": {
          "zh-cn": "9月14日OnlineInsets Local_PreviewGridFixture，测试填充关卡，不是九个已发行地图。",
          "en": "September 14 OnlineInsets Local_PreviewGridFixture; populated test levels, not nine released maps."
        },
        "width": 1280,
        "height": 720
      }
    ]
  },

  {
  "id": "gameplay-prologue-entry-20260820",
  "chapter": "adventure-design",
  "date": "2026-08-20",
  "designOnly": true,
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-08-20T18:57:28+08:00",
    "developmentEnd": "2026-08-20",
    "archivedAt": "2026-12-03",
    "relatedIds": [
      "gameplay-foundation-20260919",
      "gameplay-world-direction-20261130",
      "hd-2d-cinematics-entry-20261201",
      "v072-adventure-design"
    ]
  },
  "title": {
    "zh-cn": "从无色序章到场景化入口：剧情连接与模式选择的早期设计",
    "en": "From a colourless prologue to spatial entrances: early campaign and mode navigation"
  },
  "summary": {
    "zh-cn": "历史补录｜8 月 20 日围绕白色房间、取得面具、三情绪快切以及可自由移动的 2.5D 章节地图的讨论。多人与创作入口可以场景化，但既有 UI、业务流程及主页直接入口仍可保留。",
    "en": "Retrospective | August 20 discussions about a white room, acquiring the mask, rapid switching among three emotions, and a freely navigable 2.5D chapter map. Multiplayer and creation may gain spatial entrances while retaining their existing interfaces, workflows and direct title-menu access."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "原始命题｜剧情开头拟单独显示「以我观物，则物皆着我之色彩」。玩家未戴面具，从无色白房出发，先接触三种主题情绪的房间，或同一房间的三种表现。继续前往漂浮面具的平台，戴上后解锁情绪快捷切换，第一章结束。",
      "en": "Premise | The campaign would open with a single line: 'When I view things through myself, they all take on my colours.' The unmasked character starts in a colourless white room, encounters three emotional rooms or three versions of one room, then reaches a floating mask above a platform. Wearing it unlocks rapid emotion switching and concludes Chapter One."
    },
    {
      "zh-cn": "机制与叙事｜先让玩家看到情绪改变世界，再主动调用，是让现有核心机制拥有剧情动机的尝试。三房或单房三态尚未二选一；未规定房间数量、按键、面具数目、角色造型、过场时长及具体机关。",
      "en": "Mechanics and narrative | Showing emotional changes before granting control gives the established mechanic a narrative motivation. Three rooms versus three states of one room remains open, as do exact room count, controls, mask count, character design, sequence length and mechanisms."
    },
    {
      "zh-cn": "开场候选｜助手建议黑屏题句、浅灰轮廓、自动展示平静的稳定结构、快乐的弹跳与愤怒的破坏，再恢复白色；戴面具时三色传播、首次主动切换，约十分钟的「无色」章以及出门揭示三域。均未获逐项确认，也没有实际演出。",
      "en": "Opening proposals | Suggested details included a title line on black, pale outlines, automatic calm/stability, joy/bouncing and anger/destruction demonstrations, a return to white, colour propagation on wearing the mask, the first manual switch, a roughly ten-minute chapter titled 'Colourless', and a reveal of three regions on leaving. None received individual approval or an implemented cinematic."
    },
    {
      "zh-cn": "章节地图｜用户参考《胡闹厨房》的选关页，将章与章、关与关的按钮连接改为单独的 2.5D 地图。玩家自由移动并进入地点，进入关卡后恢复二维平面视角。地图主要服务导航；NPC 留待后续，未规定具体机位、移动参数、拓扑、返回机制或地图进度变化。",
      "en": "Chapter map | Inspired by Overcooked's level-selection map, the developer proposed replacing button-based connections between chapters and levels with a separate 2.5D space. Players move freely and enter locations, returning to a 2D side view inside levels. Navigation is its primary role; NPCs are deferred, with framing, movement values, topology, return behaviour and progression visuals unsettled."
    },
    {
      "zh-cn": "多人入口｜参考《茶杯头》的场景式交互，用户提出在地图中用建筑进入原联机大厅 UI，只改变入口。随后补充创作模式同样应考虑；不需要为建筑另造功能面板、多人大厅或新的房间业务规则。",
      "en": "Multiplayer entrance | Inspired by Cuphead's spatial interactions, the developer proposed using a building on the map to open the existing online lobby interface, changing only the entrance. Creation mode was then added to the discussion. A building does not require a new function panel, lobby or room-management workflow."
    },
    {
      "zh-cn": "第一次纠正｜助手提出主菜单轻量快捷联机与地图入口并存；用户指出若保留主页入口，直接使用原多人模式按钮即可，额外快捷按钮只会重复。",
      "en": "First correction | The assistant proposed a lightweight quick-online shortcut alongside the map entrance. The developer rejected redundant shortcuts: if title-menu access is available, the existing multiplayer button is sufficient."
    },
    {
      "zh-cn": "第二次纠正｜助手进而误解为所有模式必须集中到总 Hub，并建议功能分区、工坊及独立集会所。用户明确否决这些额外设计：只是把按钮交互换个样子，主页也可以直接按钮进入。最终边界是主页按钮与地图内交互点可以共存并指向相同的原有功能；不强制玩家跑图，不增设总大厅。",
      "en": "Second correction | The assistant then overinterpreted the idea as a mandatory central hub for all modes, suggesting functional districts, a workshop building and a separate gathering hall. The developer explicitly rejected these additions: only the form of button interaction changes, and direct title-menu buttons remain possible. Both kinds of entrance may point to the same existing functionality, without forced traversal or a new overarching lobby."
    },
    {
      "zh-cn": "后续对照｜11 月 9 日路线保留白房及早期三情绪快切，并加入区域主导情绪、共鸣与逐步掌握主动技能。11 月 30 日正式面罩开场仍暂缓，12 月进一步讨论同一真实三维世界的入口、存档与连续区域探索。八月序章是否仍是正式第一章、逐关回地图及主页按钮具体布局，都需要按现行方案重新核实。",
      "en": "Later context | The November 9 roadmap retained the white-room premise and early three-emotion switching, adding dominant regional emotions, resonance and gradually acquired active skills. By November 30 the formal visor opening was deferred; December discussions further explored a shared real 3D entry space, saves and connected regional exploration. The August prologue, mandatory returns between levels and exact title-menu layout therefore require verification against current plans."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "后续工程对照",
        "en": "Later engineering baseline"
      },
      "detail": {
        "zh-cn": "9 月 12 日 3faa54c 已有多人大厅及在线 UX；10 月世界地图结构记录见 1835014；11 月 29 日公共岛由双纸卡进入 CreatorHub/MultiplayerHub，旧独立房间保留兼容，后续 WIP 提交为 75d3d02。现有 StartMenu 的 ShowMultiplayerHub/ShowCreatorHub 与 WorldMapController 的场景加载路径仍可在源码中核实，但方法存在不等于当前按钮已绑定或运行可达。",
        "en": "September 12 commit 3faa54c records multiplayer hubs and online UX; October world-map structure is documented in 1835014. The November 29 public island later used two paper cards to enter CreatorHub or MultiplayerHub, retaining older room scenes for compatibility; the subsequent WIP is 75d3d02. StartMenu's ShowMultiplayerHub/ShowCreatorHub and scene-loading paths in WorldMapController are present in source, but do not establish current button bindings or runtime reachability."
      }
    },
    {
      "title": {
        "zh-cn": "归档证据边界",
        "en": "Archive evidence boundary"
      },
      "detail": {
        "zh-cn": "本会话仅有设计讨论，没有新增代码、Shader、参数、实机验收或可归属的实现提交。下方 11 月 29 日 v040 真实 Unity 截图为后续工程对照，不是八月白房或建筑入口实机。",
        "en": "This conversation contains design discussion only, with no new code, shaders, tuning, runtime acceptance or attributable implementation commit. The genuine November 29 v040 Unity capture below is later engineering context, not an August white-room or building-entrance prototype."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "原始时间由历史会话索引核对：8 月 20 日 18:57:28 开始，19:05:29 已讨论创作入口；最后纠正的精确时刻缺失，截止以当日计。另有后续重述，不将其混入八月研发。",
      "en": "Historical conversation indexing places the start at 18:57:28 on August 20 (UTC+8), with creation entrances discussed by 19:05:29. The final correction has no exact surviving timestamp, so the end is recorded by date. Later restatements are not folded into the August development."
    },
    {
      "zh-cn": "本篇只记录当时设计与否决依据，不覆盖后续公共岛、存档、区域探索或冻结 UI 的权威规范。早期概念图输出未能核实，不作为实机图片。",
      "en": "This record preserves historical design decisions and rejected proposals without overriding later public-island, save, regional-exploration or frozen UI specifications. An early concept-image output could not be verified and is not used as runtime evidence."
    }
  ],
  "nextStep": {
    "zh-cn": "若继续相关原型，先核对当前剧情架构，再验证面具取得及快切解锁、二维关卡进入与返回、场景交互及主页入口对既有多人/创作 UI 的一致调用，包含键鼠和手柄。",
    "en": "If prototyping resumes, first reconcile the current campaign architecture, then verify mask acquisition and switching unlocks, entering and returning from 2D levels, and consistent access to existing multiplayer/creation interfaces from spatial and title-menu entrances, using keyboard/mouse and controller."
  },
  "comparison": [],
  "gallery": [
    {
      "file": "v040-overview.webp",
      "title": {
        "zh-cn": "后续工程对照 · 三域与公共岛",
        "en": "Later engineering context · Three regions and public island"
      },
      "caption": {
        "zh-cn": "2026-11-29 v040 真实 Unity 灰模总览，后续不同入口方案的工程背景；不是 8 月 20 日设计的实机或正式美术验收。",
        "en": "Actual Unity blockout overview from November 29, v040: engineering context for a later entrance design, not an August 20 implementation or final art acceptance."
      },
      "width": 890,
      "height": 500
    }
  ]
},
  {
  "id": "gameplay-naming-20260830",
  "date": "2026-08-30",
  "designOnly": true,
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-08-28",
    "developmentEnd": "2026-08-30",
    "archivedAt": "2026-12-03",
    "relatedIds": [
      "gameplay-foundation-20260919",
      "v072-adventure-design"
    ]
  },
  "title": {
    "zh-cn": "从 Emotion Mask 到 Psykeidos：原创命名与核心主题的形成",
    "en": "From Emotion Mask to Psykeidos: coining the name and finding the theme"
  },
  "summary": {
    "zh-cn": "历史补录｜8月28日至30日的命名讨论，从直接描述玩法到原创词根组合。英文 Psykeidos 获认可，中文名仍待定；主题解释不等于剧情定稿。",
    "en": "Retrospective | August 28–30 naming discussions moved from a literal mechanic label to a new compound. Psykeidos was accepted in English; the Chinese title and narrative details remained open."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "起点｜Emotion Mask 清楚地描述面具与情绪切换，但用户认为太直白、缺少意境。命名目标从描述操作转为概括作品体验，同时保留精密平台跳跃、情绪与环境交互的核心。白色开场和王国维“以我观物，故物皆著我之色彩”成为当时的讨论线索。",
      "en": "Starting point | Emotion Mask clearly described the mask-switching mechanic, but the developer found it too literal. The goal shifted toward naming the experience while retaining platforming, emotional states and environmental interaction. The colorless opening and Wang Guowei's observation that things take on the observer's color provided thematic leads."
    },
    {
      "zh-cn": "中文初试｜我之色、染界、观色、假面之色、余色、着色之前、所见之色、色彩未眠，以及心境、观境等；这些名称未获确认。观色易联想察言观色，部分组合偏仙侠或过早解释主题。",
      "en": "Early Chinese trials | Candidates included Colors of Mine, Tinted World, Aftercolor, Before the Colors and The Colors We See, alongside compact Chinese compounds. None was approved: some suggested social observation, others sounded overly literary or disclosed the theme prematurely."
    },
    {
      "zh-cn": "独游参照｜GRIS 的灰色意象、Celeste 的山、Hollow Knight 的世界观身份、OMORI 的人物专名、INSIDE 与 LIMBO 的多义词、Journey 的体验及 SIGNALIS 的品牌感，启发以地点、物件、人物或现象命名。此为设计阅读，不是对原作者取名动机的考证。",
      "en": "Indie references | GRIS, Celeste, Hollow Knight, OMORI, INSIDE, LIMBO, Journey and SIGNALIS suggested titles built around color, place, identity, character, ambiguity, experience or a distinctive proper name. These are design readings rather than verified accounts of the original developers' naming decisions."
    },
    {
      "zh-cn": "神秘学探索｜Tiphereth（美、荣美）和 Keter（王冠）是卡巴拉生命之树不同质点，二者拼接并非固定短语；自我与超我的联系属于创作联想。未殇之冕、冕、乡冠及最终目的地命名均是候选。作品不因此采用生命之树、王冠或精神分析设定。",
      "en": "Mystical exploration | Tiphereth (beauty/splendor) and Keter (crown) are distinct sefirot of the Kabbalistic Tree of Life, not an established compound. Associations with ego and superego were creative interpretations. Crown-based Chinese titles and naming the final destination remained proposals, not adopted mythology or plot."
    },
    {
      "zh-cn": "现成词探索｜Qualia、Eidos、Prism、Chroma、Iris、Veil、Facet、Lumen、Hue、Tinge。Qualia 强调主观体验，Eidos 指形相，Prism 联系白光分色；但既有词义与通用度限制品牌自定义空间。Qualis、Eidola、Chromia、Animora、Veyra 属派生实验，未确认独占。",
      "en": "Existing words | Qualia, Eidos, Prism, Chroma, Iris, Veil, Facet, Lumen, Hue and Tinge were considered. Qualia emphasizes subjective experience, Eidos form and Prism the separation of white light. Established meanings and common usage limited the room for a distinctive brand. Qualis, Eidola, Chromia, Animora and Veyra were exploratory derivatives, not verified unique names."
    },
    {
      "zh-cn": "构词转折｜用户举出自己创造的 Limenauts（limen：阈限；-nauts：探索者），确立由真实语素构成新专名、再由作品赋义的方向，区别于无依据的音节组合。由 psyche/anima、eid-、chroma、thymos、morph 等语素探索内在与所见的关系。Chromind 偏科技，Eidomask 仍直述面具，Animachroma 较长，Chromorph 偏机制。",
      "en": "The compositional turn | The developer cited their own coinage Limenauts (limen, threshold; -nauts, explorers). The goal became a new name built from meaningful roots, defined by the work rather than arbitrary syllables. Roots such as psyche/anima, eid-, chroma, thymos and morph were explored. Chromind sounded technological, Eidomask remained literal, Animachroma was long and Chromorph emphasized mechanics."
    },
    {
      "zh-cn": "英文确定｜Psyche + Eidos → Psycheidos / Psykeidos。前者语素指心灵，后者指形态；创作释义为世界经由自我所呈现的形态（The form the world takes through the self）。这是原创拼写，不声称古希腊语固有词。用户先认可其方向，后明确英文名已经可以。Psykroma、Thymeidos、Noeidos、Eidoria、Animora 等后续比较未取代它。",
      "en": "English decision | Psyche + Eidos led to Psycheidos / Psykeidos: mind and form, creatively defined as the form the world takes through the self. The spelling is a new coinage, not a claimed ancient Greek compound. The developer first welcomed the idea, then explicitly accepted the English name. Further comparisons with Psykroma, Thymeidos, Noeidos, Eidoria and Animora did not displace it."
    },
    {
      "zh-cn": "中文未定｜心相一度被提议为独立中文对应名，另有心象、我相、映心、异相、万相、观相；用户反馈太脱俗。之后试异色、异见、偏色、错色、映色、色差、变相、三相及音译。偏色又可能把主题压缩为视觉现象；三相限制扩展。均无最终认可，中文不必逐字翻译或限定二字。",
      "en": "Chinese title unresolved | Heart/form compounds were initially proposed as an independent Chinese counterpart, but the developer found the tone too detached and refined. More everyday visual terms, including color cast, chromatic difference and altered color, as well as transliterations, were explored. Color cast risked narrowing the theme to vision; a three-state title could limit expansion. No Chinese title was approved."
    },
    {
      "zh-cn": "主题解释｜当时的设计讨论将情绪切换理解为自我—内在状态—感知—世界的关系，面具是媒介；同一场景的多种呈现改变可行动路径。无色角色、面具皆为自我一部分、终点重新认识自我等为助手提出的叙事解释，非确认剧情。后续三域地理、营地探索和主动技能设计以各自记录为准。",
      "en": "Thematic interpretation | The discussion linked self, inner state, perception and world, with masks as a medium; different presentations of one space change its possible routes. The colorless character, masks as parts of the self and eventual self-discovery were proposed narrative readings, not approved story beats. Later regional geography, camps and active abilities follow their own design records."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "历史确认与时间",
        "en": "Historical decision and dating"
      },
      "detail": {
        "zh-cn": "首末对话标记为 8月28日与30日（UTC+8），中间阶段按讨论次序排列；用户明确认可英文并保留中文。当前项目页仍使用 Psykeidos，且说明与 Emotion Mask 的继承关系。",
        "en": "The visible conversation begins August 28 and ends August 30 (UTC+8); intervening stages follow conversation order. The developer accepted English and deferred Chinese. The current project page retains Psykeidos and explains its continuity with Emotion Mask."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "本轮纯命名研究，无游戏代码、Shader、参数、实机测试、正式 Logo 或对应实现提交；私人聊天截图不公开，不以其他版本配图充当本轮成果。",
      "en": "This was naming research only: no game code, shaders, parameters, runtime tests, final logo or implementation commit. Private discussion screenshots are excluded, and later images are not used as evidence."
    },
    {
      "zh-cn": "未保留完整查重、商标检索、各中间轮次精确时间；发音、中文正式名、剧情定义及商店正式更名未获本轮确认。",
      "en": "Complete name and trademark searches and exact intermediate timestamps are unavailable. Pronunciation, Chinese title, narrative definition and storefront renaming were not approved in this discussion."
    }
  ],
  "nextStep": {
    "zh-cn": "保留 Psykeidos 作为已认可的英文名称；独立打磨中文标题并验证品牌使用与本地化，剧情和系统沿后续确认记录推进。",
    "en": "Preserve the approved English name; refine the Chinese title independently and verify brand use and localization. Follow later approved records for narrative and systems."
  },
  "comparison": [],
  "gallery": []
},

  {
    id: "paper-ui-20260919-settings",
    chapter: "paper-ui",
    date: "2026-09-19T22:11:29+08:00",
    archive: { type: "retrospective", developmentStart: "2026-09-18", developmentEnd: "2026-09-19T22:11:29+08:00", archivedAt: "2026-12-03", relatedIds: ["gameplay-foundation-20260919", "paper-ui-20260920-settings"], supersededBy: "paper-ui-20261203" },
    title: text("暂停纸片与设置展开：从形状试调到真实渲染层排错", "Pause paper and settings expansion: from silhouette trials to render-layer debugging"),
    summary: text("历史补录｜9月18–19日的暂停纸片与设置展开实验。几何、颜色、悬停/选中与顺序动画经历多轮试错，最后定位旧按钮覆盖白纸的故障；末次候选仍未获得视觉验收。", "Retrospective | September 18–19 pause and settings experiments. Geometry, colour, hover/selection and staggered motion went through repeated trials, eventually locating a legacy layer that obscured the paper. The last candidate remained visually unapproved."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("设计背景｜已有暂停纸片与多人/创作透明圆弧 UI 各自成熟，按系统打断与世界浏览的职责区分材质，而不是强行统一轮廓；焦点、逐层 Back、按压与悬停语义共享。未来世界中的浮层只是当时方向。", "Design context | Existing pause paper and rounded translucent multiplayer/creation UI were mature in different roles. Separate system interruption from world browsing while sharing focus, layered Back, press and hover semantics. Floating interfaces in a future world were a proposal."),
      text("源卡展开｜保留扇形暂停、白色确认分支、默认取消、返回源焦点；设置从源卡放大为主纸，六分类仅一行，切页不重建主纸。早期局部抗锯齿以 PauseBrushWedgeGraphic 网格透明外环、miter 法线和 Canvas 像素换算实现，最终试值1.5px。", "Source-card expansion | Preserve the pause fan, white confirmation branches, cancel default and restored source focus. Settings enlarges into a sheet with one row of six categories; switching does not rebuild it. Local antialiasing used a transparent mesh fringe, miter normals and canvas pixel conversion, with a historical 1.5px setting."),
      text("早期布局｜Y=84、高72、全宽伸展、间距12；悬停/确认分别下移20/32设计单位。实际六卡宽约233，轮廓过于规则，用户否决横向散开与下沉。紧凑试版改 Y39→45、间距8、preferred186×66，六组四点轮廓、固定角度；只保留原地缩放。", "Early layout | Y=84, height 72, forced full-width expansion and spacing 12; hover/selection sank 20/32 design units. Tabs were about 233 units wide and too rectangular. The compact trial used Y39→45, spacing 8, preferred size 186×66, six quadrilaterals and fixed angles; state changes scale in place."),
      text("造型与选择｜主纸先由四点改六点，随后试回四点，再回克制的多边形；用户反对重锯齿，也反对完全规则的标签。随机姿态讨论后撤回，固定终态以保证间距。默认 .94/.78、hover 1.03、selected 1.075 是当时试值。黄色连接块92×18、黄底及下划线一度接入，用户否决整卡发黑/黄褐、硬几何桥与大纸脱节。", "Shape and selection | The sheet moved from four to six vertices, back to four and then a restrained polygon. The user rejected both heavy jagged edges and overly regular tabs. Randomized pose was withdrawn in favor of stable spacing. Idle .94/.78, hover 1.03 and selected 1.075 were trial values. A 92×18 yellow bridge, accent and underline were tested; dark cards, ochre faces and rigid bridges were rejected."),
      text("动效｜大纸先站稳，六张纸由下向上逐一放大；单张 .18s、间隔 .055s，初始 Y−46、缩放系数 .72。关闭右到左 .14s、间隔 .040s，再淡出 .09s、归还源卡。GamingMenu 的面板交接由展开时长 .68 倍延至 .90 倍；历史用户认可动画技术方向，非视觉全盘通过。", "Motion | The sheet settles first, then six tabs rise and enlarge in sequence: .18s each, .055s stagger, initial Y−46 and scale multiplier .72. Close right to left over .14s with .040s stagger, followed by .09s fade and source-card return. GamingMenu delayed its handoff from .68 to .90 of expansion duration. The motion approach was broadly accepted, not the entire visual result."),
      text("失败根因｜仅检查 PaperTabBody 的白色数值没有证明屏幕为白。运行层级发现 VisualRoot/Body 仍 active，绘制在新纸之后，旧色为深灰/黄褐。禁用 Button tint 仍无效；最终直接禁用旧 Image，重进 PlayMode 核实六项 legacyEnabled=False。真实截图显示黑卡消失。", "Failure diagnosis | Checking the white PaperTabBody value did not establish white screen pixels. Runtime hierarchy inspection found an active VisualRoot/Body drawn above the new paper, tinted dark grey or ochre. Disabling Button tint alone failed; disabling the legacy Image and re-entering PlayMode confirmed all six legacy layers were disabled. The later screenshot shows the dark cards gone."),
      text("末轮布局｜1560×900→1650×1055，右偏(115,−48)，标题和内容内边距重排，取消硬黄桥、恢复深墨下划线与白纸。ResponsiveModalWindow 会重新设置大小及中心位置，需修改其逻辑尺寸再保持偏移。最终截图仍缺参考图的手绘纹理、内容分组和主题照片，未达到用户要求的一致性。", "Final layout trial | 1560×900 became 1650×1055 with offset (115,−48), revised title and content insets, no hard yellow bridge, dark underline and white faces. ResponsiveModalWindow reset size and centering, requiring its logical size to be configured before preserving offset. The last capture still lacks the reference's painted texture, grouping and theme photos; it did not establish the requested visual match."),
      text("技术组织｜SettingsPanelController、PauseFanPresentation、ResponsiveModalWindow、GamingMenu 与 SettingsPaperTabInteraction 管理纸面、标签、焦点及展开/回收。Bounds 会计入透明子物体，设计单位也不是实际像素；此前依据 Bounds 推断可见间距的结论被真实画面推翻。", "Implementation | SettingsPanelController, PauseFanPresentation, ResponsiveModalWindow, GamingMenu and SettingsPaperTabInteraction handle faces, tabs, focus and expansion. Bounds include invisible children and design units are not screen pixels; previous inferred visible gaps were contradicted by actual captures."),
      text("后续版本｜9月19日 2762c77 为早期基线；9月21日 f37465d、9月22日 ddfe038/24adbef 继续精修。9月22日六页标题与1700×1087面板已有后续验证；10月主页转场分化，12月纸片衬纸与分类配色继续演变。12月2日暂停完全冻结，不能将九月试验作为当前修改依据。", "Later versions | 2762c77 on September 19 is an early baseline; f37465d on September 21 and ddfe038/24adbef on September 22 continued refinement. Later six-page titles and a 1700×1087 panel were checked; October separated title-menu motion, and December evolved backing papers and category colours. Pause was fully frozen December 2; September trials must not override it.")
    ],
    checks: [
      { title: text("历史实机与故障排查", "Historical runtime and debugging"), detail: text("早期定向 Pause→Settings→Back 恢复 Settings 焦点；Reveal=0 时 scale .677、Y−46；旧 Image 禁用后六卡白色，窗口偏移及尺寸实测符合该轮字段。末次桥接断连，未完成全轮验收。", "Earlier targeted Pause→Settings→Back restored Settings focus; reveal=0 measured scale .677 and Y−46. Disabling the legacy Image yielded six white cards; measured window offset and size matched that trial. The final bridge disconnected before full acceptance.") },
      { title: text("历史测试边界", "Historical test boundary"), detail: text("早期 Console 0 error/warning，但全量 PlayMode 曾停在0/185。9月22日另有1280/1920四语言定向测试4+1项通过；不属于本轮补录重跑。", "Earlier console checks found zero errors/warnings, but a full PlayMode attempt stalled at 0/185. September 22 separately recorded four plus one targeted tests at 1280/1920 across four locales; none was rerun for this archive.") }
    ],
    limitations: [
      text("早期对话原文部分缺失；起止依据为历史截图文件时间及 Git。末轮无完整视频、逐帧动画或人工验收；概念参考不是实机，也不公开含私人资料的截图。", "Some early messages are unavailable; dates derive from historical screenshot timestamps and Git. No final full video, frame-by-frame motion check or manual acceptance survives. Concept references are not runtime captures, and private information is excluded."),
      text("当前状态以冻结索引、现行 UI 契约及后续纸片记录为准。本篇不改变任何游戏代码或资产，不代表旧参数仍有效。", "Current state follows the freeze registry, UI contract and later paper records. This archive changes no game code or assets and does not endorse old parameters.")
    ],
    nextStep: text("保留历史失败与实际渲染证据；维护时优先核对可见层级和实际截图，遵循当前暂停冻结及设置内部独立授权。", "Retain failed trials and actual rendering evidence. Future maintenance should verify visible layers and real captures while respecting the current pause freeze and separate authorization for settings content."),
    comparison: [
      image("sept19-paper-black-layer.png", "21:42 · 黑卡故障", "21:42 · dark legacy layer", "真实历史截图：白色字段被旧深色 Image 覆盖，未通过视觉验收。", "Historical runtime capture: the old dark Image obscures white paper; rejected visually.", 967, 544),
      image("sept19-paper-white-layer.png", "22:11 · 禁用旧层后候选", "22:11 · candidate after disabling legacy layer", "真实历史截图：白卡恢复，布局与目标参考仍有差距；未验收。", "Historical runtime capture: white tabs restored, but still short of the target reference; unapproved.", 967, 544)
    ],
    gallery: [
      image("sept19-paper-pause-baseline.png", "16:31 · 暂停源卡", "16:31 · pause source card", "历史真实截图，文件名为间距检查，实际画面处于暂停菜单，非设置最终页。", "Historical capture named for spacing checks; actual image shows the pause menu, not a final settings page.", 969, 545),
      image("sept19-paper-compact.png", "20:58 · 紧凑标签试版", "20:58 · compact tab trial", "历史真实 Pause→Settings 画面；间距收紧，但黑卡及暖米色底纸尚未解决。", "Historical Pause→Settings capture; tighter arrangement, but dark tabs and warm beige sheet remain.", 967, 544)
    ]
  },
  {
    id: "gameplay-foundation-20260919",
    date: "2026-09-19",
    designOnly: true,
    archive: { type: "retrospective", developmentStart: "2026-09-19", developmentEnd: "2026-09-19", archivedAt: "2026-12-03", relatedIds: ["paper-ui-20260919-settings", "v072-adventure-design"], supersededBy: "gameplay-content-first-20261130" },
    title: text("基础优先的开发路线：三情绪、动态障碍与后期构筑", "Foundation-first roadmap: three emotions, dynamic obstacles and later builds"),
    summary: text("历史补录｜九月路线从线性功能扩张收束为并行基础建设、现有关卡试验场与完整二维纵切。敌人/Boss、成长及卡牌记录为后期候选，部分方向已被十一月设计替代。", "Retrospective | The September roadmap shifted from linear expansion to parallel foundation work, existing test levels and a complete 2D vertical slice. Enemies, bosses, growth and cards were later candidates, partly superseded by November design."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("基础收口｜用户明确优先完成关卡、多人、创作与编辑器的半成品闭环；UI视觉和系统交互、3C、相机总控、输入与编辑器参数并行推进。已有系统不是从零重写。", "Foundation closure | Complete existing level, multiplayer, creation and editor flows first. UI presentation and interaction, 3C, camera control, input and editor parameters advance in parallel, rather than restarting existing systems."),
      text("NPC提前接入｜第一段体验需要角色与对话；旧 Worktree 应审计数据、触发、会话、状态及旧输入耦合，尽量共用2D/3D逻辑。越晚接入越易产生冲突。", "Early NPC integration | The first experience needs characters and dialogue. Audit the old worktree's data, triggers, conversations, state and input coupling; reuse logic across 2D and 3D where possible."),
      text("验证方式｜现有第一、第二关承担 Gameplay Testbed；基础稳定后以白色开场、NPC、三情绪、教学、检查点、死亡复活、暂停、通关组成真实纵切，再进行完整流程、输入设备、多人与创作验证。情绪具体取得顺序当时未定。", "Validation | Existing levels one and two act as gameplay testbeds. Once stable, build a vertical slice spanning the white opening, NPCs, three emotions, tutorials, checkpoints, death/respawn, pause and completion; then verify full flows, devices, multiplayer and creation. The exact emotion acquisition order was not settled."),
      text("成长与数值｜历史构想是情绪获得后逐步成长，以新增动作、交互与容错优先，避免永久大幅改变跑速、跳高和重力，保护关卡可达性。用户明确先完成基础3C及编辑器数值，成长树以后设计。更多情绪与每关携带三面具也是后期构想。", "Growth and tuning | The historical idea was to deepen each acquired emotion through new actions, interactions and tolerance rather than large permanent run-speed, jump-height or gravity changes that disrupt level reachability. The user prioritized base 3C and editor tuning before trees. Additional emotions and three-mask loadouts were later concepts."),
      text("敌人与Boss｜用户以《双人成行》部分Boss为启发，强调跑位、闪避、诱导及利用Boss自身攻击。普通敌人是动态关卡障碍，可用情绪穿越、跳过、击退或反制；平静无敌冲刺/反滚仅是候选。Boss可以检验情绪并提供关键成长，不扩张为武器、普攻、连招和传统数值战斗。", "Enemies and bosses | Inspired by some It Takes Two boss encounters, the user emphasized positioning, dodging, baiting and redirecting the boss's own attacks. Enemies are dynamic obstacles to bypass, jump over, repel or counter with emotions; invulnerable calm dashes and rolls were suggestions. Bosses could test emotion mastery and grant growth without a weapon/combo/stat-combat system."),
      text("卡牌约束｜当时讨论有限次数、少量槽位、容错、捷径、跨情绪及敌人/Boss/多人联动。用户明确当前不需要制作完整牌池，三种基础情绪独立过全关；卡牌可以改变怎么过，不能决定能不能过。旧确定性携带与未来随机模式不是同一个已定方案。", "Card constraint | Limited uses, few slots, tolerance, shortcuts, cross-emotion and enemy/boss/multiplayer interactions were discussed. The user explicitly deferred a full card pool: the three base emotions must clear all base levels independently. Cards may change how, not whether, a level is cleared. The old deterministic loadout and later random mode are distinct proposals."),
      text("验证边界｜先检验合法出生点、终点、边界、检查点、情绪配置、引用和测试流程；零卡牌解不要求穷举所有技能×情绪×卡牌组合。角色/背景资产替换须同时检查动画、Pivot、碰撞、三态、多人皮肤、视差和边界。", "Validation boundary | First verify valid spawn, finish, bounds, checkpoints, emotion configuration, references and test flow. A zero-card solution does not require exhaustively checking every skill/emotion/card combination. Character and background replacements must account for animation, pivots, collision, three states, multiplayer skins, parallax and boundaries."),
      text("历史阶段｜并行基础→第一章纵切→二维完整回归→成长/敌人/Boss/更多情绪→少量卡牌→3D Hub。该顺序在当时形成草案并于9月21日 f37465d 收录；不是固定排期。", "Historical phases | Parallel foundations → first vertical slice → complete 2D regression → growth/enemies/bosses/additional emotions → small card prototype → 3D hub. This draft was recorded and included in f37465d on September 21; it was not a fixed schedule."),
      text("后续替代｜11月方向取消复杂成长树/知识锁的近期独立设计，以情绪主动技能承担成长；卡牌主要转向后期 Roguelike 随机构筑，基础零卡牌原则保留。HD-2D 世界与正式关卡可以并行，不再坚持最后才开始3D；11月30日进一步探索连续区域、营地、检查点与竞速共用地形。", "Later supersession | November removed complex trees/knowledge locks as near-term standalone systems in favor of active emotion skills; cards shifted toward a later roguelike mode while zero-card base solutions remained. HD-2D world and formal levels can progress in parallel rather than delaying all 3D work; November 30 further explored connected regions, camps, checkpoints and racing on shared terrain.")
    ],
    checks: [
      { title: text("设计决定与文档核查", "Decision and document review"), detail: text("原9月19日路线草案真实存在；其后续第17–18节及11月30日玩法方向明确替代部分旧计划。没有本会话专属敌人、Boss、卡牌实现或验证。", "The original September 19 roadmap exists; its later sections 17–18 and November 30 direction supersede parts of the old plan. No conversation-specific enemy, boss or card implementation or validation is evidenced.") }
    ],
    limitations: [
      text("精确讨论时刻缺失，以当日原稿及后续提交为依据。附图仅是当时已有系统基础的真实画面，不演示任何新增玩法。", "Exact discussion times are unavailable; the dated draft and later commit establish the day. The image shows an existing foundation, not new gameplay."),
      text("不是当前实施排期，不重新授权成长树、卡牌或旧3D顺序；具体敌人和Boss实现状态仍待专项核实。", "This is not a current implementation schedule or renewed authorization for trees, cards or the old 3D sequence. Specific enemy and boss implementation remains to be verified.")
    ],
    nextStep: text("沿后续正式设计与实际工程状态继续基础关卡验证，保留动态障碍和零卡牌设计原则，不以历史路线覆盖新决策。", "Continue foundational level validation under later design and actual project state; retain dynamic-obstacle and zero-card principles without overriding newer decisions."),
    comparison: [],
    gallery: [image("sept19-paper-pause-baseline.png", "9月19日 · 已有二维系统基础", "September 19 · existing 2D foundation", "当时真实关卡与暂停菜单画面；非成长、敌人、卡牌或3D新功能展示。", "Actual level and pause menu at the time, not a demonstration of new growth, enemies, cards or 3D.", 969, 545)]
  },


{
  "id": "paper-ui-20260922",
  "chapter": "paper-ui",
  "date": "2026-09-22T13:23:00+08:00",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-09-22T09:49:00+08:00",
    "developmentEnd": "2026-09-22T13:23:00+08:00",
    "archivedAt": "2026-12-03T16:12:00+08:00",
    "relatedIds": ["paper-ui-20260920-settings", "paper-ui-20261203"],
    "supersededBy": "paper-ui-20261203"
  },
  "title": {
    "zh-cn": "设置页纸片交互与音频页重构",
    "en": "Settings paper interactions and audio-page rebuild"
  },
  "summary": {
    "zh-cn": "历史补录：回顾 2026 年 9 月 22 日设置页的一轮集中迭代——从 Q/E 与扳机快捷切页、快捷纸片发灰的结构性排查，到音频页放弃独立静音、加入 UI 音量/失焦静音/单声道，并最终从旧纵向布局重构为与六页统一的纸片页面。",
    "en": "Retrospective archive of the focused Settings iteration on 22 September 2026: Q/E and trigger page cycling, the structural diagnosis of grey-looking shortcut cards, and the audio page dropping its redundant mute row, adding UI volume, unfocused mute and mono audio, then being rebuilt into the shared paper-page system."
  },
  "technicalStatus": "passed",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "快捷切页的出发点｜六个设置分类已有纸片页签，但键盘和手柄仍需在整排控件间移动。新增 Q/E 前后切页，手柄显示 LT/RT 或 L2/R2；切换分类本身不把焦点迁到快捷卡。输入框、下拉、改键监听、冲突和显示确认等 Modal 状态会阻止快捷键穿透。",
      "en": "Why quick cycling | The six Settings categories already used paper tabs, but keyboard and controller users still had to traverse the row. Q/E now cycles pages, with LT/RT or L2/R2 prompts on gamepads, without moving focus onto the shortcut cards. Text fields, dropdowns, rebinding, conflicts and display-confirmation modals block shortcut leakage."
    },
    {
      "zh-cn": "保留手调纸片几何｜Play Mode 中实际调出的左右快捷卡不是机械镜像：左侧位置 (29.30,36.70)、旋转 2.682°，右侧 (-19.50,61.50)、旋转 1.800°，尺寸 72×60。它们被当作 authored paper offset 保留，而不是为了数学对称自动归一。",
      "en": "Preserve authored paper geometry | Runtime-tuned shortcut cards deliberately are not perfect mirrors: left at (29.30,36.70), 2.682°, right at (-19.50,61.50), 1.800°, both 72×60. They remain authored paper offsets rather than being normalized into mathematical symmetry."
    },
    {
      "zh-cn": "发灰问题的真正原因｜快捷卡即使设置为与顶部页签相同的近白色，实机仍明显发灰。只改 alpha、Reveal 或 Shadow 没有解决根因。运行时逐组件对照发现：成熟顶部页签的根对象只是近透明命中区，可见纸面位于独立 PaperTabBody；快捷卡却把纸面、阴影、按钮和 CanvasGroup 全挂在根对象。问题来自合成层级，而不是 RGB 数值。",
      "en": "The real cause of the grey card | Matching the tab's near-white colour still left the shortcut visibly grey. Alpha, reveal and shadow tweaks did not address the cause. Runtime component comparison showed that the proven top tabs use an almost-transparent hit root with a separate PaperTabBody, while the shortcut root itself owned the visible paper, shadow, button and CanvasGroup. The mismatch was structural, not an RGB mistake."
    },
    {
      "zh-cn": "结构修复并获认可｜快捷卡改成透明根 Hit Target + 独立 PaperBody。PaperBody 使用 #F8F7F2、独立 Shadow（约 .14 alpha、偏移 4/-5），Button 仍由根对象负责。用户在这一步明确确认“没问题了”，因此它是本轮最重要的已验收结构决策。",
      "en": "Accepted structural fix | The shortcut became a transparent root hit target plus a separate PaperBody. PaperBody uses #F8F7F2 with its own shadow (about .14 alpha, offset 4/-5), while the root keeps button interaction. The developer explicitly accepted this state, making it the key approved structural decision of the iteration."
    },
    {
      "zh-cn": "纸张厚度与语义去重｜在白纸结构稳定后，追加独立 PaperAccent 作为后衬纸：左侧 alpha 61/255，右侧因实机偏淡提高到 77/255。卡片本身已经是左右指向五边形，额外的 ‹/› glyph 被认定为重复表达而停用；按键提示字号由 11.5 提到 14.5，粗体居中。",
      "en": "Paper depth and semantic cleanup | Once the white body was stable, a separate PaperAccent backing added depth: alpha 61/255 on the left and 77/255 on the right after the latter looked too pale in runtime. Because the five-sided cards already point left and right, extra ‹/› glyphs duplicated meaning and were disabled. Key prompts grew from 11.5 to 14.5, bold and centred."
    },
    {
      "zh-cn": "视觉审计没有否定纸片风格｜问题是顶部分类偏散、主体版心偏松、白纸内部信息密度低、背景仍会抢视线。后续方向是让分类更像压在主纸上的标签、加强选中层级、收紧内容带、让背景退后，同时继续坚持“不为层级堆无用方框”。",
      "en": "The visual audit did not reject the paper style | The issues were loose top-tab grouping, an overly broad content column, low information density and a background that could still compete for attention. The direction was to make tabs read as labels resting on the main sheet, strengthen selected hierarchy, tighten the content band and push the background back without adding decorative boxes for their own sake."
    },
    {
      "zh-cn": "音频页先做信息架构取舍｜旧页独立“静音”行与主音量高度重复，因此退出最终结构。动态范围虽然被解释和讨论，但没有为了填满页面额外引入压缩/快照系统。最终保留两组：音量（主音量、音乐、音效、UI 音效）与播放和辅助（失去焦点时静音、单声道音频）。",
      "en": "Audio information architecture first | The standalone Mute row largely duplicated Master Volume and was removed. Dynamic range was discussed, but compression or snapshot complexity was not introduced merely to fill the page. The final groups were Volume (master, music, SFX, UI) and Playback & assistance (mute when unfocused and mono audio)."
    },
    {
      "zh-cn": "一次重要失败：只补居中标题｜为了与其他设置页统一，音频页先尝试增加居中“音频”标题，但旧 VerticalLayoutGroup 把标题挤到第一条滑杆上。随后关闭布局并手动下移旧行仍被指出只是“旧页面加补丁”。这个失败直接促成“整页全部重做”的决定。",
      "en": "A useful failure: adding only a centred heading | To match the other Settings pages, Audio first gained a centred heading, but the old VerticalLayoutGroup pushed it onto the first slider. Disabling the layout and manually moving the old rows still amounted to patching the old page. That failure directly triggered a whole-page rebuild."
    },
    {
      "zh-cn": "最终整页重构｜共享设置生成器直接建立居中页面标题、VolumeSection 与 PlaybackSection，移除旧 MuteRow、AudioSectionBackdrop、音频页 VerticalLayoutGroup 以及临时 EnsureAudioRowGeometry/EnsureAudioPageHeading 补丁。标题复用 LocalizedTextBinding、SettingsSectionTitleReveal 和既有页面进入/退出流程，分组继续使用同系列笔刷表现。",
      "en": "Final whole-page rebuild | The shared Settings generator creates the centred page heading, VolumeSection and PlaybackSection directly, removing the old MuteRow, AudioSectionBackdrop, audio-page VerticalLayoutGroup and temporary EnsureAudioRowGeometry/EnsureAudioPageHeading patches. The heading reuses LocalizedTextBinding, SettingsSectionTitleReveal and the existing reveal/hide flow, with the same brush family for group headings."
    },
    {
      "zh-cn": "音频行为不是装饰项｜GameSettingsData/Service 同轮加入 UiVolume、MuteWhenUnfocused 与 MonoAudio 的保存、克隆和旧数据默认迁移。UI 音量对应 AudioMixer 的独立 UiVolume 参数；失焦静音只改变实际输出、不覆盖保存的主音量；单声道使用 Unity 输出配置并保存原 speaker mode 以便恢复。没有为了页面完整性虚构新的 UI 点击音素材。",
      "en": "Audio behaviour is functional, not decorative | GameSettingsData/Service gained persisted UiVolume, MuteWhenUnfocused and MonoAudio state with cloning and legacy defaults. UI volume targets the mixer's separate UiVolume parameter; unfocused mute changes actual output without overwriting saved master volume; mono uses Unity output configuration while retaining the original speaker mode for restoration. No fake UI click-sound content was invented merely to make the page look complete."
    },
    {
      "zh-cn": "Prefab/场景覆盖也是问题的一部分｜旧生成面板在多个场景积累了实例 override，单改共享 Prefab 会让旧音频行和背景作为孤立覆盖残留。重构流程因此精确刷新八个已知场景中源路径匹配 SettingsPanel.prefab 的生成实例，而不是整场景重建；两份保护备份场景保持不变。",
      "en": "Prefab and scene overrides mattered too | Generated Settings panels had accumulated instance overrides in several scenes, so changing only the shared prefab could leave orphaned old audio rows and backgrounds. The rebuild refreshed generated SettingsPanel instances from the exact source path in eight known scenes instead of rebuilding whole scenes; two protected backup scenes remained unchanged."
    },
    {
      "zh-cn": "10月5日续接检查点｜2026-10-05 21:14 的“继续精修设置页”新会话只询问“还记得我们做到哪了吗”。助手回顾了暂停/Back、画面与键鼠统一、控制器图示方向和音频页重构，并把下一步描述为继续逐页审计。该会话没有代码、参数、截图、测试或提交，因此这里只把它作为对9月研发的上下文恢复记录，不把它计入新的开发时间线。",
      "en": "October 5 continuation checkpoint | The new “continue refining Settings” chat at 21:14 on 5 October 2026 only asked where development had stopped. The assistant recalled pause/back behaviour, display and keyboard alignment, controller-diagram direction and the audio rebuild, then suggested another page-by-page audit. No code, tuning, captures, tests or commits occurred in that chat, so it is recorded only as a context-restoration checkpoint for the September work, not as new development."
    }
  ],
  "checks": [
    {
      "title": {"zh-cn": "快捷卡运行时结构核对", "en": "Runtime shortcut structure review"},
      "detail": {"zh-cn": "实际 Inspector 对比确认透明根、PaperBody 与独立 Shadow；后续运行时采样确认左/右 PaperAccent alpha 约 .239/.302、箭头对象不再显示、Prompt 14.5 粗体居中。", "en": "Runtime Inspector comparison confirmed the transparent root, PaperBody and independent shadow. Later sampling measured left/right PaperAccent alpha at about .239/.302, no visible arrow object, and a 14.5 bold centred prompt."}
    },
    {
      "title": {"zh-cn": "音频服务 EditMode：24/24", "en": "Audio-service EditMode: 24/24"},
      "detail": {"zh-cn": "现有专项记录显示 CoreServicesTests 24/24 通过，覆盖新增音频选项的旧数据迁移、持久化、克隆和范围限制。", "en": "The surviving targeted record reports 24/24 CoreServicesTests passing for legacy migration, persistence, cloning and range checks of the new audio options."}
    },
    {
      "title": {"zh-cn": "设置与音频 PlayMode：4/4 + 1/1", "en": "Settings and audio PlayMode: 4/4 + 1/1"},
      "detail": {"zh-cn": "设置页四项专项通过；新增控件行为 1/1 通过，覆盖 UI Mixer 参数、失焦静音/恢复、单声道输出以及切页后的状态保持。", "en": "Four targeted Settings tests passed; one dedicated audio-behaviour test also passed, covering the UI mixer parameter, mute/restore on focus loss, mono output and state retention across page switching."}
    },
    {
      "title": {"zh-cn": "后续同层焦点互斥：3/3", "en": "Later same-level focus exclusivity: 3/3"},
      "detail": {"zh-cn": "同日后续修复避免鼠标与 EventSystem 焦点同时留下两条短粗横线；3/3 定向 PlayMode 回归通过。该检查属于同日页面收尾，不等于全项目回归。", "en": "A later same-day fix prevented mouse and EventSystem focus from leaving two thick row markers at once; 3/3 targeted PlayMode regressions passed. This was same-day page polish, not a full-project regression."}
    }
  ],
  "limitations": [
    {
      "zh-cn": "这是 2026-09-22 的历史开发记录补录，不是 2026-12-03 新完成的功能。首条讨论的精确分钟无法从现存上下文完整恢复；09:49 起的截图、13:23 前后的统一页实机、同日文档和 15:51 的 ddfe038 提交共同提供时间锚点。",
      "en": "This is an archive of development on 22 September 2026, not a feature completed on 3 December. The exact minute of the earliest discussion is not fully recoverable; captures from 09:49 onward, unified runtime evidence around 13:23, same-day documents and the 15:51 ddfe038 commit provide the verifiable anchors."
    },
    {
      "zh-cn": "页面结构与音频功能当时通过了定向测试，但没有执行全量套件、独立 Windows 构建或物理设备听音验收；technicalStatus=passed 只代表这里列出的专项范围。",
      "en": "The page structure and audio functions passed targeted tests at the time, but no full suite, standalone Windows build or physical-device listening review was performed. technicalStatus=passed therefore applies only to the targeted scope listed here."
    },
    {
      "zh-cn": "9 月的具体卡片尺寸、标题微调和纸面配色后来被 11–12 月新的纸片 UI 视觉迭代部分替代。当前仍可在源码中找到快捷切页结构和音频功能，但不能把本页截图当成当前最终美术标准。",
      "en": "Specific September card dimensions, heading micro-adjustments and paper colours were partly superseded by the November–December paper-UI work. The shortcut structure and audio functions remain visible in current source, but these captures are not the current final art standard."
    },
    {
      "zh-cn": "本页所有图片均为 2026-09-22 的真实 Unity/VisualQA 输出。聊天中曾生成过用于讨论的音频页概念示意图，但它不是实机证据，因此没有作为本档案图片发布。",
      "en": "Every image on this page is genuine Unity/VisualQA output from 22 September 2026. A concept mock-up was generated during discussion, but it is not runtime evidence and is deliberately excluded from this archive gallery."
    },
    {
      "zh-cn": "2026-10-05 的续接会话只恢复此前状态，没有新的研发产出；其口头总结已经被 11–12 月后续纸片 UI 与 12 月 2 日暂停完全冻结所覆盖。不能把该会话的“下一步”建议视为当前待办，也不能把 10 月 5 日记作本条目的 developmentEnd。",
      "en": "The 5 October 2026 continuation chat only restored prior context and produced no development output. Its verbal next-step summary is superseded by the November–December paper-UI work and the 2 December full pause freeze. It is not a current task list and does not extend this entry's developmentEnd to October."
    }
  ],
  "nextStep": {
    "zh-cn": "以现行 12 月纸片 UI 规范为权威继续设置页美术迭代；保留已经验证的快捷切页和音频功能契约，不恢复 9 月具体布局。若再次调整音频页，只基于现行共享生成器和当前冻结边界修改。",
    "en": "Continue Settings art from the current December paper-UI rules. Preserve the validated page-cycling and audio behaviour contracts without restoring September's exact layout. Any future audio-page adjustment should start from the current shared generator and freeze boundaries."
  },
  "comparison": [
    {
      "file": "settings-shortcut-structure-20260922.png",
      "title": {"zh-cn": "快捷卡结构修复", "en": "Shortcut structural fix"},
      "caption": {"zh-cn": "2026-09-22 真实 Unity 截图：可见纸面改为独立 PaperBody 后，白纸不再因根 Graphic 合成结构而显灰；此时尚未加入最终 PaperAccent 深度层。", "en": "Actual Unity capture, 22 Sep 2026: after moving visible paper into a separate PaperBody, the card no longer reads grey from root-graphic composition. This predates the final PaperAccent depth layer."},
      "width": 580,
      "height": 326
    },
    {
      "file": "settings-shortcut-depth-20260922.png",
      "title": {"zh-cn": "PaperAccent 深度层", "en": "PaperAccent depth layer"},
      "caption": {"zh-cn": "2026-09-22 真实 Unity 截图：独立后衬纸加入，左右快捷卡开始与顶部纸片标签形成一致的叠片厚度。", "en": "Actual Unity capture, 22 Sep 2026: the separate backing paper is present, giving the shortcut cards the same layered depth language as the top paper tabs."},
      "width": 940,
      "height": 529
    }
  ],
  "gallery": [
    {
      "file": "settings-audio-rebuild-20260922.png",
      "title": {"zh-cn": "音频页整页重构", "en": "Whole audio-page rebuild"},
      "caption": {"zh-cn": "2026-09-22 真实 Unity 视觉核对：独立静音行已退出最终结构，页面改为四条音量与播放/辅助两项。该图是历史版本，不代表 12 月当前美术。", "en": "Actual Unity visual review, 22 Sep 2026: the standalone mute row is gone, with four volume controls and two playback/accessibility options. This is a historical state, not December's current art."},
      "width": 1880,
      "height": 1058
    },
    {
      "file": "settings-audio-unified-20260922.png",
      "title": {"zh-cn": "六页统一后的音频页", "en": "Audio page after six-page unification"},
      "caption": {"zh-cn": "2026-09-22 1920×1080 VisualQA：同日后续统一主标题尺寸、位置与页面间距后的音频页，用于多分辨率和多语言检查。", "en": "1920×1080 VisualQA from 22 Sep 2026: the audio page after the later same-day pass aligned primary heading size, position and content spacing across all six Settings pages."},
      "width": 1920,
      "height": 1080
    }
  ]
},
{
  "id": "paper-ui-20260920-settings",
  "chapter": "paper-ui",
  "date": "2026-09-20T21:56:00+08:00",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-09-19T00:00:00+08:00",
    "developmentEnd": "2026-09-20T21:56:00+08:00",
    "archivedAt": "2026-12-03T15:52:00+08:00",
    "relatedIds": [
      "paper-ui-20261203"
    ]
  },
  "title": {
    "zh-cn": "早期纸片设置：从单纸展开到控制器图解",
    "en": "Early paper settings: from a single unfolding sheet to controller diagrams"
  },
  "summary": {
    "zh-cn": "历史补录：9 月 19–20 日的暂停与设置研发，追溯纸张身份、焦点、标题笔触、设备图解与失败试验。",
    "en": "Retrospective of September 19–20 pause and settings work: sheet identity, focus, title strokes, device diagrams and failed experiments."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "单纸展开｜参考 RDR2 的灰度定格、冲击和扇形菜单。设置小卡实际 FanPaperBody 移入 SettingsExpansion，四边形插值至 12 点轮廓，1700×1087、偏移(115,-48)，关闭恢复父节点和形状；六分类依次出现、逆序关闭。左侧布局不得擅改。",
      "en": "Single-sheet expansion | Inspired by RDR2's freeze and impact, the actual FanPaperBody moves into SettingsExpansion, morphing four points to twelve at 1700×1087, offset (115,-48). Closing restores parent and shape; six tabs reveal sequentially and close in reverse. Preserve the left fan."
    },
    {
      "zh-cn": "纸张厚度｜暖白 RGB 244/242/234、alpha .995；远、中、接触影及边光尺寸增量 52×46、30×26、12×10、5×5，alpha .052/.068/.085/.105。用户认为阴影不足且偏黄，要求左卡未悬停对应未选顶部卡，实心对应展开和选中，悬停居中。后续近白纸规范替代试色。",
      "en": "Paper depth | Warm white RGB 244/242/234, alpha .995; far, middle, contact shadows and edge light grew by 52×46, 30×26, 12×10 and 5×5, alpha .052/.068/.085/.105. Shadows remained weak and paper too yellow; idle, hover and solid states should align across menus. Later near-white rules supersede these trials."
    },
    {
      "zh-cn": "交互语义｜短粗下划线表示焦点，细长表示展开或锁定；滑条和开关直接调节，不需 A 进入编辑，Dropdown 打开后 B 先关闭。焦点缩放 VisualRoot 避免与内容生长冲突。用户要求下划线随字宽且笔触中部对齐；X 鼠标可用、手柄跳过，B 模拟按压。",
      "en": "Interaction semantics | Short thick underline for focus, long thin for expanded/latched. Sliders and toggles respond directly without A-to-edit; B closes dropdown first. Scale VisualRoot to avoid competing with reveal. Underlines should follow text width and align their stroke body. X is mouse-accessible, skipped by controller focus; B simulates a press."
    },
    {
      "zh-cn": "逐笔绘制与语言缺陷｜音频标题双笔刷 226×31、166×15，alpha .28/.20，延迟 .04+order×.075 秒、约 .39 秒，非缩放时间。标题、控件、数值顺序出现。修复重复 Configure 捕获瞬时缩放与 TMP alpha 问题。其他页黑滑条底、深底深字、粗边框及多余引线被指出；语言切换未传播是严重缺陷，完整修复证据缺失。",
      "en": "Drawn-in content and locale defect | Audio labels use two strokes, 226×31 and 166×15, alpha .28/.20; delay .04+order×.075 seconds, about .39 seconds unscaled. Titles, controls and values appear in sequence. Fix repeated Configure capturing transient scale and TMP alpha. Other pages exposed black tracks, dark-on-dark text, heavy borders and redundant leaders. Locale propagation was a serious reported defect; full fix evidence is missing."
    },
    {
      "zh-cn": "标题失败与手调｜黄色底溢出；灰过渡、三色重叠、过细色片和尖锐双线因脏或平被否决。用户手调主笔 230×70、(95.1,-27.3)、scale(.85,1)、-5.2°、RGBA(38,43,49,199)；副笔 154×54、(72.4,-23)、(1,.97564)、2.858°、RGBA(72,78,86,148)。UI mesh 28→48 段，羽化 1.35/1.15 单位，18 段端帽，默认材质。",
      "en": "Title failures and manual tuning | Yellow backing overflowed; gray transitions, overlapping colors, thin scraps and angular double lines were rejected. Manual main stroke: 230×70, (95.1,-27.3), scale(.85,1), -5.2°, RGBA(38,43,49,199); flick: 154×54, (72.4,-23), (1,.97564), 2.858°, RGBA(72,78,86,148). UI mesh 28→48 samples, feather 1.35/1.15 units, 18-segment caps, default material."
    },
    {
      "zh-cn": "控制器图解｜要求宽比例正面简笔、透明底、无品牌标、ABXY 单色、LS/RS、十字键单引线加四方向纵排。多次失败为 X/B 引线起点错误和擅改构图。最终用提供的两张 PNG 覆盖正式 Sprite、保留 GUID、修复临时场景 override。1672×941 与 1774×887；DS5 左摇杆与十字引线仍有疑点。",
      "en": "Controller diagrams | Wide front-view line art, transparency, no logo, monochrome ABXY, LS/RS and one D-pad leader plus stacked directions. Repeated failures were wrong X/B origins and unrelated composition changes. Supplied PNGs replaced existing Sprites, preserving GUIDs and repairing a temporary scene override. 1672×941 and 1774×887; DS5 left-stick/D-pad leaders remain questionable."
    },
    {
      "zh-cn": "最终布局要求｜删除旧线和重复按键名，功能文字直接贴对应标号旁，不做独立左右说明列。标题和切换按钮上移但不改标题样式，图放大，复用通用按钮状态。会话末尾仅见读取源码；后续 f37465d 含 980×551、scale 1.38、隐藏旧 ArrowLine/Tip、动态 actionText。现行源码按有效绑定路径去重动作名、空项隐藏。",
      "en": "Final layout request | Remove old leaders and duplicate button names; place action text beside each matching symbol, not in separate columns. Raise heading and selectors without restyling the heading, enlarge art and reuse common button states. Visible conversation ends at inspection; later f37465d contains 980×551, scale 1.38, hidden legacy ArrowLine/Tip and dynamic actionText. Current source deduplicates actions by effective binding path and hides empty entries."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "Git 与历史测试",
        "en": "Git and historical tests"
      },
      "detail": {
        "zh-cn": "2762c77（09-19）、f37465d（09-21 00:58）、ddfe038（09-22）。历史报告单纸展开时四个 FanPaperBody、一个大纸、无重复小纸；关闭阴影清零。09-22 文档记录四项 1280×720 PlayMode、1920×1080 四语言标题复测及 TMP 截断检查通过，非本次复测。",
        "en": "2762c77 (Sep 19), f37465d (Sep 21 00:58), ddfe038 (Sep 22). Historical report: four FanPaperBody objects, one expanded sheet, no duplicate; depth clears on close. Sep 22 records four 1280×720 PlayMode passes, 1920×1080 four-locale heading retest and TMP truncation checks, not new tests."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "精确开工时间未知，09-19 为 Git 基线日期。早期会话截断，候选图、后续颜色及下划线参数、完整测试日志缺失。截图为 09-22 后续实机，非 09-20 验收。12 月暂停已冻结，后续规范优先。",
      "en": "Exact start time unknown; Sep 19 is the Git baseline date. Truncated history leaves missing candidates, later color and underline parameters and full test logs. Captures are later Sep 22 runtime evidence, not Sep 20 acceptance. December pause freeze and later rules take precedence."
    }
  ],
  "nextStep": {
    "zh-cn": "以现行冻结规范及真实绑定为准，核对两种设备图的引线拓扑、各语言文字位置和返回焦点。",
    "en": "Maintain current freeze rules and actual bindings; verify leader topology, localized labels and return focus for both devices."
  },
  "comparison": [],
  "gallery": [
    {
      "file": "settings-early-20260922-controller.webp",
      "title": {
        "zh-cn": "09-22 后续控制器页",
        "en": "Sep 22 later controller page"
      },
      "caption": {
        "zh-cn": "UnifiedSettings 历史实机，1920×1080，后续版本，非本会话最终验收。",
        "en": "UnifiedSettings historical runtime, 1920×1080, later revision, not final acceptance of this conversation."
      },
      "width": 1920,
      "height": 1080
    },
    {
      "file": "settings-early-20260922-audio.webp",
      "title": {
        "zh-cn": "09-22 后续音频页",
        "en": "Sep 22 later audio page"
      },
      "caption": {
        "zh-cn": "UnifiedSettings 历史实机，1920×1080，后续版本，非本会话最终验收。",
        "en": "UnifiedSettings historical runtime, 1920×1080, later revision, not final acceptance of this conversation."
      },
      "width": 1920,
      "height": 1080
    },
    {
      "file": "settings-early-20260922-language.webp",
      "title": {
        "zh-cn": "09-22 后续语言页",
        "en": "Sep 22 later language page"
      },
      "caption": {
        "zh-cn": "UnifiedSettings 历史实机，1920×1080，后续版本，非本会话最终验收。",
        "en": "UnifiedSettings historical runtime, 1920×1080, later revision, not final acceptance of this conversation."
      },
      "width": 1920,
      "height": 1080
    }
  ]
},
{
  "id": "gameplay-content-first-20261130",
  "date": "2026-11-30T20:25:00+08:00",
  "archive": {"type":"retrospective","developmentStart":"2026-11-30T20:25:00+08:00","developmentEnd":"2026-11-30T23:59:59+08:00","archivedAt":"2026-12-03","relatedIds":["3c-general-character-pipeline-20261130","hd-2d-cinematics-entry-20261201","v072-adventure-design","gameplay-world-direction-20261130"]},
  "designOnly": true,
  "title": {
    "zh-cn": "从系统积累到实际内容：区域探索与首小时体验构想",
    "en": "From system building to playable content: regional exploration and the first hour"
  },
  "summary": {
    "zh-cn": "11月30日晚的早期设计讨论：以真实关卡内容驱动已有系统，从独立单关延伸到情绪区域探索。本篇为设计历史补录，后续玩法细节另见 12月2—3日记录。",
    "en": "An early November 30 design discussion: let actual levels drive the existing systems and extend standalone challenges into emotional regional exploration. This retrospective precedes the December 2–3 adventure record."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "研发动机｜经过长期系统开发，3C、情绪、镜头、对话、编辑器及多人已有基础，实际可玩关卡仍主要来自最初48小时原型。下一步需要让这些能力在一段真实旅程中发挥作用，衡量内容而非系统数量。",
      "en": "Motivation | Movement, emotions, cameras, dialogue, editors and multiplayer had substantial foundations, while playable levels still largely came from the original 48-hour prototype. The next step was to put those capabilities to work in an actual journey, measuring content rather than the number of systems."
    },
    {
      "zh-cn": "三种尺度｜《怪物猎人》启发分域营地而非限时接任务；《空洞骑士》启发域内支路、折返、连通与捷径；《蔚蓝》启发精密平台挑战、高频死亡和快速重试。三域各自探索，无需物理连成一张巨大地图。",
      "en": "Three scales | Monster Hunter informs regional camps, not timed quest loops; Hollow Knight informs branching routes, return journeys and shortcuts within regions; Celeste informs precision platforming, frequent deaths and rapid retries. The three regions need not form one seamless physical map."
    },
    {
      "zh-cn": "共享核心｜官方世界承担探索、叙事及成长，情绪切换和逐步解锁的主动技能改变运动与空间。多人可利用探索掌握的地形与路线，工坊保留独立关卡、合集和挑战，后期卡牌仍只是扩展方向。",
      "en": "A shared core | The official world provides exploration, narrative and progression. Emotion switching and gradually unlocked active abilities change movement and space. Multiplayer can reuse learned terrain and routes; the Workshop keeps standalone levels, collections and challenges. Cards remain a potential late-game extension."
    },
    {
      "zh-cn": "早期区域草案｜以平静域为例，提出营地—基础地形—情绪机关—检查点—远处地标—探索奖励的路线，并以解锁捷径返回营地。重点是目的地可见、中途休息与探索记忆，而不是确定实际关卡数或坐标。聊天中的线图为结构草案，并未成为 Unity 地形。",
      "en": "Early region sketch | A Calm-region route was proposed: camp, basic terrain, emotion mechanisms, checkpoint, distant landmark and exploration reward, with an unlockable return shortcut. The aim was visible destinations, resting points and spatial memory, not a fixed level count or coordinates. The chat diagram was a structural sketch, not Unity terrain."
    },
    {
      "zh-cn": "首小时提案｜从打开游戏、初次控制、抵达营地，到首次进入情绪域、获得能力并完成探索，用完整体验检查已有系统。首小时只是设计方法，具体时长、技能次序及路线未定。随后讨论转向角色美术与统一入口。",
      "en": "First-hour proposal | Trace the experience from launch and initial control to camp, the first region, a new ability and a completed exploration segment. This was a design method, not a fixed duration, route or unlock sequence. Discussion then moved to character art and a unified entry."
    },
    {
      "zh-cn": "后续关系｜12月2—3日进一步明确保留每日挑战（参考《死亡细胞》）、原独立关卡、多人和工坊，并加入角色/技能/背包/任务/地图的冒险信息层。该后续记录补足本篇未决问题，不代表早期草图已实现。",
      "en": "Later decisions | December 2–3 clarified daily challenges inspired by Dead Cells, original standalone levels, multiplayer, Workshop and a character/ability/inventory/quest/map adventure layer. The later record extends this early discussion; it does not establish implementation of the original sketch."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "设计方向",
        "en": "Design direction"
      },
      "detail": {
        "zh-cn": "内容优先与情绪核心得到后续规划延续；具体蓝域首段、首小时路线仍待验证。",
        "en": "Content-first development and emotions remain in the later direction; the first Calm route and first-hour flow are unvalidated."
      }
    },
    {
      "title": {
        "zh-cn": "证据边界",
        "en": "Evidence boundary"
      },
      "detail": {
        "zh-cn": "本轮无游戏代码或测试；配图是后续已有基础留档。",
        "en": "No game code or tests in this discussion; the image is a later record of inherited foundations."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "未确定正式关卡、敌人、主动技能内容及区域开放次序；不将提案写成已实现功能。",
      "en": "Actual levels, enemies, ability content and region order are undecided; proposals are not released features."
    },
    {
      "zh-cn": "确切的晚间各轮分钟无法恢复，时间线以已知会话开始时间定位。",
      "en": "Individual evening timestamps are unavailable; the chronology is anchored to the known start of the conversation."
    }
  ],
  "nextStep": {
    "zh-cn": "用现有素材先制作含两营地、检查点、实际挑战及捷径的小型灰盒，验证后再扩展世界和信息层。",
    "en": "Use existing assets to build a small greybox with two camps, checkpoints, actual challenges and a shortcut; expand the world and information layer after validation."
  },
  "comparison": [],
  "gallery": [
    {
      "file": "emotion-wave-joy-50.webp",
      "title": {
        "zh-cn": "既有能力对照 · 情绪切换",
        "en": "Inherited capability · emotion switching"
      },
      "caption": {
        "zh-cn": "另一个动效专项的真实 Unity 关卡留档（12月2日前后），仅说明共享核心；不是本轮或新区域演示。",
        "en": "Actual Unity level capture from the separate emotion-VFX study (around December 2). Context only, not this discussion's output or a new region."
      },
      "width": 1440,
      "height": 810
    }
  ]
},
{
  "id": "3c-general-character-pipeline-20261130",
  "date": "2026-11-30T20:25:00+08:00",
  "archive": {"type":"retrospective","developmentStart":"2026-11-30T20:25:00+08:00","developmentEnd":"2026-12-01T01:56:00+08:00","archivedAt":"2026-12-03","relatedIds":["gameplay-content-first-20261130","hd-2d-cinematics-entry-20261201"]},
  "designOnly": true,
  "title": {
    "zh-cn": "主角重设计与三渲二：从工具生产到专业美术协作",
    "en": "Character redesign and 3D-to-2D animation: from asset tools to art collaboration"
  },
  "summary": {
    "zh-cn": "11月30日晚至12月1日凌晨的角色生产方向：借鉴《死亡细胞》的三渲二动画，以专业设计确立主角视觉身份，再验证工具和动作管线。尚未实施。",
    "en": "A character production direction discussed from the evening of November 30 to early December 1: use Dead Cells' 3D-to-2D animation approach, establish visual identity with professional art design, then validate tools and motion production. Not implemented."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "原始方向｜计划利用内测美术资产编辑器重构主角，并使用《死亡细胞》式三渲二动画。借鉴的是模型、骨骼、动作及离线帧的生产方法，而非将整部作品转成像素美术。工具的拓扑、绑定及动画导出能力尚未核实。",
      "en": "Original direction | Use an early-access art asset editor to redesign the protagonist and adopt a Dead Cells-style 3D-to-2D animation pipeline. The inspiration is model, rig, animation and offline frames, not a conversion of the whole game to pixel art. Tool topology, rigging and animation export capabilities are unverified."
    },
    {
      "zh-cn": "候选管线｜角色概念→生成或建模→Blender 修整、绑定及动作→固定侧视角渲染 Sprite 序列→Unity 横版。源资产还可供 HD-2D 世界角色或立绘使用；多向帧、实时3D及立绘再处理均只是候选。",
      "en": "Candidate pipeline | Character concept, asset generation or modeling, Blender cleanup/rig/animation, fixed side-view sprite rendering, and Unity integration. Source assets might also support the HD-2D avatar or portraits; multidirectional frames, real-time 3D and portrait paint-over are options, not decisions."
    },
    {
      "zh-cn": "视觉取舍｜《GRIS》的绘画感、《空洞骑士》的剪影辨识、《TUNIC》的几何化造型可为角色视觉探索提供参考。三情绪拟通过姿态、重心、节奏、衣物与面具差异表达，黑白画面也应可读。平静舒展、快乐上扬、愤怒前倾均为草案，不改变既有情绪几何规则或3C参数。",
      "en": "Visual tradeoffs | GRIS's painterly feel, Hollow Knight's silhouettes and TUNIC's geometric forms are references. Emotional states could differ through posture, weight, timing, clothing and mask shape, remaining readable even in monochrome. Relaxed Calm, buoyant Joy and forward-leaning Anger are sketches, not changes to existing geometry rules or movement parameters."
    },
    {
      "zh-cn": "最小验证｜一个主角、三面具、一套骨骼，待机/跑步/跳跃/下落/落地/冲刺六类动作，以及固定视角渲染模板。先实装验证剪影、枢轴、落地位置、情绪动作辨识与操作时序，后续再扩展敌人与NPC，避免先建庞大工具。",
      "en": "Minimal validation | One protagonist, three masks, one rig, idle/run/jump/fall/land/dash, and a fixed-camera render template. First validate silhouette, pivot, grounding, emotional readability and input timing in actual play; expand to enemies and NPCs later rather than building a large tool first."
    },
    {
      "zh-cn": "协作方向调整｜讨论转向邀请曾共同完成 Game Jam 美术的专业合作者参与主角及视觉语言探索。开发者负责玩法、世界与技术，美术负责概念及三视图，模型和动作生产由实际能力决定。工具仍有价值；不是弃用三渲二，也没有确定外包或合作。",
      "en": "Collaboration pivot | The discussion shifted toward involving professional artists from a previous Game Jam in protagonist and visual-language exploration. The developer owns gameplay, world and technology; artists lead concepts and turnarounds, with production roles depending on capability. The tools remain useful; neither abandoning 3D-to-2D nor signing a collaboration was decided."
    },
    {
      "zh-cn": "既有基线｜10月26日世界角色曾共用11帧待机、7帧跑步和单张上升/下落姿势，落地0.1秒最大4%压缩；逐帧覆盖纹理保留面具白色高光，使用共享资源和 MaterialPropertyBlock。原19项定向PlayMode通过属于旧管线，不是三渲二试验。",
      "en": "Inherited baseline | The October 26 world avatar shared 11 idle frames, 7 run frames and one rise/fall pose each, with 0.1-second landing compression up to 4%. Per-frame coverage masks preserved white mask highlights; shared assets and MaterialPropertyBlock supported rendering. The historical 19 targeted PlayMode passes concern that older pipeline, not a 3D-to-2D experiment."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "方向而非交付",
        "en": "Direction, not delivery"
      },
      "detail": {
        "zh-cn": "用户提出三渲二并倾向专业美术；具体合作、造型和工具尚未确定。",
        "en": "The developer proposed 3D-to-2D and leaned toward art collaboration; no final collaboration, design or tool decision."
      }
    },
    {
      "title": {
        "zh-cn": "原始素材",
        "en": "Existing assets"
      },
      "detail": {
        "zh-cn": "配图为 v034 已有角色场景记录，非新模型或动画。",
        "en": "The image is a v034 capture of existing characters, not a new model or animation."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "本轮没有新模型、骨骼、动画序列、Shader、代码或测试，没有前后对照实机。",
      "en": "No new model, rig, animation sequence, shader, code or test was produced; no before/after runtime capture exists."
    },
    {
      "zh-cn": "早期每轮分钟及内测工具详细能力未恢复，未公开私人合作信息。",
      "en": "Individual timestamps and detailed tool capabilities are unavailable; private collaboration information is omitted."
    }
  ],
  "nextStep": {
    "zh-cn": "先确定主角概念与合作意愿，核实工具能力，再制作一套动作验证；运动与动画状态保持分离。",
    "en": "First establish the character concept and collaboration interest, verify the tool, then test one animation set; keep movement and animation state separate."
  },
  "comparison": [],
  "gallery": [
    {
      "file": "v034-world-dialogue.png",
      "title": {
        "zh-cn": "历史 v034 · 营地角色",
        "en": "Historical v034 · camp characters"
      },
      "caption": {
        "zh-cn": "既有世界对白的实际截图，只用于说明原角色视觉基础；不是角色重设计成果。",
        "en": "Actual existing world-dialogue capture, included only as character context; not a redesign result."
      },
      "width": 1280,
      "height": 720
    }
  ]
},
{
  "id": "hd-2d-cinematics-entry-20261201",
  "date": "2026-12-01T15:55:00+08:00",
  "archive": {"type":"retrospective","developmentStart":"2026-12-01T01:56:00+08:00","developmentEnd":"2026-12-01T16:03:00+08:00","archivedAt":"2026-12-03","relatedIds":["gameplay-content-first-20261130","3c-general-character-pipeline-20261130","v072-adventure-design"]},
  "designOnly": true,
  "title": {
    "zh-cn": "真实世界作为游戏入口：一镜到底与进度渐显",
    "en": "The real world as the game entrance: continuous camera and progressive world reveal"
  },
  "summary": {
    "zh-cn": "12月1日确认的 HD-2D 设计方向：保留近景山崖与面具，主菜单、选档与角色入口共享真实3D世界；存档和关卡进度随镜头推进渐显。V0.1 设计文档已形成，尚未实装。",
    "en": "HD-2D direction agreed on December 1: retain the foreground cliff and mask, share the actual 3D world across the menu, save selection and character entry, and reveal save/level progress during transitions. A V0.1 design document exists; implementation remains open."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "01:56 原始构想｜保留远景与右侧近处山崖面具；点击开始后摄像机前移，存档出现，山崖自然出画；确认存档后镜头再推进至角色。真实3D背景替代独立菜单背景，不另设解释进入世界的开场过场。",
      "en": "01:56 original idea | Keep the vista and nearby cliff with a mask on the right. On Start, move the camera forward, reveal the saves and let the cliff leave the frame naturally. After selection, continue toward the character. The actual 3D world replaces an independent menu background, eliminating a separate entrance cutscene."
    },
    {
      "zh-cn": "统一空间｜主菜单是公共世界初始状态，选档是同一空间中的另一个镜头状态，选档后恢复营地与对应进度，抵达后才交还控制权。保留现有四槽存档与交互；聊天四阶段图的卡片数量与镜头位置只是示意。",
      "en": "Unified space | The menu presents a common initial world, save selection is another camera state in that space, and selection restores the camp and progress before handing control back. Preserve the four save slots and interaction; card counts and camera positions in the chat sketches were illustrative."
    },
    {
      "zh-cn": "15:55 用户补充｜宏观构图颜色、局部景观可随关卡进度变化，选择关卡载入后也可渐显。不同存档共享主体地貌，新增岛屿可以初始化后从云中显现或长出；营地状态、建筑、NPC等可根据进度恢复。",
      "en": "15:55 addition | The developer confirmed that global composition, color and local scenery may evolve with level progress, and selected levels may also reveal gradually on load. Saves share the underlying landscape; new islands may emerge or grow after initialization, while camp state, buildings and NPCs restore according to progress."
    },
    {
      "zh-cn": "状态分层｜基础世界、存档进度世界、动态环境三个职责，不强制三个独立场景。变化可发生于整体色调、区域景观、地标与细节；新增岛屿须遵循原三域构图。颜色变化不预设从灰到艳或荒芜到繁荣，具体叙事含义未定。",
      "en": "State layers | Common world, saved progression and dynamic environment are three responsibilities, not necessarily three scenes. Changes may affect global palette, regions, landmarks and details; islands must respect the established composition. No predetermined gray-to-vivid or barren-to-prosperous arc is imposed; narrative meaning remains open."
    },
    {
      "zh-cn": "加载与演出｜镜头、存档恢复与渐显可并行。远景资产与色调柔和出现，近景可在抵达前准备；首次取得进度可更有仪式感，恢复旧进度应克制。视觉渐显不能替代真实加载完成，碰撞、角色及交互准备后才允许控制。相对时序草图无绝对秒数。",
      "en": "Loading and presentation | Camera motion, save restoration and reveal can overlap. Distant assets and color can emerge softly while nearby content prepares before arrival. First-time progression may be more ceremonial than restoration. Visual reveal is not proof of readiness: collision, character and interactions must be ready before control. The timing sketch specified no absolute seconds."
    },
    {
      "zh-cn": "情绪与长期进度｜即时面具切换和长期探索变化独立保存/应用：前者建立于当前世界状态之上，不能覆盖长期进度。可复用材质与过渡能力，但没有新的 Shader 或状态字段定案。",
      "en": "Emotion versus lasting progress | Immediate mask switching and persistent exploration changes are distinct: transient effects build on the current world state and must not overwrite persistent progress. Material and transition mechanisms may be reused, but no new shader or state schema was finalized."
    },
    {
      "zh-cn": "恢复规则衔接｜11月30日已提出新档中央营地、营地直达、域内退出回最后激活检查点。一镜到底不能迫使所有读档先回营地或二次选关；从3D进入2D的具体方式仍待验证。返回主菜单反向镜头与音乐连续均为建议，非确认实现。",
      "en": "Restore rule | The November 30 direction specified central camp for new saves, direct camp restoration and the last activated checkpoint for exits inside a region. A continuous entrance must not force all saves back through camp or another selection; the exact 3D-to-2D transition is unresolved. Reverse menu travel and continuous music were suggestions, not committed implementations."
    },
    {
      "zh-cn": "工程基础｜v066 已有正式世界场景、三域与节点，原接入记录为102可见网格、18节点及三个定向PlayMode通过；此处仅继承其空间和既有入口能力。12月1日留存的 Unity 眺望图不是新开场演出的截图。",
      "en": "Engineering foundation | The v066 integration already had a world scene, three regions and nodes; its historical record lists 102 visible meshes, 18 nodes and three targeted PlayMode passes. This supplies spatial and entry foundations only. The December 1 Unity vista capture is not a screenshot of the proposed opening."
    },
    {
      "zh-cn": "构建顺序｜先白模统一空间与入口机位，再验证连续入场、不同测试存档及渐显，之后结合实际关卡和美术演出精修。该顺序限于入口构想，不能取代内容优先的主线研发。",
      "en": "Validation sequence | First use a greybox for common space and entry framing, then validate continuous entry, differing saves and reveals, then integrate actual levels and polish presentation. This sequence is specific to the entrance proposal, not a replacement for content-first development."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "方向确认",
        "en": "Direction confirmed"
      },
      "detail": {
        "zh-cn": "用户明确认可一镜到底及世界随进度变化；V0.1 于当日写入本地文档。",
        "en": "The developer confirmed the continuous entrance and world progression; V0.1 was saved locally that day."
      }
    },
    {
      "title": {
        "zh-cn": "证据区分",
        "en": "Evidence boundary"
      },
      "detail": {
        "zh-cn": "本对话无入口实装、轨迹/渐显参数或测试；v066 与旧截图属于已有基础。",
        "en": "No entrance implementation, motion/reveal parameters or tests in this conversation; v066 and existing captures are inherited evidence."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "完整入口、选档恢复渐显及二维衔接未验收。源文档最后写入约16:03；历史补录不解除任何冻结。",
      "en": "The complete entrance, save reveal and 2D transition remain unvalidated. The original document was written around 16:03; this retrospective does not lift any freeze."
    },
    {
      "zh-cn": "无实际一镜到底截图或历史演出文件；不重造前后效果。",
      "en": "No actual continuous-entry screenshots or historical sequence files were produced; no fabricated comparison."
    }
  ],
  "nextStep": {
    "zh-cn": "用少量测试存档和白模验证镜头/交互/加载并行、恢复锚点及异常回退，保留当前关卡内容优先顺序。",
    "en": "Use a small set of test saves and a greybox to verify camera, interaction, asynchronous loading, restoration anchors and failure recovery while retaining content-first priorities."
  },
  "comparison": [],
  "gallery": [
    {
      "file": "spatialstudy110-comparison-unity-look06.png",
      "title": {
        "zh-cn": "12月1日 · 既有 Unity 三域眺望",
        "en": "December 1 · existing Unity regional vista"
      },
      "caption": {
        "zh-cn": "12月1日历史运行留档（Look06），仅用于说明共享真实世界基础，非一镜到底入口验收。",
        "en": "Historical December 1 runtime capture (Look06), showing the inherited real world, not acceptance of a continuous entrance."
      },
      "width": 1280,
      "height": 720
    }
  ]
},
  {
    id: "dialogue-layout-20261120",
    designOnly: true,
    date: "2026-11-20T19:15:00+08:00",
    archive: { type: "retrospective", developmentStart: "2026-11-20T19:15:00+08:00", developmentEnd: "2026-11-20T19:15:00+08:00", archivedAt: "2026-12-03", relatedIds: ["v021", "v034", "v035"] },
    title: text("对白布局研究：角色站位与选项阅读动线", "Dialogue layout study: speaker sides and choice reading flow"),
    summary: text("历史补录：从 11 月 20 日的行业布局讨论出发，追溯 v021 左侧玩家与左侧选项，到后续 NPC 左、玩家右、选项靠右且文字左对齐的固定布局。讨论本身未实施，后续源码和历史截图另行标注。", "Retrospective: the 20 November layout discussion, from v021's player and choices on the left to the later fixed NPC-left, player-right arrangement with right-hand, left-aligned choices. The discussion itself shipped no changes; later source and historical captures are identified separately."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("设计问题｜已存在横版及世界地图共享的对白系统，需要明确三个独立变量：立绘站位、选项容器所在侧、选项文字的对齐方式。固定角色身份和保持阅读起点是本轮讨论的目标。", "Design question | With shared dialogue already in place for side-view levels and the world map, distinguish three variables: portrait sides, choice container placement and choice text alignment. Stable identity and a stable reading origin motivate the study."),
      text("参考研究｜当时讨论了《女神异闻录5》的可变肖像布局、《博德之门3》的电影式镜头和底部选项、《上古卷轴5》的右侧选项区、《极乐迪斯科》的纵向阅读区，以及视觉小说的可变立绘。它们提供不同空间组织思路；原始截图及逐款检索证据未保留，不能据此宣布行业统一标准。", "Reference study | The discussion considered Persona 5's flexible portraits, Baldur's Gate 3's cinematic framing and bottom choices, Skyrim's right-side choices, Disco Elysium's vertical reading area, and flexible visual-novel staging. These suggest different spatial models; original captures and per-game research evidence are unavailable, so no universal industry rule is claimed."),
      text("三个方案｜A：选项组右置，文字左对齐；长短选项共用起笔位置，推荐优先原型。B：组选项右置且文字右对齐，外缘整齐但文字起点漂移。C：选项居中，适合少量短文本，但长分支比较可能更困难。B/C 为当时的非首选，并非用户明确否决。", "Three alternatives | A: right-hand group, left-aligned text, recommended for a prototype because short and long choices share a reading origin. B: right-hand group with right-aligned text, a tidy outer edge but varying line starts. C: centered options, suitable for a few short lines but less convenient for longer branches. B and C were alternatives, not explicit user rejections."),
      text("原型建议｜NPC 左、玩家右，正文固定左对齐；让回应靠近玩家一侧。建议选项在底部框右上方独立展开而非替换 NPC 的最后一句，纵向排列并支持手柄导航。当时还提出框内姓名、双立绘明暗区分；这些均未在该次对话中实现或验收。", "Prototype proposal | NPC left, player right, and fixed left-aligned dialogue; place responses near the player. Prefer choices independently above the box rather than replacing the NPC's final line, with vertical navigation and controller support. In-box names and dimming inactive portraits were also proposed; none was implemented or approved in that conversation."),
      text("时间线｜11 月 12 日 v021 实际记录玩家左、NPC 右、选项靠左（5083058、af1de7e、7e23787）。11 月 20 日 13:43 的 e29cc61 及 13:48 的 713efe2 已先行交付 v034 纸片对白；本次布局讨论发生于当日 19:15。不能把当日下午之前的功能归入本次成果。", "Timeline | v021 on 12 November actually recorded player left, NPC right and choices left (5083058, af1de7e, 7e23787). On 20 November, e29cc61 at 13:43 and 713efe2 at 13:48 had already delivered v034 paper dialogue. The layout study occurred at 19:15 that day and cannot claim earlier work."),
      text("后续固定布局｜11 月 26 日 2fdc743 及后续文档确立 NPC 左、玩家右、独白发言者左、选项始终右；11 月 28 日公开 v035 社区关卡实机记录右侧选项。后续与建议一致的部分已落地，但无法从时间关联证明该对话直接促成提交。", "Later fixed layout | On 26 November, 2fdc743 and the updated rules established NPC left, player right, solo speaker left and choices always right. The 28 November v035 community-level capture shows right-side choices. Later implementation agrees with parts of the proposal, but timing alone cannot establish causation."),
      text("实现核查｜DialogueBox.SetPresentationMode 在会话入口确定布局，ApplyPresentationLayout 按 NPC 对谈或独白设置身份侧，SetHorizontalSide 镜像水平 anchor、pivot 与 offset 而保留垂直位置。选项根节点固定右、TMP 文字 MidlineLeft；24/19.5/54 设计像素分别是左内边距、焦点偏移、右内边距。参数为当前源码读值，非本次试调。", "Implementation review | DialogueBox.SetPresentationMode fixes the layout at entry; ApplyPresentationLayout selects identity sides for conversations and monologues. SetHorizontalSide mirrors horizontal anchors, pivot and offsets while retaining vertical position. Choices root is right, TMP labels are MidlineLeft; 24/19.5/54 design pixels are left padding, focus shift and right padding. These are source readings, not newly tuned values."),
      text("现行差异｜姓名签在纸框上沿之外，与可选立绘成组显示；不要求两人立绘始终出现。DialogueSpeakerProfile 保存角色身份与资料，EN_ShowDialogue 决定入口模式，分支和本地化沿用该模式。旧的框内姓名、双立绘明暗假设不得覆盖现行规范；世界地图常规对白是否使用立绘仍待评估。", "Current differences | Nameplates sit above the paper frame and appear with optional portraits; both portraits need not remain visible. DialogueSpeakerProfile stores speaker data, EN_ShowDialogue selects the entry mode, and branches and localization retain it. Old in-box name and two-portrait dimming proposals must not override current rules; everyday world-map portrait use remains under review.")
    ],
    checks: [
      { title: text("历史版本核查", "Historical version review"), detail: text("v021 记录 13 项 EditMode、12 项文字 PlayMode 及三项世界地图定向测试通过；v034 实施记录整合定向 62 项 EditMode、25 项 PlayMode 通过。历史测试非本次重跑。", "v021 records 13 EditMode, 12 text PlayMode and three targeted world-map checks passing; v034's integration log records 62 EditMode and 25 PlayMode passes. These are historical reports, not new runs.") },
      { title: text("源码与文档对照", "Source and documentation"), detail: text("现有布局方法、TMP 对齐、共享 Prefab 入口及 11 月 26 日更新的统一对白规范一致。", "The current layout methods, TMP alignment, shared prefab entry and unified dialogue rules updated on 26 November agree.") }
    ],
    limitations: [
      text("本会话仅一轮调研问答，没有实现、实机截图、用户验收或实测参数变化；本次补录不执行 Unity 运行测试，也不改变任何游戏逻辑。", "This conversation contains one research exchange and no implementation, runtime capture, user acceptance or measured tuning. This archive runs no new Unity tests and changes no game logic."),
      text("所附图来自此前已公开的真实开发样板，版本与分辨率不同，非同机位逐帧比较，也不代表当前实机验收。正式角色素材、多 NPC 演出及不同语言的最终视觉仍需按实际需求验证。", "Images are previously published real development fixtures with different versions and resolutions, not a frame-matched comparison or current runtime acceptance. Final character assets, multi-speaker staging and localized presentation still require validation as needed.")
    ],
    nextStep: text("继续维护以现行统一 NPC 对话规范、共享 DialogueBox 与已有输入行为为准。复核长译文、独白、无立绘、手柄和分支构图时使用真实关卡，不回退历史方案。", "Maintain the current unified NPC dialogue rules, shared DialogueBox and existing input behaviour. Review long translations, solo lines, missing portraits, controller use and branch framing in actual levels without reverting to historical layouts."),
    comparison: [],
    gallery: [
      image("v021-choices-left.png", "v021 · 旧版左侧选项", "v021 · old left-hand choices", "11 月 12 日 Windows 开发版真实截图，旧布局，1600×900。", "Actual 12 November Windows development capture, old layout, 1600×900.", 1600, 900),
      image("v035-dialogue.webp", "v035 · 后续右侧选项", "v035 · later right-hand choices", "11 月 28 日公开社区关卡样板，1280×720；不同场景和版本，不是同机位比较。", "Community-level fixture published 28 November, 1280×720; a different scene and version, not a matched shot.", 1280, 720),
      image("v021-player-left.png", "v021 · 玩家在左", "v021 · player on the left", "11 月 12 日实机旧方案，测试角色素材。", "12 November runtime, old layout using test speaker assets.", 1600, 900),
      image("v021-npc-right.png", "v021 · NPC 在右", "v021 · NPC on the right", "同一旧版开发构建，正文起点保持不变。", "Same historical development build; the text origin remains stable.", 1600, 900)
    ]
  },
{
  "id": "yellowstudy14-terrain-skill-retrospective",
  "date": "2026-12-02T10:33:19+08:00",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-12-01T20:31:39+08:00",
    "developmentEnd": "2026-12-02T10:33:19+08:00",
    "archivedAt": "2026-12-03T15:45:00+08:00",
    "relatedIds": [
      "yellowstudy08-compact-framing",
      "yellowstudy09-hill-relief",
      "yellowstudy11-foreground-masses",
      "yellowstudy13-continuous-terraced-highland",
      "worldmap-v066-terrain-research-20261203",
      "yellowstudy16-integrated-hill-country"
    ]
  },
  "title": {
    "zh-cn": "黄域地貌研究补录 · 从前崖体量、连续高原到侵蚀工具链",
    "en": "Yellow terrain retrospective · From foreground scarps to continuous highlands and erosion tools"
  },
  "summary": {
    "zh-cn": "补录12月1日晚至2日上午的 Study07–14、Blender Skills 实验与失败原因。真实模型和渲染保留；未形成可替换正式 V066 的新资产。",
    "en": "Retrospective archive of Studies 07–14 and Blender skill experiments from December 1–2. Actual models and renders survive; none became a replacement for production V066."
  },
  "technicalStatus": "pending",
  "artStatus": "revision-needed",
  "changes": [
    {
      "zh-cn": "研究起点｜早期黄域缺少自然山川的尺度。母图决定三域空间、剪影、前后遮挡和高原形态；蓝金悬崖参考决定纵向岩层和不等宽、不等高的平面切削。黄域应宽广、前低后高、前部大台地与后方丘陵连续，右侧自然下降。固定眺望和原聚焦不动，蓝红营地不改。浮空城只是点缀。陆地不做曲面平滑，水可用曲线；先审无云几何，再审氛围。",
      "en": "Premise | Early Yellow lacked the scale of natural mountain country. The mother painting governs spatial hierarchy, silhouette, overlap and highland shape; the blue-gold cliff reference governs vertical geology and varied planar cuts. Yellow should be broad, lower in front, higher behind, with continuous forward benches and rear hills and a descending east flank. Preserve authored overview/focus cameras and the other regions and camp. Airborne ruins are accents. Land remains faceted; water may curve. Review cloud-free geometry before atmosphere."
    },
    {
      "zh-cn": "Study07–08：先收缩过大的范围｜12月1日20:31–20:34。收回前端长岩、重组右侧坡肩，保后高地。主网格736顶点1468面、独立鞍部37/70。相对06宽约2770→2058、深2425→1634（缩约26%和33%，场景单位），原机位下留白改善，但右侧长切面仍生硬。",
      "en": "Studies 07–08: reduce oversized mass | Dec 1, 20:31–20:34. Retract the long nose and reorganise eastern shoulders while preserving high rear terrain. Main mesh 736 vertices/1468 faces; saddle 37/70. Width about 2770 to 2058 and depth 2425 to 1634 (26% and 33% reduction, scene units) versus 06. Framing improves but the eastern long face remains stiff."
    },
    {
      "zh-cn": "Study09：起伏不是装饰｜20:39。局部细分长边，八处宽丘陵控制与三个浅鞍，主体1027/2050、鞍部61/118，最高标高399.64→437.08，平面不变；保留四风车与浮空城。用户反馈前面缺大块，说明单独增加小丘陵无法补足宏观体量。",
      "en": "Study 09: relief, not decoration | 20:39. Subdivide long upper edges, add eight broad hill controls and three shallow saddles. Main mesh 1027/2050, saddle 61/118, upper elevation 399.64 to 437.08 with unchanged plan bounds. Four mills and floating ruin remain. Feedback identifies missing major foreground masses: adding small hills alone cannot solve macro scale."
    },
    {
      "zh-cn": "Study10–11：前崖重组｜20:46–20:48，均从09出发。西宽岬、中前崖、东低肩分别为闭合多面岩体，底标高-460/-450/-395、外扩.09/.07/.06。Exact Boolean union仅在单连通、无非流形且体积增长时接收。10西岬合并出现33条非流形边被拒；11西东通过，中肩出现两个连通分量被拒，保留独立实体。11主580/1008、鞍61/118、中肩42/73，各自闭合但拼接仍明显。",
      "en": "Studies 10–11: reconstruct the scarps | 20:46–20:48, both branch from 09. Broad west headland, middle forward scarp and lower east shoulder are closed planar solids with bases -460/-450/-395 and flares .09/.07/.06. Accept exact Boolean union only for one connected component, zero non-manifold edges and increased volume. In 10 the western union fails with 33 non-manifold edges; in 11 west/east pass but the middle yields two components and remains separate. Main 580/1008, saddle 61/118 and middle 42/73 are individually closed; seams remain visible."
    },
    {
      "zh-cn": "回到两张原图｜母图中的上部是连续宽缓高原、下部是高差巨大的崖壁；参考图中的复杂性来自有组织的岩层、柱体和折角，而非随机三角面。提出上缓下陡、横向展开、纵向切削、大尺度连续小尺度破碎。用户授权继续尝试；没有确认新模型为最终标准。",
      "en": "Return to both references | The painting has wide rolling uplands above huge scarps; the cliff reference derives complexity from organised strata, pillars and breaks rather than random triangles. Establish broad continuous land and steep longitudinal planes, reserving fractures for smaller scales. Permission to explore is not final art approval."
    },
    {
      "zh-cn": "Study12：拓扑统一不等于自然｜12月2日00:08。独立从11重建48点轮廓、高程连续场（顶高405）、约130×125的内采样与约束Delaunay三角化；三层边壁下切至-497。单网格320顶点443面，水平包围范围较11仅略缩；旧体隐藏保存。聚焦和总览显示像整体挤出的台座，缺少自然山脚和区域尺度。",
      "en": "Study 12: topology is not naturalness | Dec 2, 00:08. Rebuild from 11 using a 48-point outline, continuous height field capped at 405, roughly 130×125 internal sampling and constrained Delaunay triangulation. Three wall tiers reach -497. One mesh with 320 vertices/443 faces; plan bounds only slightly reduced. Old terrain hidden for recovery. Focus and overview resemble an extruded pedestal, lacking natural foothills and regional mass hierarchy."
    },
    {
      "zh-cn": "Study13：次级台地的重复性｜00:09。同源11；在12方法上增强丘陵幅度125/103/91，顶高431，局部高斯内缩与五段边界生成前后错位台地。391/492，单连通。虽然消除独立拼石，次级台地却近似绕周缘连续，呈环状阶梯、等距竖壁感。否决为正式美术。",
      "en": "Study 13: repetitive terraces | 00:09, also from 11. Increase hill amplitudes to 125/103/91, cap height at 431, use local Gaussian recesses and five boundary stages for offset benches. 391 vertices/492 faces, one component. Independent stones disappear but subordinate terraces become almost continuous rings and regular vertical walls. Rejected as final art."
    },
    {
      "zh-cn": "工具链转向｜12月2日上午引入四个开源项目：blender-skills（地形/几何节点/QA）、cc-blender-skill（参考锁定与多视角/失败诊断）、blender-agent-skills（独立概念图验收）、Hesiod（节点地貌图）。37项技能及项目专属建模 Skill 共38项。专属规范锁定原参考、机位、版本隔离、实际渲染和视觉验收，不因工具安装而降低目标；概念画不能当精确正交图强行像素拟合。",
      "en": "Toolchain pivot | On Dec 2, introduce four open-source projects: blender-skills (terrain, geometry nodes, QA), cc-blender-skill (reference locking, multiview and diagnosis), blender-agent-skills (concept-target review), and Hesiod (terrain graphs). 37 imported skills plus one project-specific guide. Preserve references, cameras, isolated versions, actual renders and review gates. Installation does not lower the target; a painted panorama is not an exact orthographic template."
    },
    {
      "zh-cn": "实测而非假定兼容｜Blender 5.2.3实际生成129²顶点网格，尺度2000、高500、hills尺度640、seed17、热侵蚀30轮、terrace50；32768三角面、平均坡度18.54°、陡坡比例27.9%，16-bit高度图及1280×720预览导出成功。Geometry Nodes两种节点接口查询成功。Hesiod 旧示例因Windows默认GBK编码、NoiseFbm更名而失败；改UTF-8及CoherentNoise→Thermal→StrataTerrace→ExportHeightmap，257²节点图校验/编译/lint通过。官方v0.6.0运行包下载90秒超时，仅约7.94 MiB，不具备实际Hesiod出图证据。",
      "en": "Test instead of assuming compatibility | Blender 5.2.3 generated a 129² grid: size 2000, height 500, hills scale 640, seed 17, 30 thermal erosion passes and terrace 50. 32,768 triangles, mean slope 18.54°, steep-rock fraction 27.9%; 16-bit heightmap and 1280×720 preview exported. Two Geometry Nodes interfaces inspected. Hesiod's old example fails due to Windows GBK and renamed NoiseFbm; UTF-8 plus CoherentNoise→Thermal→StrataTerrace→ExportHeightmap validates, compiles and lints at 257². Official v0.6.0 binary download times out after 90 seconds, at about 7.94 MiB. No actual Hesiod render was verified."
    },
    {
      "zh-cn": "Study14：从11重来而非延续环阶｜10:33。实际使用environment-kits的hills噪声场（97²、size2200、scale570、4 octaves、seed31），归一至190、热侵蚀30轮、默认休止角33°，减均值后双线性采样。上部高程由前后抬升、东西下降、宽丘陵与浅鞍控制，后部混入旧表面最高权重.48；地貌起伏叠加.72，低台地.24。旧网格隐藏，不是保留原后部拓扑。",
      "en": "Study 14: restart from 11, not the ring | 10:33. Use environment-kits hills noise (97², size 2200, scale 570, four octaves, seed 31), normalise to 190, apply 30 thermal erosion passes at the default 33° talus angle, centre and bilinearly sample. Upper heights combine rear ascent, east descent, broad hills and saddles, blending old rear surface samples up to .48; relief weights .72 on top and .24 on the lower bench. Old meshes are hidden, not literally retained as rear topology."
    },
    {
      "zh-cn": "Study14结构｜14点局部上下崖缘与17点前台地，不再整圈退台；内采样100/82单位，种子147，共享两端接点与崖面，三段不等高基础，法线z>.58使用金色顶面，其余灰蓝崖壁，全部平面着色。四座风车沿实际表面落位，保浮空城。423顶点698面，单连通0非流形，范围x -1335..705、y -497..412、z 1972..3586。",
      "en": "Study 14 geometry | Fourteen-point upper/lower local scarp and 17-point forward bench rather than a continuous ring; interior samples at 100/82 units with seed 147, shared endpoints and scarp faces, three unequal foundation stages. Use gold for normal.z>.58, slate for the rest, all flat shaded. Reseat four mills and retain the airborne ruin. 423 vertices/698 faces, one component and zero non-manifold edges; bounds x -1335..705, y -497..412, z 1972..3586."
    },
    {
      "zh-cn": "失败复盘及后续｜Study14前部连续但外周仍像沿轮廓挤出，后丘不够辽阔；热侵蚀只能辅助基础地势，不能自动创造宏观构图、岩肩与纵向断崖。12–14均非正式模型。后续15–25及地标、局部切片实验另有总章，用户后来整体比较仍认可现有 V066 更好。当前正式基底仍为V066（以当前工程及最新授权为准），不恢复旧参数，不替换Unity。",
      "en": "Failure and later context | Study 14 joins the front bench, but the outer wall still reads as a perimeter extrusion and rear hills lack breadth. Thermal erosion supports a base field; it cannot establish composition, shoulders or longitudinal geology automatically. 12–14 are research only. Later 15–25, landmarks and local scarp experiments are documented in the broader chapter; the developer later preferred existing V066 overall. The documented production baseline remains V066, subject to current project and authorization; no Unity replacement or old parameter restoration."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "历史时间与版本",
        "en": "Historical dates and versions"
      },
      "detail": {
        "zh-cn": "07–14保存时间由源文件时间及原始构建/渲染记录核对；12/13/14均从同一11源哈希独立生成。补录时间独立，不代表今天新完成。",
        "en": "Source timestamps and original build/render logs establish dates; 12/13/14 independently use the same Study11 source hash. Archiving is separate from development."
      }
    },
    {
      "title": {
        "zh-cn": "几何保护",
        "en": "Geometry protection"
      },
      "detail": {
        "zh-cn": "07–14历史验证各保318个非黄域网格和54台相机；12–14均为单连通、0非流形。并非自交、运行时或完整美术验收。",
        "en": "Historical checks preserve 318 non-Yellow meshes and 54 cameras per study; 12–14 have one connected component and zero non-manifold edges. This is not full intersection, runtime or art validation."
      }
    },
    {
      "title": {
        "zh-cn": "真实图像",
        "en": "Actual images"
      },
      "detail": {
        "zh-cn": "复用历史保存的1280×720无云Blender渲染；不是实机运行图或补录时新生成图。Study14四图此前已纳入总章，本篇不重复上传。",
        "en": "Reuse actual historical 1280×720 cloud-free Blender views, not gameplay screenshots or new renders. Study14's four images were already archived in the broader chapter and are reused here."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "前一长对话触顶，Study01–06完整讨论、原始反馈逐字记录及早期传图过程未恢复；07–11由留存报告与文件补证。",
      "en": "The preceding conversation reached its limit. Full Studies 01–06 discussion, verbatim feedback and early image delivery are unavailable; 07–11 are corroborated by saved reports and files."
    },
    {
      "zh-cn": "12–14未获最终美术认可，未进行Unity导入、碰撞/节点回归或独立全项视觉验收。新工具不等于解决了自然切片问题；Hesiod运行程序未安装完成。",
      "en": "12–14 received no final art acceptance, Unity import, collision/node regression or complete independent review. New tools do not solve planar geology by themselves; the Hesiod runtime installation was incomplete."
    }
  ],
  "nextStep": {
    "zh-cn": "历史研究仅作对照。后续按总章和最新项目授权，从现行V066及原参考检查真实山川的宏观与中尺度结构，地标参与构图，先固定机位多视角验收再讨论Unity集成。",
    "en": "Use these studies only as comparisons. Follow the broader archive and current authorization: evaluate actual macro and middle-scale geology from production V066 and the original references, include landmark composition and require authored multi-view review before Unity integration."
  },
  "comparison": [
    {
      "file": "yellowstudy08-after-yellow.png",
      "title": {
        "zh-cn": "Study08 紧凑取景",
        "en": "Study08 compact framing"
      },
      "caption": {
        "zh-cn": "12月1日原聚焦渲染。",
        "en": "Dec 1, original focus render."
      },
      "width": 1280,
      "height": 720
    },
    {
      "file": "yellowstudy09-after-yellow.png",
      "title": {
        "zh-cn": "Study09 丘陵起伏",
        "en": "Study09 hill relief"
      },
      "caption": {
        "zh-cn": "12月1日实际渲染。",
        "en": "Dec 1 actual render."
      },
      "width": 1280,
      "height": 720
    },
    {
      "file": "yellowstudy11-after-yellow.png",
      "title": {
        "zh-cn": "Study11 前崖体量",
        "en": "Study11 foreground mass"
      },
      "caption": {
        "zh-cn": "原基线，三可见地形实体。",
        "en": "Baseline with three visible terrain bodies."
      },
      "width": 1280,
      "height": 720
    },
    {
      "file": "yellowstudy12-after-yellow.png",
      "title": {
        "zh-cn": "Study12 连续高原",
        "en": "Study12 continuous highland"
      },
      "caption": {
        "zh-cn": "12月2日零点真实渲染，台座感。",
        "en": "Actual midnight render, pedestal-like."
      },
      "width": 1280,
      "height": 720
    },
    {
      "file": "yellowstudy13-after-yellow.png",
      "title": {
        "zh-cn": "Study13 环状台地",
        "en": "Study13 ring terraces"
      },
      "caption": {
        "zh-cn": "12月2日零点真实渲染，规律重复。",
        "en": "Actual midnight render, repetitive tiers."
      },
      "width": 1280,
      "height": 720
    }
  ],
  "gallery": [
    {
      "file": "yellowstudy14-after-yellow.png",
      "title": {
        "zh-cn": "Study14 黄域聚焦",
        "en": "Study14 Yellow focus"
      },
      "caption": {
        "zh-cn": "12月2日10:33实际无云渲染；未通过美术审查。",
        "en": "Actual cloud-free render at 10:33 Dec 2; art review did not pass."
      },
      "width": 1280,
      "height": 720
    },
    {
      "file": "yellowstudy14-after-overview-color.png",
      "title": {
        "zh-cn": "Study14 固定眺望",
        "en": "Study14 fixed overview"
      },
      "caption": {
        "zh-cn": "与原机位一致的历史实际渲染，其他区域未改。",
        "en": "Historical actual render from the original camera; other regions unchanged."
      },
      "width": 1280,
      "height": 720
    },
    {
      "file": "yellowstudy14-after-yellow-top.png",
      "title": {
        "zh-cn": "Study14 俯视",
        "en": "Study14 top view"
      },
      "caption": {
        "zh-cn": "历史灰模，检查真实占地与台地。",
        "en": "Historical clay render of footprint and bench."
      },
      "width": 1280,
      "height": 720
    },
    {
      "file": "yellowstudy14-after-yellow-side.png",
      "title": {
        "zh-cn": "Study14 侧视",
        "en": "Study14 profile"
      },
      "caption": {
        "zh-cn": "历史灰模，检查前后高差与崖脚。",
        "en": "Historical clay render of elevation and scarp feet."
      },
      "width": 1280,
      "height": 720
    }
  ]
},

  {
    id: "v112-victory-tail-extension",
    chapter: "victory-resonance",
    date: "2026-12-03T15:45:00+08:00",
    title: text("通关演出 · 共振尾部留存精修", "Victory sequence · Extended resonance tail"),
    summary: text("保留 M/N 版起爆重击、三形构图与镜头运动，仅延长整个玻璃波纹系统的后半段传播及淡出。真实 Unity 关卡前后对照，供美术验收。", "Preserve the M/N impact, three-shape composition and camera motion while extending the shared glass-wave propagation and fade. Actual Unity level comparisons for visual review."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("设计回归｜O–W 的 SVG 试验尝试修改爆发速度、压缩与体积建立；重新查看实机后确认原起爆表现已经足够，真正希望加强的是主波扩散后角色周围仍可感知的玻璃内波与场景折射。舍弃重构爆发曲线及新增高亮聚点的提案。", "Design return | O–W SVG experiments explored blast speed, compression and volume formation. Runtime review showed that the existing impact was already effective; the desired improvement was residual glass and refraction near the character after the main front moved outward. The blast redesign and new bright-point proposal were discarded."),
      text("统一传播｜参考日常情绪切换的连续波纹载体设计，但通关没有后续操作，因此无需强制最内侧波纹出屏。主波、内波、三形旋转、透明度共用时钟，不拆分，不添加波纹，不按单层出屏清理。演出完整性优先。", "Unified propagation | Take inspiration from the everyday emotion wave's continuous carrier, without requiring the innermost contour to leave the viewport in a completed level. Primary and auxiliary crests, three-shape rotation and alpha share one clock. No extra ring, separate motion or per-crest culling is introduced."),
      text("时间重映射｜起爆后前 42ms 保持 N 版；接下来 60ms 以 smoothstep 连续将运动时钟速率由 1 降到 588/738，余下维持该速率。原 660ms 的几何传播和共同淡出延至 810ms，保留原速度积分、最终半径和 -110° 旋转量，末端连续减速到零。", "Time remapping | Preserve the first 42ms after impact; over the next 60ms smoothly reduce the motion clock rate from 1 to 588/738, then retain that rate. The original 660ms propagation and shared fade become 810ms, preserving the authored velocity integral, final radius and -110° rotation, with deceleration to zero."),
      text("关键对照｜原传播结束时刻 +660ms，新版理论扩张进度约 97.1%，透明度约 30.2%（旧版为 0）。这指波纹渲染权重而非保证屏内仍有可见描边；实际可见范围取决于轮廓与镜头。", "Key comparison | At the former +660ms endpoint, theoretical new propagation is approximately 97.1% with alpha around 30.2%, versus zero alpha before. This is a rendering weight, not a guarantee of a visible on-screen crest; actual visibility depends on geometry and framing."),
      text("光学与结算｜波长、折射增益的衰减使用同一重映射时钟；外星、中圆、内方历史折射仍各保留 380/340/300ms。镜头使用原 660ms 释放和 450ms 恢复；为避免镜头复位时截断最长余波，结果回调延后 80ms，完整演出由 3.775s 到 3.855s。", "Optics and result handoff | Wavelength and refraction decay follow the remapped clock. Historical star, circle and square recovery durations remain 380/340/300ms. The lens retains its original 660ms release and 450ms recovery. The result callback moves 80ms later to avoid truncating the longest wake, yielding a designed total of 3.855s instead of 3.775s.")
    ],
    checks: [
      { title: text("Unity 专项回归：3/3", "Unity targeted regression: 3/3"), detail: text("实测角色前奏与结果交接、三形共振及比例、运动与光学恢复。首次运行的晚段采样时间窗过窄，复测放宽至仍满足同一光学条件的区间，三项均通过。", "Tested character prelude and result handoff, concentric geometry and ratios, motion and optical recovery. The first run missed a narrow late sampling window; a wider window preserving the optical condition was used for the passing rerun of all three tests.") },
      { title: text("实际运动采样", "Runtime motion sampling"), detail: text("分离起点后 1.92745s（起爆后约 662ms），记录 alpha=0.29888、旋转 -106.961°、镜头倍率 1.05263；2.40136s 时镜头已恢复至 1，最长光学余波仍在恢复。", "At 1.92745s after separation begins (about 662ms after impact), sampled alpha=0.29888, rotation=-106.961°, and lens multiplier=1.05263. At 2.40136s, the lens is restored to 1 while the longest optical wake is still recovering.") }
    ],
    limitations: [
      text("前后均为真实 Unity 截图，按同一名义时间阈值采样，并非严格逐帧对齐；旧、新 Game View 分辨率不同，统一缩放后排版。截图无法完整反映短时动感，最终以正常速度实机体验验收。", "Both sets are actual Unity captures sampled at the same nominal time thresholds, not pixel- or frame-locked comparisons. Game View resolutions differ and are normalized for layout. Still frames do not fully communicate motion; final approval requires runtime playback."),
      text("本次只执行三项专项测试，不代表全量回归。美术验收待确认；未修改已冻结的日常情绪切换。", "Only three targeted tests were run, not a full regression. Visual approval remains pending. The frozen everyday transition was not edited.")
    ],
    nextStep: text("优先查看起爆后 155ms、355ms 和 635ms 的前后图，随后在真实游戏里确认残留强度与淡出自然度。", "Review before/after frames at nominal +155ms, +355ms and +635ms first, then assess persistence and natural fade in actual playback."),
    comparison: [
      image("victory-tail-pair-131.webp", "01 · +45ms：起爆", "01 · +45ms: impact", "上 N 版，下延长版。主要起爆阶段保持原设计。", "Top: N; bottom: extended. Original impact design retained.", 832, 944),
      image("victory-tail-pair-142.webp", "02 · +155ms：玻璃主体", "02 · +155ms: glass body", "上旧下新，对照三形扩张及场景透射。", "Old above, new below: three-shape propagation and scene transmission.", 832, 944),
      image("victory-tail-pair-162.webp", "03 · +355ms：残留与折射", "03 · +355ms: persistence and refraction", "上旧下新，观察内侧波纹与背景变形。", "Old above, new below: inspect the inner crest and background distortion.", 832, 944),
      image("victory-tail-pair-190.webp", "04 · +635ms：原结束点前", "04 · +635ms: near original endpoint", "上旧下新，观察尾部淡出。", "Old above, new below: inspect the tail fade.", 832, 944),
      image("victory-tail-pair-213.webp", "05 · +865ms：光学恢复", "05 · +865ms: optical recovery", "上旧下新，几何传播后对照折射。", "Old above, new below: compare refraction after propagation.", 832, 944),
      image("victory-tail-pair-234.webp", "06 · +1075ms：镜头恢复末期", "06 · +1075ms: late camera recovery", "上旧下新，核对恢复与背景交接。", "Old above, new below: inspect recovery and scene handoff.", 832, 944)
    ],
    gallery: [
      image("victory-tail-new-142.webp", "新版 · +155ms", "New · +155ms", "实际关卡玻璃共振。", "Runtime glass resonance.", 832, 468),
      image("victory-tail-new-162.webp", "新版 · +355ms", "New · +355ms", "实际关卡传播与折射。", "Runtime propagation and refraction.", 832, 468),
      image("victory-tail-new-131.webp", "新版 · +45ms", "New · +45ms", "原起爆段。", "Original impact stage.", 832, 468),
      image("victory-tail-new-198.webp", "新版 · +715ms", "New · +715ms", "超过旧版传播结束时间。", "Beyond the original propagation deadline.", 832, 468),
      image("victory-tail-new-206.webp", "新版 · +795ms", "New · +795ms", "接近新版传播结束。", "Near the new propagation endpoint.", 832, 468),
      image("victory-tail-new-240.webp", "新版 · +1135ms", "New · +1135ms", "镜头复位后最后的光学恢复。", "Final optical recovery after the lens restores.", 832, 468)
    ]
  },
{
  "id": "v072-map-and-recovery",
  "chapter": "map-recovery",
  "date": "2026-12-03T09:39:00+08:00",
  "title": {
    "zh-cn": "工程回收与地图精修：冻结契约、视觉迭代和未来信息层",
    "en": "Engineering recovery and map refinement: freeze contracts, visual iteration and the adventure layer"
  },
  "summary": {
    "zh-cn": "完整回顾历史工作树选择性迁移、网络和叙事资产验证、玻璃设计冻结边界，以及大小地图从实机问题到局部配色、几何、HUD 层级和分屏构图的迭代。地图仍是候选视觉，未来可纳入冒险中间层。",
    "en": "A detailed review of selective historical worktree recovery, network and narrative validation, glass freeze boundaries, and compact/expanded map iterations from runtime review to local tint, geometry, HUD order and split-screen composition. Map visuals remain provisional and can support the future adventure layer."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "回收出发点｜主线已持续迭代数月，旧工作树中有尚未进入当前工程的网络、叙事和背景成果；但旧房间、对话、UI、摄像机与存档结构已被现行实现取代。因此先审查差异，归档真实成果，再按现行接口迁移，不整树合并、不恢复旧 UI、不因为旧分支未提交而删除有价值的资产。",
      "en": "Recovery premise | The current main line has evolved for months. Historical worktrees contain valuable networking, narrative and background work, alongside superseded lobbies, dialogue, UI, camera and save structures. Compare first, archive the actual work, then adapt selected parts to current contracts. Do not merge old trees wholesale or delete uncommitted assets."
    },
    {
      "zh-cn": "可恢复归档｜三条旧工作树分别保留 188、76、32 个实体文件（包括少量原本被忽略的测试场景和元数据），另记 16 个删除项。记录原始提交、Git 状态及文件清单，逐条从压缩包读取并重新计算 SHA-256；两个独有 Git 提交另做增量 bundle 并通过验证。缓存、生成构建物未归档。增量提交包依赖原仓库祖先；原工作树仍保留，不把归档等同完成合并。",
      "en": "Recoverable archives | Three historical worktrees preserve 188, 76 and 32 files respectively, including a few ignored test scenes and metadata, plus 16 recorded deletions. Original heads, Git status and manifests were retained; each archived file was reread and verified with SHA-256. Two unique commits were preserved in a verified incremental Git bundle. Regenerable caches and build products were excluded. The incremental bundle depends on repository ancestors; original worktrees remain, and archiving is not a completed merge."
    },
    {
      "zh-cn": "在线载荷与插值｜提取 OnlineRacePayloadCodec 与 RemoteAvatarSnapshotBuffer，适配现行 RaceEvent、MatchPhase 和协议容量 8。旧 payload v2 模式值 0/1/2 与现行 1/2/4 不兼容，候选内层载荷改 v3，外层协议 v2 保留。验证非法浮点、版本、消息长度、重复获胜者、席位范围与模式阶段；快照最多保留 8 个，拒绝旧序列、不同玩家、模式变化与非有限坐标，极端浮点插值也不应溢出。",
      "en": "Online payloads and interpolation | Extract OnlineRacePayloadCodec and RemoteAvatarSnapshotBuffer using current RaceEvent, MatchPhase and protocol capacity of eight. Old payload v2 mode IDs 0/1/2 differ from current 1/2/4, so the candidate inner payload uses v3 while the outer protocol stays v2. Validate non-finite values, versions, lengths, duplicate winners, seats, and mode/phase combinations. The buffer keeps up to eight snapshots, rejects stale ticks, wrong players or modes and non-finite coordinates, and handles extreme finite interpolation."
    },
    {
      "zh-cn": "在线会话｜新增可选 IMultiplayerPeerTransport，既有传输合同不破坏。OnlineRaceNetworkSession 从当前启动请求与锁定大厅提取真实席位、nonce、配置版本及内容规则；不能以配置容量替代实际玩家数。主机推进比赛时钟，客户端只能提交自身输入；验证发送者、频道、序列、会话及 tick（最大领先 4 tick）。处理倒计时、开赛、快照、事件、结算、DNF、离开和断开；不额外创建物理权威或场景。",
      "en": "Online session | Add an optional IMultiplayerPeerTransport without breaking the base transport contract. OnlineRaceNetworkSession derives real seats, nonce, configuration revision, content and rules from the current launch request and locked lobby, not merely configured capacity. Host time is authoritative; clients submit their own input only, with sender, channel, sequence, session and tick checks (maximum lead four ticks). Handle countdown, start, snapshots, events, results, DNF, departures and disconnects without a second physics authority or scene loader."
    },
    {
      "zh-cn": "Steam 与剩余网络缺口｜候选 Steam P2P 传输使用规范化 string PeerId、锁定名单、主客星形连接、句柄所有权、取消/8秒超时、消息释放和可靠/非可靠通道，复用现有回调泵；没有自动注册正式在线入口。仍需连接启动请求与现行 MatchSession、玩家生成/输入、场景与存档隔离、失败回退和版本协商。LAN UDP 的可靠窗口、包尺寸、身份绑定以及旧谱系的真实版本合同另审；旧四人 bridge 不直接覆盖八人大厅。",
      "en": "Steam and remaining gaps | The candidate Steam P2P transport uses canonical string PeerId, a locked roster, host/client star topology, handle ownership, cancellation and an eight-second timeout, message release and reliable/unreliable channels. It reuses the current callback pump and does not register a live online entry. Launch-to-MatchSession, player/input, scene and save isolation, failure recovery and version negotiation remain. LAN reliability windows, packet sizes and identity, plus real version lineage, need separate review. Do not overwrite the eight-seat lobby with the old four-player bridge."
    },
    {
      "zh-cn": "叙事回收｜将面具守望者的三段开场、两个选择分支及中英日韩文本转换成三个现行 EN_ShowDialogue 资源；两条分支用当前 DialogueTreeSession 验证均可结束。没有重新接入旧对话画布、NPC Prefab、受击破坏、碎片掉落或持久化规则；候选对白未绑定正式场景。未来 NPC/敌人行为取决于平台玩法需求。",
      "en": "Narrative recovery | Convert three opening lines, two choice branches and four languages (Chinese, English, Japanese and Korean) for the Mask Watcher into three current EN_ShowDialogue assets. Both branches complete in the current DialogueTreeSession. No old dialogue canvas, NPC prefab, destruction, shard drops or persistence rules were reintroduced. Candidate dialogue is not bound to a shipped scene; NPC and enemy behaviour will follow platforming needs."
    },
    {
      "zh-cn": "背景与角色资产｜14张原始分层背景已在现工程中存在，处理后14张中的3张 Base 重复；其余11张非重复背景连同原 GUID 回收，逐文件比对。保留为候选横版背景，不覆盖三维营地、背景预制体、视差参数、Addressables 与场景。旧11帧 idle 图集在主线已有相同 Git blob，无需重复导入。",
      "en": "Background and character assets | All 14 original layer images already exist in the current project, and three processed Base images duplicate existing content. Recover the other 11 processed images with original GUIDs and per-file verification. Retain them as candidate side-scrolling backgrounds without replacing the 3D camp, background prefabs, parallax tuning, Addressables or scenes. The old 11-frame idle sheet already has an identical Git blob in main."
    },
    {
      "zh-cn": "冻结规范及用户澄清｜v062 是已确认的共享玻璃基线，包含光学、真实采样、连续圆角、边缘反光、薄玻璃与已认可浏览/编辑布局；暂停菜单完全冻结，已有键鼠/手柄、悬停、焦点、Back 及动画保持。用户明确：玻璃设计冻结不强制所有局部面板 RGB/Alpha 统一。主浏览角色的 RGB(32,32,32) 与 173/255 是该角色配色，不是全局色板。获授权局部表面可用现有 authored tint，不更改共享 Shader、采样或既有冻结页面配色。纸片衬纸透明度规范是独立契约。",
      "en": "Freeze and clarification | v062 is the accepted shared glass baseline: optics, real capture, continuous corners, edge reflection, thin controls and approved browser/editor layouts. The system pause menu is fully frozen; preserve existing keyboard/controller, hover, focus, Back and animations. The user clarified that glass freeze does not require identical local RGB/alpha. Browser RGB(32,32,32) and 173/255 belong to that role rather than a universal palette. Authorized surfaces can use existing authored tint without changing shared shaders, sampling or frozen pages. Paper backing transparency is a separate contract."
    },
    {
      "zh-cn": "地图初审与问题来源｜进入实际关卡分别检查常驻和展开地图。旧玻璃运行时权重 .68、内部柔焦 .86、亮部衰减 .31、边缘反光 1，实时背景采样正常；问题主要来自浅色地形与场景混淆、细线、弱玩家标记、贴边、检查点重叠和展开地图被 HUD 覆盖。大地图不应成为第二幅场景画面。采用一块完整玻璃、真实轮廓、可读标记和克制的底部操作区，不另造嵌套框。",
      "en": "Initial map review | Inspect compact and expanded maps in an actual level. Shared glass runtime weight .68, interior blur .86, bright-area dim .31, reflection 1 and live capture were working. Problems were terrain blending into scenery, thin lines, weak player marker, edge crowding, overlapping checkpoints and HUD above the expanded map. The map should not read as another scene image. Use one glass plate, real geometry, clear markers and a restrained footer rather than nested boxes."
    },
    {
      "zh-cn": "渲染与角色复用｜GameplayMinimapGlass 为现有光学的 HUD 适配器：展开/常驻沿用 PanelRadius/NestedRadius；可选 authoredTint 调用 AuthoredGlassSurface.Attach，未传时仍用 AttachBrowserPlate，原通知等调用方不变。独立 MapClip stencil 避免光学缓存持有旧采样纹理。GameplayMinimapGlassFeature 在 Overlay UI 前捕获 URP 2D base camera，按视口匹配；Clear 全尺寸、Scratch/Blur 三分之一尺寸、双向采样 step=1.65/缩小尺寸，复用 EditorBackdropBlur；无额外相机或 CPU readback，关闭时释放纹理。",
      "en": "Rendering and role reuse | GameplayMinimapGlass adapts existing optics to HUD: PanelRadius/NestedRadius for expanded/compact states, optional authoredTint through AuthoredGlassSurface.Attach and AttachBrowserPlate otherwise, preserving other callers. A separate MapClip stencil avoids stale optical texture variants. GameplayMinimapGlassFeature captures the URP 2D base camera before Overlay UI, matched by viewport, with full-resolution Clear, one-third Scratch/Blur and separable step=1.65/reduced dimension using EditorBackdropBlur. No extra camera or CPU readback; release textures when disabled."
    },
    {
      "zh-cn": "地图配色迭代｜从同一浏览板试配改为常驻 (25,28,30,190) 与展开 (23,26,28,223)，后续展开试调为 (18,22,26,235)。外围独立黑色 scrim 由 .18 调到 .28。玻璃依然共享原光学；这些仅是地图局部试验。地形填充先强化 .45/.34，再减到 .36/.22，末次为常驻 (.66,.71,.73,.30)、展开 (.58,.64,.66,.19)，避免大面积灰色矩形抢焦点。",
      "en": "Local colour iteration | Move from a single browser palette to compact (25,28,30,190) and expanded (23,26,28,223), then trial expanded (18,22,26,235). Independent outer black scrim rises from .18 to .28. Shared optics remain; these are map-specific trials. Terrain fill first increases to .45/.34, then falls to .36/.22, and finally compact (.66,.71,.73,.30), expanded (.58,.64,.66,.19) to reduce dominant grey blocks."
    },
    {
      "zh-cn": "地形与标记｜真实几何填充、裁剪、路线保持；玻璃版线宽从 1.65/2.5 提升至 2.4/3.2，暗色底描边附加 1.6/2，亮线 (.93,.95,.96,.96)。常驻/展开玩家箭头由9/12到11/16，暗色底与边界限制保留。已访问检查点尺寸7.5/9–11、暗底+2；展开态选中检查点新增持续亮边+4.5，保留原选中涟漪。玩家最后绘制。没有改变检查点、路线、传送权限和键位业务。尺寸均为参考画布单位，而非设备物理像素。",
      "en": "Geometry and markers | Preserve actual geometry, clipping and routes. Glass-map outline widths rise from 1.65/2.5 to 2.4/3.2 with dark underlays +1.6/+2 and bright line (.93,.95,.96,.96). Player arrows increase from 9/12 to 11/16 with shadow and boundary clamping. Visited checkpoints use 7.5/9–11 with dark +2 underlay; selected expanded markers get persistent bright +4.5 keylines while retaining the original ripple. Player is drawn last. No changes to checkpoint, route, travel or binding logic. Dimensions are reference-canvas units, not physical pixels."
    },
    {
      "zh-cn": "构图与分屏｜1920×1080参考画布，常驻 360×210 保持大小，外距24→32、内距9；分屏196×112、外距18、内距5。地图根层140、HUD1000，展开专用 override sorting 1100，暂停1200；解决头像和计数覆盖。展开板锚点(.065,.045)至(.935,.955)，地图(.095,.175)至(.905,.915)，底部 y=.153 的一单位细分隔，左状态、右提示分别自动22–30/16–22字号。分屏板(.04,.045)至(.96,.955)，地图(.08,.22)至(.92,.915)，底部 y=.20，状态16–22、提示14–18并居中。旧非玻璃调用保留原布局。",
      "en": "Composition and split screen | At 1920×1080 reference canvas, compact 360×210 is retained, margin 24→32 and padding 9; split compact 196×112, margin 18, padding 5. Map root 140, HUD 1000, expanded override 1100, pause 1200 resolves overlapping avatar and counts. Expanded plate anchors (.065,.045) to (.935,.955), map (.095,.175) to (.905,.915), one-unit footer rule at y=.153, left status and right hints autosize 22–30/16–22. Split plate (.04,.045) to (.96,.955), map (.08,.22) to (.92,.915), rule y=.20, centered status/hints 16–22/14–18. Non-glass legacy callers keep their previous layout."
    },
    {
      "zh-cn": "取舍与下一阶段｜当前常驻和展开地图是可复用的局部实现，未最终冻结。冒险中间层方向成立后，展开地图将有机会作为统一信息页使用，保留现有真实地形、缩放移动、定位和选择业务，不为暂时的单关弹窗建设整套未来世界菜单。最终颜色、地形可读性、标记重叠、手柄键鼠、四语分屏、传送与资源释放仍需实际验证。",
      "en": "Trade-offs and next stage | Compact and expanded maps are reusable local implementations, not a final visual freeze. With the adventure menu direction, the expanded map may become a common information page. Preserve geometry, pan/zoom, location and selection, and avoid building an entire future world menu around the present standalone-level overlay. Final tint, geometry readability, marker overlap, controller/keyboard, four-language split screen, travel and resource lifetime still require validation."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "历史归档",
        "en": "Recovery verification"
      },
      "detail": {
        "zh-cn": "三份压缩归档按文件 SHA-256 校验，两个独有提交 bundle 验证通过；原工作树与其状态再次核对。原树未删除。",
        "en": "Three archives passed per-file SHA-256 verification, two unique commits were preserved in a verified bundle, and original worktree states were checked again. Originals were not deleted."
      }
    },
    {
      "title": {
        "zh-cn": "定向网络回归",
        "en": "Targeted network regression"
      },
      "detail": {
        "zh-cn": "独立 C# 源码测试14/14，Unity EditMode 合同、会话和大厅定向测试43/43。八个 Fake 端点仅验证消息流；Steam 类编译加载，不是实机在线完成。",
        "en": "Independent C# tests 14/14; targeted Unity EditMode contract, session and lobby tests 43/43. Eight Fake endpoints verify messages only. Steam adapter compiled and loaded, not real online play."
      }
    },
    {
      "title": {
        "zh-cn": "叙事与素材",
        "en": "Narrative and assets"
      },
      "detail": {
        "zh-cn": "两条对话分支在当前 Unity 会话中均 Completed，四语保留；11张候选分层背景去重并核对文件哈希及 GUID。",
        "en": "Both dialogue branches completed in the current Unity session, retaining four languages; 11 candidate layers were deduplicated and checked for hashes and GUIDs."
      }
    },
    {
      "title": {
        "zh-cn": "冻结检查与边界",
        "en": "Freeze checks and scope"
      },
      "detail": {
        "zh-cn": "回收阶段84项检查、41项待复核、0硬失败；地图精修前33项检查、29项待复核、0硬失败。10个共享玻璃与18个暂停文件、两份受保护场景通过既定检查。并行变化不算本轮成果，最后一轮完整范围审计结果未确认。",
        "en": "Recovery: 84 checks, 41 review items, zero hard failures. Pre-refinement: 33 checks, 29 review items, zero hard failures. Ten shared glass files, 18 pause files and two protected scenes passed their defined checks. Concurrent changes are not attributed to this task; the final scope audit was not fully confirmed."
      }
    },
    {
      "title": {
        "zh-cn": "地图测试与截图",
        "en": "Map tests and captures"
      },
      "detail": {
        "zh-cn": "初审实机截图与第一轮精修截图均保留；初次39项地图 EditMode 中一项反射方法匹配歧义已修正，未取得重跑全部结果。主要精修代码曾成功加载；末次分屏微调和视觉效果未重拍。",
        "en": "Initial runtime and first-refinement captures are retained. One of 39 map EditMode tests failed due to ambiguous reflection; corrected but a complete rerun was not recorded. Main refinement code loaded; final split-screen tweaks and visuals were not recaptured."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "截至本次整理，候选网络与地图改动仍位于游戏主工作树未提交内容中；本篇是开发记录，不代表所有改动已进入正式发行构建。",
      "en": "At the time of this archive, candidate network and map changes remain uncommitted in the game's main working tree; this development record is not a released build."
    },
    {
      "zh-cn": "旧在线桥、LAN、工坊谱系及正式场景启动未完成。没有真实 Steam 双端、全量回归或八人实机证据。",
      "en": "Old online bridge, LAN, Workshop lineage and live scene startup remain incomplete. No real Steam two-client, full-regression or eight-player runtime evidence."
    },
    {
      "zh-cn": "最后一轮地图调色、构图、分屏及传送与性能未完成实机复验。截图分辨率不同、保持原画幅，仅展示当时保留的两个阶段，不是严谨逐像素对照或最后版验收。",
      "en": "Final map tint, composition, split screen, travel and performance still need runtime review. Captures have different resolutions and preserve their original aspect ratios; they show the two recorded stages, not pixel-matched comparison or final acceptance."
    }
  ],
  "nextStep": {
    "zh-cn": "先核对地图最终实机、多语言与分屏和已有传送行为；保留冻结共享玻璃。在线接入按现行 MatchSession、版本协商与真实双端验证推进。以实际区域灰盒和主动技能决定统一冒险信息层，而非提前重做所有外围界面。",
    "en": "Validate the final map in runtime, languages, split screen and existing travel behaviour, preserving frozen glass. Continue online integration against current MatchSession, version negotiation and real two-client tests. Let a playable region and active abilities determine the shared adventure information layer before building peripheral screens."
  },
  "comparison": [
    {
      "file": "map-review-20261202-compact-current.webp",
      "title": {
        "zh-cn": "初审 · 常驻小地图",
        "en": "Initial review · Compact map"
      },
      "caption": {
        "zh-cn": "实际 Unity 关卡留档，显示精修前的地图内容与场景关系；并非最终视觉。",
        "en": "Actual Unity level capture of the pre-refinement map in context; not final."
      },
      "width": 2076,
      "height": 1168
    },
    {
      "file": "map-review-20261202-expanded-current.webp",
      "title": {
        "zh-cn": "初审 · 展开地图",
        "en": "Initial review · Expanded map"
      },
      "caption": {
        "zh-cn": "实际 Unity 展开地图留档，供检查 HUD 与场景干扰。",
        "en": "Actual expanded-map capture for assessing HUD and scene interference."
      },
      "width": 2076,
      "height": 1168
    }
  ],
  "gallery": [
    {
      "file": "map-review-20261202-compact-refine01.webp",
      "title": {
        "zh-cn": "第一轮精修 · 常驻地图",
        "en": "First refinement · Compact map"
      },
      "caption": {
        "zh-cn": "实际运行截图，第一轮局部配色及内容层强化；不代表后续试调的最终截图。",
        "en": "Runtime capture after the first local tint and content refinement, before later tuning."
      },
      "width": 1381,
      "height": 777
    },
    {
      "file": "map-review-20261202-expanded-refine01.webp",
      "title": {
        "zh-cn": "第一轮精修 · 展开地图",
        "en": "First refinement · Expanded map"
      },
      "caption": {
        "zh-cn": "实际运行截图，展示当轮地图层级调整；末次构图、留白与配色尚未重拍。",
        "en": "Runtime capture of that map layer revision; the later composition, margins and tint were not recaptured."
      },
      "width": 1381,
      "height": 777
    }
  ]
},

  {
    "id": "worldmap-v066-terrain-research-20261203",
    "date": "2026-12-03T09:41:00+08:00",
    "title": {
      "zh-cn": "三域世界地图研究总章 · 母图、自然地貌、切片与地标构图",
      "en": "World map research chapter · Composition, natural landforms, planar cliffs and landmarks"
    },
    "summary": {
      "zh-cn": "汇总黄域、全局空间、三域地标与局部切片的早期建模研究、用户确认与否决、实际技术证据和后续关联工作。设计约束已明确；正式基底仍为Unity V066，所有试作仅供对照，绝非最终模型或配色标准。",
      "en": "Archive the early Yellow, regional spatial, landmark and planar-cliff studies, developer decisions, rejections, actual evidence and related work. The design constraints are clearer; Unity V066 remains the production baseline. All trials are comparisons, not final models or palettes."
    },
    "technicalStatus": "pending",
    "artStatus": "revision-needed",
    "changes": [
      {
        "zh-cn": "归档范围与权威｜这是早期建模研究总章，不是最终模型标准。记录本轮长对话中已经确认的方向、否决意见、YellowStudy11–25、地标、全局空间、V066 局部切片实验与关联工作线，保留实图及失败证据。母图控制三域构图与空间关系，蓝金悬崖参考控制岩面形态。用户在黄域实验中曾认为11最好，最终比较全局后明确现有Unity V066更好，因此以66作为当前正式资产与最低比较基准；11及其后续试作只是研究。没有冻结新模型或色板，当前颜色调校独立进行。",
        "en": "Scope and authority | This is an early modelling research archive, not a final asset standard. It records the decisions, rejected alternatives, YellowStudy11–25, landmark and spatial trials, V066 scarp studies and related work, with actual renders and negative results. The mother concept governs composition; the blue-gold cliff reference governs rock morphology. Study11 was preferred among Yellow trials, but the developer subsequently preferred the existing Unity V066 overall. V066 remains the production asset and comparison baseline. No new geometry or palette is frozen."
      },
      {
        "zh-cn": "世界构图出发点｜从营地前方悬崖固定眺望16:9真实空间，角色与营地位于右下，2D角色与3D山川共存。蓝左下最近且低，黄居中较远、高原落地，红右侧高耸、比黄更靠前；三域错位三角而非等距横排。母图主视图决定剪影、负空间及表现力，侧视、简化顶视、关键机位补充高低和前后关系；画作不是精确正交工程图。各域的占地、尺度、相互遮挡及远山须一起看，蓝黄视觉呼应但地貌仍独立，不强行填平云谷。海仅属蓝，黄红下方为云及合理山谷。营地、固定眺望和原聚焦机位是保护对象，不移镜头掩饰几何退步。",
        "en": "World composition | Look into a real landscape from the camp cliff in a fixed 16:9 frame, with the 2D character and foreground camp at lower right. Blue is near-left and low; Yellow is distant-center and grounded; Red is high on the right, closer than Yellow. Stagger the regions rather than lining up three equal islands. The main painting governs silhouette and negative space; the simplified plan, profile and key views inform depth, not exact survey geometry. Review footprint, overlap and distant mountains together. Blue and Yellow have visual continuity without indiscriminately filling the cloud-filled valleys. Sea belongs to Blue. Protect camp and authored overview/focus cameras."
      },
      {
        "zh-cn": "云下地貌与画面意境｜云遮挡的母图部分仍须做出真实地貌：推断崖脚、鞍部、河谷、岸线和远处山脊，依据可见地势和辅助视图，而不是沿云边截断网格，也不填掉真实海域、峡谷或拱洞。无云先审可信山川，有云再审国画自上而下渐淡、实体白云带絮边、远近层次与大色块。当前灰模、着色预览及历史云层均是研究手段，不是最终氛围或色值。",
        "en": "Hidden terrain and atmosphere | Reconstruct plausible cliff feet, saddles, valleys, shores and distant ridges behind the painted clouds. Infer them conservatively from visible landforms and auxiliary views, rather than truncating geometry at cloud edges or filling genuine sea, gorge or arch openings. Review complete cloud-free terrain first; then consider layered ink-like fading, solid white clouds with soft edges, depth and broad colour masses. Clay, colour and historical cloud renders are research evidence, not final atmosphere or colour values."
      },
      {
        "zh-cn": "黄域的确认结构｜母图是宽阔连续高原而非一整块斜山、挤出台座或孤立山包。左侧前宽、中窄、后再宽（葫芦形的折线关系），前崖近低且有体量、后崖远高且宽，前部必须适度遮住而不能挡完后部；中间是真实三维内收。右侧不做镜像收腰，沿不等宽岩肩与台地向低处舒展；中部是有起伏的宽广地表，后部保留辽阔高地。风车与道路落在不同高程，少量浮空残城是点缀。早期还强调前端回收、后山保持、浮空城适当靠前及原聚焦留白；具体体量仍待实图验证。用户反复纠正前部太宽遮挡后山、左右形态不应相同。",
        "en": "Yellow structure | A continuous broad highland, not one tilted mountain, extruded pedestal or isolated rock. On the west, a substantial low foreground lobe, recessed middle, and broad higher distant lobe form a faceted gourd-like plan. The near cliff partly overlaps but never hides the rear one. The east remains broad and descends through unequal shoulders and terraces, not a mirrored waist. Keep a spacious rolling center and extensive rear hills. Mills occupy varied elevations; airborne ruins remain a minor accent. Earlier feedback also asks for a shorter projecting nose, preserved rear heights and framing room. Exact geometry remains a study, not a standard."
      },
      {
        "zh-cn": "自然与切片｜自然是山川的形成逻辑，而非陆地光滑。蓝金参考的大岩面具有共同近纵向走向、不同宽度/高度/倾角、前后错位和疏密留白。宏观山脉、谷地、海岸、台地先成立；中尺度崖顶、宽主面、次级岩肩、山脚退台决定体量；少量小裂隙只在有依据处出现。陆地禁止圆润曲面、曲面细分、圆角和以平滑着色隐藏结构；水可用曲线。三角网格不等于每个三角都要有视觉独立法线。大面为主、中面建结构、小面局部集中。蓝为海蚀低崖和水系，黄为高原纵崖与下降台地，红为方向性尖锐山脊、断裂和峡谷，共用风格而非同一种生成算法。",
        "en": "Natural planar language | Naturalness comes from geological organisation, not rounded land. The blue-gold reference has a common near-vertical strike, unequal widths, heights and inclinations, real offsets, and areas of uninterrupted rock. Establish ridges, valleys and coasts at macro scale; form brows, dominant planes, shoulders and irregular toes at middle scale; reserve small fractures for selected places. No curved land, subdivision smoothing, rounded bevels or smooth normals used to conceal geometry; water may curve. Triangulation need not create visually separate facets. Blue uses marine erosion, Yellow plateau escarpments, Red fractured directional ridges and gorges."
      },
      {
        "zh-cn": "地标建筑群参与构图｜用户强调地标原本就在母图中，不是地形完工后添加的装饰。形状尺寸不拘泥原代理，按固定眺望及聚焦的剪影、主次、尺度与空间表现力推敲。蓝灯塔、崖顶基座、后石拱和桥头遗构形成近远层次，保护两瀑与水路；黄风车群有不同位置、高度、大小和叶角，在天际线和台地建立尺度，浮空城不能抢主体；红主堡、次级塔楼/残墙、断桥/真实拱孔沿山脊与峡谷展开。建筑群与承托岩台同步塑造，不悬浮穿插，也不能掩盖不自然山势。后来工作线仍需反复检查地标是否存在和可读。",
        "en": "Landmark groups as composition | The developer stressed that buildings are already part of the mother painting, not props added after the terrain. Shapes and dimensions are flexible; judge silhouette, hierarchy, relative scale and overlap in authored views. Blue's lighthouse, supporting headland, rear arch and coastal ruins establish depth while preserving both falls. Yellow's mill groups vary position, elevation, size and sail angle; airborne ruins must not dominate. Red's main keep, secondary towers and walls, broken bridge and real arch openings follow ridges and gorges. Shape foundations and architecture together, without floating, intersections or concealing weak geology."
      },
      {
        "zh-cn": "Study07–14：最初调整和地形统一｜07/08 相对06宽缩约26%、纵深缩约33%，回收前长岩与右肩，保后高地及机位。09 前中丘陵和浅鞍改善但右长面仍硬。11 重新对照母图增加/整合西宽岬、中前崖、东低肩，仍有三个可见实体和中前崖拼接问题。12/13 试图统一连续闭合地形并增加次级台地，却分别变成巨型挤出台座和规律环阶。14 从11重来，hills field + 30轮热侵蚀，局部前台地；423顶点、698面，单连通、0非流形边。顶部改善并未解决外围崖壁沿轮廓下挤和后丘不辽阔的问题。14四张旧图本次补档。01–06及10更早细节不冒称完整复原。",
        "en": "Studies 07–14 | 07/08 reduced width about 26% and depth 33% versus 06, shortened the long foreground rock and reorganised the east shoulder while retaining rear height and framing. 09 added rolling relief and shallow saddles, with a stiff eastern face. 11 revised the west headland, central scarp and lower east shoulder against the painting, retaining three visible terrain bodies. 12/13 unified terrain but produced an extruded pedestal and regular concentric steps. 14 restarted from 11 with a hills field and 30 thermal erosion passes: 423 vertices, 698 faces, one component, zero non-manifold edges. The top improved but the perimeter remained extruded and rear hills lacked breadth. Four archived renders are newly included. Earlier undocumented details are not claimed."
      },
      {
        "zh-cn": "Study15–19：融合与宏观变形｜15从11的三个体积出发，延伸中岩肩根部，以16单位体素融合、有限松弛和减面，得到1301顶点2539面；拼接观感仍在，坡面出现灰斑。16局部抬高、松弛鞍部，转移11地表材质。17–19分别从16独立改形：17横向台地但前崖抬过高挡后山、尖锐拉伸；18统一采样场减轻失衡；19温和坐标位移保后脊、抬中西、降东肩，相对稳定却仍像整体斜坡。四视角及结构检查不能替代母图视觉。",
        "en": "Studies 15–19 | 15 extended the middle shoulder root and fused Study11's three volumes with 16-unit voxel remeshing, limited relaxation and reduction (1,301 vertices, 2,539 faces); blocky seams and slate patches persisted. 16 refined local saddles and transferred Study11 materials. 17–19 independently branch from 16: transverse highlands in 17 lift the front too high and distort planes; 18 uses a continuous sample field; 19 uses a gentler spatial warp, preserving rear ridges and lowering the east. The right remains an overall slope. Four-view renders and topology do not establish art acceptance."
      },
      {
        "zh-cn": "Study20–25：前后遮挡与左右差异｜20从19全体积收西侧腰部；21修前崖台地和后崖露出；22加大前后错位，却损失前崖宽度且后部仍偏山包。23回到11原三网格不重网格，前中后截面宽1630/1290/1970→1070/660/1940，后西陡崖射线244→987，但把右侧也收窄了。24从11仅收左侧；25进一步展开右中凹口、保原右高程，宽1240/1010/1940，24/25后西陡崖命中1016。采样为场景单位、仅黄域320×180固定相机，不包含其他域和云。用户明确右侧往低走且不明显收缩；上述修改仍无法成为最终模型。",
        "en": "Studies 20–25 | 20 contracts the full western waist from 19; 21 reshapes the near bench and rear exposure; 22 increases overlap separation but loses foreground breadth. 23 returns to the three original Study11 meshes without remeshing: sampled front/middle/rear widths 1630/1290/1970 become 1070/660/1940, visible rear-west steep-face hits 244 to 987, but contraction wrongly affects both sides. 24 contracts only the west; 25 expands the east recess without changing eastern elevations: widths 1240/1010/1940 and rear-west hits 1016 for both. These are scene-unit and Yellow-only 320×180 samples, excluding other regions and clouds. The developer explicitly requires an uncontracted descending east. None is final."
      },
      {
        "zh-cn": "Landmark01–02 和 Spatial110｜从25做01：灯塔收分、灯室与塔冠、四风车、红破损塔楼及桥头。02重新降低红主塔/后塔，在原桥墩上做完整拱及断拱；新增152构件、隐藏33旧件，342非目标网格及54相机不变。地形未补，桥底仍裁切。Spatial110从02整体调整：黄横向×1.09、后移260–350场景单位、相对基准高程×0.87；红收回右侧过宽体量、后移部分；蓝仅改后海岸，保水系及灯塔。六视角、341非目标网格/54相机；云下山脚、蓝黄衔接仍不足。Study11无云全局、Unity V066 Look06（12月1日19:20实际运行留档）与新候选对照；着色、云雾、营地不同。用户认为新结果不如现有66，故停止继承该系列。",
        "en": "Landmark01–02 and Spatial110 | Branch from 25: rebuild lighthouse taper/lantern, four varied mills, ruined towers and bridgeheads. 02 lowers two Red towers and builds intact and broken arches on retained piers: 152 new parts, 33 hidden originals, 342 protected meshes and 54 cameras. Terrain remains incomplete; the bridge bottom still clips. Spatial110 from 02 widens Yellow 9%, moves it back 260–350 scene units and scales elevation relative to the baseline by .87; contracts Red's eastern flank and locally moves it back; adjusts only Blue's rear coast, preserving water and lighthouse. Six renders, 341 protected meshes and 54 cameras. Compare Study11 clay, Unity V066 Look06 runtime archive (December 1, 19:20), and the candidate. Atmosphere and camp differ; the developer preferred V066, so this branch is no longer the default."
      },
      {
        "zh-cn": "Facet01–03：真实布尔切割失败｜回到与Unity安装清单哈希匹配的原V066。01主台地四组定向多面楔切830/1656→951/1730顶点/面，大多被前台地挡；布尔非首修改器警告。02改前台地，以表面射线深度做不同宽深角度裂隙290/576→404/651，形成明显黑色尖缝，墙仍完整。03宽后切面凹入290/576→453/686，眺望能看见大切口但像人工挖槽。各自只改一个目标网格、363非目标及54相机一致，原包围范围、连通闭合；未进行新Unity运行、自交或独立复评。三次均不作为改善采用，本次补发真实原/后总览及近景。失败证明裂隙不等于岩层。",
        "en": "Facet01–03: failed boolean studies | Return to original V066, whose source hash matches the Unity installation. 01 cuts four planar wedges in the main plateau (830/1656 to 951/1730 vertices/faces); foreground occlusion hides most, with a modifier-order warning. 02 cuts the forward terrace using measured surface depth (290/576 to 404/651); narrow dark slits remain on a slab. 03 uses broad recessed rear planes (290/576 to 453/686); larger cuts still resemble carved slots. Each preserves 363 non-target meshes, 54 cameras, target bounds and closed connectivity. No fresh Unity run, self-intersection or independent review for these three. All rejected as art improvements; actual matched renders are archived here."
      },
      {
        "zh-cn": "Facet04：切片结构重构（后续工作线）｜从V066原件前崖21接缝顶点构造崖顶、宽主面、岩肩和山脚，保其他523面、材质和外包范围，300顶点588面，单闭合、0非流形边/边界、未检出自交；363其他网格、54相机一致。各6张实渲染，全景320×180采样该崖段首命中1062→1046，山脚在独立近景可见。独立复评仍有连续竖条、肩部过集中与尖暗折面；不能宣称结构式切片已成功。后补三域地标检查，蓝有灯塔后拱但部分海崖遗构关闭，黄只有三风车可见，红副堡/低桥孔不清。用户强调建筑群须参与构图，不能只验局部岩面。",
        "en": "Facet04: structural rebuilding (related work) | From V066, stitch brow, main planes, shoulders and foot into the forward terrace using 21 original seam vertices; preserve 523 other faces, material and bounds. 300 vertices, 588 faces, closed, no non-manifold or boundary edges or detected self-intersection; 363 protected meshes, 54 cameras. Six renders per version; full-overview first-hit count 1062 to 1046 on a 320×180 grid. Independent review found parallel bands, clustered shoulder breaks and pointed dark returns. This method is not yet proven visually. Landmark review found some hidden Blue ruins, only three visible mills and weak Red lower ruins/bridge openings, prompting the renewed emphasis on landmark groups."
      },
      {
        "zh-cn": "关联 Landmark03–04｜03直接从V066同时重塑蓝岬角与灯室石拱、黄四风车分后脊/前崖/西肩/东退台及21接缝前崖、红残缺主峰与桥头主拱/低副堡。91个改形或新增网格闭合且未检出内部自交，326其他网格/54相机一致；总览风车三→四、灯塔天际采样16→1226、副堡226→1375。仍有裸浮石抢剪影、黄尖折面、桥头衔接不足。04恢复蓝两瀑原高水面到原海、桥头真实残拱；三裸浮岩变切岩基底、钟楼、残街与院落的浮空残城，保原高原风车；红主堡沿岩脊向下、低东岸副堡扩展，西拱/东断口保留。无云左瀑可见样本2979→8297、右994→1808，原云仍挡小瀑落点，水为静态；54相机一致。关联研究并未替换正式Unity。",
        "en": "Related Landmark03–04 | 03 branches from V066 and shapes Blue's headland and arch, Yellow's four mills on distinct elevations and 21-vertex scarp seam, Red's ruined crown, bridge landings and lower ruins. 91 altered/new meshes closed with no detected internal intersections, 326 protected meshes and 54 cameras. Visible mills three to four; sky-backed lighthouse 16 to 1226 samples, Red secondary ruins 226 to 1375. Floating proxies and sharp returns remain. 04 restores two separate falls at original levels and a real gate opening; replaces three bare floating rocks with a faceted ruin precinct, bell tower, lanes and courts; retains plateau/mills and extends Red masonry along ridges. Cloud-free fall samples left 2979 to 8297, right 994 to 1808; clouds still hide a landing, water is static. 54 cameras preserved. No Unity replacement."
      },
      {
        "zh-cn": "关联 BlueStudy01–02｜01从Landmark04重组右岸为连后山的斜向脊，河两侧不等高岩肩；灯塔肩抬约30场景单位、塔随基座、桥高不变；前蓄池保留，后水面积缩约58%成桥下连通河道，两瀑水纹延伸到海。7闭合实体+4开放水面，11网格未检出内部自交，84河心采样开敞，54相机与494非目标一致；右岸仍宽楔、河偏直、云遮水纹。02接出低岩脚，桥头—旧门—登塔路连续转折，保两水口与落水，54相机、518其他网格、两改动网格闭合。整体仍有微缩感，前后叠压不足。",
        "en": "Related BlueStudy01–02 | 01 from Landmark04 joins the eastern ridge inland, raises the lighthouse shoulder about 30 scene units, preserves bridge level and fore reservoir, narrows upper water area about 58% into a river under the bridge, and extends both sea trails. Seven closed solids and four open water meshes, no detected internal intersections, 84 open river-centre samples, 54 cameras and 494 untouched meshes. Wedge-like east shore, straight middle reach and cloud occlusion remain. 02 extends a lower shelf and builds a continuous bridge–gate–tower approach, keeping both spillways; 54 cameras, 518 other meshes and two edited meshes closed. Overall scale still reads miniature."
      },
      {
        "zh-cn": "关联 BlueStudy03–04｜03右岸前段最高点降约59单位、坡脚后退最多77，小瀑上游浅池拓宽，后窄河不变；原眺望保持，另设同眼点方向约1.36倍焦距的诊断框。右岸低海面采样49%→63%，两瀑和水纹可见采样一致，54原相机/520未改网格，改形岩闭合、水面开放、未检出自交。04原平面上抬灯塔山肩5点向右延伸，中段水道沿原岸线向右移，保护两瀑、基座和上游，55台相机含诊断机位。仍需看整体构图。以上为另一工作线的已保存日志，不冒称本轮重新验证或验收。05归档时只有目录，无可用成果，未记完成。",
        "en": "Related BlueStudy03–04 | 03 lowers the near east ridge about 59 units and recedes its toe up to 77, widens the small-fall pool, keeps the rear river, and adds a diagnostic crop from the same eye/direction at about 1.36× focal length. Exposed sea samples 49% to 63%; falls/trails match, 54 original cameras and 520 untouched meshes, ridge closed/water open, no detected self-intersection. 04 raises five lighthouse shoulder vertices in place and shifts the middle watercourse east within the retained shoreline, preserving both falls, tower seat and upper river; 55 cameras including the diagnostic one. These are saved related-work records, not newly verified or accepted here. Study05 has no available saved result at archival time."
      },
      {
        "zh-cn": "Skill与失败出发点｜本轮接力时确认38个本地技能，曾安装blender-agent-skills、blender-skills、cc-blender-skill、Hesiod；实际Blender 5.2.3运行，Hesiod独立程序历史下载不完整，不声称可运行。environment-kits可推导基础地势、侵蚀；modeling/sculpting做平面塑形，geometry-nodes和NPR辅助；reference-to-3d/multiview-fit-loop强调多视角；visual-gate要求母图及独立评审，quality-refinement-autoloop要求冻结正确基底、诊断重复失败、改变方法；asset-qa负责有限技术检查。项目专用Skill已补入云下真实地形、三域地标、黄非对称、V066最低基准及禁止刻槽式重复。错误是用拉伸压缩、重网格、布尔细缝代替对山川中尺度结构的理解，用技术检查替代视觉进步；版本增加不代表质量提升。",
        "en": "Skills and lessons | At handoff 38 local skills and four downloaded repositories were recorded (blender-agent-skills, blender-skills, cc-blender-skill, Hesiod). Blender 5.2.3 was used; standalone Hesiod installation was incomplete. Environment kits provide base terrain/erosion; modelling and sculpting provide plane construction; geometry nodes and NPR assist. Reference-to-3D and multiview fitting guide comparisons; visual gates require reference and independent review; refinement loops require preserving the baseline and changing failed methods; asset QA checks specific technical properties. Project rules now include hidden landforms, landmark groups, Yellow asymmetry, V066 baseline and no repeated slit cutting. More versions and successful topology are not evidence of visual progress."
      },
      {
        "zh-cn": "后续方法与验收｜从V066真实可见地貌找崖顶、山脊、岩脚及地势转折线，用共享接缝的宽主岩面、不同深度与高程肩部建立结构，先宏观再中尺度与少量裂隙；不继续刻槽、柱阵、全局挤出或噪声直接出最终地形。地标与地形同步构图。固定眺望、三个原聚焦、俯视、侧视及诊断近景使用一致画幅光照对照，无云先验地貌、有云另验意境；区分保存实渲染、概念推断与Unity运行。核对非目标哈希、闭合实体/开放水面、自交、建筑承托、瀑布/水路可见性和真正负空间；不以指标代替独立视觉评审。只有后续明确美术认可与授权才做Unity接入并回归节点承托、碰撞、章节坐标、营地及导航。研究结果目前只用于对照，颜色调校不改变已确认设计方向。",
        "en": "Next method and gates | Extract real visible brows, ridges, toes and relief breaks from V066. Rebuild shared seams into broad dominant planes, unequal shoulder elevations and actual depth, then add sparse fractures. Avoid repeat carving, column arrays, global extrusion or raw noise as final landforms. Shape landmarks alongside geology. Compare authored overview, regional focus, plan, profile and diagnostic views under matching light/framing, geometry first without clouds and atmosphere separately. Distinguish saved renders, concept inference and Unity runtime. Verify protected hashes, closed solids versus open water, intersections, supports, water visibility and real negative space. Independent visual judgement governs. Only explicit art acceptance and authorization permits Unity integration plus node, collision, chapter coordinate, camp and navigation regression. All modelling remains an early reference study; colour work is separate."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "证据与正式基准",
          "en": "Evidence and production baseline"
        },
        "detail": {
          "zh-cn": "V066 Blender原件SHA256与Unity导入清单一致；正式接入曾核对102可见网格、18节点承托及三项专项PlayMode。该历史检查不代表本次早期研究或全量回归。归档只记录，不修改Unity、Blender、相机、配色。",
          "en": "The original V066 source hash matches the Unity installation manifest. Integration previously checked 102 visible meshes, 18 node supports and three targeted PlayMode tests. Historical checks do not certify these studies or full regression. Archival only; no Unity, Blender, camera or palette edits."
        }
      },
      {
        "title": {
          "zh-cn": "实际渲染与缺漏补档",
          "en": "Actual renders and missing-round recovery"
        },
        "detail": {
          "zh-cn": "复用已发表的真实Study11–25、地标、空间及后续试作图；本次补充Study14四张和Facet01–03九张修改后、三张共享原版图。不将参考母图或第三方素材发布，不以生成图代替渲染。",
          "en": "Reuse existing published Study11–25, landmark, spatial and later renders. Newly archive four Study14 images, nine Facet01–03 after views and three common baseline views. No private reference or third-party imagery is published, and no generated image substitutes for a render."
        }
      },
      {
        "title": {
          "zh-cn": "研究状态",
          "en": "Research status"
        },
        "detail": {
          "zh-cn": "记录分别说明局部技术通过、未检查项、独立评审和用户否决。所有新候选未获正式美术验收，本章technicalStatus=pending、artStatus=revision-needed。",
          "en": "The archive distinguishes limited technical passes, missing checks, independent reviews and developer rejection. All new candidates lack final art approval; this chapter is pending technically and needs art revision."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "本章是长对话与现存文件的可查证归纳，不是逐字聊天记录。较早未恢复细节、云下不可见地貌均不冒称已准确重建。后续工作线依据保存的实际日志，非本次重新建模。",
        "en": "This is an evidence-based reconstruction, not a verbatim transcript. Unrecovered details and concealed geology are not presented as exact. Related work is drawn from saved logs, not newly modelled in this archive."
      },
      {
        "zh-cn": "模型均属非常早期，不能把历史灰模、建筑代理、候选尺寸、静态水幕、旧云和着色当最终标准。现有Unity V066是最低比较基准而非最终上限。未进行新实机或整体美术验收。",
        "en": "Models are at a very early stage. Historical clay, landmark proxies, dimensions, static falls, clouds and colour are not standards. V066 is a comparison floor, not the final ceiling. No new runtime or full art acceptance was performed."
      }
    ],
    "nextStep": {
      "zh-cn": "先在不破坏V066优势的前提下检验结构式切片与地标共构；当前颜色校准独立推进，以实际画面为依据，不把早期模型定稿。",
      "en": "Validate structural planar terrain and landmark composition without losing V066's strengths. Continue colour calibration separately against actual scenes; do not finalize these early models."
    },
    "comparison": [
      {
        "file": "spatialstudy110-comparison-unity-look06.png",
        "title": {
          "zh-cn": "Unity V066 Look06 · 正式比较基准",
          "en": "Unity V066 Look06 · production comparison baseline"
        },
        "caption": {
          "zh-cn": "12月1日19:20运行留档；与无云灰模氛围不同。",
          "en": "Recorded runtime on December 1 at 19:20; atmosphere differs from clay renders."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "spatialstudy110-comparison-study11.png",
        "title": {
          "zh-cn": "YellowStudy11 · 早期形态对照",
          "en": "YellowStudy11 · early shape comparison"
        },
        "caption": {
          "zh-cn": "原无云眺望，非最终模型。",
          "en": "Original cloud-free overlook, not final geometry."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "spatialstudy110-after-overview-color.png",
        "title": {
          "zh-cn": "SpatialStudy110 · 全局候选",
          "en": "SpatialStudy110 · global candidate"
        },
        "caption": {
          "zh-cn": "用户最终认为不如现有66，保留研究。",
          "en": "Developer preferred existing V066; retained as research."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "facetstudy-baseline-before-overview.png",
        "title": {
          "zh-cn": "V066 原始无云灰模",
          "en": "V066 original clay overview"
        },
        "caption": {
          "zh-cn": "同机位切片实验基准。",
          "en": "Matched baseline for the planar scarp trials."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "facetstudy03-after-overview.png",
        "title": {
          "zh-cn": "Facet03 · 刻槽失败",
          "en": "Facet03 · rejected carved slots"
        },
        "caption": {
          "zh-cn": "真实渲染，主崖仍读成挖槽的板。",
          "en": "Actual render; the wall still reads as a carved slab."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "worldmap-v066-facetstudy04-after-overview.webp",
        "title": {
          "zh-cn": "Facet04 · 结构切片",
          "en": "Facet04 · structural planes"
        },
        "caption": {
          "zh-cn": "后续结构重构试验，未验收。",
          "en": "Later structural trial, not accepted."
        },
        "width": 1280,
        "height": 720
      }
    ],
    "gallery": [
      {
        "file": "worldmap-v066-landmarkstudy04-after-cloud-overview.webp",
        "title": {
          "zh-cn": "三域地标与原云层 · 关联候选",
          "en": "Regional landmarks under original clouds · related trial"
        },
        "caption": {
          "zh-cn": "Landmark04；原云预览，不是最终效果。",
          "en": "Landmark04 with the original cloud preview, not the final look."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "yellowstudy11-after-yellow.png",
        "title": {
          "zh-cn": "黄域 11 · 聚焦对照",
          "en": "YellowStudy11 · focus"
        },
        "caption": {
          "zh-cn": "早期保存的实际渲染，非验收版。",
          "en": "Saved early render, not an accepted asset."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "yellowstudy13-after-yellow.png",
        "title": {
          "zh-cn": "黄域 13 · 聚焦对照",
          "en": "YellowStudy13 · focus"
        },
        "caption": {
          "zh-cn": "早期保存的实际渲染，非验收版。",
          "en": "Saved early render, not an accepted asset."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "yellowstudy14-after-yellow.png",
        "title": {
          "zh-cn": "黄域 14 · 聚焦对照",
          "en": "YellowStudy14 · focus"
        },
        "caption": {
          "zh-cn": "早期保存的实际渲染，非验收版。",
          "en": "Saved early render, not an accepted asset."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "yellowstudy16-after-yellow.png",
        "title": {
          "zh-cn": "黄域 16 · 聚焦对照",
          "en": "YellowStudy16 · focus"
        },
        "caption": {
          "zh-cn": "早期保存的实际渲染，非验收版。",
          "en": "Saved early render, not an accepted asset."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "yellowstudy19-after-yellow.png",
        "title": {
          "zh-cn": "黄域 19 · 聚焦对照",
          "en": "YellowStudy19 · focus"
        },
        "caption": {
          "zh-cn": "早期保存的实际渲染，非验收版。",
          "en": "Saved early render, not an accepted asset."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "yellowstudy22-after-yellow.png",
        "title": {
          "zh-cn": "黄域 22 · 聚焦对照",
          "en": "YellowStudy22 · focus"
        },
        "caption": {
          "zh-cn": "早期保存的实际渲染，非验收版。",
          "en": "Saved early render, not an accepted asset."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "yellowstudy23-after-yellow.png",
        "title": {
          "zh-cn": "黄域 23 · 聚焦对照",
          "en": "YellowStudy23 · focus"
        },
        "caption": {
          "zh-cn": "早期保存的实际渲染，非验收版。",
          "en": "Saved early render, not an accepted asset."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "yellowstudy25-after-yellow.png",
        "title": {
          "zh-cn": "黄域 25 · 聚焦对照",
          "en": "YellowStudy25 · focus"
        },
        "caption": {
          "zh-cn": "早期保存的实际渲染，非验收版。",
          "en": "Saved early render, not an accepted asset."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "yellowstudy14-after-overview-color.png",
        "title": {
          "zh-cn": "Study14 · 全局",
          "en": "Study14 · overview"
        },
        "caption": {
          "zh-cn": "此前未发布的真实历史渲染。",
          "en": "Previously unarchived actual render."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "yellowstudy14-after-yellow-top.png",
        "title": {
          "zh-cn": "Study14 · 俯视",
          "en": "Study14 · plan"
        },
        "caption": {
          "zh-cn": "检查占地及台地。",
          "en": "Checks footprint and terraces."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "yellowstudy14-after-yellow-side.png",
        "title": {
          "zh-cn": "Study14 · 侧视",
          "en": "Study14 · profile"
        },
        "caption": {
          "zh-cn": "检查高低与后山。",
          "en": "Checks elevation and rear hills."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "yellowstudy23-after-yellow-top.png",
        "title": {
          "zh-cn": "23 · 对称收缩",
          "en": "23 · bilateral contraction"
        },
        "caption": {
          "zh-cn": "已否决的左右同步收缩。",
          "en": "Rejected bilateral contraction."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "yellowstudy25-after-yellow-top.png",
        "title": {
          "zh-cn": "25 · 非对称轮廓",
          "en": "25 · asymmetric plan"
        },
        "caption": {
          "zh-cn": "左收腰、右展开的研究。",
          "en": "Western waist and broad east study."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "landmarkstudy01-after-overview-color.png",
        "title": {
          "zh-cn": "Landmark01 · 全局",
          "en": "Landmark01 · overview"
        },
        "caption": {
          "zh-cn": "第一轮建筑重建。",
          "en": "First landmark rebuild."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "landmarkstudy02-after-red.png",
        "title": {
          "zh-cn": "Landmark02 · 红域断拱",
          "en": "Landmark02 · Red arches"
        },
        "caption": {
          "zh-cn": "真实拱孔，桥底仍裁切。",
          "en": "Real openings; bridge foot clips."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "spatialstudy110-after-all-top.png",
        "title": {
          "zh-cn": "Spatial110 · 俯视",
          "en": "Spatial110 · plan"
        },
        "caption": {
          "zh-cn": "占地范围对照。",
          "en": "Regional footprint comparison."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "spatialstudy110-after-all-profile.png",
        "title": {
          "zh-cn": "Spatial110 · 侧视",
          "en": "Spatial110 · profile"
        },
        "caption": {
          "zh-cn": "高低与纵深对照。",
          "en": "Elevation and depth comparison."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "facetstudy-baseline-before-front.png",
        "title": {
          "zh-cn": "V066 · 原崖正面",
          "en": "V066 · original scarp front"
        },
        "caption": {
          "zh-cn": "独立诊断近景。",
          "en": "Isolated diagnostic close view."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "facetstudy-baseline-before-oblique.png",
        "title": {
          "zh-cn": "V066 · 原崖斜视",
          "en": "V066 · original scarp oblique"
        },
        "caption": {
          "zh-cn": "独立诊断近景。",
          "en": "Isolated diagnostic close view."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "facetstudy01-after-overview.png",
        "title": {
          "zh-cn": "Facet01 · 眺望",
          "en": "Facet01 · overview"
        },
        "caption": {
          "zh-cn": "实际试验结果，刻槽方法未通过。",
          "en": "Actual trial; carved-slot method rejected."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "facetstudy01-after-front.png",
        "title": {
          "zh-cn": "Facet01 · 正面",
          "en": "Facet01 · front"
        },
        "caption": {
          "zh-cn": "实际试验结果，刻槽方法未通过。",
          "en": "Actual trial; carved-slot method rejected."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "facetstudy01-after-oblique.png",
        "title": {
          "zh-cn": "Facet01 · 斜视",
          "en": "Facet01 · oblique"
        },
        "caption": {
          "zh-cn": "实际试验结果，刻槽方法未通过。",
          "en": "Actual trial; carved-slot method rejected."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "facetstudy02-after-overview.png",
        "title": {
          "zh-cn": "Facet02 · 眺望",
          "en": "Facet02 · overview"
        },
        "caption": {
          "zh-cn": "实际试验结果，刻槽方法未通过。",
          "en": "Actual trial; carved-slot method rejected."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "facetstudy02-after-front.png",
        "title": {
          "zh-cn": "Facet02 · 正面",
          "en": "Facet02 · front"
        },
        "caption": {
          "zh-cn": "实际试验结果，刻槽方法未通过。",
          "en": "Actual trial; carved-slot method rejected."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "facetstudy02-after-oblique.png",
        "title": {
          "zh-cn": "Facet02 · 斜视",
          "en": "Facet02 · oblique"
        },
        "caption": {
          "zh-cn": "实际试验结果，刻槽方法未通过。",
          "en": "Actual trial; carved-slot method rejected."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "facetstudy03-after-overview.png",
        "title": {
          "zh-cn": "Facet03 · 眺望",
          "en": "Facet03 · overview"
        },
        "caption": {
          "zh-cn": "实际试验结果，刻槽方法未通过。",
          "en": "Actual trial; carved-slot method rejected."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "facetstudy03-after-front.png",
        "title": {
          "zh-cn": "Facet03 · 正面",
          "en": "Facet03 · front"
        },
        "caption": {
          "zh-cn": "实际试验结果，刻槽方法未通过。",
          "en": "Actual trial; carved-slot method rejected."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "facetstudy03-after-oblique.png",
        "title": {
          "zh-cn": "Facet03 · 斜视",
          "en": "Facet03 · oblique"
        },
        "caption": {
          "zh-cn": "实际试验结果，刻槽方法未通过。",
          "en": "Actual trial; carved-slot method rejected."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "worldmap-v066-facetstudy04-after-front.webp",
        "title": {
          "zh-cn": "Facet04 · 完整崖面",
          "en": "Facet04 · full scarp"
        },
        "caption": {
          "zh-cn": "共享接缝、岩肩、脚，仍不自然。",
          "en": "Shared seam, shoulder and toe; still lacks natural relief."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "worldmap-v066-landmarkstudy03-after-overview.webp",
        "title": {
          "zh-cn": "Landmark03 · 地标群",
          "en": "Landmark03 · landmark groups"
        },
        "caption": {
          "zh-cn": "后续工作线，无云实渲染。",
          "en": "Related work, cloud-free render."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "worldmap-v066-landmarkstudy04-after-blue-water.webp",
        "title": {
          "zh-cn": "Landmark04 · 两瀑",
          "en": "Landmark04 · two waterfalls"
        },
        "caption": {
          "zh-cn": "水系诊断。",
          "en": "Water inspection."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "worldmap-v066-landmarkstudy04-after-city-detail.webp",
        "title": {
          "zh-cn": "Landmark04 · 浮空残城",
          "en": "Landmark04 · floating ruins"
        },
        "caption": {
          "zh-cn": "诊断斜俯。",
          "en": "Diagnostic oblique."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "worldmap-v066-landmarkstudy04-after-red.webp",
        "title": {
          "zh-cn": "Landmark04 · 红域遗构",
          "en": "Landmark04 · Red ruins"
        },
        "caption": {
          "zh-cn": "主副建筑与断桥。",
          "en": "Main and lower ruins and bridge."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "worldmap-v066-bluestudy01-after-overview.webp",
        "title": {
          "zh-cn": "BlueStudy01 · 关联研究",
          "en": "BlueStudy01 · related study"
        },
        "caption": {
          "zh-cn": "后续保存的固定眺望，不是最终基准。",
          "en": "Later saved fixed overlook, not a final baseline."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "worldmap-v066-bluestudy02-after-overview.webp",
        "title": {
          "zh-cn": "BlueStudy02 · 关联研究",
          "en": "BlueStudy02 · related study"
        },
        "caption": {
          "zh-cn": "后续保存的固定眺望，不是最终基准。",
          "en": "Later saved fixed overlook, not a final baseline."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "worldmap-v066-bluestudy03-after-overview.webp",
        "title": {
          "zh-cn": "BlueStudy03 · 关联研究",
          "en": "BlueStudy03 · related study"
        },
        "caption": {
          "zh-cn": "后续保存的固定眺望，不是最终基准。",
          "en": "Later saved fixed overlook, not a final baseline."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "worldmap-v066-bluestudy04-after-overview.webp",
        "title": {
          "zh-cn": "BlueStudy04 · 关联研究",
          "en": "BlueStudy04 · related study"
        },
        "caption": {
          "zh-cn": "后续保存的固定眺望，不是最终基准。",
          "en": "Later saved fixed overlook, not a final baseline."
        },
        "width": 1280,
        "height": 720
      },
      {
        "file": "worldmap-v066-bluestudy04-after-blue-top.webp",
        "title": {
          "zh-cn": "BlueStudy04 · 水路俯视",
          "en": "BlueStudy04 · watercourse in plan"
        },
        "caption": {
          "zh-cn": "原占地与河道横移。",
          "en": "Footprint and lateral water shift."
        },
        "width": 1280,
        "height": 720
      }
    ]
  },
  {
    "id": "paper-ui-20261203",
    "chapter": "paper-ui",
    "date": "2026-12-03T09:32:00+08:00",
    "title": {
      "zh-cn": "纸片 UI 专章 · 设置、选关、结算与三域配色全过程",
      "en": "Paper UI chapter · Settings, expedition, results and chapter colour iteration"
    },
    "summary": {
      "zh-cn": "记录从撤回早期纸片重塑、确立衬纸与六页设置、选关展开及自动抓拍结算，到近色纠偏、十二套三域选色、B/D 文字反色研究与 B 组接入的完整设计过程。保留已确认规则、被否决的试验、历史实机和下一轮蓝色待审问题。",
      "en": "A full design history from the withdrawn paper redesign, six settings pages and backing-sheet standards to expedition expansion, live result photography, near-colour corrections, twelve palette studies and the B/D ink comparison. Preserve accepted rules, rejected trials, historical runtime evidence and the outstanding blue-button review."
    },
    "technicalStatus": "pending",
    "artStatus": "revision-needed",
    "changes": [
      {
        "zh-cn": "范围与现行设计权威｜本记录整理 2026-12-01 至 12-03 本对话有关纸片 UI 的完整可回查设计链；历史阶段来自聊天决定、留存的实际源码与 output 版本目录，早期未保存的细节不按逐字记录冒称。与独立的三情绪通关共振 VFX 章节不同，本记录处理演出结束后的结算纸片及 UI。12-01 已撤回的纸片重塑不作为基线，以 d3ad1a3 与后续明确授权为准；12-02 PAUSE 完全冻结，设置内部可独立修改，暂停入口/返回、扇形布局、底景定格、确认分支、字体与动画均不动。GLASS v062 光学与既有页面保持冻结。纸片与玻璃按语境选择，主菜单、设置、主线世界交互偏纸片，创作和多人浏览保留玻璃；不把所有窗口强行统一材质。复用现有 UI 组件与已有交互；无授权不得改变业务、焦点、鼠标按压、键鼠/手柄导航、Back、悬停/选中/下划线时序。",
        "en": "Scope and authority | This archive reconstructs the paper UI design thread of 1–3 December from discussion, saved source and historical captures. It concerns the result screen after the victory VFX, not that separate effect. The withdrawn 1 December redesign is not the baseline; d3ad1a3 and later explicitly authorized decisions govern. Pause is completely frozen as of 2 December, including entry/return, fan cards, backdrop, confirmations, fonts and animation; settings content can be edited independently. Glass v062 remains frozen. Paper suits main menus, settings and main-world interaction; creator and multiplayer browsers retain glass. Reuse existing controls and preserve all business logic, focus, pointer, controller, Back and selection timing."
      },
      {
        "zh-cn": "从撤回重塑到可复用的纸片语法｜早期尝试了三层明暗、单色层叠、硬色面、局部对比、页内分区、不同纸面构成；用户指出画面脏、灰蒙、黄色变土、矩形分块割裂、无用方框叠加，以及笔刷/细线装饰被误删。回到原版而非继续在试错版本上迭代。保留原有不对称的切边、笔刷、装饰线、清晰文字与已有运动；近白纸面不全局染色，不以整页模糊/均匀渐变冒充纸张厚度。实体厚度、投影、主纸及独立彩色衬纸分别处理；用纸片、排版、色面和间距建立层次，不为了层次而嵌套容器。原有纸白 #F8F7F2（设置/主菜单），选关与结果主纸 #F8F6ED，副纸 #F2F0E6；深墨 #262D35，纸白之间的细微差别保留。独立衬纸基础 alpha 按实际绘制由近至远 89%/78%，既有三色情绪叠纸第三层 67%；实际 alpha 乘原状态显现/动画系数；不适用于真实投影、字牌、厚度、玻璃光学、主卡状态 alpha，设置内部已认可的四个选项衬纸及控件是保护例外。",
        "en": "Paper design language | Early three-tone, layered monochrome and hard-plane trials became muddy, fragmented or overly boxed, and removed accepted brush marks and fine lines. Restore the original instead of iterating on rejected variants. Keep cut edges, asymmetry, marks and motion; separate physical board depth, shadow, warm-white faces and coloured backing sheets. Main-menu/settings paper #F8F7F2; expedition/result main #F8F6ED and secondary #F2F0E6; ink #262D35. Independent back sheets have base alpha 89/78/67% from near to far, multiplied by existing state/animation visibility; the third sheet is only for existing three-colour stacks. Do not apply this to physical shadows, labels, glass or protected settings control backing. No new frames for hierarchy."
      },
      {
        "zh-cn": "设置页：六个具有不同构成的编辑式页面｜外层白纸不随主题染色，两张不等角度、位移的彩色衬纸随分类变化；保留原来进入/退出与切页交互。音频：一张有色功能纸承载音量，四条滑杆（主音量、音乐、音效、UI）；失焦静音/单声道等播放开关作为下方次级功能组，不套第二个大框。画面：显示与辅助功能共享主纸，细分隔线而非独立重复框；背景主题作为偏移的独立色面，保留箭头、锁定状态、选择与应用交互。语言：既有选择卡、清晰状态及笔刷；键盘：按语义分组的动作绑定；控制器：设备样式选择、按键示意、绑定编辑入口，保留已有再绑定流程；关于：左作者、右作品故事的双阅读轴，使用个人标志与独立作者署名、Limenauts、GGJ 2026 单人起源及“以我观物，则物皆着我之色彩”，原有联系方式与复制操作。中文 W04 正文、W05 大命令/标题/章节标题，英文按现有角色使用 Roboto/Bangers 等，技术数字和签名独立；W02 不自行启用。W01–W05 字体研究及 v01–v10 设置设计、v11–v14 关于页为过程目录，不代表每版均独立通过验收。",
        "en": "Six settings pages | White outer face with two asymmetrically placed and rotated category-colour backing sheets; preserve entry/exit and category navigation. Audio uses one functional sheet for master/music/SFX/UI sliders and unboxed secondary playback toggles. Display and accessibility share one sheet with a rule; background theme occupies an offset sheet with existing arrows, locks and apply controls. Language uses existing choice cards and brush selection; keyboard groups actions semantically; controller retains device illustrations and rebinding flow. About is a two-axis editorial spread: author and logo on the left, work on the right, independent author credit, Limenauts, solo GGJ 2026 origins, quote “以我观物，则物皆着我之色彩”, contact and copy. Chinese W04 body and W05 titles/commands, existing English Roboto/Bangers roles, distinct technical numbers and signature; do not enable W02 without approval. Settings V01–V10 and About V11–V14 are historical studies, not independent acceptance records."
      },
      {
        "zh-cn": "下拉菜单：B 类抽出式纸片｜用户在既有下拉样式候选中选 B；复用 TMP_Dropdown 生命周期、滚动、选择、返回和焦点。EmotionMaskDropdown 通过 ConfigurePaperPopup 局部 opt-in；显示模式、分辨率、菜单音乐的设置下拉采用白纸列表、单张 89% 衬纸、主题标题条、选中楔形/悬停浅色面、几何 chevron（避免缺失字形），标题按目标 RectTransform 四角对齐；约 .18 秒非缩放时间 Y 展开，尊重减少动态。最初标题蓝 #0068D6，近色修正后从画面页颜色读取，文字和箭头改深墨以保证读清；具体菜单音乐调用色仍以代码为准。早期 12/12 专项通过（两轮）；保存显示模式、分辨率、菜单音乐截图，后续近色修正尚未完整重拍。",
        "en": "Extracted paper dropdown | The user selected dropdown B. Opt in via EmotionMaskDropdown.ConfigurePaperPopup for display mode, resolution and menu music; retain TMP_Dropdown lifecycle, scrolling, focus, selection and Back. White list, one 89% backing, category header, selected wedge and hover tint, geometric chevron instead of missing glyph, alignment via target rect corners, ~.18s unscaled Y reveal respecting reduced motion. Initial header #0068D6 later follows display category, with dark label/arrow for readability; exact caller colours follow source. Two historical runs passed 12/12 tests; near-colour revision was not fully recaptured."
      },
      {
        "zh-cn": "主线选关：与实际世界地图连接的纸片｜从眺望选域 → 域节点与实际预览 → 展开关卡详情 → 明确开始，不改业务路径、节点配置、地形机位或公共岛模式。预览小卡按节点锚点展开；小卡提升、放大、标题与实际关卡截图过渡；主板展开后保留实体厚度与暖白纸，右侧排行/挑战信息从主纸后顺序露出，保持遮挡。挑战星级三条件（完成；完成且≤3:00；≤3:00 且零死亡），个人/全球排行榜及完整排行展开，不由 UI 编造数据。保持锁定、已完成、未完成和已选节点各自语义，保留背景地形和已有 WorldPaperInteraction 缩放/悬停；WorldExpeditionPanel、WorldNodeImage、WorldPaperInteraction、SettingsLanguageCardInteraction 复用现有实现。公共岛颜色独立（基色 #678E80、选中色 #99C3AD、完成色 #D9E9E0），不混入三域新色试验。",
        "en": "Expedition paper | Overview → region nodes and actual preview → expanded level detail → explicit launch. Preserve geography, unlocks and public-island flow. Small preview grows from the node anchor into a solid warm-white board; secondary challenge/ranking sheet appears sequentially from behind, preserving occlusion. Three star conditions: complete, finish ≤3:00, finish ≤3:00 with no deaths. Personal/global ranking and expanded ranking use real data. Keep locked, available, complete and selected state semantics and WorldPaperInteraction motion. Reuse WorldExpeditionPanel, WorldNodeImage and existing selector. Public island remains separate: #678E80 / #99C3AD / #D9E9E0."
      },
      {
        "zh-cn": "结算：保留原有展开机制，内容重组｜从 expedition-paper-v01 / expedition-visual-refine-v02 到 victory-entrance-v01、victory-art-refine-v03、victory-palette-v04、victory-settings-transfer-v05、victory-live-capture-v06、victory-refinement-v07、victory-color-v08。V05 试过迁移设置页构成，用户偏好原来的入场和非对称布局；不把设置页套壳搬到结算。主卡先居中再向左移动，右侧信息卡从背后滑出，保留几何、遮挡、动画时序。暖白主纸和稍暗副纸形成真实前后层；主要信息由实际游戏画面承担；完成时间横向纸条跨越主纸左边缘并与图像下沿叠接，死亡次数与个人排名在旁，主要操作在右下，副纸上为三颗挑战星/条件与十行排名。保留重试、下一关、返回主菜单及个人/全球页签；最后关隐藏下一关、两操作居中，星级取当次实际通关而非历史最佳。主纸约 920×900、副纸 740×790（当前窗口内部设计单位），主副实体深度倍率 2.15/1.50；不把历史截图当作现行最后配色。",
        "en": "Result composition and version history | Expedition-paper V01, expedition-visual-refine V02, victory entrance, art V03, palette V04, settings-transfer V05, live capture V06, refinement V07 and colour V08 preserve the progression. V05 attempted transferring the settings composition; the original asymmetric entrance and structure were preferred. Main board centres then moves left; ranking/challenge slides out from behind. Main board 920×900, side 740×790 in design units, depth multipliers 2.15/1.50. Actual gameplay image is central; elapsed-time strip crosses the left edge and image bottom; deaths and rank adjacent, action lower right; side shows three actual run stars/conditions and ten ranking rows. Keep restart, next, main menu and personal/global tabs; last level hides next and centres two actions. Stars are the current run, not saved best."
      },
      {
        "zh-cn": "实际关卡照片：从静态预览到自动抓拍｜设计动机来自 Monster Hunter: World 结算中记录玩家实际游玩时刻的感觉。不是 AI 挑选宣传图，也不是随机静态关卡预览。V06 在 Gamemanager 记录最后一次真实玩家输入触发的情绪切换，约 130ms 后捕获，未切换则在胜利前回退抓拍；只在当前流程保留内存，不写永久存档。V07 使用 Camera.main.Render 到临时 RenderTexture，排除 overlay HUD，失败回退屏幕捕获；世界空间教学文字仍可能出现在画面。当前抓拍与通关共振演出 VFX 分离，后者的 M/N 时间轴及残色逻辑见独立文档。",
        "en": "Actual gameplay photography | Inspired by the feeling of a Monster Hunter: World result capturing the player's own moment rather than an authored promotional preview. V06 records the last actual player-input emotion transition in Gamemanager, captures after about 130ms, and falls back to a pre-victory capture if no transition occurs. Memory only, no persistent save. V07 uses Camera.main.Render to a temporary RenderTexture, excluding overlay HUD; screen capture is the fallback. World-space tutorial text may remain. Photography is separate from the M/N victory resonance."
      },
      {
        "zh-cn": "配色第一轮：错误地套用系统色与修正｜设置原始六色依次为 #DDB043 #648EBC #709A7A #7087A4 #CD894E #AE605C；上一轮广泛替换为 #FFCC00 #0068D6 #34C759 #5856D6 #FF9500 #CB302D。用户指出绿色太绿、键盘蓝变紫，要找原版最接近颜色而非随意替换。v02 修语言 #6AA078、键盘 #6489B2，连内部色面、选中与笔刷一并修；v03 音频 #EFC044、画面 #518DCA、控制器 #D99550、关于 #BF6661，恢复原来色块用途与按钮 tint 关系。控制器绑定编辑本身原为钢蓝 #7087A4 配中性纸面，撤回错误橙色迁移；设置下拉蓝与画面分类一致，关于引用及细线恢复柔红关系。当前六色（音频、画面、语言、键盘、控制器、关于）即上述 v02/v03 六值，源码 ResolveAccentColorForPage 已核对。主菜单/成就/对话仍保留原始三纸色 #376DC1 #E1AD3E #C44549，成就奖励金及保存成功绿没有被强制套三域色。",
        "en": "Settings colours: migration and correction | Original six colours: #DDB043 #648EBC #709A7A #7087A4 #CD894E #AE605C. The first replacement incorrectly introduced #FFCC00 #0068D6 #34C759 #5856D6 #FF9500 #CB302D. User rejected vivid green and purple keyboard blue; V02 restores #6AA078 and #6489B2. V03 fixes audio #EFC044, display #518DCA, controller #D99550 and about #BF6661; restores existing button tint relationship, neutral controller rebinding paper and original steel-blue #7087A4, display-related dropdown hue and soft red about details. All six values were checked in current source. Main menu, achievements and dialogue retain original paper trio #376DC1 #E1AD3E #C44549; success green and reward gold are not forcibly changed."
      },
      {
        "zh-cn": "色彩审查方法与被否决的建议｜Oil UI 的存量润色评审要求遵循现有规范、以真实截图对照、只读评审不顺带改实现；Impeccable Colorize 保留已确认的品牌/语义关系；Ugliness Review B-R7 色彩与世界同源、B-T1 材质一致性，客观指出实际缺陷。用户明确反对凭空规定“深色强调、主体、辅助”三档。撤回该方案；已有色块的职责、尺寸、位置和明暗关系以现有认可构成为准，不借统一配色另造体系。Apple 是参考之一，不是游戏标准色板。仅当用户随后明确要求重新选择三域主题色，才开放三域颜色身份重选；设置页其他配色保留。纯色卡、SVG/Canvas 预演只用来比较，不是实机验收；未经明确授权不生图、不制作 GIF。独立 Oil UI 评审曾派发，但本对话未取得完成报告，不记为已独立通过。",
        "en": "Review discipline and rejected proposals | Oil UI requires current-product standards and screenshot evidence for existing-interface review; Impeccable Colorize preserves brand and semantic conventions; Ugliness Review B-R7 and B-T1 address world-colour and material consistency. The user rejected newly invented three-level colour roles. Do not redefine an existing region, area, hierarchy or interaction under colour unification. Apple is one reference, not the standard palette. Only the explicit later request reopens chapter hues, not settings. SVG/Canvas studies and colour cards are comparison tools, not runtime acceptance. No image generation or GIF without explicit authorization. An independent Oil UI review was dispatched but no finished report was received in the thread."
      },
      {
        "zh-cn": "三域颜色的两次转向｜原始选关 #4D91B1 #C29940 #B65447；Apple 风格迁移后 #0068D6 #FFCC00 #CB302D，选中/动作一度为 #72B8F8 #FFCC00 #FF8178。黄色结算旧棕色笔刷/星（#946200）曾被指出；改为亮黄填充、深墨细轮廓（TMP outlineWidth .16）及深字，避免恢复土黄。近色 v03 选关 #458FBE #FFCC00 #C0524D，按钮 #78B2D6 #FFCC00 #D98177，蓝/红结算时间条 #286FA3/#B9403D。用户随后明确表示三关基调全部太灰、三域主题色需重新选择（包含结算），而其他设置基本可用；因此本轮正式转为开放三域配色探索，而非继续近色迁移。",
        "en": "Chapter palettes before the new study | Original expedition #4D91B1 #C29940 #B65447; initial replacement #0068D6 #FFCC00 #CB302D with action #72B8F8 #FFCC00 #FF8178. Old brown yellow stars/brush (#946200) were rejected; use vivid yellow, dark contour (TMP outline .16) and dark ink. Near-original V03 expedition #458FBE #FFCC00 #C0524D, action #78B2D6 #FFCC00 #D98177, result blue/red time strip #286FA3/#B9403D. User then explicitly asked to redesign the three chapter base colours including results, because all were too gray, while other settings were acceptable."
      },
      {
        "zh-cn": "十二套三域研究与自由混选｜A–L 为聊天候选编号，不是十二个独立 Unity 实现或版本提交。A 当前 #458FBE/#FFCC00/#C0524D；B 原始纸片 #376DC1/#E1AD3E/#C44549；C Apple 参考 #0088FF/#FFCC00/#FF383C；D Material 参考 #2196F3/#FFEB3B/#F44336；E IBM 混选 #1192E8/#F1C21B/#FA4D56；F Riso 印刷参考 #2142A6/#FFFC14/#F24822；G Riso Aqua 参考 #00AEEF/#FFFC14/#F24822；H 晴空烈日 #168BEE/#FFD000/#F34A40；I 现代原色 #2475ED/#FFD522/#ED343B；J 绘本 #36A5EF/#FFDA35/#FF6050；K 海报 #187BDD/#FFC400/#E93432；L 光谱 #0098EA/#FFE000/#FF4933。厂商名用于当时取色参考，并非断言这些是某品牌官方完整主题。36 个单色选项及同一纸片构成的交互预演允许混选；初筛 H/K/L/C 仅为建议。用户进一步混选蓝 #2475ED、黄 #FFD000、红 #FA4D56，并指出随背景明暗独立反色导致形式不一致。",
        "en": "Twelve comparison sets | A current #458FBE/#FFCC00/#C0524D; B original paper #376DC1/#E1AD3E/#C44549; C Apple reference #0088FF/#FFCC00/#FF383C; D Material reference #2196F3/#FFEB3B/#F44336; E IBM mix #1192E8/#F1C21B/#FA4D56; F Riso reference #2142A6/#FFFC14/#F24822; G Riso Aqua reference #00AEEF/#FFFC14/#F24822; H sky/sun #168BEE/#FFD000/#F34A40; I modern primary #2475ED/#FFD522/#ED343B; J picture book #36A5EF/#FFDA35/#FF6050; K poster #187BDD/#FFC400/#E93432; L spectrum #0098EA/#FFE000/#FF4933. Reference labels describe study sources, not official complete brand themes. 36 individual swatches and same-composition previews enabled mixing. H/K/L/C were suggestions only. User mixed #2475ED/#FFD000/#FA4D56 and noted inconsistent automatic ink reversal."
      },
      {
        "zh-cn": "反色研究及 B 组接入（当前试验）｜反色方案 A：原混选自动蓝白、黄黑、红黑；B：原混选蓝红白字、黄深字；C：改蓝为 #3085F6，三个均深字；D：蓝 #216FE6、黄 #FFD000、红 #DA3441，蓝红白字、黄深字。B–1 #2373EB/#FFD000/#F34450、B–2 #2271E9/#FFD000/#E83C48 是 B/D 之间的未接入候选。纯白与暖白 #F8F6ED 曾预演，暖白有纸张镂空感，但降低对比度。用户认为 B/D 都不错，并明确“先使用B类替换试一下”，因此准确接入 B（不是前述十二套的 B 原始纸片组，也不是 B–1）：#2475ED/#FFD000/#FA4D56；蓝红 #FFFFFF，黄 #181E26。LevelCompleteMenu.ChapterPaperAccent/Text 为三域选关与结算当前共享入口；WorldExpeditionPanel.RegionAccent/RegionAction/RegionPaperText 调用它，已完成节点沿已有完成状态采用向白混合 .54，禁用仍灰；SettingsLanguageCardInteraction.SetFilledPaperTextColor 是全色纸面的 opt-in，避免每帧覆盖文字色，中性/禁用及设置页面默认墨色不变。原样保留色块用途、动画、纸层；公共岛独立。B 在运行时反射核对精确 RGB 和文字色；不代表美术定稿。",
        "en": "Ink reversal B trial | A auto white/dark/dark; B original mix white/dark/white; C changes blue to #3085F6 and uses dark throughout; D #216FE6/#FFD000/#DA3441 white/dark/white. B–1 #2373EB/#FFD000/#F34450 and B–2 #2271E9/#FFD000/#E83C48 are unimplemented intermediates. Pure versus warm white #F8F6ED was explored. User liked B and D and authorized B as a trial. Exact B is #2475ED/#FFD000/#FA4D56 with #FFFFFF/#181E26/#FFFFFF (not the earlier original-paper set also named B). LevelCompleteMenu.ChapterPaperAccent/Text is shared by expedition/result; RegionAction uses the same base; completed nodes blend .54 toward white, locked remain gray. SettingsLanguageCardInteraction.SetFilledPaperTextColor is opt-in for fully coloured cards; neutral/disabled/settings behaviour stays intact. Runtime reflection confirmed exact RGB and ink, not final art approval."
      },
      {
        "zh-cn": "最新反馈：开始关卡蓝太艳，下一轮待评审｜实际 UI 上“开始游戏/开始关卡”蓝色过艳、不自然；用户要求 Skill 审查。不能把颜色单独好看等同放入暖白主纸、低饱和世界与实机画面的效果。先比较同一个按钮的 B #2475ED、降低纯度 #397CE0、稍亮 #488FEF、近原纸片 #3978CE；后面三个仅为讨论候选，尚未改动。应以现有真实页面的画面比例、色块面积、与纸白/周围文字及场景关系判断，不凭空扩展到设置/主菜单/其他颜色，不因单个蓝按钮否定整组。B 白字名义对比度蓝约4.34:1、红约3.35:1，黄深字约11.40:1；大数字与按钮小字需分别核验；D 白字蓝约4.69:1、红约4.62:1，是备用方案非已选定。电脑上一轮关机导致真实截图审查未完成；现在归档前不再实施颜色变更。",
        "en": "Latest feedback and scope | The start-game blue looks overly saturated in the existing UI. Judge it against actual screenshot, warm paper and surrounding artwork/text rather than an isolated colour sample. Candidates #397CE0 (less saturated), #488FEF (brighter), #3978CE (closer to original paper) were shown but not implemented. B white contrast blue ~4.34:1, red ~3.35:1, yellow dark ~11.40:1; check large time digits separately from small buttons. D blue/red ~4.69/4.62:1 is a backup. Prior PC shutdown prevented real visual review. Do not change other settings or dismiss the full trio solely because one button feels too vivid."
      },
      {
        "zh-cn": "验证、证据与工作树边界｜历史 palette-sync 两轮 17/17 专项通过，33 项冻结检查无硬失败；额外黄域解锁态当时因 Unity 正运行未启动。v02 四项 PlayMode 全通过并检查语言/键盘新截图。v03 43 项检查、0 硬失败，35 个复核提示含并行工作；九个任务文件由快照核对，其他 VFX 文件变化为并行任务；测试初始化因 DashEmotionVisual 并行编译问题超时，未执行该轮视觉回归。B 组先修测试引用 TMPro.TMP_Text 后成功编译，运行时读到三色与墨色精确值；33 项冻结检查、0 硬失败（31 个复核项含已有并行改动）；启动 PlayMode 时插件短暂断连，之后 CreatorHub 正在运行，未中断游戏，未完整重拍 B 组选关/结算。红域仍无正式可玩章节，不能声称红域结算已验收。当前归档核对源码与历史文件，未执行新一轮 Unity 测试；全量回归、所有语言/分辨率、减少动态、设备和发行验收均未完成。历史工作树与其他并行修改不得混入本轮文档提交。",
        "en": "Evidence and acceptance | Earlier palette sync passed 17/17 targeted tests across two runs; 33 freeze checks, zero hard failures, extra unlocked-yellow run did not start. V02 passed 4/4 with language/keyboard captures. V03 had 43 freeze checks, zero hard failures, 35 review notices including parallel edits; PlayMode timed out during a concurrent DashEmotionVisual compilation issue. B compiled after correcting a test TMPro reference; runtime confirmed exact values, 33 freeze checks, zero hard failures and 31 review notices. Plugin disconnected at test launch and CreatorHub was playing afterward; no full B captures or regression. Red lacks a playable official chapter. Archive checks source and existing files only; full suite, locale/resolution, reduced motion, device and release validation remain open."
      },
      {
        "zh-cn": "文件与历史证据索引｜权威：Docs/Freeze_Registry.md、Docs/UI_Visual_Interaction_Contract_2026-09-19.md §0/4/9/13、AGENTS.md；关联通关 VFX：Docs/Psykeidos_Victory_Resonance_Design_and_Implementation_2026-12-03.md。主要实现：Assets/Script/UI/SettingsPanelController.cs、SettingsPaperTabInteraction.cs、SettingsLanguageCardInteraction.cs、KeyboardActionBindingsView.cs、ControllerActionBindingsView.cs、SettingsControllerSelectorInteraction.cs、EmotionMaskDropdown.cs、WorldExpeditionPanel.cs、WorldNodeImage.cs、WorldPaperInteraction.cs；Assets/Script/结局逻辑/排行榜/LevelCompleteMenu.cs、Assets/Script/结局逻辑/结局判定/Gamemanager.cs。字体：UIFontRole.cs、EmotionMaskUIFontCatalog.cs；测试：MenuAndSettingsPlayModeTests.cs（Settings_ShowUsesPaperTabsAndBackClosesToCaller、StartMenu_SettingsUsesQuickPaperMotionAndReturnsFocusAfterClose、PauseSettings_OuterPaperFollowsCategoryWithoutTintingFace、Settings_FunctionalPaperDepthStaysSparseAndNonInteractive、VictoryPaper_CenteredThenSlidesApartWithOcclusion、VictoryPaper_ReportsRunStarsRatherThanSavedBest、VictoryOverlay_FinalLevelCentersTwoActionsAndHidesNext）、WorldMapPlayModeTests.cs（ExpeditionPaperHasDepthHoverAndSequentialOccludedSidebar、ExpeditionChapterPaperUsesClearChapterPalette）。历史 output/settings-typography-design-v10/qa、paper-backing-89-78-67-qa、settings-about-v11–v14、paper-ui-overall-audit-20261202、expedition-paper-v01/qa、expedition-visual-refine-v02/qa、victory-art-refine-v03/qa、victory-palette-v04/qa、victory-settings-transfer-v05/qa、victory-live-capture-v06/qa、victory-refinement-v07/qa、victory-color-v08/qa、settings-paper-dropdown-v01/qa、paper-palette-sync-v01/qa、settings-palette-near-original-v02/qa；paper-near-original-v03/rollback 与 chapter-palette-B-v01/rollback 为修改前备份，qa 目录缺完整新截图。网站公开对应记录：https://leftjun.com/projects/psykeidos/devlog/paper-ui-20261203/。",
        "en": "Implementation and local evidence | Local archive Docs/Psykeidos_Paper_UI_Design_and_Iteration_2026-12-03.md records exact source/test paths and version folders. Authority: Freeze_Registry, UI_Visual_Interaction_Contract, AGENTS; separate Victory_Resonance design chapter. Main source: SettingsPanelController, SettingsPaperTabInteraction, SettingsLanguageCardInteraction, KeyboardActionBindingsView, ControllerActionBindingsView, SettingsControllerSelectorInteraction, EmotionMaskDropdown, WorldExpeditionPanel, WorldNodeImage, WorldPaperInteraction, LevelCompleteMenu and Gamemanager. UIFontRole and EmotionMaskUIFontCatalog own typography. MenuAndSettingsPlayModeTests and WorldMapPlayModeTests cover paper and expedition behaviour. Historical evidence in settings-typography-design-v10, expedition-paper-v01, victory V03–V08, settings-paper-dropdown-v01, paper-palette-sync-v01 and settings-palette-near-original-v02; V03/B folders retain rollback backups but incomplete new QA screenshots."
      },
      {
        "zh-cn": "后续执行边界｜下一步先取 B 组真实选关/结算画面，针对蓝色主要按钮进行同构图、多色候选对照，检查正常/悬停/选中/按下/禁用、白字/深字、相邻暖白纸和真实截图。对比目前 B、D、局部降纯度候选，用户确认后再写入代码并专项测试；若共享组件需要改动，必须明确影响范围。后续每次变更都记录原值、新值、理由、证据、测试状态和用户确认程度。纸片布局、暂停、玻璃、设置内部已认可规则不因颜色试验而解冻；最终三域颜色须经人工明确验收才能定稿。本记录是归档和交接，不是新的冻结授权。",
        "en": "Next revision | Capture actual B expedition and results; compare identical compositions and blue candidates under idle, hover, selection, pressed and disabled conditions, including light/dark lettering, warm white paper and actual screenshots. Preserve agreed layout, animation, paper, settings, frozen pause and glass. Only after developer confirmation implement a colour change and targeted regression. Record old/new values, rationale, evidence and acceptance status; explicit final approval is required before freezing chapter colours. This archive does not grant new modification or release authorization."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "历史专项验证",
          "en": "Historical targeted checks"
        },
        "detail": {
          "zh-cn": "配色同步 17/17；语言/键盘 V02 4/4；下拉两轮 12/12。各自为当时工作树的定向测试，不能替代 B 组回归。",
          "en": "Palette sync 17/17; language/keyboard V02 4/4; dropdown 12/12 across two runs. Historical targeted runs are not B regression."
        }
      },
      {
        "title": {
          "zh-cn": "B 组源码与运行时色值",
          "en": "B source and runtime values"
        },
        "detail": {
          "zh-cn": "Unity 编译通过，运行时读取 #2475ED/#FFD000/#FA4D56 与 #FFFFFF/#181E26/#FFFFFF；33 项冻结检查 0 硬失败、31 项复核提示。当前归档未重跑测试。",
          "en": "Unity compiled and runtime values matched the B colours and ink; 33 freeze checks, zero hard failures, 31 review notices. No new tests in this archive."
        }
      },
      {
        "title": {
          "zh-cn": "实机历史资料",
          "en": "Historical runtime evidence"
        },
        "detail": {
          "zh-cn": "本篇所有截图来自已存在的 Unity QA 文件，逐张标明阶段；没有把旧图作为 B 组最新验收。",
          "en": "All captures are retained Unity QA files with explicit stage labels; none is presented as new B acceptance."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "当前 B 是试验而非定稿。开始关卡蓝太艳已收到反馈，下一轮需以真实界面审查；红域没有正式可玩章节。",
        "en": "B is a trial. The start-button blue was reported too vivid; review actual UI next. No playable official red chapter exists."
      },
      {
        "zh-cn": "V03 初始化超时、B PlayMode 未完整执行；完整截图、全量回归、设备及发行验收未完成。",
        "en": "V03 initialization timed out; B PlayMode and complete new screenshots remain incomplete, as do full-suite/device/release checks."
      },
      {
        "zh-cn": "早期历史以保存的版本和当前可回查讨论重建；未取得独立 Oil UI 完成报告。十二套研究及 B/D 是预演，不是十二次正式接入。",
        "en": "Early history is reconstructed from retained versions and available discussion; no completed independent Oil UI report. Palette studies were previews, not twelve integrations."
      }
    ],
    "nextStep": {
      "zh-cn": "保持其余 UI 和冻结契约不动，先以 B 组真实选关/结算同构图对比蓝按钮候选与文字反色。经人工确认后再改代码并重拍、回归；最终色板单独验收。",
      "en": "Keep other UI and freeze contracts unchanged. Compare blue candidates and ink on identical actual B expedition/result compositions. Change code only after approval, then recapture and regress; freeze the palette separately."
    },
    "comparison": [
      {
        "file": "paper-ui-20261203-settings-old.webp",
        "title": {
          "zh-cn": "画面页 · 原始蓝调构成",
          "en": "Display · original blue composition"
        },
        "caption": {
          "zh-cn": "历史实机，系统色替换之前。",
          "en": "Historical runtime capture before the system-colour replacement."
        },
        "width": 1319,
        "height": 742
      },
      {
        "file": "paper-ui-20261203-settings-v02-display.webp",
        "title": {
          "zh-cn": "画面页 · 高饱和蓝历史试验",
          "en": "Display · saturated blue trial"
        },
        "caption": {
          "zh-cn": "V02 时尚未修正画面蓝，后续 V03 已改近色；不是现行截图。",
          "en": "Display blue was not yet corrected in V02; V03 later changed it. Not current capture."
        },
        "width": 1381,
        "height": 777
      },
      {
        "file": "paper-ui-20261203-victory-centered.webp",
        "title": {
          "zh-cn": "结算 · 主纸居中",
          "en": "Result · centred main board"
        },
        "caption": {
          "zh-cn": "V07 历史采样。",
          "en": "Historical V07 sample."
        },
        "width": 798,
        "height": 449
      },
      {
        "file": "paper-ui-20261203-victory-sliding.webp",
        "title": {
          "zh-cn": "结算 · 错位滑出",
          "en": "Result · staggered slide"
        },
        "caption": {
          "zh-cn": "V07 历史采样，非等间隔录像。",
          "en": "Historical V07 sample, not an evenly timed recording."
        },
        "width": 798,
        "height": 449
      },
      {
        "file": "paper-ui-20261203-victory-settled.webp",
        "title": {
          "zh-cn": "结算 · 主副纸落位",
          "en": "Result · settled boards"
        },
        "caption": {
          "zh-cn": "V07 实际运行采样，非 B 组。",
          "en": "V07 runtime capture, not palette B."
        },
        "width": 798,
        "height": 449
      },
      {
        "file": "paper-ui-20261203-victory-v06.webp",
        "title": {
          "zh-cn": "V06 · 自动抓拍试验",
          "en": "V06 · automatic capture"
        },
        "caption": {
          "zh-cn": "历史实际结算抓拍。",
          "en": "Historical result capture."
        },
        "width": 798,
        "height": 449
      },
      {
        "file": "paper-ui-20261203-victory-v07.webp",
        "title": {
          "zh-cn": "V07 · 摄像机抓拍",
          "en": "V07 · camera capture"
        },
        "caption": {
          "zh-cn": "历史实际结算，HUD 与世界文字区别。",
          "en": "Historical result showing camera capture; world text may remain."
        },
        "width": 798,
        "height": 449
      }
    ],
    "gallery": [
      {
        "file": "paper-ui-20261203-expedition-expanded.webp",
        "title": {
          "zh-cn": "选关 · 详情展开",
          "en": "Expedition · expanded detail"
        },
        "caption": {
          "zh-cn": "历史真实运行，主副纸展开关系。",
          "en": "Historical runtime showing expanded board relationship."
        },
        "width": 531,
        "height": 299
      },
      {
        "file": "paper-ui-20261203-victory-settled.webp",
        "title": {
          "zh-cn": "结算 · 主副纸落位",
          "en": "Result · settled boards"
        },
        "caption": {
          "zh-cn": "V07 实际运行采样，非 B 组。",
          "en": "V07 runtime capture, not palette B."
        },
        "width": 798,
        "height": 449
      },
      {
        "file": "paper-ui-20261203-settings-v02-language.webp",
        "title": {
          "zh-cn": "语言页 · V02 柔和绿",
          "en": "Language · V02 sage"
        },
        "caption": {
          "zh-cn": "历史实际截图，V02 纠偏后。",
          "en": "Actual historical capture after V02 correction."
        },
        "width": 1381,
        "height": 777
      },
      {
        "file": "paper-ui-20261203-settings-v02-keyboard.webp",
        "title": {
          "zh-cn": "键盘页 · V02 钢蓝",
          "en": "Keyboard · V02 steel blue"
        },
        "caption": {
          "zh-cn": "历史实际截图，V02 纠偏后。",
          "en": "Actual historical capture after V02 correction."
        },
        "width": 1381,
        "height": 777
      },
      {
        "file": "paper-ui-20261203-expedition-small.webp",
        "title": {
          "zh-cn": "选关 · 节点小卡",
          "en": "Expedition · node preview"
        },
        "caption": {
          "zh-cn": "历史真实运行；展示小卡而非最终配色。",
          "en": "Historical runtime showing preview structure, not final palette."
        },
        "width": 531,
        "height": 299
      },
      {
        "file": "paper-ui-20261203-victory-v08-yellow.webp",
        "title": {
          "zh-cn": "V08 · 黄域结算",
          "en": "V08 · Joy result"
        },
        "caption": {
          "zh-cn": "历史亮黄版本，非 B 组最终截图。",
          "en": "Historical bright yellow, not final B capture."
        },
        "width": 798,
        "height": 449
      },
      {
        "file": "paper-ui-20261203-dropdown.webp",
        "title": {
          "zh-cn": "设置 · 抽出式下拉",
          "en": "Settings · extracted dropdown"
        },
        "caption": {
          "zh-cn": "初版 B 下拉菜单，非后续近色版本。",
          "en": "Initial dropdown B, before near-colour revision."
        },
        "width": 844,
        "height": 475
      },
      {
        "file": "paper-ui-20261203-audio.webp",
        "title": {
          "zh-cn": "音频 · 单功能纸",
          "en": "Audio · one functional sheet"
        },
        "caption": {
          "zh-cn": "历史构成与排版，非最终色值。",
          "en": "Historical composition, not final colours."
        },
        "width": 1319,
        "height": 742
      },
      {
        "file": "paper-ui-20261203-controller.webp",
        "title": {
          "zh-cn": "控制器 · 原版构成",
          "en": "Controller · original composition"
        },
        "caption": {
          "zh-cn": "历史实机。",
          "en": "Historical runtime."
        },
        "width": 1319,
        "height": 742
      },
      {
        "file": "paper-ui-20261203-about.webp",
        "title": {
          "zh-cn": "关于 · 编辑式排版",
          "en": "About · editorial layout"
        },
        "caption": {
          "zh-cn": "V10 历史排版，后续仍有 v11–14。",
          "en": "Historical V10 typography; V11–14 followed."
        },
        "width": 1319,
        "height": 742
      }
    ]
  },
  {
    id: "v075-victory-color-peeling",
    chapter: "victory-resonance",
    date: "2026-12-03T09:07:00+08:00",
    title: text("通关演出 · 情绪逐层抽离与玻璃余波 M/N", "Victory sequence · Sequential colour extraction and glass wake M/N"),
    summary: text("在 L 版三情绪归一演出的基础上，强化释放时的玻璃折射和留存余波，并让本体的三层情绪色彩随切片依次抽离、同步回收。三片全部分离后，本体才成为中性灰色。", "Building on the L sequence, M extends glass refraction and the optical wake, while N ties each remaining character pigment to the corresponding separated pose. The core becomes neutral gray only after all three emotions have separated."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("设计命题｜通关是日常情绪切换的反向组织与共同释放。世界随三种轮廓收束而逐层撤去色彩，角色保持原色；从同一角色抽离三情绪，三片停稳、回收归一，最后以近白金色玻璃共振重新影响世界。情绪切换是空间事件，角色和场景之间有连续的因果关系。", "Design premise | Victory reverses the everyday emotion transition before releasing all three together. The world loses colour as three contours converge, while the character retains its original pigment. Three emotions peel away from that same character, settle, reunite and finally affect the world through a near-white-gold glass resonance. Emotion is a spatial event with continuous cause and effect between character and world."),
      text("完整节拍｜以分离起点为 0，前置角色演出及收束共 1.18s；第一、二、三片分别在 0、140、280ms 起步，各展开 500ms，780ms 完全停稳，再保持至 920ms。920–1200ms 同时加速回收，1200–1265ms 归一停顿，1265ms 共振起爆，1925ms 几何扩散结束，2375ms 镜头复位并触发结果回调，2595ms 完成收尾。含前奏设计时长约 3.775s。", "Full timing | Taking separation as time zero, the character prelude and withdrawal last 1.18s. Poses begin at 0, 140 and 280ms and each unfold over 500ms. All settle at 780ms and hold until 920ms, then accelerate inward together through 1200ms. Unity holds for 65ms; impact occurs at 1265ms, geometric propagation ends at 1925ms, camera restoration and result callback occur at 2375ms, and the sequence finishes at 2595ms. Including the prelude, designed duration is about 3.775s."),
      text("收束顺序与空间｜当前情绪最内、最近使用的其他不同情绪依次向外；未出现的情绪按固定候补顺序补齐。三形起初覆盖视口，由真实内外径约束维持嵌套关系，避免旋转后相互穿越。亮波淡出与显隐边界独立；人物通过真实贴图轮廓保留原色，不留下圆形彩色背景补丁。", "Withdrawal order and space | The current emotion is innermost, followed by other recently used distinct emotions, with a deterministic fallback for unused states. Three contours initially cover the viewport; their actual inner and outer radii enforce nesting during rotation. Luminous fade is independent of reveal boundaries, and the sprite silhouette preserves character colour without leaving a circular patch of coloured scenery."),
      text("完整场景分离｜红右、黄左上、蓝左下，三片峰值偏移均为角色直径的 1.10 倍。实时相机画面按相同方向分别采样，固定三分之一权重，避免依绘制顺序造成颜色覆盖。边缘使用原背景灰度补齐；复用真实情绪姿态，不重建背景、不额外开启三台相机。", "Full-scene separation | Red moves right, yellow upper-left, and blue lower-left; all reach 1.10 character diameters from the origin. The live camera image is sampled in the same directions with fixed one-third weights, avoiding draw-order-dependent colour coverage. Original grayscale fills exposed edges. Actual emotion poses are reused without rebuilding scenery or enabling three extra cameras."),
      text("M 版强化共振释放的透射空间与折射，波长峰值倍率为 1.95，折射峰值倍率为 2.10；光学增益贯穿传播和恢复阶段。外星、中圆、内方的独立历史轮廓分别保留约 380、340、300 ms，保留 L 版镜头与几何传播时序。", "M strengthens the transmitting band and refraction, with peak wavelength and refraction multipliers of 1.95 and 2.10. Optical gain persists through propagation and recovery; historical contours retain approximately 380, 340 and 300 ms for star, circle and square respectively. L's camera and geometric timing remain intact."),
      text("N 版按最近使用的不同情绪顺序抽离。每片透明度与本体对应颜色剩余权重互补，切片渐显、本体残色消退及场景偏移同步变化；三片同时回收时，原始色彩连续恢复。", "N extracts emotions in recent-distinct-use order. Each pose opacity complements the matching core pigment weight, synchronizing fade-in, residual colour and scene displacement. Original colour returns continuously as the three poses reunite."),
      text("本体采用八种色彩状态：完整贴图、三种双色残色、三种单色残色与中性灰。按三个连续权重插值，在中间亮度区域表现残色，保留暗部轮廓与高光。避免提前整体灰化，分离、停顿、回收与共振释放的原有节奏保持不变。", "Eight colour states cover the original sprite, three two-pigment states, three single-pigment states and neutral gray. Three continuous weights interpolate the palette, with pigment focused in midtones to preserve outlines and highlights. Separation, hold, convergence and release timing are unchanged."),
      text("抽离的因果关系｜以黄、红、蓝顺序为例：黄渐显时本体由完整原色向红蓝残色过渡，红渐显后向蓝色过渡，最后蓝完全分出才为灰。实际三片错峰重叠，因此不是四次离散跳色；每片显色 a 与剩余色 w 始终满足 a+w=1。初版残色过弱，最终改用八角状态插值与中间调颜料补偿，保留实际贴图形状。", "Cause and effect | For a yellow-red-blue order, yellow's emergence moves the core toward the red-blue residual, red's emergence toward blue, and only the completed blue separation leaves gray. The actual staggered intervals overlap, so there are no four abrupt colour steps: each opacity a and remaining pigment w satisfy a+w=1. Weak residual colours in the first attempt led to eight-state interpolation and midtone pigment shaping while retaining the actual sprite."),
      text("释放构图与动力｜外层 60° 尖角星、中圆、内方同时从归一点生长。圆半径为外星半径 .74 倍，方形外接圆半径为圆的 .97 倍，共同旋转 -110°。波前速度在 0/42/112/330/660ms 的相对节点为 0/8.8/1.45/1.45/0，通过积分形成短爆发、明确刹车和持续扩散；真实快乐背景揭示复用同一星形姿态。", "Release geometry and dynamics | An outer star with 60-degree tips, middle circle and inner square grow together from unity. Circle radius is .74 of the star's outer radius, and square circumradius is .97 of the circle; they share -110 degrees of rotation. Relative front speeds at 0/42/112/330/660ms are 0/8.8/1.45/1.45/0, integrated into a short impact, distinct braking and sustained sweep. The actual Joy reveal uses the same star pose."),
      text("镜头编排｜正交尺寸以默认 1 为基准，收束推近到 .90，三片展开回弹至 .965，归一前再压至约 .872；65ms 短停后爆发拉远到 1.0526，最后 450ms 恢复为 1。镜头使用独立速度曲线但共享演出节拍与人物枢轴，减少动态模式取消倍率变化而保留主要视觉过程。", "Camera choreography | Relative orthographic size moves from 1 to .90 during withdrawal, rebounds to .965 as the poses separate, compresses to approximately .872 before unity, then pulls back to 1.0526 after the 65ms hold. The final 450ms restores 1. The camera has its own velocity curve but shares the sequence beat and character pivot; reduced motion removes lens motion while keeping the main visual sequence."),
      text("余波与高光｜玻璃余波来自历史世界轮廓在当前镜头的重新投影；并非额外可见描边或固定屏幕残影。相较旧版统一 120ms，三形分别保留不同的恢复时长，增益到最长余波结束才完全回到基线。重合玻璃表面混合强度乘 .78，局部角色冲击高光短促建立后消退，保留透射场景。", "Wake and highlight | Optical recovery reprojects historical world contours through the current camera rather than adding visible rings or static screen ghosts. The former uniform 120ms wake becomes shape-specific, and gain returns fully to baseline only after the longest wake. Overlapping glass surface blending is scaled by .78; a short local actor highlight rises and fades while scenery remains transmissive."),
      text("早期试验 A–H｜本地版本差异记录了从点状收束、色彩边界、快速爆开，到延长可读窗口、以光学取代单纯亮度强化、减少过度屏外扩张、恢复历史轮廓和局部高光，再到镜头回弹节奏的迭代。早期爆发与预膨胀方案均由后续结构替代，不再作为当前参数。", "Early studies A–H | Local version differences trace point optics, colour boundaries, fast bloom, a more readable duration, optical rather than brightness-only emphasis, reduced overscan, historical recovery and local highlights, and camera recoil. Early bloom and pre-expansion variants were superseded and are not the current specification."),
      text("结构试验 I–N｜I 引入情绪分离与回收；J 使用完整实时帧及真实姿态；K 确定等权混合、紧凑三角与停稳；L 形成错峰和统一共振几何；M 解决最终释放折射及留存偏弱；N 解决本体过早灰化。保留历史版本用于比较，不直接恢复旧参数。", "Structural studies I–N | I introduced separation and return; J used complete live frames and actual poses; K established equal blending, compact triangular offsets and a hold; L formed the staggered sequence and unified resonance geometry; M strengthened final refraction and persistence; N resolved premature core desaturation. Earlier versions remain comparison records rather than parameters to restore."),
      text("工程归属｜通关序列控制准备、快乐提交、真实笑容、结果交接及清理；独立表现状态管理三色权重、几何和镜头目标；URP 2D 特性负责实际帧采样与角色重绘。共享波长参数只在通关渲染期间临时覆盖后恢复，保持已冻结的日常切换。多人及结算纸片 UI 的既有规则独立保留。", "Engineering ownership | The completion controller owns preparation, Joy commit, true smile, result handoff and cleanup; the presentation state manages pigment weights, geometry and camera targets; the URP 2D feature samples live frames and redraws the character. Shared wavelength parameters are overridden only for victory rendering and then restored, preserving the frozen everyday transition. Multiplayer and the existing paper result UI remain separate.")
    ],
    checks: [
      { title: text("Unity 定向回归", "Targeted Unity regression"), detail: text("本轮 2 项 PlayMode 测试通过，覆盖颜色互补权重、全分离灰化、同步回收、波长与折射增益、错峰光学余波及镜头恢复。重新采集实际运行帧。", "Both targeted PlayMode tests passed, covering complementary colour weights, full-separation grayscale, return, wavelength and refraction gain, staggered optical recovery and camera restoration. Runtime frames were captured again.") },
      { title: text("冻结检查与版本", "Freeze checks and version"), detail: text("38 项检查，零硬保护失败；31 项人工复核提示涉及现有及并行改动。本次四个文件的定向变更单独提交，游戏提交 f9a1dad。", "The freeze audit reported 38 checks, zero hard failures and 31 manual-review items involving existing and parallel changes. The four targeted files were committed separately as game commit f9a1dad.") }
    ],
    limitations: [
      text("残色预设由本轮美术试调确定，具体色相与浓度仍待人工体验确认；截图来自正式关卡的受控演出测试，不是完整录像。", "Residual pigments are art-tuning candidates; their hue and intensity still await hands-on review. Images are sampled from a controlled sequence in an official level, not complete footage."),
      text("早期迭代依据保存的版本源码差异重建，并非完整设计讨论逐字记录。预演采用可交互 SVG/Canvas，实际美术判断以 Unity 渲染为准。六种使用顺序尚未全部完成视觉验收。", "Early iterations are reconstructed from saved source differences, not a verbatim transcript of every design discussion. Interactive SVG/Canvas previews support review; actual Unity rendering remains the visual reference. All six emotion orders have not yet completed visual approval."),
      text("本轮未执行全量回归或发行设备测试，未处理其他工作树改动及既有场景缺失脚本警告。", "Full-suite and release-device validation were not run; unrelated working-tree changes and the existing missing-script scene warning remain outside this revision.")
    ],
    nextStep: text("在实际关卡核对不同情绪使用顺序下的残色辨识度、回收连续性与玻璃余波，再决定最终冻结。", "Review residual-colour legibility across emotion orders, continuous return and the glass wake in actual levels before freezing the effect."),
    comparison: [
      image("victory-n-initial.webp", "01 · 完整本体", "01 · Initial core", "抽离初期的实际采样。", "Actual capture near the start of extraction.", 1440, 810),
      image("victory-n-first.webp", "02 · 第一片渐显", "02 · First pose fades in", "本体保留尚未抽离的色彩，背景同步偏移。", "The core retains remaining pigments while the world shifts.", 1440, 810),
      image("victory-n-second.webp", "03 · 错峰抽离", "03 · Staggered extraction", "后续切片接续展开，本体色彩随进度改变。", "Later poses unfold as the core colour changes with their progress.", 1440, 810),
      image("victory-n-split.webp", "04 · 完全分离", "04 · Full separation", "三片停稳时本体为中性灰。", "The core is neutral gray when all three poses settle.", 1440, 810),
      image("victory-n-merged.webp", "05 · 归一", "05 · Unity", "三片回收，恢复角色原色。", "The poses reunite and restore the original sprite colour.", 1440, 810)
    ],
    gallery: [
      image("victory-n-burst.webp", "共振释放", "Resonance release", "近白金色玻璃轮廓的实机采样。", "Runtime capture of the near-white-gold glass contours.", 1440, 810),
      image("victory-n-wave.webp", "玻璃波传播", "Glass propagation", "三形共振释放期间的实时场景折射。", "Live scene refraction during the three-contour release.", 1440, 810),
      image("victory-n-wake.webp", "光学恢复余波", "Optical recovery wake", "释放后段采样，用于检查余波和画面恢复。", "Late sampled frame for reviewing optical persistence and restoration.", 1440, 810)
    ]
  },
  {
    id: "v074-victory-resonance",
    chapter: "victory-resonance",
    date: "2026-12-03T08:07:00+08:00",
    title: text("通关演出 · 三情绪归一与共振释放 L", "Victory sequence · Three-emotion resonance L"),
    summary: text("通关演出从三形收束至角色，继而错峰分离真实场景与三种角色姿态，归一后以圆、方、星同心共振和镜头回弹释放。经可播放动效原型反复调整，当前 L 版已接入单人 Unity 关卡。", "Three contours converge on the character before the live scene and three character poses separate in staggered succession. They reunite and release a concentric circle, square and star with coordinated camera recoil. Iterated through an animated prototype, version L is now integrated into solo Unity levels."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("收束保留原三种几何轮廓，最近使用的不同情绪优先。三个完整实时相机画面各按三分之一权重叠加，沿固定等边三角形方向偏移；黄左上、蓝左下、红右侧。复用真实姿态素材，不提取场景物体或重建背景。", "Withdrawal retains the three original contours, ordered by recent distinct emotion states. Three complete live camera samples blend with equal one-third weights and fixed triangular directions: yellow upper-left, blue lower-left, red right. Actual pose assets are reused; no scenery extraction or background reconstruction."),
      text("每种情绪展开 500 ms，错峰间隔 140 ms，颜色和姿态透明度随展开渐入；全部停稳后再保持一个 140 ms 间隔，再同步加速收回，归一后短顿 65 ms。", "Each emotion unfolds over 500 ms, staggered by 140 ms; colour and pose opacity fade in during travel. Once all three settle, hold for one more 140 ms interval, then accelerate inward together and pause for 65 ms at unity."),
      text("释放采用 60° 尖角的外五角星、中圆与内正方形，圆半径为星外半径的 74%，方形外接圆半径为圆的 97%。三个形状共享原点、旋转和近白金色，沿用已有玻璃波光学采样。", "Release uses an outer star with 60° tips, a middle circle with 74% of the star's outer radius, and a square with circumradius 97% of the circle. All three share an origin, rotation and near-white-gold palette, using existing glass-wave optics."),
      text("起爆前保持压缩镜头，前 42 ms 加速到峰值，112 ms 后进入缓慢扩散及镜头拉远阶段；660 ms 扩散结束，镜头以约 450 ms 回到正常视野，最大额外拉远约 5%。减少动态模式保留轮廓与流程但抑制镜头运动。", "Keep the camera compressed until impact. Accelerate to peak velocity in 42 ms, then enter the slower propagation and camera pullback after 112 ms. After the 660 ms wave, restore ordinary framing over about 450 ms, with roughly 5% additional pullback. Reduced motion retains the sequence and contours but suppresses camera movement.")
    ],
    checks: [
      { title: text("Unity 定向回归", "Targeted Unity regression"), detail: text("7 项 PlayMode 与 1 项 EditMode 全部通过。覆盖三色错峰、等边三角形偏移、完整画面叠加、归一与三形释放、角色演出及结果时序、镜头中心与复位。", "All seven PlayMode tests and one EditMode test passed, covering staggered separation, triangular offsets, full-frame blending, convergence and three-shape release, completion timing, camera pivot and restoration.") },
      { title: text("冻结与版本", "Freeze and version"), detail: text("冻结审计零硬保护失败，本轮变化均位于指定路径范围。游戏提交 ecc976b；保留 K 版作为本地对照。", "Freeze audit reported zero hard protection failures and all task-period changes within the specified paths. Game commit ecc976b; version K remains locally preserved for comparison.") }
    ],
    limitations: [
      text("配图为正式关卡中定向测试触发的实际采样帧，不是完整录像或 SVG 原型，也不代表最终美术验收。", "Images are actual sampled frames from controlled official-level tests, not complete footage or SVG mockups, and do not constitute final art approval."),
      text("当前仅接入单人演出；多人仍沿用既有流程。全量测试与发行设备体验尚未验收。测试时场景有一项缺失脚本引用警告，未在本轮跨范围修改。", "This implementation is solo-only; multiplayer retains its existing sequence. Full-suite and release-device validation remain open. A missing-script-reference warning appeared in the test scene and was left outside this task's scope.")
    ],
    nextStep: text("在实际关卡人工体验最终爆发力度、三形玻璃轮廓和镜头回归，再决定是否冻结。", "Review the final impact, three glass contours and camera restoration by playing actual levels before freezing the effect."),
    comparison: [
      image("victory-l-first.webp", "01 · 初始渐入", "01 · Initial fade", "实时采样：最先出现的情绪开始展开。", "Live capture: the first emotion begins to unfold.", 1440, 810),
      image("victory-l-stagger.webp", "02 · 错峰分离", "02 · Staggered separation", "实时采样：后续情绪依次接续，背景同步分离。", "Live capture: later emotions join in succession while the world separates.", 1440, 810),
      image("victory-l-split.webp", "03 · 全部停稳", "03 · All branches settled", "三种姿态与三个实时场景样本共享各自偏移。", "Each pose and corresponding live scene sample share their displacement.", 1440, 810),
      image("victory-l-merged.webp", "04 · 归一", "04 · Unity", "实际合拢阶段的采样帧。", "An actual sampled frame of convergence.", 1440, 810)
    ],
    gallery: [
      image("victory-l-split.webp", "三色情绪分离", "Three-emotion separation", "正式关卡受控测试的完整场景叠加。", "Complete scene blend in a controlled official-level test.", 1440, 810),
      image("victory-l-burst.webp", "共振起爆", "Resonance burst", "起爆初期实机采样，三形玻璃波与光学反馈。", "Early burst capture showing three glass contours and optical feedback.", 1440, 810),
      image("victory-l-wave.webp", "三形扩散", "Three-shape propagation", "同一演出中的外星、中圆、内方释放。", "Outer star, middle circle and inner square in the same sequence.", 1440, 810),
      image("victory-l-restore.webp", "余波结束 · 镜头回归", "Aftermath · Camera restoration", "后段实机采样，视野逐渐回到正常状态。", "Late capture as ordinary framing returns.", 1440, 810)
    ]
  },


  {
    id: "3c-jump-presets-20261203",
    archive: { type: "retrospective", developmentStart: "2026-12-03T09:41:22+08:00", developmentEnd: "2026-12-03T10:18:19+08:00", archivedAt: "2026-12-03T17:52:00+08:00", relatedIds: ["v073-dash-v7"] },
    date: "2026-12-03T10:18:19+08:00",
    title: text("3C 专章 · 跳跃 A/B/C 调校与总控预设", "3C chapter · Jump A/B/C tuning and preset console"),
    summary: text("在冲刺 V7 手感得到阶段认可后，针对跳跃过高、过飘的问题进行真实 V3 求解器对照，研究《蔚蓝》与《空洞骑士》的运动设计，并为现有跳跃总控增加多组预设。完整记录参数、工具实现、测试与未验收边界。", "After provisional acceptance of dash V7, investigate excessive jump height and floatiness with the actual V3 solver, study Celeste and Hollow Knight, and add comparison presets to the existing jump console. Preserve parameters, tool implementation, tests and open acceptance boundaries."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("前序 3C 审计与问题｜12月2日至3日的冲刺专项完成 V7 接入后，实机反馈认为冲刺手感不错，但跳跃太高太飘。先保留 V7 的运动节奏，重新确定三态平台跳跃尺度。原长按高度/上升时间分别为平静4.99/.86s、快乐7.58/1.14s、愤怒2.32/.54s；完整同高落地时间约1.52/2.16/1.02s。快乐尤其长，过顶与落地缺少紧凑节奏。", "The preceding 3C audit and problem | Following V7 dash integration on 2–3 December, hands-on feedback found the dash good but jumping too high and floaty. Retain V7 while establishing the three platforming scales. The original full heights/ascent times were Calm 4.99/.86s, Joy 7.58/1.14s and Anger 2.32/.54s; same-height airtime was approximately 1.52/2.16/1.02s. Joy in particular had a long cycle."),
      text("设计目标｜降低总体高度与时间，同时保证起跳有力、顶点可控、下落明确、点按与长按有差异。保留三态能力分层、缓冲、土狼时间、原墙跳横向控制与冲刺衔接，先做公共手感再决定情绪差异。落地形变与回弹是讨论建议，尚未接入。", "Design goal | Reduce overall height and time while preserving decisive launch, a controllable apex, clear falling and distinct taps/holds. Keep emotion-specific abilities, buffering, coyote time, wall-jump horizontal control and dash handoff. Establish common feel before further differentiation. Landing squash and recovery were proposals, not implemented."),
      text("旧 V3 结构｜现有系统不是简单恒重力抛物线。以高度 H、到顶时间 T 和下降时间比为主要输入，长按上升重力按初/中/末两段 SmoothStep 变化。用256个采样积分与固定步求解起跳速度；松键目标高度 H×短跳比，24次二分求增强重力，并平滑混合。下落以独立比例、增强时间及限速计算。保留这一模型便于快速对照，未改运行时求解器。", "The existing V3 solver | The existing system is not a constant-gravity parabola. Height H, ascent time T and descent ratio drive a two-segment SmoothStep gravity profile. A 256-sample integration and fixed-step calculation derive launch speed; 24 bisection iterations solve stronger released gravity for H times the tap ratio, blended smoothly. Descent has its own ratio, blend and terminal speed. Retain the solver for comparisons instead of rewriting runtime physics."),
      text("基准参数与控制｜三态短跳比 .55；下降/上升比 .75/.88/.88；最大下落速度20/19/22。共同上升重力比 .65/1.15/.85，峰值位置 .65；松键过渡80ms，初始下落比平静 .553、其余 .7，100ms 到完整下落重力。缓冲80ms、土狼时间100ms 等全局参数不动。原普通墙跳纵向速度10.7/10.14/7.72。", "Baseline parameters and controls | Tap ratio .55; descent/ascent .75/.88/.88; terminal speeds 20/19/22. Common rise ratios .65/1.15/.85, peak position .65; release blend 80ms; initial descent .553 for Calm and .7 for the others, ramping over 100ms. The 80ms buffer, 100ms coyote time and other global controls remain. Original wall-jump vertical speeds are 10.7/10.14/7.72."),
      text("Jump A：第一版候选｜首先选择较温和的收紧方案：平静 H/T/下降比 3.8/.60/.72，快乐5.8/.78/.78，愤怒2.05/.44/.80。共同上升重力 .8/1/1.3，峰值 .55，松键及下落增强40ms，初始下落比 .9；短跳仍55%。降低高度却使起跳速度从11.109/12.677/8.312提高至11.989/13.984/8.917。", "Jump A: first candidate | Start with a moderate tightening: Calm H/T/descent ratio 3.8/.60/.72, Joy 5.8/.78/.78 and Anger 2.05/.44/.80. Common rise gravity .8/1/1.3, peak .55, 40ms release/descent blends and .9 initial fall ratio; tap remains 55%. Lower height still raises launch speed from 11.109/12.677/8.312 to 11.989/13.984/8.917."),
      text("为什么先预览｜10:08 的本地草稿将 A 送入现有 Gameplay Jump Tuning，并保留调校前 JSON。实时预览开启但编辑器未播放，正式共享资产未变脏。现有配置优先级为试调预览、有效场景档案、共享资产、默认值；单独修改资源不代表所有场景同步。确认前不批量 Apply，以免旧关卡平台高差和跨度失效。", "Why preview first | The 10:08 local draft loaded A into Gameplay Jump Tuning with the earlier JSON retained. Live Preview was enabled but the editor was not playing, and the shared asset was not dirty. Resolution prioritizes preview, valid scene profiles, shared asset, then fallback; a resource edit does not synchronize every scene. Avoid bulk Apply before feel is verified."),
      text("《蔚蓝》参考｜当时查阅公开 Player.cs：普通跳跃初始速度105px/s、重力900px/s²，按住时可维持起跳速度约200ms；按住且纵向速度绝对值小于40px/s时减半重力，离开后恢复；最大下落160px/s、主动快落240px/s。土狼时间100ms，起跳水平增量40px/s。它将短暂滞空设计成可利用的调整空间，前段高速而后段明确。像素量纲不能直接作为本项目世界单位。源码：https://github.com/NoelFB/Celeste/blob/master/Source/Player/Player.cs", "Celeste reference | The study consulted public Player.cs: normal launch speed 105px/s, gravity 900px/s², up to 200ms of held launch-speed maintenance; half gravity when held and absolute vertical speed is below 40px/s, then normal gravity; terminal fall 160px/s, active fast fall 240px/s. Coyote time is 100ms and horizontal launch addition 40px/s. Brief apex hang is deliberate control space, framed by decisive motion. Pixel values are not directly transferable to world units. Source: https://github.com/NoelFB/Celeste/blob/master/Source/Player/Player.cs"),
      text("《空洞骑士》参考｜讨论中的主要启发是《洛克人》式即时控制、强起跳、松键快速收束、空中横向响应和冲刺中断垂直运动。原对话没有获得与 Celeste 官方公开源码同等可靠的完整数值，访谈出处未完整留存；因此仅作定性设计参考，不虚构精确物理常量。", "Hollow Knight reference | The qualitative inspiration was Mega Man-like direct control, strong launch, fast release cutoff, horizontal response in the air and dash interruption of vertical motion. The original discussion did not establish complete constants with reliability comparable to Celeste's published source, and the exact interview citation was not retained. Treat this as qualitative design research, not a reproduction."),
      text("混合设计构想与边界｜讨论将前段动力维持、中段集中减速、可控但有限的顶点窗口、快速落下组合。A 仅缩短时长和调整重力；原先提议另做结构性 B，随后实际预设 B 是更快的同模型参数，C 是低前段重力的近似推进。真正的恒速上升、顶点半重力辅助与新状态机均未实现。", "Hybrid proposal and boundary | Discussion combined brief launch thrust, focused mid-rise braking, limited apex control and decisive fall. A only changes timing and gravity. A structural B was proposed, but the actual B preset is a faster instance of the same model; C approximates thrust with low initial gravity. True constant-speed rise, half-gravity apex assistance and a new state machine remain unimplemented."),
      text("预设 B：短促爆发｜沿用 A 的重力形状，平静3.8/.52/.65、快乐5.9/.68/.72、愤怒2.1/.38/.70。起跳速度13.897/16.369/10.648；总时间约.88/1.20/.66s。平静与快乐落地达到原限速。更适合比较高速平台节奏，但可能太急，尚未实机验收。", "Preset B: compact burst | Keep A's gravity shape: Calm 3.8/.52/.65, Joy 5.9/.68/.72 and Anger 2.1/.38/.70. Launch speeds are 13.897/16.369/10.648; airtime about .88/1.20/.66s. Calm and Joy reach their original terminal speeds. This explores faster platform rhythm and may be too abrupt; no hands-on acceptance yet."),
      text("预设 C：前段推进与松键控制｜平静3.6/.56/.76、快乐5.4/.73/.79、愤怒2/.42/.82；短跳比降为 .45，初/中/末重力 .35/1.35/.95，峰值 .48，松键过渡20ms，初始下落 .9、增强40ms。它使前段更持续、中段减速更明显，长短跳差异更大，不是复刻参考作。", "Preset C: early thrust and release control | Calm 3.6/.56/.76, Joy 5.4/.73/.79 and Anger 2/.42/.82; tap ratio .45, rise gravity .35/1.35/.95, peak .48, release blend 20ms, initial descent .9 and 40ms ramp. Early rise is sustained, mid-rise braking concentrated, and tap/hold differentiation wider. This is not a recreation of a reference game."),
      text("总控需求与实现｜用户要求选择 A/B/C 等预设后同时替换当前三态参数，并可点开简短说明。原有总控增加 Jump Preset 下拉和展开“预设说明 / 参数对照”，保留原基准回退；手工编辑后识别为自定义。选择仅替换草稿的三态 V3 圆弧、实时预览按原方式生效，永久 Apply 仍走选定目标预检。", "Preset console requirement and implementation | The developer requested one selection for all three emotion profiles plus expandable descriptions. The existing console gains a Jump Preset dropdown and notes/parameter foldout, with a fixed original baseline for comparison. Manual deviations are identified as custom. Selection replaces only the draft's three V3 arcs; live preview and explicit target Apply retain their existing workflows."),
      text("实现边界｜GameplayJumpPresetLibrary 与 GameplayJumpTuningWindow 同处 Editor 文件。TryApply 先验证全部三个候选与接收方，再复制12个生效圆弧字段；Match 比对三态字段。自定义情绪、墙跳专属数值、全局设置不变。没有增加保存任意自定义快照或用户预设导入导出的功能。", "Implementation boundaries | GameplayJumpPresetLibrary shares the editor file with GameplayJumpTuningWindow. TryApply validates all three sources and recipients before copying 12 active arc fields; Match compares the three profiles. Custom emotions, wall-specific values and global settings remain intact. Named user-defined snapshot saving and import/export are not implemented."),
      text("Unity 求解数据｜固定物理步 .02s、重力 -9.81。原始/A/B/C 完整高度（平/乐/怒）：4.994/7.584/2.325；3.808/5.807/2.058；3.811/5.910/2.112；3.605/5.401/2.005。总时间：1.52/2.16/1.02；1.04/1.40/.80；.88/1.20/.66；1.00/1.32/.78s。点按高度：2.745/4.169/1.276；2.090/3.190/1.128；2.090/3.245/1.155；1.620/2.430/.900。图表来自这些原求解输出，不是实机轨迹录像。", "Unity solver evidence | At .02s steps and gravity -9.81, original/A/B/C full heights (Calm/Joy/Anger) were 4.994/7.584/2.325; 3.808/5.807/2.058; 3.811/5.910/2.112; 3.605/5.401/2.005. Airtimes: 1.52/2.16/1.02; 1.04/1.40/.80; .88/1.20/.66; 1.00/1.32/.78s. Tap heights: 2.745/4.169/1.276; 2.090/3.190/1.128; 2.090/3.245/1.155; 1.620/2.430/.900. Charts are reconstructed from the retained solver results, not gameplay footage."),
      text("墙跳与关卡尺度｜普通墙跳仍共享圆弧重力。保持原墙跳 Y 数值时，A 的完整墙跳高度平静4.653→3.076、快乐5.013→3.163、愤怒2.022→1.567（约下降34%、37%、23%）。同高度水平跨度也随滞空明显下降。这是试调的重要副作用，不能因为墙跳专属速度没改就视为墙跳尺度不变。", "Wall jumps and level scale | Normal wall jumps share the arc gravity. Keeping original wall Y speeds, A changes full wall-jump heights from 4.653 to 3.076, 5.013 to 3.163 and 2.022 to 1.567 (about -34%, -37%, -23%). Same-height horizontal reach falls with airtime as well. This is a material tuning consequence even though the wall-specific values were preserved."),
      text("工程关系与保护｜PlayerJumpArcSettings 负责解算，PlayerJump0 负责固定步运动、按键状态及跳跃弧快照，MaskControl 处理配置解析；GameplayJumpTuningEditorUtility 仍是正式目标预检与写入入口。保持 V7 冲刺的重力让权与中断，保留 2D 摄像机约束和情绪切换冻结标准，不改变受保护场景。", "Engineering relationships and boundaries | PlayerJumpArcSettings owns solving, PlayerJump0 fixed-step motion, input state and active-arc snapshots, and MaskControl configuration resolution. GameplayJumpTuningEditorUtility remains the preflight/apply entry. Keep V7 dash gravity ownership and interruption, 2D camera constraints and the frozen transition contract; protected scenes remain unchanged."),
      text("阶段状态｜12月3日上午 10:08 左右写入 A 草稿，10:17–10:18 预设测试完成。补录时远端游戏 main 的正式参数仍是旧 V3；预设两文件是本地未提交改动。A 是试调候选，B/C 未实机确认；开发者认可的是前序 V7 冲刺，不是跳跃新参数。", "Stage status | A entered the draft around 10:08 on 3 December; preset tests completed around 10:17–10:18. At archive review, the remote game's official parameters still use the original V3, and the two preset files are uncommitted local changes. A is a candidate, B/C have no hands-on acceptance; the developer's approval referred to the preceding V7 dash, not new jump values.")
    ],
    checks: [
      { title: text("预设工具定向测试", "Targeted preset-tool tests"), detail: text("历史 EditMode 测试 11/11 通过，新增用例验证四组预设的三态替换、识别、有效高度、短跳比例、其他配置保留、非法预设不修改以及权威资产不变。编译成功。", "Historical EditMode tests passed 11/11. The new test covered all four presets, three-profile substitution, recognition, heights, tap ratios, preservation of other settings, invalid selection safety and unchanged authority asset. Compilation passed.") },
      { title: text("冻结审计和本地草稿", "Freeze audit and local draft"), detail: text("36 项检查，两个任务路径变化，0 硬保护失败，31 项原有复核提示；窗口读取 A、实时预览开启、未播放且共享资产未变脏。归档只核查历史证据，没有重新执行 Unity。", "36 checks, two task-scope file changes, zero hard protection failures and 31 pre-existing review notices. The console reported A selected, live preview enabled, not playing and the shared asset clean. The archive reviews past evidence rather than rerunning Unity.") },
      { title: text("时间与版本核查", "Chronology and version review"), detail: text("12月3日上午约09:41–10:18（前序文档提交、草稿和测试时间为界），补录时间为当天17:52 UTC+8。冲刺 V073 保留其原地址；预设代码没有独立提交，不能给出不存在的游戏版本号。", "Approximately 09:41–10:18 on 3 December, bounded by the preceding document commit, draft and test times; archived 17:52 UTC+8 on the same date. Dash V073 retains its URL; preset code had no separate commit, so no nonexistent game version is attributed.") }
    ],
    limitations: [
      text("四组参数有实际求解证据，未保存本轮跳跃实机录像或历史预设窗口截图。图表为补录时依原数值制作，不能作为人工实机、手机或手柄验收。", "All four sets have actual solver evidence, but no jump gameplay footage or historic preset-window capture was retained. Charts are retrospective visualizations of the original numbers, not device or hands-on acceptance."),
      text("未完成 A/B/C 全量 PlayMode、墙跳、空中二段跳、情绪切换与镜头联动回归；松键再次按住与动画状态交接的早期审计问题仍需专项核实。", "Full PlayMode, wall jump, double jump, emotion switching and camera interactions remain unverified for A/B/C. Earlier concerns about re-holding jump and animation handoff also need targeted review."),
      text("原对话最初完整逐字记录和原型源文件未恢复；最早研发时刻为近似范围。真实原作数值仅使用当时获得的公开源码证据；《空洞骑士》仅保留定性借鉴。", "The complete opening transcript and original preview source were not recovered; the earliest timing is approximate. Reference-game numeric claims are limited to the public source reviewed then; Hollow Knight remains qualitative."),
      text("本地预设工具实现与正式游戏参数明确分离；历史补录不批准 A/B/C，不自动 Apply，也不构成解除冲刺、情绪切换、UI 或镜头保护的授权。", "Local preset-tool implementation and official gameplay values are kept separate. Retrospective archiving does not approve A/B/C, apply them, or authorize changes to protected dash, transition, UI or camera behaviour.")
    ],
    nextStep: text("下一轮在同一受控关卡测试原始/A/B/C 三态长短跳、墙跳、二段跳与接冲刺，测量横向跨度与镜头过顶。实机确认后才通过既有总控 Apply 到明确选择的目标；真正的分段速度结构另行验证。", "Next compare baseline/A/B/C in the same controlled level with held/tapped jumps, wall jumps, double jumps and dash handoff; measure horizontal reach and apex camera behavior. Apply to explicitly selected targets only after hands-on confirmation; validate any new segmented velocity model separately."),
    comparison: [
      image("jump-presets-20261203-solver.webp", "四组候选 · Unity 求解数据对照", "Four profiles · Unity solver comparison", "补录时按 2026-12-03 原 Unity V3 求解器输出绘制，展示完整高度、点按高度、滞空时间；不是实机截图。", "Retrospective visualization of the original 3 December Unity V3 solver outputs: full height, tap height and airtime. Not a gameplay capture.", 1440, 900)
    ],
    gallery: []
  },


  {
    id: "v073-dash-v7",
    chapter: "dash-motion",
    archive: { type: "retrospective", developmentStart: "2026-12-02", developmentEnd: "2026-12-03T09:41:22+08:00", archivedAt: "2026-12-03T17:52:00+08:00", relatedIds: ["3c-jump-presets-20261203"] },
    date: "2026-12-03T09:41:22+08:00",
    title: text("3C 专章 · 冲刺动效 V1–V7 的完整设计与实现", "3C chapter · Dash motion V1–V7: design and implementation"),
    summary: text("从原有匀速冲刺出发，经过起点玻璃、沿途扩散、剪影密度、双向衰减、蓄势与全程回弹的反复迭代，最终将 V7 接入 Unity。记录设计动机、各版取舍、正式参数、测试证据与当前实机手感反馈，作为下一阶段跳跃调校的基准。", "Starting from constant-speed travel, V1–V7 iterate on origin glass, trail expansion, silhouette density, opposing gradients, anticipation and full-travel recovery. V7 is integrated into Unity. This chapter records the motivation, trade-offs, runtime parameters, evidence and hands-on feedback as a reference before jump tuning."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("补录说明｜2026-12-02 至 12-03 的冲刺研发，V2 审计快照为12-02 22:33:44；V7 游戏提交 12-03 00:41:01，上午文档提交 09:41:22 为手感反馈与原归档的可验证上界。最早对话精确时间未恢复，补录不等于重新发布新实现。", "Archive note | Dash development spans 2–3 December 2026. The V2 audit snapshot is dated 2 December 22:33:44; V7 game commit 3 December 00:41:01, and the 09:41:22 document commit bounds the morning feedback and original archive. The exact opening time is unrecovered; retrospective archiving is not a new implementation."),
      text("初始 3C 审计｜先审计高频跳跃、冲刺和衔接。原跳跃高且上升长，松键再按住、二段跳动画交接是潜在问题，当时未重写。用户先选择冲刺，继承已认可情绪切换玻璃，以《蔚蓝》的短顿爆发为参考，实际手感确认后转入跳跃。", "Initial 3C audit | Inspect high-frequency jump, dash and their handoff. High, long jumps, re-holding after release and double-jump animation handoff were potential issues, not rewritten then. Dash came first, inheriting the accepted switch glass and Celeste-like pause/release; jump followed the hands-on dash feedback."),
      text("历史取舍｜V1/V2 原始仅起点折射约束被后来用户要求的沿途扩散所取代。V2 因硬切和顿帧不足未定稿；V3–V6 的逐影扩散、三影一环、过密剪影和过大的环尺寸差都是被改进的试案。最终只保留两影一环、双向梯度与全程回弹。用户要求直接观察动态而非只给文字说明。", "Historical trade-offs | The V1/V2 origin-only refraction constraint was superseded by the later request for expanding trail crests. V2 was not finalized because of abrupt disappearance and insufficient anticipation. V3–V6 explored one ring per ghost, one per three, excessive ghost density and excessive size differences. The confirmed rules are one per two, opposing gradients and full-travel pose recovery. The developer required visible motion studies rather than prose alone."),
      text("补录时状态｜对照当前游戏源码，所查 V7 冲刺文件与 8ff4362 一致，未发现已确认的替代版本。V7 的阶段认可仍不构成冻结；A/B/C 跳跃只是下一专项的候选草稿与本地预设工具。另见关联跳跃记录。", "State at archival review | Checked dash files still match 8ff4362; no confirmed replacement was found. Provisional V7 approval is not a formal freeze. Jump A/B/C are candidate drafts and a local preset tool for the following pass. See the linked jump record."),
      text("设计出发点｜冲刺是高频 3C 操作，需要让输入、角色形变、位移、环境折射与镜头形成一个连续的因果过程。参考《蔚蓝》按下冲刺后短暂停顿、蓄势再瞬间释放的节奏；保留 Psykeidos 三种情绪的运动能力差异与既有平台解谜尺度。以已有情绪切换的玻璃波为视觉母体，建立小尺度、局部、可重复的运动表达，而不是另造一套粒子语言。", "Design premise | Dash is a high-frequency 3C action. Input, pose, displacement, environmental refraction and camera motion should form a continuous causal sequence. Celeste informed the brief pause and sudden release; Psykeidos retains its three distinct movement capabilities and platforming scale. The existing emotion-switch glass wave supplies the visual vocabulary for a local, repeatable movement effect."),
      text("原始基线｜三态基础速度为平静 30、快乐 45、愤怒 25（Unity 单位/秒），持续 150ms，计划距离分别为 4.5、6.75、3.75。原有速度曲线基本为常量，保留剪影、冷却、空中次数、方向、碰撞与愤怒破墙等玩法规则。本轮聚焦表现和位移节奏，跳跃主体参数另行调校。", "Original baseline | Calm, Joy and Anger have base speeds of 30, 45 and 25 Unity units/s for 150ms, giving intended distances of 4.5, 6.75 and 3.75. The former speed curve was essentially constant. Retain silhouettes, cooldowns, air charges, direction, collision and Anger wall-breaking rules. This pass addresses presentation and dash rhythm; jump tuning remains separate."),
      text("情绪几何｜愤怒为圆、平静为正方形、快乐为五角星，采用已有情绪主题色。形状从角色中心向外扩张，圆无须旋转，方形与星形在生命周期内分别转约 -15° 与 -60°，星内径比 .55。玻璃主要依靠有色曲面、透射与折射表现，白色高光从属主题色，避免普通白边或大量等距细环。", "Emotion geometry | Anger uses a circle, Calm a square and Joy a five-point star, with the existing emotion colours. Shapes originate at the actor centre and expand. The circle needs no rotation; square and star rotate approximately -15° and -60° over their lifetimes, with a .55 star inner-radius ratio. Coloured curved glass and transmission dominate; white highlights are subordinate to the emotion hue, avoiding white outlines or many evenly spaced thin rings."),
      text("初期需求与 V1｜最初提出玻璃扩张只在冲刺起点存在：从角色中心扩开，起点固定在世界空间；角色向前离开，波不跟随角色。沿途当时仅保留对应情绪的小形状拖影和角色残影，不产生玻璃折射。首轮 Unity 采用独立起点光学通道与小型形状贴片，正常输入先停约 40ms，再按既有 150ms 位移，脚本 ForceDash 保留立即运动语义。反馈是起点波太弱、不够清楚。", "Initial requirement and V1 | At first, glass expansion was confined to the dash origin: it grows from the actor centre and stays in world space while the actor departs. The trail initially used only emotion-shaped stamps and silhouettes without optical expansion. The first Unity version used a dedicated origin pass and small shape stamps, with approximately 40ms anticipation before the existing 150ms travel; ForceDash kept its immediate scripted behaviour. The origin effect was judged too weak."),
      text("V2｜回读已认可的日常情绪切换 Shader 与冻结标准，复用真实边界、局部法线、主波/次波能量与双瓣光学传递。避免按小面具贴图尺寸估算半径，改由碰撞体高度与可见贴图共同约束，将原约 0.85–1.65 的世界半径范围扩大至 1.9–2.45。起点波更厚、更有色，折射显著增强；仍暴露出传播结束突然消失、剪影节奏与蓄势形变不足的问题。", "V2 | Revisit the accepted everyday-switch shaders and freeze contract. Reuse the true contour, local normals, main/echo energy and dual optical lobes. Use body height as well as the visible sprite to size the origin, increasing the former approximate .85–1.65 world-radius range to 1.9–2.45. The pulse becomes thicker, more coloured and more refractive, but abrupt disappearance and weak anticipation/trail timing remain problems."),
      text("V3–V4 动态预演｜从纯文字描述转为可直接观看、慢放的 SVG/Canvas 式原型，逐步加入屏幕停顿、压扁、释放、速度曲线、起点一粗一细双环与按年龄渐隐的剪影。扩散波要像原剪影一样连续衰减，不能随主冲刺结束硬切。随后需求明确更新：沿途也必须存在局部扩散轨迹，但不能出现比起点更大的波。", "V3–V4 motion studies | Replace prose-only descriptions with playable SVG/Canvas-style previews. Introduce screen anticipation, squash, release, velocity curves, a large and small origin ring, and age-faded silhouettes. Waves must fade continuously rather than disappear when travel ends. The requirement then explicitly evolves: the path must also contain local expansions, none larger than the origin."),
      text("V5｜第一次明确每三个剪影产生一个独立扩散形状。十二个剪影配四个沿途环的试案用于判断轨迹密度；同时把角色回弹从短促复原改为贯穿完整冲刺：冲出瞬间仍然压扁，在运动中持续恢复，最后才达到正常比例。", "V5 | First establish one independently expanding shape per three silhouettes. A study with twelve silhouettes and four trail rings helps assess trail density. Replace quick pose recovery with a full-travel recovery: the actor launches while compressed and reaches normal proportions only at travel completion."),
      text("V6｜十二个剪影的轨迹偏密，环相对稀疏且各环尺度差过大。改为每两影一环，预演提供 6影/3环、8影/4环、10影/5环对照；默认选择八影四环，保留起点双环，并缩小沿途尺寸梯度。这里的环是独立在出生点扩散的玻璃轮廓，不是跟随玩家移动的附着物。", "V6 | Twelve silhouettes look dense while the rings are sparse and differ too much in size. Switch to one ring per two silhouettes and compare six/three, eight/four and ten/five. Choose eight/four by default, retain the origin double crest, and narrow the size gradient. Trail rings expand at their own birth positions rather than remaining attached to the moving actor."),
      text("V7 核心定稿｜剪影和环遵循相反的空间阅读方向。所有剪影采用同一出生透明度，按自身出生后的时间衰减，因此同一时刻从起点到终点，旧剪影较淡、新剪影较实。环则在出生时额外按离起点距离降低尺寸、色彩不透明度与折射强度；越靠终点越小、越弱。环本身仍有年龄驱动的扩张与渐隐。两套规则独立叠加，不把剪影也按距离缩弱。", "V7 core decision | Silhouettes and rings have opposing spatial reading directions. Every silhouette starts with the same opacity and fades by age: older ghosts near the origin are fainter and newer ones nearer the endpoint are clearer. Rings additionally attenuate their initial size, pigment opacity and refraction strength with distance from the origin, becoming smaller and weaker toward the end. Each ring still expands and fades over its own lifetime. Keep the two rules independent; do not apply the distance attenuation to silhouettes."),
      text("V7 预演节拍｜按键后约 55ms 顿帧和压缩，随后 190ms 主冲刺，于约 245ms 结束；余下展示时间只用来观察残影与环自然消退。预演的速度先短促上升再回落，反馈指出末段几乎为零的区间过长，因此实际接入改为释放即高速，缩短低速制动区。预演不是最终物理数值，也不把余波留存计入操作锁定。", "V7 preview timing | A roughly 55ms hit-stop and squash precede 190ms of travel, finishing around 245ms. The remaining preview time only reveals the fading silhouettes and rings. The preview ramps up then slows; review identified an overly long near-zero tail, so the runtime uses an immediate high-speed release and shorter braking. Preview values are not the final physics, and the optical wake is not an input lockout."),
      text("实际速度曲线｜正常冲刺使用原持续时间乘 19/15，平均速度按比例缩放，故 150ms 基线变为 190ms 而计划总位移不变。设归一化主冲刺进度 p，未归一化速度节点为 p=0 时 1.48、p=.55 时 1.05、p=1 时 .35；段内用 SmoothStep 插值，积分面积 1.01075，按面积归一。每个 FixedUpdate 使用积分差而非单点采样，最后不足一整物理步的区间也计入。", "Runtime velocity curve | Multiply normal travel duration by 19/15 and proportionally scale the mean speed, changing the 150ms baseline to 190ms without changing intended distance. For normalized travel progress p, the unnormalized velocity nodes are 1.48 at p=0, 1.05 at p=.55 and .35 at p=1, interpolated by SmoothStep. Normalize by the integrated area, 1.01075. Each FixedUpdate uses the difference of the integrated curve rather than point sampling, including a final fractional physics step."),
      text("实际顿帧｜正常玩家输入触发约 55ms 起势，速度清零；单人非减少动态模式通过 GameTimeService 获取 .01 倍缩放句柄，使用非缩放时间推进起势，在释放、重置与禁用时归还句柄，不触发暂停菜单状态机。起点波在短顿期间仍可推进；多人不使用全局顿帧，避免影响另一位玩家或竞速时间。", "Runtime hit-stop | Normal input starts approximately 55ms of anticipation with zero velocity. In solo play with reduced motion off, acquire a .01 time-scale handle through GameTimeService; count anticipation in unscaled time and dispose on release, reset or disable without invoking the pause menu state machine. The origin wave can still progress during the hold. Multiplayer avoids a global freeze that would affect another player or race timing."),
      text("实际角色形变｜压缩只写入当前情绪的视觉子节点，峰值 X=117%、Y=71%，碰撞体和角色根节点不缩放。起势保持压缩；释放时沿主冲刺进度以 SmoothStep 反向衰减形变，结束时恢复捕获的原始比例。切换情绪视觉根时先还原上一根节点，重置/禁用同样清理。", "Runtime pose | Apply compression only to the active emotion's visual child, reaching X=117% and Y=71%; leave the collider and root scale unchanged. Hold the compressed pose through anticipation, then reduce deformation by inverse SmoothStep across travel. Restore the captured original scale at completion. Restore the preceding visual root when the active emotion changes, and clean up on reset or disable."),
      text("剪影采样｜完整无阻挡冲刺按计划距离 D 的 1/9 至 8/9 八个等距位置采样，而不是使用受帧率影响的固定时间协程。每个物理步按已走过的线段插值，避免同帧补发时多个剪影堆在同一点。碰墙提前结束只保留真实走过的部分。复用原角色 SpriteRenderer 捕获、排序与池化对象，统一起始 alpha .55（以现有配置为准），寿命 .32s，按年龄线性消退；颜色向当前情绪色混合 .55。", "Silhouette sampling | An unobstructed dash samples eight equally spaced positions from D/9 through 8D/9, replacing frame-dependent time emission. Interpolate the actually traversed segment per physics step to avoid multiple catch-up ghosts at the same point. A wall-truncated dash only leaves the traversed portion. Reuse sprite capture, sorting and pooling, with a common initial alpha .55 (subject to existing configuration), .32s lifetime and linear age fade; tint blends .55 toward the active emotion."),
      text("扩散环采样｜在第 2、4、6、8 个剪影生成后各产生一环，位置是 2/9、4/9、6/9、8/9 D。设 q 为距起点的归一化位置，最终目标半径为 R×(1-.29q)，出生强度为 1-.72q；四环的目标半径约为起点的 93.6%、87.1%、80.7%、74.2%，出生强度约为 84%、68%、52%、36%。强度统一乘到颜色与像素折射上，末端仍有辨识度。", "Trail-ring sampling | Emit a ring at silhouette numbers 2, 4, 6 and 8, at 2/9, 4/9, 6/9 and 8/9 of D. For normalized distance q, the target radius is R×(1-.29q) and birth strength is 1-.72q. The four target radii are about 93.6%, 87.1%, 80.7% and 74.2% of the origin; birth strengths are about 84%, 68%, 52% and 36%. Strength multiplies pigment and pixel displacement together, retaining readable terminal crests."),
      text("波纹生命周期｜起点和各沿途环分别拥有 .46s 生命周期，起点从 .055 世界单位生长，沿途环从目标半径的 .17 倍起步；年龄 p 的增长曲线为 1-(1-p)^1.4，透明度由前 5.5% 的 SmoothStep 渐入乘以全程反向 SmoothStep 渐隐。R 由 max(角色碰撞体高度, 参考贴图高度)×1.45 限制在 1.9–2.45。主冲结束只还原姿态与镜头，不再清除玻璃波；旧波可与新冲刺共存，超时自动回收。", "Wave lifecycle | Origin and trail crests each live for .46s. The origin grows from .055 world units and trail rings start at .17 of their target radius. Age p uses growth 1-(1-p)^1.4; opacity combines a SmoothStep fade-in over the first 5.5% with an inverse SmoothStep across the lifetime. R is max(body height, reference sprite height)×1.45, clamped to 1.9–2.45. Travel completion restores pose/camera rather than clearing waves; old pulses may coexist with a new dash and expire independently."),
      text("玻璃光学｜起点复用已有情绪切换的主次曲面模型，外边界至辅助环内缘之间折射；沿途单环使用局部法线与平滑截面形成独立折射带。采用 Snell 折射模型（折射率 1.46）及屏幕像素限制；距离梯度改变的是折射位移强度，不是让物理 IOR 在不同环之间任意变化。主题色主导，起点色彩向有色波身混合，减少高光泛白。", "Glass optics | The origin reuses the established emotion-switch main/echo surface, refracting between its outer boundary and the inner edge of the auxiliary ring. Each trail ring has a separate optical band with local normals and smooth cross-section. Snell refraction uses an IOR of 1.46 and screen-pixel limits. The distance gradient changes displacement strength, not the material IOR itself. Emotion hues dominate and the origin crest blends toward tinted glass to reduce whiteness."),
      text("镜头协同｜静态演示之外，实际游戏要求短顿、轻微推近与震动。按下时记录当前 Cinemachine 位置并在 Finalize 阶段保持，释放后立即恢复既有跟随；镜头正交尺寸由 1 推到 .975（画面约放大 2.56%），推近约 25ms，回位约 135ms。震动初始幅度 .045 世界单位、频率 32Hz，总时长 160ms，包络为 (1-p)^2，双轴不同相位。独立镜头句柄优先级 90，低于情绪切换、对话及通关演出，减少动态模式不启动该反馈。", "Camera coordination | Real gameplay adds a short hold, subtle zoom and shake beyond the static preview. Capture the current Cinemachine position at input and hold it in Finalize; on release, resume the existing follow. Orthographic size moves from 1 to .975 (about 2.56% magnification) over roughly 25ms, returning over 135ms. Shake starts at .045 world units, 32Hz, lasts 160ms and uses a (1-p)^2 envelope with different axis phases. A dedicated lens handle has priority 90, below emotion, dialogue and victory. Reduced motion suppresses this feedback."),
      text("工程职责与兼容｜PlayerDash 管理输入、起势、位移积分、采样与碰撞；PlayerJump 在冲刺期间让出跳跃物理，冲刺进入时清理墙跳控制与中断的跳跃弧。DashEmotionVisual 管理世界锚点、年龄、三态几何、姿态和清理；DashCameraFeedback 独立负责镜头反馈。PlayerAfterimageEmitter 增加偏移捕获入口，保持原调用方式；URP 2D 共享入口为冲刺开独立材质、参数数组和缓冲，不改日常情绪切换 Shader。按相机、图层和视口筛选，可同时传入最多 16 个可见冲刺波。ForceDash 仍无预备顿帧、走原时长与匀速位移，用于脚本与碰撞探针。", "Engineering and compatibility | PlayerDash owns input, anticipation, integrated movement, sampling and collisions. PlayerJump yields motion control while dashing and clears wall-jump control and interrupted arcs at entry. DashEmotionVisual manages world anchors, age, geometry, pose and cleanup; DashCameraFeedback isolates camera presentation. PlayerAfterimageEmitter gains an offset-capture entry point without changing existing callers. The URP 2D entry uses separate dash material, parameter arrays and buffer while retaining the everyday-switch shader. Filter by camera, layer and viewport and pass up to 16 visible dash waves. ForceDash retains immediate, constant-speed original-duration travel for scripts and collision probes."),
      text("阶段结论（12月3日）｜V7 的双向衰减、两影一环、贯穿主冲刺的回弹和实机镜头反馈已确立为当前设计基准。实机反馈为当前冲刺手感不错，后续主要处理跳跃过高、过飘的问题。本轮据此停止追加冲刺表现，保留 V7 作为后续关卡与跳跃调试的对照；尚未建立正式冻结文件或宣称全部情绪/设备验收完毕。", "Stage conclusion (3 December) | V7's opposing gradients, two-ghost rhythm, full-travel pose recovery and in-game camera feedback form the current design baseline. Hands-on feedback finds the current dash feel good, with excessive jump height and floatiness now the main issue. Retain V7 as the reference for level and jump tuning rather than adding more effects. No formal freeze file or complete emotion/device acceptance is claimed."),
      text("后续优化意见（暂不实施）｜优先观察顿帧后镜头追赶是否有二次突变、190ms 主冲是否牺牲快速平台跳跃的响应、不同镜头尺度下玻璃厚度是否可读。快乐位移最长、愤怒最短，固定八影的空间密度不同，可后续按实际距离研究密度或按情绪调整速度、回弹性格：平静精准稳定、快乐轻盈迅捷、愤怒短促厚重。先做好共同运动底层，再决定差异化；目前这些是建议，不属于已接入实现。", "Deferred optimization ideas | Watch for a second camera jerk after the hold, whether 190ms travel sacrifices platforming responsiveness, and glass readability across lens scales. Joy travels farthest and Anger shortest, so fixed eight-ghost spacing varies. Later study distance-based density or emotion-specific curves: stable precise Calm, light quick Joy, weighty explosive Anger. Establish common movement first. These are proposals, not implemented changes.")
    ],
    checks: [
      { title: text("历史光学对照", "Historical optical comparison"), detail: text("960×540 隔离网格测试：V1 愤怒/平静/快乐变化像素为 1640/1219/1870，V2 为 8116/5423/5767，V7 为 7551/4576/5405。V7 折射位移检测分别为 881/991/951 像素，远离起点的变化均为 0。数据仅证明起点局部光学效果和恢复，非主观手感评分；历史 V2 图被后续测试覆写，因此只保留已核验的 V1 与 V7 图像对比。", "In the 960×540 isolated grid test, changed-pixel counts for Anger/Calm/Joy were 1640/1219/1870 in V1, 8116/5423/5767 in V2 and 7551/4576/5405 in V7. V7 displaced-light counts were 881/991/951; distant changes were zero. These measure the local origin optics and recovery, not subjective feel. Later tests overwrote the historical V2 image files, so only verified V1 and V7 images are compared.") },
      { title: text("Unity 编译与回归", "Unity compilation and regression"), detail: text("V1 的七项物理回归通过，V2 的四项光学/拖尾及原切换定向检查通过。V7 编译通过且 Shader 支持、无编译错误；首轮 11 项定向测试 10 项通过，正式关卡原拖尾计数测试失败。随后在真实角色与镜头的无阻挡受控条件下重测通过，验证恰好 8 影/4 环、压缩、比例恢复及镜头绑定。11 项最终均通过；并非全量测试。", "V1 passed seven physics regressions; V2 passed four targeted optics/trail and existing-switch checks. V7 compiled with a supported shader and no shader compile errors. Ten of eleven initial targeted tests passed; the old official-level trail count failed. A rerun with the actual rig and camera in controlled unobstructed conditions passed, verifying exactly eight ghosts/four rings, compression, restoration and camera binding. All eleven ultimately passed, not the full suite.") },
      { title: text("物理与冻结边界", "Physics and freeze boundaries"), detail: text("测试覆盖短顿、起点稳定、主冲位移、波的独立留存、薄墙防穿越、愤怒破墙/非愤怒不破墙、固体遮挡后的破墙保护、禁用恢复、Tilemap 路径以及原切换折射。冻结审计 43 项检查、0 硬保护失败、31 项复核提示；保留并行改动，未更改受保护场景、暂停和原情绪切换基线。游戏提交 8ff4362 共 12 个文件；原网站记录 03235c5。", "Checks cover anticipation, fixed origin, travel distance, independent wave persistence, thin-wall protection, Anger/non-Anger wall breaking, obstacles shielding breakable walls, disable recovery, tilemap path and existing emotion-transition optics. Freeze audit: 43 checks, zero hard failures, 31 review items. Parallel work remains intact; protected scenes, pause and the existing switch baseline were not changed. Game commit 8ff4362 contains twelve files; initial website record 03235c5.") },
      { title: text("人工体验与当前状态", "Hands-on feedback and status"), detail: text("12月3日实际体验反馈认为冲刺手感不错，V7 当前保留。此反馈是阶段性的手感认可，并非全部三态视觉、镜头边界、减少动态、多人和发布设备的完整验收。", "Hands-on feedback on 3 December finds the dash feel good, so V7 remains in place. This is provisional approval of feel, not full acceptance of all three visual states, camera boundaries, reduced motion, multiplayer or release devices.") }
    ],
    limitations: [
      text("当前实现是已接入且阶段认可的 V7，不是正式冻结版本。55ms、190ms、.975 镜头尺寸与压缩幅度为本轮参数；后续只在有实机证据时继续修改。", "V7 is integrated and provisionally accepted, not formally frozen. The 55ms/190ms timing, .975 lens multiplier and compression are this round's tuning values; revisit only with playtest evidence."),
      text("配图来自真实 Unity 隔离测试，证明起点玻璃和网格折射；没有保存完整沿途实机录像。交互预演和示意图为设计解释，不是实机逐帧证据。V3–V7 为聊天中的预演编号，不对应七次独立 Git 提交。", "Images are actual isolated Unity captures of origin glass and grid refraction; no complete in-game trail video was retained. Interactive preview and diagrams explain the design, not frame-by-frame runtime evidence. V3–V7 are conversational preview labels, not seven separate Git commits."),
      text("固定步内跨越多个采样点时，位置通过线段插值，但角色贴图与姿态取同一次实际捕获，未独立重建每个历史动画时刻。低帧率、连续短冲刺、三态切换叠加与边界镜头下的实际效果仍可继续验证。", "When several samples are crossed in one fixed step, positions are interpolated but sprite and pose come from the same capture; individual historical animation poses are not reconstructed. Low frame rates, repeated dashes, overlap with switching and boundary cameras remain useful tests."),
      text("早期正式关卡视觉采样曾遇到截图时机问题；本轮未做全量回归、发行设备或完整多人验收，也未把可能的三态差异化提案提前写入游戏。", "An earlier official-level visual capture encountered frame-timing issues. Full-suite, release-device and comprehensive multiplayer acceptance remain open. Proposed emotion-specific refinements were not implemented prematurely.")
    ],
    nextStep: text("保留当前 V7 冲刺并把下一轮主力转向跳跃调校：降低过高跳跃、缩短上升及顶点滞留、强化下落和长短跳的节奏，随后以三情绪的基础运动尺度设计平台距离和高差。冲刺只在进一步实机证据明确时专项复查。", "Retain the current V7 dash and shift the next pass to jump tuning: reduce excessive height, shorten ascent and apex hang, strengthen falling and variable-height rhythm, then use the three movement profiles to design platform spacing and elevation. Revisit dash only when additional hands-on evidence warrants it."),

    comparison: [
      image("dash-v7-grid-baseline.webp", "原始测试网格", "Baseline test grid", "实际隔离测试的原始背景。", "Original background of the actual isolated test.", 960, 540),
      image("dash-v1-grid-happy.webp", "V1 · 快乐初版", "V1 · Early Joy", "早期起点波较薄，玻璃折射不够突出。", "The early origin pulse is thin and its refraction less pronounced.", 960, 540),
      image("dash-v7-grid-happy.webp", "V7 · 快乐起点折射", "V7 · Joy origin refraction", "后续起点波的固定采样相位，真实网格折射。", "Later origin pulse at a sampled phase, with actual grid refraction.", 960, 540),
      image("dash-v1-grid-neutral.webp", "V1 · 平静初版", "V1 · Early Calm", "早期方形玻璃测试。", "Early square-glass test.", 960, 540),
      image("dash-v7-grid-neutral.webp", "V7 · 平静起点折射", "V7 · Calm origin refraction", "后续方形玻璃测试。", "Later square-glass test.", 960, 540),
      image("dash-v1-grid-angry.webp", "V1 · 愤怒初版", "V1 · Early Anger", "早期圆形玻璃测试。", "Early circular-glass test.", 960, 540),
      image("dash-v7-grid-angry.webp", "V7 · 愤怒起点折射", "V7 · Anger origin refraction", "后续圆形玻璃测试。", "Later circular-glass test.", 960, 540)
    ],
    gallery: [
      image("dash-v7-grid-happy.webp", "快乐 · 五角星玻璃", "Joy · Star glass", "隔离测试的真实起点波，非完整冲刺截图。", "Actual origin wave in an isolated test, not a full dash capture.", 960, 540),
      image("dash-v7-grid-neutral.webp", "平静 · 方形玻璃", "Calm · Square glass", "固定相位光学渲染。", "Optical render at a fixed sampled phase.", 960, 540),
      image("dash-v7-grid-angry.webp", "愤怒 · 圆形玻璃", "Anger · Circle glass", "固定相位光学渲染。", "Optical render at a fixed sampled phase.", 960, 540)
    ]
  },

  {
    id: "worldmap-v066-bluestudy04",
    date: "2026-12-02T22:05:25+08:00",
    title: text("蓝域灯塔山向右延展与水路横移", "Extending the lighthouse ridge and shifting the Blue watercourse"),
    summary: text("灯塔山的高处向右延展，与原有右岸山体接续。中段水路沿原有地形向右偏移，原岸线和整体占地得以保留。", "The lighthouse crest extends eastward toward the existing outer ridge. The middle watercourse shifts laterally within the original terrain footprint."),
    technicalStatus: "passed",
    artStatus: "revision-needed",
    changes: [
      text("在原有平面位置上抬起灯塔山肩的五个顶点，使高脊沿现有山体向右延伸。灯塔的座台与原海岸保持原位。", "Five vertices on the lighthouse shoulder rise at their original plan positions, extending the crest across the existing landform. The tower seat and original shoreline stay in place."),
      text("在原山体内部调整右岸肩部和局部河床，中段水路沿右侧展开。两道瀑布、入海水纹和后方河流继续沿用原位置。", "The outer shoulder and local riverbed are reprofiled within their existing footprints to open the middle reach toward the right. Both falls, their outflow trails, and the rear river retain their positions.")
    ],
    checks: [
      { title: text("占地与机位", "Footprint and cameras"), detail: text("对改动网格的平面坐标和低岸点进行复核。保留了 55 台原有相机，包括固定眺望和 BlueStudy03 的同眼点拉近机位。", "The land edits retain their plan coordinates and the checked low shoreline points. All 55 authored cameras carry through, including the fixed overlook and the BlueStudy03 crop from the same eye point.") },
      { title: text("水路和可见性", "Watercourse and visibility"), detail: text("俯视对照用于检查中段水路横移，固定眺望和拉近图用于检查石拱、灯塔及两道瀑布的可见性。", "The overhead pair shows the lateral shift in the middle reach. The fixed overlook and close crop show the visibility of the arch, lighthouse, and both falls.") }
    ],
    limitations: [
      text("水路变化集中在局部中段，从原眺望看，原右侧山体的轮廓仍容易辨认。整体构图继续复核。", "The watercourse change is concentrated in the middle reach. The original outer ridge remains recognizable from the overlook, and the overall composition is still under review.")
    ],
    nextStep: text("用同一拉近图检查灯塔高脊与右岸山肩之间的层次，并以俯视核对水路。", "Use the matched crop to review depth between the lighthouse crest and the outer shoulder, and check the watercourse in plan."),
    comparison: [
      image("worldmap-v066-bluestudy04-before-blue-zoom.webp", "修改前 · 蓝域拉近", "Before · Blue detail crop", "从 BlueStudy03 的原眺望眼点拉近。", "The BlueStudy03 crop from the original overlook.", 1280, 720),
      image("worldmap-v066-bluestudy04-after-blue-zoom.webp", "候选 · 蓝域拉近", "Candidate · Blue detail crop", "用同一画框看向右延展的灯塔山脊。", "Use the matched crop to see the lighthouse crest extend toward the right.", 1280, 720),
      image("worldmap-v066-bluestudy04-before-blue-top.webp", "修改前 · 蓝域俯视", "Before · Blue from above", "核对改动前的岸线、山体边界和水路。", "Review the shoreline, land footprint, and watercourse before the change.", 1280, 720),
      image("worldmap-v066-bluestudy04-after-blue-top.webp", "候选 · 蓝域俯视", "Candidate · Blue from above", "对照原占地与中段水路横移。", "Compare the retained footprint and the lateral shift in the middle reach.", 1280, 720)
    ],
    gallery: [
      image("worldmap-v066-bluestudy04-after-overview.webp", "候选 · 固定眺望", "Candidate · fixed overlook", "从原机位检查灯塔山、右岸与两道瀑布。", "Check the lighthouse hill, eastern shore, and both falls from the authored overlook.", 1280, 720),
      image("worldmap-v066-bluestudy04-after-blue-water.webp", "蓝域水系斜俯", "Oblique Blue water view", "查看前湖、中段水路与远侧河谷的衔接。", "Review the relation of the forelake, middle reach, and farther valley.", 1280, 720)
    ]
  },

  {
    id: "worldmap-v066-bluestudy03",
    date: "2026-12-02T21:45:39+08:00",
    title: text("蓝域右岸降势与眺望近取景", "A lower Blue shore and a closer crop from the overlook"),
    summary: text("从 BlueStudy02 降低蓝域右岸前段山势，让近海和东侧小瀑上方多露出一段水面。沿母图确定的原眺望机位另设约 1.36 倍的近景取景。", "From BlueStudy02, lower the near part of Blue’s east ridge to reveal more of the bay and the pool above the smaller falls. A separate crop uses roughly 1.36× the focal length of the original overlook based on the concept composition."),
    technicalStatus: "passed",
    artStatus: "revision-needed",
    changes: [
      text("右岸山脊最高点降低约 59 个场景单位，临海坡脚向后最多退约 77 个单位，显露低处海面的空隙。", "The ridge crest comes down by about 59 scene units. Its near toe recedes by up to 77 units, exposing a band of sea below the shore."),
      text("东侧小瀑布上游的浅池沿原水位向岸边略作拓宽。后方的窄河继续沿用 BlueStudy02 的形状。", "The shallow pool above the smaller eastern falls extends slightly toward the bank at its original level. The narrow rear river keeps its BlueStudy02 shape."),
      text("固定眺望继续沿用原机位。近景共享同一个眼点和观察方向，通过调整焦距和取景偏移放大蓝域。", "The fixed overlook keeps its authored camera. The detail view shares its optical center and viewing direction, with a longer focal length and an offset frame around Blue.")
    ],
    checks: [
      { title: text("同机位水路核验", "Water visibility from the fixed overlook"), detail: text("固定眺望里，两道瀑布和各自入海水纹的可见采样与 BlueStudy02 一致。右岸坡脚的俯采窗口里，露出的低海面采样比例由 49% 提高到 63%。", "Visibility samples for both falls and both outflow trails from the fixed overlook match BlueStudy02. Downward samples across the eastern foot record 49% exposed sea before the change and 63% afterward.") },
      { title: text("模型与镜头", "Geometry and cameras"), detail: text("核对了 54 台原有相机和 520 个未改动的网格对象。右岸改形网格闭合，改动的池面保留开放边界，两者均未检出自相交。", "Verified all 54 authored cameras and 520 untouched mesh objects. The reshaped ridge is closed and the pool surface retains its open boundary. Neither edited mesh showed self-intersections.") }
    ],
    limitations: [
      text("近景受透视压缩，东侧浅池的增宽在俯视更清楚。左瀑下游的部分水纹仍延伸到画外，远处黄域崖面仍占较大背景。", "Foreshortening makes the wider east pool easier to see from above. Part of the left sea trail continues beyond the detail frame, and the distant Yellow escarpment still occupies much of the background.")
    ],
    nextStep: text("结合母图近景，复看右岸低岩肩、较远高崖和两层水面之间的遮挡，再判断哪些轮廓值得继续收整。", "Compare the overlaps among the low eastern shoulder, the farther cliff, and the two water levels against the close concept view, then identify the silhouettes that need further refinement."),
    comparison: [
      image("worldmap-v066-bluestudy03-before-blue-zoom.webp", "修改前 · 蓝域拉近", "Before · Blue detail crop", "从 BlueStudy02 的原眺望眼点重新取景。", "A tighter frame from the authored BlueStudy02 overlook.", 1280, 720),
      image("worldmap-v066-bluestudy03-after-blue-zoom.webp", "候选 · 蓝域拉近", "Candidate · Blue detail crop", "用同一个近景框看低岩肩和东侧小瀑的水面。", "Use the matched crop to compare the lowered shoulder and water above the eastern falls.", 1280, 720),
      image("worldmap-v066-bluestudy03-before-overview.webp", "修改前 · 固定眺望", "Before · fixed overlook", "BlueStudy02 的固定全景。", "BlueStudy02 from the fixed overlook.", 1280, 720),
      image("worldmap-v066-bluestudy03-after-overview.webp", "候选 · 固定眺望", "Candidate · fixed overlook", "用原机位检查蓝域右岸轮廓与两道瀑布。", "Review the eastern shore’s outline and both falls from the authored camera.", 1280, 720)
    ],
    gallery: [
      image("worldmap-v066-bluestudy03-after-blue-water.webp", "蓝域水系斜俯", "Oblique Blue water view", "检查前湖、东侧水池和入海口的层次。", "Review the depth between the forelake, eastern pool, and outlets to the bay.", 1280, 720),
      image("worldmap-v066-bluestudy03-after-blue-top.webp", "蓝域俯视", "Blue from above", "检查退让的岸脚和仍沿旧河谷收窄的上游。", "Check the recessed shoreline and the upstream river where it narrows into the existing valley.", 1280, 720)
    ]
  },

  {
    id: "worldmap-v066-bluestudy02",
    date: "2026-12-02T21:06:46+08:00",
    title: text("蓝域岬角的岩脚与登塔路线", "The Blue headland’s lower shelf and lighthouse approach"),
    summary: text("在 BlueStudy01 上另存一次尺度试作。右岸岩脚从原岬角伸入海面，桥头、旧门和灯塔通过一条顺着山势转折的登塔路线连起来。", "Branch from BlueStudy01 for a scale study. Extend the existing headland’s lower rock shelf into the sea and link the bridge landing, old gate, and lighthouse along a winding approach set into the hillside."),
    technicalStatus: "passed",
    artStatus: "revision-needed",
    changes: [
      text("在原岬角网格上接出较低的岩脚，沿坡面转向海湾。岩台与主崖共享接缝，小瀑下方的水口和海面来水仍然敞开。", "Extend a lower rock shelf from the existing headland mesh and turn it toward the bay. The shelf shares a seam with the main cliff, leaving the wet notch below the smaller fall and the water’s route into the sea open."),
      text("把两段藏在山背后的独立矮墙换成连续的登塔路。路从桥头经过旧门，一段藏进岩肩，再沿迎镜的坡面露出，接上灯塔基座。", "Replace the two separate low walls hidden behind the shoulder with a continuous approach. The route passes from the bridge landing through the old gate, disappears behind the rock shoulder, and reappears on the facing slope before reaching the lighthouse footing.")
    ],
    checks: [
      { title: text("同机位渲染", "Matched Blender renders"), detail: text("对照固定眺望、蓝域原机位和水系斜俯实渲染。登塔坡路在蓝域近景和斜俯机位中更容易辨认。两道瀑布及各自的入海水纹仍可见。", "Compare matched renders from the fixed overlook, the authored Blue camera, and the oblique water view. The approach is easier to read in the Blue and water views. Both waterfalls and their sea trails remain visible.") },
      { title: text("网格与相机", "Meshes and cameras"), detail: text("重新打开保存文件，核对 54 台相机和 518 个未改动的网格对象。两件新建或改形的网格均通过闭合检查。", "Reopen the saved file and verify all 54 authored cameras and 518 untouched mesh objects. Both new or reshaped meshes pass the closure check.") }
    ],
    limitations: [
      text("这一轮改善了蓝域近处的岩岸和登塔关系。固定总览里，几大体块的前后叠压仍偏少，地标与底下的山体容易各自成块，整幅仍有微缩模型感。", "The near Blue coast and the route up to the lighthouse read more clearly. In the fixed overlook, the main masses still overlap too little across depth, and landmarks still tend to read as separate from their supporting terrain. The scene as a whole retains a miniature quality.")
    ],
    nextStep: text("先在固定眺望中调整前后岩体的遮挡、尺度差及轮廓呼应，再决定哪里需要补充局部切面。保留水口和地标的识别度。", "Refine overlap, relative scale, and the relationship between near and distant silhouettes in the fixed overlook before adding more rock cuts. Keep the outlets and landmarks legible."),
    comparison: [
      image("worldmap-v066-bluestudy02-before-overview.webp", "修改前 · 固定眺望", "Before · fixed overlook", "从 BlueStudy01 保存文件渲染的全景。", "Full view rendered from the saved BlueStudy01 file.", 1280, 720),
      image("worldmap-v066-bluestudy02-after-overview.webp", "候选 · 固定眺望", "Candidate · fixed overlook", "以原构图检查沿海岩脚和登塔路对全景尺度感的影响。", "Use the authored composition to judge how the rock shelf and new approach affect scale across the whole scene.", 1280, 720),
      image("worldmap-v066-bluestudy02-before-blue.webp", "修改前 · 蓝域机位", "Before · Blue camera", "原桥头、旧门和灯塔山从近处的关系。", "The bridge landing, old gate, and lighthouse ridge before the trial.", 1280, 720),
      image("worldmap-v066-bluestudy02-after-blue.webp", "候选 · 蓝域机位", "Candidate · Blue camera", "从原蓝域机位看登塔路如何沿山肩转折。", "The approach bends along the shoulder in the authored Blue view.", 1280, 720),
      image("worldmap-v066-bluestudy02-before-blue-water.webp", "修改前 · 水系斜俯", "Before · oblique water view", "从上方看原岬角坡脚和两个水口。", "Look down on the original headland foot and both outlets.", 1280, 720),
      image("worldmap-v066-bluestudy02-after-blue-water.webp", "候选 · 水系斜俯", "Candidate · oblique water view", "沿岩台查看坡脚转折、水口及两处入海水纹。", "Trace the shelf, the break in the coast, and both trails into the bay.", 1280, 720)
    ],
    gallery: [
      image("worldmap-v066-bluestudy02-after-cloud-overview.webp", "原云层下的固定眺望", "Fixed overlook with the original clouds", "查看既有云带下可见的地标、岸线和落水。", "Check which landmarks, shores, and falls remain visible through the existing cloud layer.", 1280, 720)
    ]
  },

  {
    id: "worldmap-v066-bluestudy01",
    date: "2026-12-02T20:48:16+08:00",
    title: text("蓝域右岸、灯塔山与入海水路", "Blue’s east shore, lighthouse ridge, and route to the sea"),
    summary: text("在 LandmarkStudy04 上另存蓝域候选。重排右岸山脊与临海崖面，抬高灯塔山肩，让前方蓄水池接入山间河道，并把两道瀑布的落水延伸到海面。", "Branch Blue from LandmarkStudy04. Rework the eastern ridges and sea cliffs, raise the lighthouse shoulder, lead the fore reservoir back into a mountain river, and carry both falls into the bay."),
    technicalStatus: "passed",
    artStatus: "revision-needed",
    changes: [
      text("把原本分散的两块右岸岩体收成一条连着后山的斜向山脊。临海坡脚错开，山间河道两侧各有高低不同的岩肩，近处留一道较低的肩部给河弯。", "Join the former pair of offshore masses into a diagonal ridge that leads inland. Stagger the sea-facing foot and set uneven rock shoulders along both sides of the valley, with a lower shoulder above the near bend."),
      text("沿原灯塔山体抬高主山肩约 30 个场景单位，灯塔随基座上移。桥的原高程保留，两段低矮残墙沿灯塔台阶布置。", "Raise the main shoulder by about 30 scene units and lift the lighthouse with its footing. Keep the bridge at its original level and set two low wall remnants along the climb."),
      text("前方蓄水池的水面范围保留。后方水面面积收窄约 58%，河水沿两岸转折流向桥下。质感较亮的短水纹从两处瀑脚延入海湾。", "Keep the footprint of the fore reservoir. Reduce the upper reach’s surface area by about 58% and curve it between banks toward the bridge. Short, brighter streaks extend from both waterfall landings into the bay.")
    ],
    checks: [
      { title: text("同机位渲染", "Matched Blender renders"), detail: text("用固定眺望、蓝域原机位、水系斜俯、蓝域俯视、全景俯视、侧视和既有云层做了七组对照，并保留 V066 原件眺望。", "Compare seven matched pairs across the fixed overlook, authored Blue view, oblique water view, Blue top, whole-map top, profile, and original cloud layer. Retain a separate V066 overlook render.") },
      { title: text("水口、网格与相机", "Spills, meshes, and cameras"), detail: text("重开保存文件核对 54 个原相机和 494 个非目标网格。7 个新增或改形实体均闭合，另有 4 个开放水面。11 个网格均未检出内部自相交。84 个上游河心采样都在水面上方开敞，两道瀑布和入海水纹在无云固定眺望中可见。", "After reopening the save, verify 54 authored cameras and 494 untouched meshes. Seven new or reshaped solids are closed, alongside four open water surfaces. No internal self-intersections were detected in the 11 checked meshes. All 84 sampled river center points remained open above the water. Both falls and their sea trails are visible in the cloud-free overlook.") }
    ],
    limitations: [
      text("交叉看图确认河道已连通，灯塔也更高、更容易从原眺望辨认。右岸在总览里仍像一个宽大的楔形体，侧看时上游中段偏直。原云层会掩住海面水纹。水体为静态模型，本轮保留 V066 与正式 Unity 资产。", "Independent review found a connected river and a higher, more distinct lighthouse in the authored view. The right bank still reads as a broad wedge from the overlook, and part of the upper reach appears straight in the oblique view. The original cloud layer hides the sea streaks. Water is static geometry. V066 and the production Unity assets stay in place.")
    ],
    nextStep: text("让右岸的大岩面沿同一岩层走向断成不同高度，并在斜俯机位多露出一段中游转弯。保留两处落水和桥下连通。", "Break up the broad eastern planes along the same rock strike and reveal another part of the middle bend in the oblique view. Retain both spillways and the water passage under the bridge."),
    comparison: [
      image("worldmap-v066-bluestudy01-before-overview.webp", "修改前 · 固定眺望", "Before · fixed overlook", "沿用 LandmarkStudy04 的保存文件。", "Rendered from the saved LandmarkStudy04 file.", 1280, 720),
      image("worldmap-v066-bluestudy01-after-overview.webp", "候选 · 固定眺望", "Candidate · fixed overlook", "从原眺望检查蓝域地标、右岸剪影和入海落水。", "Review the Blue landmarks, eastern outline, and sea outlets from the authored overlook.", 1280, 720),
      image("worldmap-v066-bluestudy01-before-blue-water.webp", "修改前 · 蓝域水系", "Before · Blue water", "共同斜俯机位显示原有宽阔水面与右岸。", "The shared oblique view shows the original wide surface and eastern shore.", 1280, 720),
      image("worldmap-v066-bluestudy01-after-blue-water.webp", "候选 · 蓝域水系", "Candidate · Blue water", "沿两道瀑布查看落水与海面水纹。", "Trace the falls and the water streaks where they meet the sea.", 1280, 720),
      image("worldmap-v066-bluestudy01-before-blue-top.webp", "修改前 · 蓝域俯视", "Before · Blue from above", "原蓄水、桥和上游水面。", "Original fore water, bridge, and upstream reach.", 1280, 720),
      image("worldmap-v066-bluestudy01-after-blue-top.webp", "候选 · 山间河道", "Candidate · mountain river", "俯视检查改造后的岸线、河弯与桥下水路。", "Check the reshaped banks, bends, and passage below the bridge.", 1280, 720)
    ],
    gallery: [
      image("worldmap-v066-bluestudy01-after-blue.webp", "蓝域原区域机位", "Authored Blue view", "看灯塔、桥头和右岸沿深度排列。", "Shows the lighthouse, bridge landing, and eastern bank in depth.", 1280, 720),
      image("worldmap-v066-bluestudy01-after-cloud-overview.webp", "原云层下的眺望", "Overlook with the original clouds", "检验现有云带对入海点的实际遮挡。", "Checks how the existing cloud layer masks the sea outlets.", 1280, 720),
      image("worldmap-v066-bluestudy01-after-profile.webp", "三域侧视", "Three-region profile", "看灯塔山与其余世界的高度关系。", "Shows the lighthouse ridge in relation to the rest of the world.", 1280, 720)
    ]
  },

  {
    id: "worldmap-v066-landmarkstudy04",
    date: "2026-12-02T19:43:31+08:00",
    title: text("两道瀑布、黄域浮空残城与红域建筑剪影", "Two waterfalls, Yellow’s floating ruins, and Red’s castle silhouette"),
    summary: text("从上一轮独立另存候选。沿原有崖缘恢复蓝域左池溢流和灯塔右侧小瀑，在黄域重建真正承载街巷与残塔的浮空台地，并让红域主副遗构沿高低岩台展开。", "Save a separate candidate from the preceding study. Restore the left Blue reservoir spill and the smaller fall on the right of the lighthouse, build a Yellow floating terrace with lanes and ruins, and extend Red’s keep and lower ruins along their rocky shelves."),
    technicalStatus: "passed",
    artStatus: "revision-needed",
    changes: [
      text("沿原崖缘重建两道彼此独立的水幕。两处都从原高位水面落到原下层海面，保留水位和蓝域地形。灯塔桥头的低墙改为可穿透的残拱门。", "Trace two separate water curtains along the existing cliff edges. Both run from the original upper water to the existing sea below, retaining the water levels and Blue terrain. Replace a low wall at the lighthouse approach with a ruined gate and a real opening."),
      text("将三个裸浮岩代理整理为一座带有切岩基底的浮空残城。钟楼、拱门、错落院落与断墙形成可辨的建筑轮廓，黄域原高原和四座风车保持原位。", "Replace three bare floating rock proxies with one ruined settlement on a faceted rock slab. The bell tower, arch, staggered courts, and broken masonry read as architecture; keep Yellow’s main plateau and four windmills in place."),
      text("主堡沿原岩脊向下展开，次级遗构在较低的东岸岩台增高、扩宽。原西拱开口、东段断口及桥墩保留。", "Extend the main castle down the existing ridge, and give the ruins on the lower eastern landing more height and breadth. Retain the western opening, the eastern break, and the original piers.")
    ],
    checks: [
      { title: text("水口和落水点", "Water lips and landings"), detail: text("两条水路都采样核对进水和入海。同一无云固定眺望中，左瀑可见采样从 2,979 增至 8,297，右侧小瀑从 994 增至 1,808。云层预览里小瀑的落点会被部分遮挡。", "Source and sea contacts were checked for both spills. In the same cloud-free overlook, visible samples rise from 2,979 to 8,297 on the left and from 994 to 1,808 on the right. The original cloud preview masks part of the smaller fall’s landing.") },
      { title: text("网格与机位", "Mesh and camera verification"), detail: text("从保存文件渲染固定眺望、三个原区域机位、蓝域水系检查、俯视、侧视及原云层对照。新增和改形实体逐个验证闭合与自相交，原蓄水面仍为开放水面。54 个相机一致。", "Render the authored overview and regional views, a Blue water inspection, top and profile views, and the original cloud comparison from the saved models. Check each new or reshaped solid for closure and intersections. The original reservoir remains an open water surface. All 54 cameras match.") }
    ],
    limitations: [
      text("独立复评确认两道瀑布和浮空城的主体读得出来，红域建筑更容易与岩峰区分。水幕还是静态预览，远近空气层次与母图仍有距离。红域桥头和次级残垣仍有同色叠合，浮空城仍是小型残城。正式 Unity 资产未替换。", "Independent review found both falls and the floating ruins identifiable, with a clearer Red castle silhouette. Water remains a static preview and atmospheric depth still falls short of the concept. The Red landing and ruins still merge in tone. The airborne precinct remains a small ruin. Production Unity assets are unchanged.")
    ],
    nextStep: text("保住两处水口与地标的剪影，继续处理红域桥岸的岩面和建筑层次，再用原机位检查云层、落水点和近景营地的引导关系。", "Keep both water routes and the landmark silhouettes. Refine the relationship between rock and masonry around Red’s bridge landing, then retest cloud placement, water landings, and how the camp leads the eye from the authored overview."),
    comparison: [
      image("worldmap-v066-landmarkstudy04-before-overview.webp", "LandmarkStudy03 · 固定眺望", "LandmarkStudy03 · fixed overlook", "上一轮无云实渲染。", "Previous cloud-free Blender render.", 1280, 720),
      image("worldmap-v066-landmarkstudy04-after-overview.webp", "LandmarkStudy04 · 固定眺望", "LandmarkStudy04 · fixed overlook", "同一相机、画幅与灯光。", "Same camera, frame, and lighting.", 1280, 720),
      image("worldmap-v066-landmarkstudy04-before-blue-water.webp", "改动前 · 水系检查", "Before · water inspection", "独立检查机位，用来辨别水池与岩体遮挡。", "Shared diagnostic view of the pools and rock occlusion.", 1280, 720),
      image("worldmap-v066-landmarkstudy04-after-blue-water.webp", "改动后 · 两道瀑布", "After · two distinct waterfalls", "同机位检查两处水源、崖缘和入海点。", "Same diagnostic camera shows both sources, cliff lips, and landings.", 1280, 720)
    ],
    gallery: [
      image("worldmap-v066-landmarkstudy04-after-yellow.webp", "黄域 · 浮空残城", "Yellow · floating ruins", "浮空岩基与残城在原区域相机中可辨。", "The authored region camera shows the airborne rock slab and the ruins.", 1280, 720),
      image("worldmap-v066-landmarkstudy04-after-city-detail.webp", "黄域 · 残城内部", "Yellow · inside the floating ruins", "独立斜俯近景，检查残街、阶道和两侧遗构。", "An isolated oblique view showing the lanes, steps, and ruins on both sides.", 1280, 720),
      image("worldmap-v066-landmarkstudy04-after-red.webp", "红域 · 山脊遗构", "Red · ruined ridge", "主堡、低处副堡和开口石拱。", "Main keep, lower ruins, and open stone arch.", 1280, 720),
      image("worldmap-v066-landmarkstudy04-after-cloud-overview.webp", "原有云层下的眺望", "Overview with the original cloud preview", "仅打开 V066 既有云层，用来复核实际遮挡。", "Only the existing V066 cloud meshes are shown, to check occlusion.", 1280, 720),
      image("worldmap-v066-landmarkstudy04-after-profile.webp", "三域侧视", "Three-region profile", "用于检查高度层级和浮空城下方空隙。", "Checks elevation hierarchy and the air gap beneath the floating ruins.", 1280, 720)
    ]
  },
  {
    id: "worldmap-v066-landmarkstudy03",
    date: "2026-12-02T17:13:30+08:00",
    title: text("三域地标与地形联动试作", "Shaping the three landmark groups with their terrain"),
    summary: text("从 Blender V066 原件独立分支，同时推敲灯塔岬角、风车台地和残堡峡谷。固定眺望里三域地标更容易辨认，仍需继续整理黄域岩脚和红域桥岸。", "Branch from the original Blender V066 and shape the lighthouse headland, windmill terraces, and ruined-castle gorge together. The landmarks read more clearly in the fixed overlook. The Yellow cliff foot and Red bridge landings still need work."),
    technicalStatus: "passed",
    artStatus: "revision-needed",
    changes: [
      text("蓝域整理原岬角台肩，重建灯室、石拱和两处低矮遗构。灯塔在近处，石拱在后，海水和相机沿用 V066。", "Reform the existing Blue headland and rebuild the lantern, stone arch, and two low ruins. The tower sits forward of the arch. Water and cameras stay as authored in V066."),
      text("黄域把四座风车分别落在高后脊、前崖、西侧肩部与东侧退台。沿 21 个原有接缝顶点重建前崖，这次保留宽主岩面，在不同高度接入岩肩和山脚。", "Seat four Yellow windmills on the high rear ridge, forward scarp, western shoulder, and eastern descent. Rebuild the scarp along 21 existing seam vertices, leaving one broad main face and letting its shoulders turn into the foot at different heights."),
      text("红域沿原主峰修出残缺冠线，重塑两侧桥头岩台。沿原桥墩重建一个可穿透的主拱，保留东段断口，并将次级遗构接在较低的东岸岩台上。", "Chip back the silhouette on the original Red summit and reshape the bridge landings. Rebuild a real arch on the original piers, keep the eastern span broken, and seat the secondary ruins on the lower eastern rock terrace.")
    ],
    checks: [
      { title: text("同机位实渲染", "Matched Blender renders"), detail: text("原版与候选各渲染七张无云图。固定总览里，可辨风车由三座增至四座。蓝域灯塔以天空为背景的采样从 16 增至 1,226，红域次级遗构可见采样从 226 增至 1,375。", "Seven cloud-free views for each version. Four windmills now read in the fixed overlook, up from three. Sky-backed lighthouse samples rise from 16 to 1,226. Visible samples on the secondary Red ruins rise from 226 to 1,375.") },
      { title: text("几何与基准保护", "Geometry and baseline"), detail: text("91 个新增或修改几何的网格逐个检查，均闭合，未检出网格内部自相交。326 个非目标网格和 54 个相机与 V066 一致。", "All 91 new or remodeled meshes are closed, with no detected self-intersections within each mesh. The 326 untouched meshes and 54 saved cameras match V066.") }
    ],
    limitations: [
      text("独立复评认为灯室、风车和红域主拱的轮廓更清楚。黄域后排仍受悬空岩块抢占剪影，局部窄折面从岩肩下插过尖。红域副堡和桥头仍缺少沿峡谷连贯展开的轮廓，蓝域沿海遗构也偏短。候选不替换 Unity 正式地图。", "Independent review found clearer silhouettes for the lantern, windmills, and main Red arch. Floating rocks still compete with the rear mills, and narrow turns wedge too sharply below the Yellow shoulder. The secondary Red ruins and bridge landing need a clearer connection along the gorge, and the coastal ruins in Blue are still short. The candidate stays in Blender.")
    ],
    nextStep: text("继续让黄域宽主面通过错落肩部自然接脚，在固定总览中复核风车和浮岩的主次。红域把副堡沿低岩台延展，并保留拱下峡谷的开口。", "Make Yellow’s broad face resolve more naturally into staggered shoulders and a continuous foot. Check the windmill and floating-rock hierarchy from the fixed overlook. Along Red’s lower shelf, extend the secondary ruins while preserving the open gorge below the arch."),
    comparison: [
      image("worldmap-v066-landmarkstudy03-before-overview.webp", "V066 · 固定眺望", "V066 · fixed overlook", "原版，无云实渲染。", "Original cloud-free Blender render.", 1280, 720),
      image("worldmap-v066-landmarkstudy03-after-overview.webp", "LandmarkStudy03 · 固定眺望", "LandmarkStudy03 · fixed overlook", "同一画幅、镜头与光照。", "Same frame, camera, and lighting.", 1280, 720)
    ],
    gallery: [
      image("worldmap-v066-landmarkstudy03-after-blue.webp", "蓝域灯塔与石拱", "Blue lighthouse and stone arch", "整理岬角后，塔冠、石拱和桥头遗构由近至远展开。", "The tower, arch, and low remains step into the distance.", 1280, 720),
      image("worldmap-v066-landmarkstudy03-after-yellow.webp", "黄域前后风车群", "Yellow windmill group", "四座风车分别落在高低不同的地表上。", "Four mills sit at different heights on the terraces.", 1280, 720),
      image("worldmap-v066-landmarkstudy03-after-red.webp", "红域残堡与断桥", "Red ruins and broken crossing", "残缺主堡、低处副堡和主拱分层。", "The broken crown, lower ruins, and main arch form separate layers.", 1280, 720),
      image("worldmap-v066-landmarkstudy03-after-yellow-front.webp", "黄域前崖与风车脚下", "Yellow scarp and forward mill", "隔离近景，检查崖顶、主切面、岩肩与山脚。", "Isolated view of the brow, main face, shoulder, and foot.", 1280, 720),
      image("worldmap-v066-landmarkstudy03-after-top.webp", "三域俯视", "Three regions from above", "用于核对岸线、台地宽度和建筑的前后位置。", "Checks the shoreline, terrace width, and relative landmark placement.", 1280, 720),
      image("worldmap-v066-landmarkstudy03-after-profile.webp", "三域侧视", "Three-region profile", "用于核对整体高差和前后遮挡。", "Checks relative elevation and overlap.", 1280, 720)
    ]
  },
  {
    id: "v072-adventure-design",
    date: "2026-12-02T17:09:55+08:00",
    chapter: "adventure-design",
    title: text("从单关挑战到情绪冒险：玩法结构的重新定位", "From standalone challenges to an emotional adventure"),
    summary: text("保留一击死亡、精密平台跳跃与情绪切换的核心，将区域营地探索、每日挑战、多人及创意工坊组织为共享玩法基础的不同体验。新增冒险中间层的设计方向，主动技能优先，卡牌仍待验证。", "Keep one-hit deaths, precise platforming and emotion switching at the core. Regional camp exploration, daily challenges, multiplayer and Workshop creation become distinct experiences on a common foundation. An adventure menu is planned; active abilities take priority and cards remain exploratory."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("核心玩法｜参考《蔚蓝》的精密平台跳跃、一击死亡与快速重试。三种情绪改变行动与空间规则，切换时机及主动技能组合才是主要挑战；不转向生命值、攻击力和装备等级驱动的传统战斗。", "Core gameplay | Celeste informs precise platforming, one-hit deaths and rapid retries. Three emotions change movement and spatial rules; switching and active ability combinations are the main challenge, rather than health, damage or equipment levels."),
      text("世界探索｜借鉴《怪物猎人》的分区域地图与营地组织，以及《空洞骑士》的支路、捷径、能力成长与空间记忆。区域内部可连续探索，不强求全世界无缝相连，也不强制限时返回营地。三维眺望场景继续承担世界呈现与区域入口。", "World exploration | Monster Hunter informs regional maps and camps; Hollow Knight informs branches, shortcuts, ability progression and spatial memory. Regions can support continuous exploration without requiring a seamless world, timed quests or compulsory camp returns. The 3D vista remains a way to present the world and enter regions."),
      text("独立挑战｜保留初版单关设计，参考《死亡细胞》的每日挑战，将短周期的独立挑战与长期探索分开。方向是每日统一挑战条件、计时或评分与排行榜，具体生成方式和技能配置仍需验证。", "Standalone challenges | Preserve the original level-based format. Dead Cells is the reference for daily challenges, separating short, focused runs from long-term exploration. Shared daily conditions, timing or scoring and leaderboards are the direction; generation and ability loadouts remain to be validated."),
      text("冒险中间层｜参考《塞尔达传说》和《空洞骑士》的冒险信息组织，规划统一的角色、情绪技能、道具背包、任务与见闻、地图等入口。它管理玩家在世界中的经历，与已冻结的系统暂停菜单分工；现有小地图与完整地图能力可以复用，不急于冻结独立展开地图。", "Adventure menu | Drawing on The Legend of Zelda and Hollow Knight, plan a shared interface for the character, emotional abilities, inventory, quests and discoveries, and maps. It manages the player's experience within the world, distinct from the frozen system pause menu. Existing minimap and full-map capabilities can be reused; the standalone expanded-map design need not be frozen yet."),
      text("多人及创作｜保留多人竞速、情绪规则互动和创意工坊。营地间竞速是区域探索的延伸方向；独立关卡及玩家创作仍保留自己的体验和规则。以统一的基础操作、技能与机关支持多种内容，而不是做成互不关联的游戏。", "Multiplayer and creation | Retain racing, interactions between emotion rules and Workshop creation. Camp-to-camp racing is a possible extension of regional exploration; standalone and user-made levels retain their own formats and rules. A shared foundation of controls, abilities and obstacles supports all of them."),
      text("成长边界｜优先建立逐步解锁的情绪主动技能，探索新的空间行动能力。卡牌是可能的后续扩展，而非本阶段确定的必做系统；不提前决定其是否进入主线、每日挑战或独立模式。", "Progression boundaries | Prioritise gradually unlocked active emotional abilities and new ways to traverse spaces. Cards are a possible later extension, not a committed feature of this phase; their role in the main adventure, daily challenges or separate modes is undecided."),
      text("决策起点｜从小地图精修发现信息组织不足：原单关的地图、结算和菜单主要服务一次通关，营地式探索需要跨区域积累角色、地图、道具与任务信息。用户提出冒险中间层，随后明确游戏虽有类银探索结构，实际核心仍是蔚蓝式平台跳跃、一击死亡、切换与技能。由此保留原单关挑战，而不是让类型标签决定玩法。", "Decision chain | Minimap refinement revealed a missing information layer. Existing level maps, results and menus serve a single run; camp exploration needs persistent character, map, item and quest information. The developer proposed an adventure layer and clarified that despite Metroidvania-like exploration, the core remains Celeste-style platforming, one-hit deaths, switching and abilities. Retain standalone challenges rather than letting a genre label dictate gameplay."),
      text("三个玩法尺度｜微观为移动、跳跃、冲刺、切换及技能时机；中观为地形、机关、路径、情绪组合与动态威胁；宏观为区域、营地、发现、叙事和成长。世界结构为精密操作创造长期目标，不另造数值战斗核心。一击死亡是迅速重生、低成本反复尝试，并非永久死亡；敌人可作为动态障碍或借力/情绪交互候选，具体敌人规则未定。", "Three scales | Micro: move, jump, dash, switching and ability timing. Meso: terrain, mechanisms, routes, combinations and dynamic threats. Macro: regions, camps, discoveries, narrative and progression. The world gives precise controls long-term context, not a separate stat-based combat core. One-hit death means fast respawn and low-cost retries, not permadeath; enemies may become dynamic obstacles or emotion-interaction opportunities, with rules still open."),
      text("营地与检查点｜三域各自连续探索，三维眺望保留为宏观呈现与跨区域入口。中央营地综合服务，区域营地稀疏解锁和交通/可能匹配，椅子检查点高频保存与重生。主线倾向营地间传送，独立关卡和工坊维持已有检查点规则；仍需测试回程、死锁和捷径。四档存档、按退出地区显示照片、按最后锚点恢复延续既有规划；没有确认具体存档字段或实施变更。", "Camps and checkpoints | Each of three regions supports continuous exploration, with the 3D vista presenting geography and regional entry. Central camp provides general services, regional camps are sparse unlockable travel points and possible matchmaking, benches frequent save/respawn points. Main-adventure travel provisionally uses camps; standalone and Workshop levels preserve checkpoint rules. Return costs, softlocks and shortcuts need testing. Four slots, last-exit region photo and recovery anchor continue prior direction; no concrete save schema is approved."),
      text("四类体验的关系｜探索是长期空间认知与成长；独立挑战是核心操作的浓缩；多人是同一规则的竞争及社交；工坊是内容生产、分享、游玩与反馈。每个新机关或情绪技能应尽量复用基础合同，为多种内容提供价值，不把四个模式当作四款游戏。公共岛入口保留，未来营地入口共存方式待定。", "Four experiences | Exploration builds long-term spatial knowledge and progression; standalone challenges concentrate the core controls; multiplayer offers competition and social play on the same rules; Workshop enables creation, sharing, playing and feedback. New mechanisms and abilities should reuse shared contracts and benefit multiple formats. Do not build four disconnected games. The public-island entry remains; coexistence with camp entrances is open."),
      text("每日挑战明确参考《死亡细胞》｜这是用户确认保留的独立体验，延续初版计时、星级、历史成绩与排行榜，不把所有探索段落做成结算。统一每日关卡、能力及成绩条件是候选公平方案；具体每日刷新时区、种子/关卡生成、计分、重试次数、排行验证、剧情进度隔离均需确认。不能把每日挑战描述为已完成、或误归于蔚蓝。", "Daily challenges explicitly reference Dead Cells | This retained standalone format continues the original timing, stars, historical scores and leaderboard direction without forcing results on every exploration segment. Shared daily level, abilities and scoring conditions are candidate fairness measures. Refresh time zone, seed or generation, scoring, attempts, leaderboard validation and separation from story progression need decisions. Do not describe it as shipped or attribute it to Celeste."),
      text("冒险中间层的职责｜系统层：暂停、设置、返回主菜单、退出，维持完整冻结；实时层：操控、机关、HUD、常驻小地图；冒险信息层：角色形象与进展、三情绪技能、探索/剧情物品、任务与见闻、地图。收集记录与图鉴是否独立、背包分类、任务状态、材料风格及栏目数量由实际内容决定，不先引入装备数值、货币或完整经济。", "Adventure information responsibilities | System layer: pause, settings, return and exit, fully frozen. Live layer: controls, obstacles, HUD, compact map. Adventure layer: character and progress, emotional abilities, exploration/story items, quests and discoveries, maps. Whether to separate collections and bestiary, inventory categories, quest state, material roles and tab count depends on actual content. Do not introduce gear stats, currency or a full economy upfront."),
      text("地图三尺度｜宏观三域与营地联系、区域内真实路径与检查点、实时附近地形。三维眺望与功能地图各自服务不同尺度，地图渲染与位置、缩放、移动、标记、传送能力可复用。独立展开地图不急于冻结；M直达地图、I直达角色/情绪是降低点击成本的候选，需核对现有 OpenCharacterMenu、暂停、手柄和 Back，不能擅改。打开时是否停时、多人如何处理、页签和地图切换仍未定。", "Three map scales | Macro regions and camps, regional routes and checkpoints, live nearby geometry. The 3D vista and functional maps serve distinct scales; reuse map geometry, location, pan/zoom, markers and travel capabilities. Do not rush to freeze the standalone expanded map. Direct M to map and I to character/emotion are candidate shortcuts, subject to current OpenCharacterMenu, pause, controller and Back contracts. Time policy, multiplayer behaviour, tab and map transitions remain open."),
      text("技能与卡牌｜三情绪主动技能逐步解锁，优先横向扩展可达空间与组合，不恢复知识锁；卡牌仍是可能的后期扩展，可考虑临时能力变体、特殊挑战或随机组合，但其模式归属未定，种田暂缓。每日挑战与竞速是否使用预设能力配置需公平性验证。", "Abilities and cards | Gradual active abilities for three emotions expand traversal and combinations horizontally; do not restore knowledge locks. Cards remain a possible later expansion for temporary variants, special challenges or random builds, with mode placement undecided. Farming is deferred. Preset abilities for daily challenges and races require fairness validation."),
      text("多人与工坊边界｜营地间竞速可以复用单人探索掌握的路径；友伤、冲撞与共享情绪是候选规则。起止、自由路线、反向赛、传送、初始技能、死亡重生、冲突处理、比赛实例和个人存档隔离未定。创作模式继续支持独立关卡与自定义挑战，二创来源方向保留，不冒称谱系已正式完成。", "Multiplayer and Workshop boundaries | Camp-to-camp races can reuse paths learned in solo exploration. Friendly fire, collisions and shared emotions are candidate rules. Start/end, free routing, reverse races, travel, initial abilities, death/respawn, conflicts, match instances and personal-save isolation remain open. Workshop retains independent levels and custom challenges; lineage remains a direction, not a completed live feature."),
      text("生产与验收顺序｜先保留现有核心及冻结组件，制作两个营地、若干检查点、实际挑战和捷径的小型区域灰盒；验证重生、探索、回程，再增加真实可改变路线的技能与机关。让实际内容决定存档/营地与中间层数据。随后验证每日条件和成绩公平，接通 MatchSession 与真实在线，最后扩展三域内容、剧情、美术及后期卡牌。成功不是菜单数量，而是切换和技能真正改变空间决策、死亡后迅速重试、探索积累知识与多种模式共享核心。", "Production and acceptance | Preserve the core and frozen components. Start with a small region greybox: two camps, several checkpoints, real challenges and a shortcut. Validate respawns, exploration and return trips, then add abilities and mechanisms that alter routes. Actual content determines save/camp and adventure-menu data. Then validate fair daily conditions and scoring, integrate MatchSession and real online play, and expand regional content, narrative, art and later cards. Success means switching and abilities change spatial decisions, fast retries, accumulating knowledge and a shared core across formats, not menu count.")
    ],
    checks: [
      {title: text("定位与保留范围", "Direction and preserved formats"), detail: text("本次讨论确认精密平台跳跃与情绪技能为核心，分营地探索与每日独立挑战并存，多人和创意工坊继续保留。", "The design discussion retains precise platforming and emotional abilities as the core, regional camp exploration alongside standalone daily challenges, and multiplayer and Workshop creation.")},
      {title: text("界面职责", "Interface responsibilities"), detail: text("新中间层服务角色与世界信息，系统暂停菜单不重做。现有玻璃设计语言继续复用，RGB 和 Alpha 不要求所有局部面板一致。", "The new adventure layer serves character and world information without redesigning the system pause menu. Reuse the existing glass design language without imposing one RGB or alpha on every local surface.")}
    ],
    limitations: [
      text("这是设计方向记录，不是功能上线公告。区域探索、每日挑战、冒险中间层、完整在线竞速及技能成长仍需实际内容与原型验证。", "This is a design direction record, not a feature release. Regional exploration, daily challenges, the adventure menu, full online racing and ability progression still require playable content and prototype validation."),
      text("卡牌、任务结构、道具类型、区域规模以及不同模式的技能与公平性规则均尚未定案。下方图片来自先前公开的实际 Unity 运行记录，仅用于说明继承的基础，不是新系统截图。", "Cards, quest structure, item types, region size and mode-specific ability and fairness rules are undecided. The images below are previously published Unity captures illustrating the inherited foundation, not screenshots of the proposed systems.")
    ],
    nextStep: text("从一小段可玩的区域灰盒开始，制作新的情绪主动技能、机关及动态障碍，验证营地、检查点、探索路径和快速重试的关系。再用实际内容推动冒险中间层与独立挑战的设计，而不是提前建完所有外围系统。", "Begin with a small playable regional greybox, new active emotional abilities, obstacles and dynamic hazards. Validate camps, checkpoints, exploration routes and quick retries together. Let actual content guide the adventure menu and standalone challenges instead of building every peripheral system first."),
    comparison: [],
    gallery: [
      image("emotion-wave-joy-50.webp", "已有基础 · 情绪切换", "Existing foundation · Emotion switching", "此前动效专项的实际 Unity 关卡截图；不是新技能或新区域的展示。", "Previously published Unity level capture from the VFX chapter, not a new ability or region demonstration.",1440,810),
      image("spatialstudy110-comparison-unity-look06.png", "已有基础 · 三域眺望", "Existing foundation · Regional vista", "12月1日的 Unity 世界地图留档，尚非连续探索实机。", "Unity world-map capture recorded December 1; not a playable continuous exploration map.",1280,720)
    ]
  },
  {
    id: "worldmap-v066-facetstudy04",
    date: "2026-12-02T15:41:28+08:00",
    title: text("黄域前台地：重构崖面与山脚", "Yellow forward terrace: rebuilding the cliff and its foot"),
    summary: text("以 V066 为基底，局部重建黄域前台地中央的一段崖体。固定总览能看到新的纵向切面，但岩肩与山脚仍未形成足够自然的收势。本轮保留为 Blender 实验。", "Using V066 as the base, rebuild a section at the center of Yellow’s forward terrace. The new vertical planes show up in the fixed overview, but the shoulder and foot still lack a natural profile. The model is retained as a Blender study."),
    technicalStatus: "passed",
    artStatus: "revision-needed",
    changes: [
      text("沿原网格的 21 个接缝顶点，把崖顶、主切面、错落岩肩和山脚接成一体。保留目标台地其余 523 个面、原材质和外包范围。", "Reuse 21 boundary vertices to stitch the brow, main planes, staggered shoulder, and foot into one mesh. Preserve the other 523 terrace faces, original material, and overall bounds."),
      text("用宽窄不同的实体平面建立断层的进退。第二次试形沿原有底边整理山脚，减少第一版正面出现的尖锐三角折面。", "Use planes of different widths to vary the cliff depth. The second pass follows the original toe more closely and reduces the first pass’s sharp triangular breaks.")
    ],
    checks: [
      { title: text("网格与保护范围", "Mesh and preservation"), detail: text("单一闭合网格，300 个顶点、588 个面。非流形边和边界开口均为 0，未检出自相交。363 个非目标网格和 54 个相机通过一致性检查。", "One closed mesh with 300 vertices and 588 faces. No non-manifold edges, open boundaries, or detected self-intersections. All 363 other meshes and 54 cameras match V066.") },
      { title: text("同机位可见性", "Visibility at matched cameras"), detail: text("原版和候选各实际渲染六个 Blender 机位。全场景无云总览以 320×180 网格采样，最先命中该崖段的射线由原版 1,062 条变为候选 1,046 条。崖顶、主切面和部分岩肩可见，山脚在独立正面近景可见。", "Six actual Blender renders per version. In the full-scene cloud-free overview, of the 320×180 sampled rays, 1,062 first hit this section in V066 and 1,046 in FacetStudy04. The brow, main planes, and part of the shoulder are visible. The toe is readable in the isolated front view.") },
      { title: text("三域地标构图", "Landmarks in the composition"), detail: text("补查固定眺望和三个原区域机位。切片前后，各地标组的画面位置和遮挡采样一致。蓝域灯塔与后侧石拱有前后层次，但海崖遗构当前关闭。黄域仅三座风车可见，第四座被主台地挡住。红域主堡撑起天际线，次级残垣大半被城市山肩遮挡，低处断桥拱孔辨识不足。", "The fixed overview and three authored regional views give matching landmark positions and occlusion samples before and after. Blue’s lighthouse and rear arch establish depth, while several cliff ruins are hidden from render. Three Yellow windmills are visible and the plateau hides the fourth. Red’s main castle anchors the skyline, while the city shoulder obscures much of the secondary ruins and the low bridge openings are hard to read.") }
    ],
    limitations: [
      text("独立复评确认总览的台地比例与相邻遮挡基本延续 V066，但正面仍读成连续竖条，肩部转折偏集中，斜视中部分暗面落到山脚时收得太尖。正式 Unity 世界地图仍沿用原资产。", "Independent review found that the overview retains V066’s terrace proportions and neighboring overlaps. The front still reads as parallel bands, the shoulder breaks cluster too closely in height, and some dark planes end too sharply at the toe in the oblique view. The Unity world map retains its existing assets.")
    ],
    nextStep: text("保留一块更完整的主岩面，把次级切面集中在少数断层，让岩肩在不同高程逐段接到山脚。 黄域下一轮要同看风车、台肩与高原轮廓，固定眺望也要核对蓝域灯塔与海崖石拱、红域主次遗构与断桥。", "Preserve one longer dominant face, group the smaller facets around a few breaks, and let the shoulder reach the toe at different heights. Review the mills and terrace shoulders together, and check Blue’s lighthouse and coastal arch and Red’s keeps and bridge from the same overview."),
    comparison: [
      image("worldmap-v066-facetstudy04-before-overview.webp", "V066 · 固定总览", "V066 · fixed overview", "全场景无云，原版。", "Original full scene, clouds off.", 1280, 720),
      image("worldmap-v066-facetstudy04-after-overview.webp", "FacetStudy04 · 固定总览", "FacetStudy04 · fixed overview", "改动位于画面中央黄域前崖，山脚仍被前景遮挡。", "The rebuilt scarp is in central Yellow. Foreground terrain still hides its toe.", 1280, 720),
      image("worldmap-v066-facetstudy04-before-front.webp", "V066 · 前崖正面", "V066 · front scarp", "单独显示目标台地，露出崖顶至底部。", "Isolated terrace, showing the full height from brow to base.", 1280, 720),
      image("worldmap-v066-facetstudy04-after-front.webp", "FacetStudy04 · 前崖正面", "FacetStudy04 · front scarp", "同机位，检查切面、岩肩和山脚的衔接。", "Same camera, showing the planes, shoulder, and foot together.", 1280, 720)
    ],
    gallery: [
      image("worldmap-v066-facetstudy04-after-oblique.webp", "斜视", "Oblique view", "长切面有实际深度错位，局部暗折面收得偏尖。", "The major planes step in depth. Some dark returns end too sharply.", 1280, 720),
      image("worldmap-v066-facetstudy04-after-focus.webp", "原黄域聚焦机位", "Original Yellow focus", "沿用已保存的黄域相机，前崖下端落在画面外。", "Uses the authored Yellow camera. The lower scarp falls outside the frame.", 1280, 720),
      image("worldmap-v066-facetstudy04-after-top.webp", "台地俯视", "Terrace from above", "检查崖顶与台面的连接和前缘错位。", "Shows the connection to the plateau and the setbacks at the brow.", 1280, 720),
      image("worldmap-v066-facetstudy04-after-side.webp", "台地侧视", "Terrace profile", "检查崖顶、岩肩和山脚的垂直关系。", "Shows the vertical relationship between brow, shoulder, and foot.", 1280, 720),
      image("worldmap-v066-facetstudy04-landmarks-overview.webp", "三域地标 · 固定眺望", "Three landmark groups · fixed overview", "原眺望相机，无云实渲染。", "Cloud-free Blender render from the authored overview.", 1280, 720),
      image("worldmap-v066-facetstudy04-landmarks-blue.webp", "蓝域灯塔与海崖石拱", "Blue lighthouse and coastal arch", "灯塔所在岬角在前，石拱在后。", "The lighthouse headland sits in front of the arch.", 1280, 720),
      image("worldmap-v066-facetstudy04-landmarks-yellow.webp", "黄域风车与台地", "Yellow windmills and terraces", "前三座可见，第四座被主台地遮挡。", "Three windmills are visible. The main plateau hides the fourth.", 1280, 720),
      image("worldmap-v066-facetstudy04-landmarks-red.webp", "红域主堡、残垣与断桥", "Red keep, ruins, and broken bridge", "主堡位于高峰，断桥沿前部峡谷展开。", "The keep stands on the high peak, with the broken bridge across the nearer gorge.", 1280, 720)
    ]
  },
  {
    id: "emotion-wave-v001",
    date: "2026-12-02T15:32:00+08:00",
    chapter: "emotion-wave",
    title: text("情绪切换 · 从面具生长的果冻波", "Emotion transition · a living wave from the mask"),
    summary: text("独立动效设计章节：将情绪切换从背景揭示推进为角色内部起笔、三态异形传播、连续曲面折射与主次波能量接力。当前视觉基线已冻结。", "A dedicated VFX design chapter: from a background reveal to a mask-born pulse with three distinct contours, continuous curved refraction and an energy handoff between two waves. The current visual baseline is frozen."),
    technicalStatus: "passed",
    artStatus: "accepted",
    changes: [
      text("设计原点｜情绪不是一层覆盖在场景上的滤镜，而是从面具内部发生、向世界扩展的事件。起笔从短小的实体核心长出连贯波身，背景随后被揭示；逻辑情绪即时生效，视觉反馈则有独立的生命周期。", "Design premise | Emotion is not a filter laid over the scene, but an event originating inside the mask and extending into the world. A compact core grows into a continuous wave; the background follows. Gameplay state changes immediately while visual feedback has its own lifetime."),
      text("三种运动性格｜愤怒：圆形冲击，强而直接；平静：方形，能量缓慢掠过边与角；高兴：五角星，顺时针旋展60°，尖角间的光与能量不等幅、不等距。三者共享光学语言，而不是仅替换颜色。", "Three motion personalities | Anger expands as a direct circular impact; calm sweeps slowly along the edges and corners of a square; joy unfurls as a five-point star rotating 60 degrees clockwise, with unequal peaks and spacing. They share an optical language rather than merely swapping colors."),
      text("空间层次｜两道有色波身（主波和小波）不是两条描边。实际背景显隐边界、波肩与亮面、两道相连的折射瓣和透明恢复余波共同构成纵深。曾尝试压平这些轮廓，结果失去曲面、回旋与能量流动，因此回到完整版本，不再以减少层数为目标。", "Spatial hierarchy | Two colored wave bodies are not two outlines. The reveal boundary, shoulders and illuminated faces, continuous double-lobed refraction and transparent recovery wake create depth. An experiment merging contours lost curvature, rotation and energy transport; the richer version was restored rather than optimizing for fewer visible rings."),
      text("果冻曲面｜彩色后肩、较窄的前侧亮面和不对称截面营造体积。沿真实轮廓周长传播的非均匀正弦场连续调制亮度、透明度与厚度；角向剪切使法向产生倾斜。大波局部释放能量，小波在自身旋转坐标内延迟接收。", "Jelly-like cross-section | A colored rear shoulder, a narrower illuminated leading face and asymmetric profiles give the wave volume. A nonuniform sinusoidal field travels along the actual perimeter and continuously modulates light, opacity and thickness; tangential shear tilts the normals. The main wave releases energy locally and the smaller wave receives it later in its own rotating frame."),
      text("光学与场景｜URP 2D 渲染在世界轮廓上投影曲面法向，以 Snell 折射求取屏幕采样偏移。前侧传递与后侧回弹方向相反，波经过文字、平台、角色与背景时造成局部空间扭曲。恢复余波使用历史世界姿态而非固定屏幕残影。", "Optics and scene | The URP 2D pass projects world-space contour normals and computes screen-sampling displacement using Snell refraction. The leading transmission and trailing return bend in opposite directions, distorting text, platforms, characters and scenery locally. Recovery follows recorded world poses instead of leaving a screen-space ghost."),
      text("时序与交接｜基础预备时间60ms、揭示340ms，三情绪速度不同；原有280ms慢动作窗口保留。背景提交后小波沿同一传播时钟继续离开完整视口，不重启缓动、不突然消失；快速连续切换各自保有原点与形态，减弱动效保留三种形状、完整波身与玻璃折射，只维持既有镜头反馈、慢动作及独立闪光/粒子的抑制。", "Timing and handoff | The base anticipation is 60 ms and reveal is 340 ms, with different emotional speed scales; the original 280 ms slow-motion window is retained. After background commit the auxiliary wave continues on the same clock until it clears the viewport, without restarting easing or disappearing abruptly. Rapid switches retain independent origins and shapes; reduced motion preserves all three shapes, full wave bodies and glass refraction, while retaining the existing suppression of camera feedback, slow motion and separate flashes/particles."),
      text("最后精修｜高兴由48°旋转增至60°；仅将其主波厚度乘0.90、小波乘0.93、基础间距参数乘0.95。方形和星形初生内缘做短暂局部圆角补偿，随传播恢复原始轮廓；保留成熟阶段的曲面、色彩、折射与全部传播参数。", "Final polish | Joy rotates 60 rather than 48 degrees; only its main thickness, auxiliary thickness and base separation parameter are scaled by 0.90, 0.93 and 0.95. Square and star receive a brief local inner-corner fillet at birth that fades to the original contours. The mature curvature, pigment, refraction and propagation parameters are preserved."),
      text("实现归属｜EmotionTransitionController 管理揭示与时序，EmotionWaveTuning 管理形态差异；EmotionRipplePropagation 由 Ring / Additive 共用，EmotionWaveOptics 管理真实世界坐标、连续承载、折射和退出恢复；局部余晖、释放聚集与镜头反馈作为独立辅助层。", "Implementation | EmotionTransitionController manages reveal and timing; EmotionWaveTuning owns shape differences. Ring and Additive share EmotionRipplePropagation. EmotionWaveOptics manages world coordinates, continuous carrier, refraction, exit and recovery; afterglow, release accents and camera feedback remain independent supporting layers.")
    ],
    checks: [
      {title: text("最终回归：3/3", "Final regression: 3/3"), detail: text("最后一次内缘精修后三项 PlayMode 测试均通过；减弱动效补充回归 PlayMode 5/5、EditMode 3/3 通过，固定姿态和相位的三种折射画面在两种模式下逐像素一致。", "After the final inner-corner polish, three PlayMode tests passed. The reduced-motion follow-up passed 5/5 PlayMode and 3/3 EditMode tests, including pixel-identical refraction for all three shapes at fixed poses and phases.")},
      {title: text("折射实测", "Refraction measurements"), detail: text("合成网格中主波峰值位移红/蓝/黄为41.6/33.7/40.6px，小波16.9/11.9/11.7px；同色背景主波40/40采样方向均可辨认。", "In a synthetic grid, main peak offsets are 41.6/33.7/40.6 px (red/blue/yellow); echo peaks are 16.9/11.9/11.7 px. The main body is visible along all 40 sampled directions on matching backgrounds.")},
      {title: text("视觉验收与冻结", "Visual review and freeze"), detail: text("开发者确认整体果冻效果完成度很高，保留恢复后的完整版本。Unity 工程 main 提交69feb90；冻结文档明确参数、职责、回归和后续修改边界。", "The developer accepted the high degree of completion of the jelly-like effect and retained the restored rich version. Unity main commit 69feb90 records the implementation and its freeze contract.")}
    ],
    limitations: [
      text("下方均为真实测试截图；阶段图按人为采样的归一化相位截图，不表示真实播放帧间隔。原始关卡美术仍在开发中。", "All images below are actual test captures. Stage views use deliberately sampled normalized phase, not real playback frame intervals. The level art is still under development."),
      text("合成网格位移不是所有关卡与设备的保证；本次为动效专项回归和视觉基线，不等于全量回归、性能或发行验收。", "Synthetic-grid displacement is not a guarantee across scenes and devices. This is a VFX-specific regression and visual baseline, not full regression, performance or release approval.")
    ],
    nextStep: text("冻结动效外观与传播契约，保留可独立调整的变量。除明确授权的局部修复外，不再整体重设计；下一阶段把开发重点转回关卡内容与玩法呈现。", "Freeze the appearance and propagation contract while keeping independent tuning variables. Avoid further broad redesign unless a specific correction is authorized; shift focus back to level content and gameplay presentation."),
    comparison: [
      image("emotion-wave-joy-05.webp","01 · 面具起笔","01 · Mask origin","相位5%：从角色内部出现。","Phase 5%: originates inside the character.",1440,810),
      image("emotion-wave-joy-15.webp","02 · 初生展开","02 · Birth and unfolding","相位15%：内缘圆滑过渡。","Phase 15%: softened interior corners.",1440,810),
      image("emotion-wave-joy-20.webp","03 · 曲面成形","03 · Curved body","相位20%：体积与星形逐渐清晰。","Phase 20%: the volume and star become distinct.",1440,810),
      image("emotion-wave-joy-35.webp","04 · 向外传播","04 · Outward propagation","相位35%：主次波与空间折射。","Phase 35%: main and secondary wave with refraction.",1440,810),
      image("emotion-wave-joy-75.webp","05 · 大尺度传播","05 · Large-scale propagation","相位75%：波跨越场景而非只围绕角色。","Phase 75%: the wave traverses the scene rather than encircling the character.",1440,810),
      image("emotion-wave-joy-95.webp","06 · 后段","06 · Late stage","相位95%：接近背景提交，后续继续离开视口。","Phase 95%: near background commit; the tail continues to clear the viewport.",1440,810)
    ],
    gallery: [
      image("emotion-wave-joy-50.webp","高兴 · 五角星","Joy · Star","实际关卡相位50%，回旋与局部曲面折射。","Official level at phase 50%: rotation and local curved refraction.",1440,810),
      image("emotion-wave-anger-50.webp","愤怒 · 圆形","Anger · Circle","实际关卡相位50%，连续扩展的冲击。","Official level at phase 50%: continuous circular impact.",1440,810),
      image("emotion-wave-calm-50.webp","平静 · 方形","Calm · Square","实际关卡相位50%，边与角的光学层次。","Official level at phase 50%: optical hierarchy across edges and corners.",1440,810),
      image("emotion-wave-joy-profile.webp","高兴 · 独立波身","Joy · Isolated crests","黑背景测试，区分主次波的几何与明暗。","Black-background test showing the main and secondary crest profiles.",768,768),
      image("emotion-wave-anger-profile.webp","愤怒 · 独立波身","Anger · Isolated crests","黑背景测试，连续宽度变化。","Black-background test, continuous width variation.",768,768),
      image("emotion-wave-calm-profile.webp","平静 · 独立波身","Calm · Isolated crests","黑背景测试，方形轮廓的非均匀亮面。","Black-background test, nonuniform illuminated square contour.",768,768),
      image("emotion-wave-grid-baseline.webp","折射测试 · 原始网格","Optical test · Baseline grid","用于测量偏移与恢复的实际测试纹理。","Actual test texture used to measure displacement and recovery.",960,540),
      image("emotion-wave-grid-joy.webp","折射测试 · 高兴","Optical test · Joy","真实渲染结果，网格变化展示曲面传递。","Actual render showing curved transmission in the grid.",960,540)
    ]
  },
  {
    id: "worldmap-v111-spatial-study110",
    date: "2026-12-02T14:31:26+08:00",
    title: text("三域空间关系与Unity现有版本对照", "Regional spatial study and Unity comparison"),
    summary: text("对照YellowStudy11全局无云渲染与Unity V066 Look06实际留档；基于LandmarkStudy02现有地形进行全局体量调整。", "Compare the YellowStudy11 cloud-free overview with the recorded Unity V066 Look06 view, then adjust the existing LandmarkStudy02 regional terrain."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("SpatialStudy110将黄域适度横向展开、后移并压低整体高程；收回红域东侧过宽体量，局部调整蓝域后海岸。保留现有地标和水系。", "SpatialStudy110 widens, moves back and lowers Yellow, compresses the oversized eastern Red flank, and locally adjusts the rear Blue coast while retaining landmarks and water.")
    ],
    checks: [
      {title: text("原工程保护", "Preservation"), detail: text("341个非目标网格与54个相机不变，检查的地形网格非流形边为0。六张实际无云渲染已检查。", "341 non-target meshes and 54 cameras are unchanged. Checked terrain meshes have zero non-manifold edges. Six cloud-free renders inspected.")}
    ],
    limitations: [
      text("Unity图是12月1日19:20的留档，未重新运行场景；两图渲染材质、云雾和营地内容不同。新候选版仍有蓝黄衔接及云下山脚缺失问题，不能作为最终美术验收或替换Unity资产。", "Unity is the December 1 19:20 recorded view, not a fresh runtime capture. Rendering, clouds and camp content differ. The candidate still lacks satisfactory Blue-Yellow continuity and concealed foothills, and does not replace Unity assets.")
    ],
    nextStep: text("先由用户判断Study11与Unity的构图，再确定三域宏观地形基准。", "Review Study11 and Unity composition before selecting the regional terrain baseline."),
    comparison: [
      image("spatialstudy110-comparison-study11.png","Blender · YellowStudy11","Blender · YellowStudy11","原始无云全局渲染。","Original cloud-free overview.",1280,720),
      image("spatialstudy110-comparison-unity-look06.png","Unity · V066 Look06","Unity · V066 Look06","12月1日实际运行留档。","December 1 runtime capture.",1280,720)
    ],
    gallery: [
      image("spatialstudy110-comparison-side-by-side.png","两版并排","Side by side","原图并排，未调整图像内容。","Original images placed side by side.",2560,770),
      image("spatialstudy110-after-overview-color.png","新全局候选","New overview","固定Blender相机。","Fixed Blender camera.",1280,720),
      image("spatialstudy110-after-all-top.png","全局俯视","Top","无云。","Cloud-free.",1280,720),
      image("spatialstudy110-after-all-profile.png","全局侧视","Profile","无云。","Cloud-free.",1280,720),
      image("spatialstudy110-after-blue.png","蓝域","Blue","实际渲染。","Actual render.",1280,720),
      image("spatialstudy110-after-yellow.png","黄域","Yellow","实际渲染。","Actual render.",1280,720),
      image("spatialstudy110-after-red.png","红域","Red","实际渲染。","Actual render.",1280,720)
    ]
  },
  {
    id: "worldmap-v110-landmark-study02",
    date: "2026-12-02T14:05:45+08:00",
    title: text("三域地标：灯塔、风车与残垣断桥", "Regional landmarks: lighthouse, windmills and ruined arches"),
    summary: text("基于Study25另开两版地标研究，不改变其候选地形。以母图中的建筑识别度、剪影与层次为目标。", "Two independent landmark variants based on the Study25 candidate terrain, targeting the reference's architectural identity, silhouette and hierarchy."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("LandmarkStudy01重建蓝域灯塔、四座黄域风车、红域主次城堡的残损塔楼。LandmarkStudy02降低红域主塔及后塔，沿原桥墩构建完整拱与断拱。", "LandmarkStudy01 rebuilds the lighthouse, four windmills and ruined castle towers. LandmarkStudy02 lowers two red towers and creates intact and broken arches on the existing piers.")
    ],
    checks: [
      {title: text("保留范围", "Preservation"), detail: text("Study02新增152个建筑构件，隐藏33个旧建筑构件，342个其他网格与54个相机保持不变。新构件分别闭合，原始地形及Unity模型未改动。", "Study02 adds 152 architectural parts, hides 33 old ones, and preserves 342 other meshes and 54 cameras. New parts are individually closed; original terrain and Unity assets are unchanged.")},
      {title: text("真实渲染与独立评审", "Renders and independent review"), detail: text("两版各五张无云渲染已检查。独立评审Study01指出黄域风车未充分建立天际线、浮石抢视觉，红域建筑未沿山脊展开，桥孔不足。Study02修正塔冠裁切并重建拱洞，仍待独立复评。", "Five cloud-free views per variant were inspected. Independent review of Study01 identified weak windmill skylines, dominant floating rocks, insufficient ridge architecture and bridge openings. Study02 corrects tower-top clipping and rebuilds arch openings; independent reassessment is pending.")}
    ],
    limitations: [
      text("本轮只改建筑，不声称已补齐云下地形。无云总览仍暴露出三域山脚、谷地与远景关系不足；红域原聚焦机位下前桥底部仍裁切，地标整体表现仍未达到母图。", "This is an architecture-only pass, not completion of hidden terrain. The cloud-free overview still exposes incomplete foothills, valleys and distant relationships. The red focus still crops the lower bridge, and landmark composition remains below the reference.")
    ],
    nextStep: text("先重构云下的真实地貌与山脊承托，再按母图修正风车天际线、红域沿山脊建筑群和多孔断桥。", "Reconstruct plausible hidden terrain and supporting ridges, then refine the windmill skyline, red ridge architecture and multi-arch ruins against the reference."),
    comparison: [
      image("yellowstudy25-after-overview-color.png","原地标","Original landmarks","Study25。","Study25.",1280,720),
      image("landmarkstudy01-after-overview-color.png","Landmark01","Landmark01","首次地标重建。","First landmark rebuild.",1280,720),
      image("landmarkstudy01-after-red.png","Landmark01红域","Landmark01 red","主塔裁切。","Tower-top clipping.",1280,720)
    ],
    gallery: [
      image("landmarkstudy02-after-overview-color.png","整体眺望","Overview","固定机位。","Fixed camera.",1280,720),
      image("landmarkstudy02-after-blue.png","蓝域","Blue","灯塔。","Lighthouse.",1280,720),
      image("landmarkstudy02-after-yellow.png","黄域","Yellow","风车群。","Windmills.",1280,720),
      image("landmarkstudy02-after-red.png","红域","Red","废墟与断拱。","Ruins and broken arch.",1280,720),
      image("landmarkstudy02-after-all-top.png","无云俯视","Cloud-free plan","地形未改。","Terrain unchanged.",1280,720),
      image("landmarkstudy01-after-blue.png","Landmark01蓝域","Landmark01 blue","实际渲染。","Actual render.",1280,720),
      image("landmarkstudy01-after-yellow.png","Landmark01黄域","Landmark01 yellow","实际渲染。","Actual render.",1280,720),
      image("landmarkstudy01-after-all-top.png","Landmark01俯视","Landmark01 plan","实际渲染。","Actual render.",1280,720)
    ]
  },
  {
    id: "yellowstudy25-asymmetric-relief",
    date: "2026-12-02T13:46:20+08:00",
    title: text("黄域：左侧收腰，右侧展开下降", "Yellow: recessed west and descending eastern flank"),
    summary: text("从Study11原始工程独立制作非对称轮廓：左侧前后双崖错位，中段内收；右侧不随左侧收缩，保留原有下降山势。", "Branch directly from Study11 to establish an asymmetric outline: staggered western cliffs and a recessed waist, with the descending eastern flank retained rather than contracted."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("Study24仅收缩左侧，右侧顶点坐标保持原样。Study25进一步适度展开右中部原有凹口，保留右侧高程。", "Study24 contracts only the west, retaining eastern vertex positions. Study25 moderately expands the original eastern recess while preserving its elevations."),
      text("保留Study11三个原始闭合实体和切面结构，不做重网格化。", "Retain Study11's three original closed meshes and facets without remeshing.")
    ],
    checks: [
      {title: text("非对称轮廓", "Asymmetric outline"), detail: text("Study25前、中、后代表性深度宽度为1240、1010、1940场景单位。右中部边缘由Study23的130恢复至470，左侧边缘为-540。", "Study25 sampled front, middle and rear widths are 1240, 1010 and 1940 scene units. The middle eastern edge moves from 130 in Study23 to 470, with the western edge at -540.")},
      {title: text("遮挡与保护", "Occlusion and preservation"), detail: text("固定相机黄域地形射线采样中，Study24及25后部西侧陡崖命中点均为1016（Study11为244）。318个非黄域网格及54个相机不变；各地形实体非流形边为0。", "Fixed-camera Yellow-only ray sampling yields 1016 visible steep rear-west face hits for both variants, versus 244 in Study11. All 318 non-Yellow meshes and 54 cameras remain unchanged; each terrain mesh has zero non-manifold edges.")}
    ],
    limitations: [
      text("右后缘仍有原始局部裂口，前部拼接感和右侧台地层次尚未最终验收。未替换Unity模型。", "The original local rear-east cleft remains; foreground seams and eastern terrace hierarchy still require art review. Unity models remain unchanged.")
    ],
    nextStep: text("继续以Study11切面和非对称地形关系为基准，审查右侧连续下降与前后崖遮挡。", "Continue reviewing the descending eastern flank and front/rear overlap against Study11's facets and asymmetric geometry."),
    comparison: [
      image("yellowstudy23-after-yellow-top.png","Study23俯视","Study23 top","左右同步收缩。","Bilateral contraction.",1280,720),
      image("yellowstudy24-after-yellow-top.png","Study24俯视","Study24 top","仅左侧收腰。","Western contraction only.",1280,720)
    ],
    gallery: [
      image("yellowstudy25-after-overview-color.png","整体眺望","Overview","固定机位。","Fixed camera.",1280,720),
      image("yellowstudy25-after-yellow.png","黄域聚焦","Yellow focus","实际渲染。","Actual render.",1280,720),
      image("yellowstudy25-after-yellow-top.png","俯视","Top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy25-after-yellow-side.png","侧视","Side","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy24-after-overview-color.png","Study24眺望","Study24 overview","固定机位。","Fixed camera.",1280,720),
      image("yellowstudy24-after-yellow.png","Study24聚焦","Study24 focus","实际渲染。","Actual render.",1280,720),
      image("yellowstudy24-after-yellow-side.png","Study24侧视","Study24 side","实际灰模。","Actual clay render.",1280,720)
    ]
  },
  {
    id: "yellowstudy23-depth-overlap",
    date: "2026-12-02T13:29:15+08:00",
    title: text("黄域：回到Study11，校准前后山体遮挡", "Yellow: return to Study11 and calibrate depth overlap"),
    summary: text("直接从Study11原始工程出发，保留原有切面与山势，以前宽、中窄、后宽的三段平面关系控制前崖遮挡。", "Restart directly from the original Study11, preserving its facets and relief while calibrating the broad front, narrow waist and broad rear to control occlusion."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("不重网格化，保留Study11三个原始闭合地形实体；按纵深调整横向宽度，前部缩至适当体量，腰部进一步内收，后部保留原有山势。", "Retain all three original closed terrain meshes without remeshing. Adjust width by depth: a smaller but substantial front, narrower waist and original rear relief."),
      text("前部略降，受影响风车重新贴合；以原固定眺望相机进行遮挡采样。", "Lower the front slightly, reseat affected windmills, and sample terrain occlusion using the original fixed overlook camera.")
    ],
    checks: [
      {title: text("平面宽度", "Plan widths"), detail: text("在前、中、后三个代表性深度，采样宽度分别为1070、660、1940场景单位；原值为1630、1290、1970。", "At representative front, middle and rear depths, sampled widths are 1070, 660 and 1940 scene units, compared with 1630, 1290 and 1970 originally.")},
      {title: text("眺望遮挡", "Overlook occlusion"), detail: text("仅针对黄域地形的固定相机320×180射线采样中，后部西侧可见陡崖命中点由244增至987；该测量不包含其他区域与云雾。", "In a fixed-camera 320×180 ray sample of Yellow terrain alone, visible steep western rear-face hits increase from 244 to 987; other regions and clouds are excluded.")},
      {title: text("结构保护", "Preservation"), detail: text("三个地形网格分别闭合，非流形边为0；318个非黄域网格和54个相机保持不变。完成四张实际渲染。", "All three terrain meshes remain individually closed with zero non-manifold edges; 318 non-Yellow meshes and 54 cameras remain unchanged. Four actual renders completed.")}
    ],
    limitations: [
      text("前后崖遮挡关系得到改善，但腰部可能收缩过度，后部局部轮廓和前崖拼接感仍需视觉评审。保持Study11原来的三实体结构，本轮不声称已融合。未替换Unity模型。", "Depth overlap improves, but the waist may be too narrow, and the rear silhouette and foreground seams require art review. Study11's three-part structure is retained without claiming a union. Unity models are unchanged.")
    ],
    nextStep: text("以Study11为基准审查新旧眺望和俯视图，在保留后崖露出量的前提下调整前部体量。", "Review the old and new overlook and top views against Study11, adjusting the foreground mass without hiding the rear escarpment."),
    comparison: [
      image("yellowstudy11-after-overview-color.png","Study11眺望","Study11 overview","原始基准。","Original baseline.",1280,720),
      image("yellowstudy11-after-yellow-top.png","Study11俯视","Study11 top","原始平面关系。","Original plan relationship.",1280,720)
    ],
    gallery: [
      image("yellowstudy23-after-overview-color.png","整体眺望","Overview","固定机位。","Fixed camera.",1280,720),
      image("yellowstudy23-after-yellow.png","黄域聚焦","Yellow focus","实际渲染。","Actual render.",1280,720),
      image("yellowstudy23-after-yellow-top.png","俯视","Top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy23-after-yellow-side.png","侧视","Side","实际灰模。","Actual clay render.",1280,720)
    ]
  },
  {
    id: "yellowstudy22-west-double-cliffs",
    date: "2026-12-02T12:45:44+08:00",
    title: text("黄域：左侧前后双崖与收腰", "Yellow: staggered western cliffs and recessed waist"),
    summary: text("根据母图重新组织黄域左侧前低后高的两块崖体，收缩中部连接处的完整三维体积，并在固定眺望视角拉开前后层次。", "Reorganize the western low front and high rear escarpments against the mother reference, recessing the full connecting volume and increasing separation in the fixed overview."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("Study20对左侧实体轮廓做连续空间变形，Study21降低前崖并局部调整后崖露出，Study22进一步增加前后崖的投影错位。", "Study20 reshapes the western volume; Study21 lowers the near bench and exposes more of the rear scarp; Study22 increases their projected lateral offset."),
      text("保持中右部及浮空城不变，重新贴合受影响的风车。", "Retain the central-eastern terrain and floating city, and reseat affected windmills.")
    ],
    checks: [
      {title: text("结构保护", "Preservation"), detail: text("三版均保留318个非黄域网格及54个相机，地形为1301顶点、2539面，单一闭合连通体。Study21及22渲染资产检查通过；未制作UV。", "All three preserve 318 non-Yellow meshes and 54 cameras. Each terrain has 1301 vertices and 2539 faces in one closed component. Studies 21 and 22 pass render-asset QA; UVs remain unauthored.")},
      {title: text("多视图", "Multiple views"), detail: text("三版各完成并检查四张1280×720无云实际渲染。", "Four 1280×720 cloud-free renders per variant were produced and inspected.")}
    ],
    limitations: [
      text("Study22眺望图的前后崖分离明显改善，前崖宽度有所损失，后崖的顶部仍偏山包，左侧岩壁及中右部台地还需进一步修整。未达到最终美术验收，未替换Unity资产。", "Study22 improves the separation of front and rear cliffs in the overlook, but loses some foreground width and retains a rounded rear summit. Western cliff faces and central-eastern terraces still need work. Art approval remains pending; Unity assets are unchanged.")
    ],
    nextStep: text("保留左侧前低后高的双崖及内收轮廓，复核前崖宽度、后崖平缓顶部与崖面连续性。", "Preserve the recessed outline and low-front/high-rear structure while reviewing the near bench width, broad rear top and cliff continuity."),
    comparison: [
      image("yellowstudy19-after-overview-color.png","Study19眺望","Study19 overview","修改前。","Before the western reshaping.",1280,720),
      image("yellowstudy20-after-overview-color.png","Study20眺望","Study20 overview","首次收腰。","Initial waist contraction.",1280,720),
      image("yellowstudy21-after-overview-color.png","Study21眺望","Study21 overview","前后崖分离。","Separated front and rear cliffs.",1280,720)
    ],
    gallery: [
      image("yellowstudy22-after-overview-color.png","整体眺望","Overview","固定机位。","Fixed camera.",1280,720),
      image("yellowstudy22-after-yellow.png","黄域聚焦","Yellow focus","实际渲染。","Actual render.",1280,720),
      image("yellowstudy22-after-yellow-top.png","俯视","Top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy22-after-yellow-side.png","侧视","Side","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy20-after-yellow.png","Study20聚焦","Study20 focus","实际渲染。","Actual render.",1280,720),
      image("yellowstudy20-after-yellow-top.png","Study20俯视","Study20 top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy20-after-yellow-side.png","Study20侧视","Study20 side","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy21-after-yellow.png","Study21聚焦","Study21 focus","实际渲染。","Actual render.",1280,720),
      image("yellowstudy21-after-yellow-top.png","Study21俯视","Study21 top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy21-after-yellow-side.png","Study21侧视","Study21 side","实际灰模。","Actual clay render.",1280,720)
    ]
  },
  {
    id: "yellowstudy19-regional-relief",
    date: "2026-12-02T11:53:21+08:00",
    title: text("黄域：横向高原与宏观地势对照", "Yellow: transverse highlands and regional relief studies"),
    summary: text("从Study16（源自Study11）分出三个地形变形方案，尝试左高右低、舒展的中部地表与保留后部高地。", "Three deformation variants branch from Study16, derived from Study11, to explore higher western land, a broad middle, lower eastern shoulders and retained rear hills."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("Study17尝试横向分级台地，前部抬升过强，产生尖锐切面；Study18改用连续采样场，减轻过度变形。", "Study17 explores transverse terraces but lifts the front excessively and produces sharp distortions; Study18 uses a continuous sampled field to reduce distortion."),
      text("Study19重新从Study16出发，以平滑空间位移场抬高中西部并保持后部山脊，避免逐点射线变形。", "Study19 restarts from Study16, using smooth spatial displacement to lift the western and central terrain while retaining rear ridges.")
    ],
    checks: [
      {title: text("结构保护", "Preservation"), detail: text("三轮均保持平面范围、318个非黄域网格与54个相机；各地形1301顶点、2539面、零非流形边。Study19渲染资产检查通过，未制作UV。", "All three retain plan bounds, 318 non-Yellow meshes and 54 cameras; each terrain has 1301 vertices, 2539 faces and zero non-manifold edges. Study19 passes render-asset QA; UVs remain unauthored.")},
      {title: text("真实多视图", "Actual views"), detail: text("三轮各完成四张1280×720无云渲染，均已实际检查。", "Four 1280×720 cloud-free renders per variant were produced and inspected.")}
    ],
    limitations: [
      text("Study17及18的前部崖壁过高、局部切面失衡。Study19后部轮廓更完整，但中部仍有整体坡势，右侧尚未形成宽窄不一的连续台地；与母图仍有明显差距。未替换Unity资产。", "Studies 17 and 18 have excessive foreground cliff heights and distorted facets. Study19 retains the rear silhouette better, but the middle remains sloped and eastern terraces are insufficiently distinct. The reference remains unmet; Unity assets are unchanged.")
    ],
    nextStep: text("重新组织中、右部的台地分界与高程，而非继续仅抬升整片山体；以眺望画面验收地表可见面积与纵深。", "Reorganize the central and eastern terraces and their elevations, rather than further lifting the entire mass; verify visible terrain and depth from the overlook."),
    comparison: [
      image("yellowstudy16-after-yellow.png","Study16","Study16","共同基底。","Common baseline.",1280,720),
      image("yellowstudy17-after-yellow.png","Study17","Study17","前部抬升过强。","Excessive foreground lift.",1280,720),
      image("yellowstudy18-after-yellow.png","Study18","Study18","连续采样变形。","Continuous sampled deformation.",1280,720)
    ],
    gallery: [
      image("yellowstudy19-after-yellow.png","黄域聚焦","Yellow focus","Study19实际渲染。","Actual Study19 render.",1280,720),
      image("yellowstudy19-after-overview-color.png","整体眺望","Overview","固定机位。","Fixed camera.",1280,720),
      image("yellowstudy19-after-yellow-top.png","俯视","Top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy19-after-yellow-side.png","侧视","Side","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy17-after-overview-color.png","Study17眺望","Study17 overview","固定机位。","Fixed camera.",1280,720),
      image("yellowstudy17-after-yellow-top.png","Study17俯视","Study17 top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy17-after-yellow-side.png","Study17侧视","Study17 side","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy18-after-overview-color.png","Study18眺望","Study18 overview","固定机位。","Fixed camera.",1280,720),
      image("yellowstudy18-after-yellow-top.png","Study18俯视","Study18 top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy18-after-yellow-side.png","Study18侧视","Study18 side","实际灰模。","Actual clay render.",1280,720)
    ]
  },
  {
    id: "yellowstudy16-integrated-hill-country",
    date: "2026-12-02T11:35:56+08:00",
    title: text("黄域：回到Study11的山体，修整前部山肩", "Yellow: return to Study11 and refine the foreground shoulders"),
    summary: text("保留Study11的不规则山势及原有尺度，停止整体台座式重建。通过体积融合与局部鞍部修形改善前部地貌衔接。", "Preserve Study11's irregular hill country and scale rather than rebuilding a pedestal. Fuse the volumes and locally refine the saddles."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("Study15从Study11原件开始，延伸中部岩肩的根部，融合三个可见地形实体，进行有限的体素重网格与切面简化。", "Study15 starts from Study11, extends the central shoulder root, fuses three visible terrain solids, and applies limited voxel remeshing and facet reduction."),
      text("Study16局部修整前部两处鞍部和东侧坡肩，并从Study11转移材质，减少坡面不必要的灰色斑块。", "Study16 locally refines two foreground saddles and the eastern shoulder, transferring Study11 materials to reduce unwanted slate patches.")
    ],
    checks: [
      {title: text("网格与保护范围", "Mesh and preservation"), detail: text("两轮均保留318个非黄域网格和54个相机；地形为1301顶点、2539面、单一连通分量，非流形边为0。Study16保持Study15包围盒。", "Both rounds preserve 318 non-Yellow meshes and 54 cameras. Terrain has 1301 vertices, 2539 faces, one connected component, and zero non-manifold edges. Study16 retains Study15's bounds.")},
      {title: text("实际渲染", "Actual renders"), detail: text("两轮各完成并检查四张1280×720无云渲染。Study16的渲染资产检查通过，UV尚未展开，地形保留原有世界高度。", "Four 1280×720 cloud-free views were rendered and inspected for each iteration. Study16 passed render-asset QA; UVs are not yet authored and the original world elevation is retained.")}
    ],
    limitations: [
      text("前部岩肩仍显块状，局部崖壁和东侧地表材质过渡尚不自然；后部丘陵层次仍需审查。未通过最终美术验收，未替换Unity资产。", "Foreground shoulders remain blocky, cliff and eastern material transitions need further work, and rear relief requires review. Final art approval and Unity integration remain pending.")
    ],
    nextStep: text("继续保留Study11的尺度与山势，针对前部连续崖面和右侧下降坡肩逐处修整。", "Retain Study11's scale and relief while refining the continuous foreground cliffs and descending eastern shoulder."),
    comparison: [
      image("yellowstudy11-after-yellow.png","Study11","Study11","原始山势参照。","Original hill-country baseline.",1280,720),
      image("yellowstudy15-after-yellow.png","Study15","Study15","地形融合初版。","Initial terrain fusion.",1280,720)
    ],
    gallery: [
      image("yellowstudy16-after-yellow.png","黄域聚焦","Yellow focus","实际无云渲染。","Actual cloud-free render.",1280,720),
      image("yellowstudy16-after-overview-color.png","整体眺望","Overview","原固定机位。","Original fixed camera.",1280,720),
      image("yellowstudy16-after-yellow-top.png","俯视","Top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy16-after-yellow-side.png","侧视","Side","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy15-after-overview-color.png","Study15眺望","Study15 overview","融合后的全局构图。","Overall composition after fusion.",1280,720),
      image("yellowstudy15-after-yellow-top.png","Study15俯视","Study15 top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy15-after-yellow-side.png","Study15侧视","Study15 side","实际灰模。","Actual clay render.",1280,720)
    ]
  },
  {
    id: "yellowstudy13-continuous-terraced-highland",
    date: "2026-12-02T00:12:00+08:00",
    title: text("黄域：连续高原与分级纵向崖壁", "Yellow: continuous highland and terraced vertical scarps"),
    summary: text("重新对照母图与蓝金崖壁参考，放弃独立岩肩拼接，以单一连续地形组织大尺度丘陵和前部错落台地。", "Revisit the mother composition and blue-gold cliff reference, replacing separate rock shoulders with one continuous highland and staggered foreground terraces."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("Study12重建连续高原和纵向崖壁，Study13进一步加入宽窄不一的次级台地、错位岩壁与更明显的丘陵高差。", "Study12 rebuilds the continuous highland and vertical scarps; Study13 adds unequal subordinate terraces, offset cliff faces and stronger hill relief."),
      text("保持原聚焦与眺望机位、蓝红域和浮空城位置，四座风车重新落位。旧地形保留为隐藏对象。", "Preserve authored cameras, Blue and Red regions and floating city placement; reseat four windmills. Retain prior terrain as hidden objects.")
    ],
    checks: [
      {title: text("连续地形", "Continuous terrain"), detail: text("Study13地形391顶点、492面，单一连通分量，非流形边为0；318个非黄域网格与54个相机配置保持不变。", "Study13 terrain has 391 vertices, 492 faces, one connected component and zero non-manifold edges. 318 non-Yellow meshes and 54 camera configurations are unchanged.")},
      {title: text("实际渲染", "Actual renders"), detail: text("两轮各完成四张1280×720无云渲染，平面范围相较Study11略微收缩。", "Four 1280×720 cloud-free renders per study, with slightly reduced plan bounds relative to Study11.")}
    ],
    limitations: [
      text("次级台地边缘仍有规律重复感，丘陵仍需打破整齐坡势，崖壁内部纵向裂隙及大小尺度分布尚需细化；浮空岩与高地间隙需复核。未导入Unity。", "Secondary terraces still look repetitive; hill silhouettes and longitudinal cliff fractures require refinement. Recheck floating-rock clearance. Not imported into Unity.")
    ],
    nextStep: text("继续按母图审查前部大台地的尺度差异与不规则岩柱，避免环状台座观感。", "Refine the size hierarchy of foreground terraces and irregular cliff pillars against the mother reference, avoiding a ring-like pedestal."),
    comparison: [
      image("yellowstudy11-after-yellow.png","Study11","Study11","旧岩体拼接方案。","Previous assembled rock masses.",1280,720),
      image("yellowstudy12-after-yellow.png","Study12","Study12","连续高原初版。","Initial continuous highland.",1280,720)
    ],
    gallery: [
      image("yellowstudy13-after-yellow.png","黄域聚焦","Yellow focus","实际无云渲染。","Actual cloud-free render.",1280,720),
      image("yellowstudy13-after-overview-color.png","整体眺望","Overview","原固定机位。","Original fixed camera.",1280,720),
      image("yellowstudy13-after-yellow-top.png","俯视","Top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy13-after-yellow-side.png","侧视","Side","实际灰模。","Actual clay render.",1280,720)
    ]
  },


  {
    id: "yellowstudy11-foreground-masses",
    date: "2026-12-01T20:48:41+08:00",
    title: text("黄域：前部大块岩崖", "Yellow: major foreground escarpments"),
    summary: text("回看母图裸露的前部崖面，在Study09紧凑轮廓内补足大尺度岩体。", "Review the exposed foreground scarps in the mother reference and restore large rock masses within Study09's compact footprint."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("Study10补充三处前部岩肩，轮廓过于规则；Study11重新组织西侧宽崖、中部前伸岩肩和东侧较低岩体，增加不等高的硬质斜切面。", "Study10 adds three foreground shoulders but is too regular. Study11 reorganizes the broad western headland, central forward shoulder and lower eastern rock with unequal hard planar cuts."),
      text("不扩大黄域平面范围，不改后部浮空城、其他区域或相机。", "Retain the Yellow footprint, rear floating city, other regions and camera configurations.")
    ],
    checks: [
      {title: text("几何及相机保护", "Geometry and camera preservation"),detail: text("318个非黄域网格及54个原相机配置保持不变；Study11的西侧和东侧新增岩体融合成功，中段岩肩保留为独立闭合网格。所有可见地形网格分别通过连通性和非流形边检查。", "318 non-Yellow meshes and 54 camera configurations remain unchanged. The western and eastern additions are integrated; the central shoulder remains a separate closed mesh. Each visible terrain mesh passes connectivity and non-manifold edge checks.")},
      {title: text("实际渲染", "Actual renders"),detail: text("两轮各完成四张无云渲染；地形平面包围盒基本不变。", "Four cloud-free views per iteration, with effectively unchanged horizontal bounds.")}
    ],
    limitations: [
      text("前部仍有较规则的大块平台，岩体与旧山坡的局部交界需要继续处理；中部融合未通过单一连通分量检查。仅为Blender候选资产，未导入Unity。", "Some foreground platforms remain regular, with transitions into the original hills still requiring refinement. The central union fails the single-component check. Blender candidate only, not imported into Unity.")
    ],
    nextStep: text("对照母图继续审查大崖体的前后错落、坡顶起伏与实际聚焦构图。", "Review staggered cliff masses, upper relief and authored focus framing against the mother reference."),
    comparison: [
      image("yellowstudy09-after-yellow.png","Study09","Study09","前部大块不足。","Insufficient large foreground masses.",1280,720),
      image("yellowstudy10-after-yellow.png","Study10","Study10","首次补充大岩肩。","Initial foreground shoulder study.",1280,720)
    ],
    gallery: [
      image("yellowstudy11-after-yellow.png","黄域聚焦","Yellow focus","实际无云渲染。","Actual cloud-free render.",1280,720),
      image("yellowstudy11-after-overview-color.png","整体眺望","Overview","其他区域保持不变。","Other regions unchanged.",1280,720),
      image("yellowstudy11-after-yellow-top.png","俯视","Top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy11-after-yellow-side.png","侧视","Side","实际灰模。","Actual clay render.",1280,720)
    ]
  },
  {
    id: "yellowstudy09-hill-relief",
    date: "2026-12-01T20:40:13+08:00",
    title: text("黄域：丘陵起伏与山肩质感", "Yellow: hill relief and sculpted shoulders"),
    summary: text("保持Study08的紧凑平面范围，在真实地表上组织大小不一的丘陵与鞍部。", "Retain Study08's compact footprint while developing unequal hills and saddles in the terrain itself."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("局部细分上部过长的网格边，构造8处丘陵控制区和3处浅鞍部，缓和内部过深沟槽；保持硬质平面，不使用平滑曲面。", "Locally subdivide long upper-surface edges, introduce eight hill controls and three shallow saddles, and soften overly deep interior slots while preserving hard planar faces."),
      text("四座风车重新贴合地表，浮空城和次级浮空岩体保留原平面位置并按地面高度调整。", "Reseat four windmills and adjust the floating city and smaller sky rocks vertically while retaining their horizontal locations.")
    ],
    checks: [
      {title: text("几何保护", "Geometry preservation"), detail: text("地形平面包围盒不变；318个非黄域网格和54个原相机配置不变。主地形1027顶点、2050面，前段补坡61顶点、118面，均为闭合连通网格且无非流形边。", "The horizontal terrain bounds, 318 non-Yellow meshes and 54 original camera configurations remain unchanged. The main terrain has 1,027 vertices and 2,050 faces, with a separate 61-vertex, 118-face saddle; both are connected closed meshes without non-manifold edges.")},
      {title: text("实际渲染", "Actual rendering"), detail: text("完成四张1280×720无云渲染，对照固定总览及手动聚焦机位。", "Four actual 1280×720 cloud-free renders from the fixed overview, authored focus and orthographic review cameras.")}
    ],
    limitations: [
      text("中右侧仍有较长的陡切面，浮空城上方留白较少；尚未达到母图最终验收，未导入Unity。", "A long steep central-eastern facet remains, and negative space above the floating city is limited. Final mother-reference approval and Unity import remain pending.")
    ],
    nextStep: text("以真实机位核对大、中尺度丘陵与岩壁切削的关系。", "Review broad and medium-scale relief against cut rock faces from the authored camera."),
    comparison: [
      image("yellowstudy08-after-yellow.png","Study08聚焦","Study08 focus","修改前。","Before.",1280,720)
    ],
    gallery: [
      image("yellowstudy09-after-yellow.png","黄域聚焦","Yellow focus","实际无云渲染。","Actual cloud-free render.",1280,720),
      image("yellowstudy09-after-overview-color.png","整体眺望","Overview","其他区域保持不变。","Other regions unchanged.",1280,720),
      image("yellowstudy09-after-yellow-top.png","俯视","Top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy09-after-yellow-side.png","侧视","Side","实际灰模。","Actual clay render.",1280,720)
    ]
  },
  {
    id: "yellowstudy08-compact-framing",
    date: "2026-12-01T20:35:00+08:00",
    title: text("黄域：体量收束与聚焦构图", "Yellow: compact massing and focus composition"),
    summary: text("以Study06为基线，在原固定眺望和手动聚焦机位下缩减过大体量，调整右侧下降坡肩。", "Reduce the oversized Study06 terrain and reshape descending eastern shoulders using the original overview and authored focus cameras."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("Study07收缩平面范围，并在右侧长边增加实际网格切分以重塑不等高坡肩；Study08进一步收回前端低岩体，调整右侧后高、中收、前降的走势。", "Study07 reduces the footprint and subdivides long eastern edges to reshape unequal shoulders. Study08 retracts the low foreground spur and adjusts the rear-high, middle-narrow, front-low eastern profile."),
      text("四座风车按实际地表重新落位，浮空城与两块次级浮空岩体保持独立，并按新地表高度调整。", "Reseat four windmills on the terrain and maintain the floating city and two smaller sky rocks at adjusted elevations.")
    ],
    checks: [
      {title: text("主体尺度", "Terrain dimensions"), detail: text("相较Study06，地形包围盒宽度约2770降至2058、纵深约2425降至1634单位，分别收缩约26%和33%。", "Relative to Study06, bounding-box width decreases from about 2770 to 2058 units and depth from 2425 to 1634 units, about 26% and 33% respectively.")},
      {title: text("固定机位与几何检查", "Fixed cameras and geometry checks"), detail: text("318个非黄域网格及54个原相机配置不变；主体与独立前段补坡均为连通闭合网格、无非流形边。两版各完成四张1280×720无云渲染，Study08聚焦画面内地形完整。", "318 non-Yellow meshes and 54 original camera configurations remain unchanged. Both main terrain and the separate front saddle are connected closed meshes without non-manifold edges. Four 1280×720 cloud-free renders completed for each version; Study08 fits within the focus frame.")}
    ],
    limitations: [
      text("右侧中部长切面仍偏生硬；未达到最终母图美术验收。尚未导入Unity，未验证节点、碰撞及实际云层构图。", "The long central eastern facet remains stiff. Final art approval, Unity import, node and collision checks, and runtime cloud composition remain pending.")
    ],
    nextStep: text("依据固定总览与聚焦画面继续审查实际坡肩及留白。", "Review the actual shoulders and negative space using both fixed views."),
    comparison: [
      image("yellowstudy06-after-yellow.png","Study06聚焦","Study06 focus","修改前，体量过大。","Oversized previous terrain.",1280,720),
      image("yellowstudy07-after-yellow.png","Study07聚焦","Study07 focus","首次收缩，前端仍裁切。","First reduction, foreground still clipped.",1280,720)
    ],
    gallery: [
      image("yellowstudy08-after-yellow.png","Study08聚焦","Study08 focus","固定手动机位的实际无云渲染。","Actual cloud-free render from the authored camera.",1280,720),
      image("yellowstudy08-after-overview-color.png","整体眺望","Overview","非黄域保持不变。","Other regions unchanged.",1280,720),
      image("yellowstudy08-after-yellow-top.png","俯视","Top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy08-after-yellow-side.png","侧视","Side","实际灰模。","Actual clay render.",1280,720)
    ]
  },
  {
    id: "yellowstudy06-broad-rear-highland",
    date: "2026-12-01T20:11:38+08:00",
    title: text("黄域：宽阔后部高地与斜向山肩", "Yellow: broad rear highland and inclined shoulders"),
    summary: text("对照原始母图，修正Study04后部过于集中的尖峰，保留连续爬升。", "Compare with the original mother reference and replace Study04's concentrated rear summit with a broader ascending highland."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("Study05在原地形上横向展开后部山体，Study06增加两处不等高丘陵及中间鞍部，降低并倾斜右侧山肩。保留前中段几何与左侧主崖。", "Study05 widens the original rear terrain. Study06 adds unequal hills and a saddle, lowering and inclining the eastern shoulder while retaining the front and middle geometry and western escarpment."),
      text("浮空城和两块次级岩体重新按实际地面高度定位，主城目标垂直间距120单位。", "Reseat the floating city and two smaller rocks relative to sampled terrain, with a target clearance of 120 units for the main city.")
    ],
    checks: [
      {title: text("地形剖面", "Terrain profiles"), detail: text("纵深3600处，高于200单位的采样宽度由Study04的1050增至Study06的2050；后段最高采样高度持续抬升。", "At depth 3600, the sampled width above elevation 200 increases from 1050 in Study04 to 2050 in Study06; rear profile maxima continue rising.")},
      {title: text("几何保护与渲染", "Geometry protection and renders"), detail: text("Study06主体605顶点、1074面，单一连通分量且无非流形边；360个前段顶点、318个非黄域网格和54个原相机配置保持不变。两版各完成四张无云渲染。", "Study06 retains 605 vertices and 1074 faces with one connected component and no non-manifold edges. 360 front vertices, 318 non-Yellow meshes and 54 original camera configurations remain unchanged. Four cloud-free renders per version completed.")}
    ],
    limitations: [
      text("后方已展开，但左后崖仍有较大平直切面，前方旧崖面未调整；未达到最终美术验收。尚未导入Unity或完成碰撞及节点验证。", "The rear highland is wider, but its western rear scarp remains overly planar and the existing foreground cliffs are unchanged. Final art approval, Unity import, collision and node validation remain pending.")
    ],
    nextStep: text("优先用实际玩家视角审查宽阔丘陵与左崖的过渡。", "Review the broad hills and western scarp transition from actual player viewpoints."),
    comparison: [
      image("worldmap-mother-original-reference.png","母图","Mother reference","原始构图。","Original composition.",1536,1024),
      image("yellowstudy04-after-overview-color.png","Study04","Study04","修改前的后部尖峰。","Earlier concentrated rear summit.",1280,720),
      image("yellowstudy05-after-overview-color.png","Study05","Study05","横向展开试验。","Lateral expansion study.",1280,720)
    ],
    gallery: [
      image("yellowstudy06-after-overview-color.png","整体眺望","Overview","实际无云渲染。","Actual cloud-free render.",1280,720),
      image("yellowstudy06-after-yellow.png","黄域","Yellow","原手动机位。","Original authored camera.",1280,720),
      image("yellowstudy06-after-yellow-top.png","俯视","Top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy06-after-yellow-side.png","侧视","Side","实际灰模。","Actual clay render.",1280,720)
    ]
  },
  {
    id: "yellowstudy04-rear-ascent",
    date: "2026-12-01T20:02:17+08:00",
    title: text("黄域：后部持续爬升", "Yellow: sustained rear ascent"),
    summary: text("以Study03为基础，保持前中段并抬高后部丘陵，优先实际玩家视角。", "Preserve Study03's front and middle terrain while raising the rear hills, prioritizing actual player viewpoints."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("后部地形随纵深持续上升，保留原有丘陵起伏；浮空城前移110单位并重新定位高度。", "Raise the rear terrain with depth while retaining hill relief; move the floating city forward 110 units and reseat its elevation.")
    ],
    checks: [
      {title: text("几何保护", "Geometry preservation"), detail: text("360个前段顶点未变，318个非黄域网格及54个原相机配置未变；主山体仍为闭合连通网格。", "360 front vertices, 318 non-Yellow meshes and 54 original camera configurations are unchanged; the main terrain remains a connected closed mesh.")},
      {title: text("剖面与渲染", "Profile and rendering"), detail: text("中心剖面纵深3200、3400、3600、3800处高度由156、136、159、51升至227、290、395、490，完成四个无云视角渲染。", "At depths 3200, 3400, 3600 and 3800, central profile elevations rise from 156, 136, 159 and 51 to 227, 290, 395 and 490. Four cloud-free views rendered.")}
    ],
    limitations: [
      text("最高后脊略抢浮空城轮廓；前段独立补坡保留。尚未导入Unity或验证运行时节点。", "The highest rear ridge somewhat competes with the floating city's silhouette; the separate front saddle remains. Unity import and runtime node checks are pending.")
    ],
    nextStep: text("按实际眺望与黄域机位核对后脊和浮空城关系。", "Review the rear ridge and floating city relationship from the actual overview and Yellow camera."),
    comparison: [
      image("yellowstudy03-after-yellow.png","修改前","Before","Study03原黄域机位。","Study03 authored Yellow camera.",1280,720)
    ],
    gallery: [
      image("yellowstudy04-after-yellow.png","黄域","Yellow","Study04实际无云渲染。","Actual cloud-free Study04 render.",1280,720),
      image("yellowstudy04-after-overview-color.png","整体眺望","Overview","其他区域保持原样。","Other regions unchanged.",1280,720),
      image("yellowstudy04-after-yellow-top.png","俯视","Top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy04-after-yellow-side.png","侧视","Side","实际灰模。","Actual clay render.",1280,720)
    ]
  },
  {
    id: "yellowstudy03-isolated-terrain",
    date: "2026-12-01T19:51:45+08:00",
    title: text("黄域独立地貌优化", "Independent Yellow terrain study"),
    summary: text("以现有Unity对应的v066源模型为基线，单独试验黄域连续坡势和浮空城。", "Study Yellow's continuous ascent and floating city independently, using the existing Unity terrain's v066 source as the baseline."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("Study01重建连续坡面，但过度简化原始起伏，未采用。Study02改用原始三块主体，局部抬高中段低洼处并实体融合。", "Study01 over-simplifies the original relief and is rejected. Study02 retains the three original terrain bodies, raises local depressions and joins the main solids."),
      text("Study03对前右坡脚实施高度相关的剪切变形，保留左崖与内部丘陵。利用原有浮空岩体承载残缺城镇，保留两块次级浮空岩石。", "Study03 applies height-dependent shear to the front-right foothills, retaining the western cliffs and inland relief. Reuses an existing sky rock for the ruined city and retains two smaller floating rocks.")
    ],
    checks: [
      {title: text("独立修改", "Isolated edit"), detail: text("318个非黄域网格对象的几何数据、变换和显示状态保持一致；54个原相机参数不变。", "Geometry, transforms and visibility of 318 non-Yellow mesh objects are unchanged; 54 original camera configurations are preserved.")},
      {title: text("实际地貌及渲染", "Geometry and actual renders"), detail: text("Study03主体为605顶点、1074面，单一连通分量、无非流形边；前段补坡为另一个闭合网格。完成四个视角的无云渲染。", "The Study03 main body has 605 vertices, 1,074 faces, one connected component and no non-manifold edges. The front saddle remains a separate closed mesh. Four cloud-free renders completed.")}
    ],
    limitations: [
      text("前段补坡布尔融合未成功，保留独立实体；前崖仍过陡，整体一级形体尚未达到母图美术标准。候选版未导入或替换正式Unity地图。", "Boolean union of the foreland saddle was unsuccessful, so it remains separate. The front cliff remains overly steep, and primary massing has not passed mother-reference review. The candidate has not replaced the production Unity map.")
    ],
    nextStep: text("只审查黄域前崖、右侧延展和真实山坡层次，不牵动其他区域。", "Review Yellow's front cliffs, eastern extension and hill hierarchy without altering other regions."),
    comparison: [
      image("yellowstudy01-before-yellow.png","原黄域","Original Yellow","v066源模型同机位无云渲染。","Same-view cloud-free render of the v066 source.",1280,720),
      image("yellowstudy01-after-yellow.png","Study01","Study01","单一坡体试验，未采用。","Single-slope study, rejected.",1280,720),
      image("yellowstudy02-after-yellow.png","Study02","Study02","原始山体局部融合。","Local fusion of the original terrain.",1280,720)
    ],
    gallery: [
      image("yellowstudy03-after-yellow.png","Study03黄域","Study03 Yellow","实际Blender无云渲染。","Actual cloud-free Blender render.",1280,720),
      image("yellowstudy03-after-overview-color.png","整体眺望","Overview","保持原相机和其他区域。","Original camera and other regions preserved.",1280,720),
      image("yellowstudy03-after-yellow-top.png","黄域俯视","Yellow top","实际灰模。","Actual clay render.",1280,720),
      image("yellowstudy03-after-yellow-side.png","黄域侧视","Yellow side","实际灰模。","Actual clay render.",1280,720)
    ]
  },
  {
    id: "worldmap-v066-look06-cloud-depth",
    date: "2026-12-01T19:21:03+08:00",
    title: text("世界地图：云体明暗与远景空气透视", "World map: cloud shading and atmospheric distance"),
    summary: text("在现有Unity地形上继续精修表现，不替换三域主体。", "Refine presentation on the existing Unity terrain without replacing the main regional meshes."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("远山改用独立的不透明空气透视Shader，降低近层山脊，保留少量错落的高峰和渐淡坡脚，消除上轮尖峰围墙感。", "Use an opaque atmospheric-distance shader for the distant ranges, lowering nearer crests while retaining asymmetric peaks and pale lower slopes."),
      text("云体增加随局部光照方向变化的密度明暗与小幅边缘位移，在既有云群中增加18处次级云团；保留24个漂移组。", "Add light-direction-dependent density shading and subtle silhouette displacement, with 18 secondary cloud billows inside the existing 24 drifting banks."),
      text("加强岩石深浅笔刷的区分，第二轮降低纹理密度；笔刷随区域对象移动而非在世界坐标中滑动。天空盒补充高空薄云层次。", "Increase dark/light brush separation, reduce texture density in the second iteration, and attach strokes to drifting terrain. Refine the upper-sky cirrus.")
    ],
    checks: [
      {title: text("地形保护", "Protected terrain"),detail: text("101个区域材质槽、184个云体渲染器；三域网格引用、顶点数、世界变换和WorldVistaLayout序列化数据前后对照一致。", "101 regional material slots and 184 cloud renderers; regional mesh references, vertex counts, world transforms and serialized WorldVistaLayout remain unchanged.")},
      {title: text("实际编辑器渲染", "Actual editor rendering"),detail: text("四种Shader针对性导入并检查，无ShaderUtil编译消息；总览和三个手动机位完成实际1280×720渲染，瀑布仍可见。", "Four shaders imported and checked without ShaderUtil messages. Four actual 1280×720 editor camera renders completed, with waterfalls preserved.")}
    ],
    limitations: [
      text("远山仍稍平，云团仍有部分奶油状亮面；不是母图美术验收通过。全量刷新被其他测试状态阻塞，清除了设置页测试中导致CS1002的单独加号，未修改其交互逻辑。通过针对性Shader导入和等价的编辑器执行代码应用配置；新菜单脚本全量编译与PlayMode回归尚未验证。", "Ridges remain somewhat flat and some clouds retain cream-like highlights; art approval remains pending. A separate test status blocked full refresh. Removed a stray plus sign causing CS1002 in a settings test without changing its interaction logic. Applied the configuration via targeted shader import and equivalent editor execution code; full compilation of the new menu script and PlayMode regression remain unverified.")
    ],
    nextStep: text("继续细化远山层次与云体形态，保持现有主体模型、水系和交互。", "Continue refining distant layers and cloud forms while preserving main models, water and interaction."),
    comparison: [
      image("worldmap-v066-look06-before-overview.png","Look05修改前","Look05 before","实际Unity编辑器渲染。","Actual Unity Editor render.",1280,720)
    ],
    gallery: [
      image("worldmap-v066-look06-final-overview.png","Look06总览","Look06 overview","原固定相机实际渲染。","Actual render from the fixed overview camera.",1280,720),
      image("worldmap-v066-look06-final-0.png","蓝域","Blue","原手动机位。","Original authored camera.",1280,720),
      image("worldmap-v066-look06-final-1.png","黄域","Yellow","原手动机位。","Original authored camera.",1280,720),
      image("worldmap-v066-look06-final-2.png","红域","Red","原手动机位。","Original authored camera.",1280,720)
    ]
  },
  {
    id: "worldmap-v066-look05-painted-atmosphere",
    date: "2026-12-01T19:05:42+08:00",
    title: text("世界地图：现有Unity地貌的着色与远景精修", "World map: painted atmosphere on the existing Unity terrain"),
    summary: text("停止替换三域地形，回到现有Unity场景进行独立美术表现迭代。", "Stop replacing regional terrain and refine the appearance of the existing Unity scene."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("复用已有水墨地形Shader，为102个材质槽区分深浅笔刷、受光岩面、顶部色彩及下部空气透视。保留水系、瀑布、原始区域网格和镜头数据。", "Refine dark/light brush strokes, directional rock shading, upper pigments and lower atmospheric wash across 102 material slots using the existing ink shader. Preserve water, waterfalls, regional meshes and camera data."),
      text("166个云体继续使用不透明网格和独立漂移组，增加定向受光、云体内深浅与边缘细节；天空盒调整为偏暖地平线和低饱和高空。", "Keep 166 opaque cloud meshes and independent drift banks, adding directional shading and internal tonal variation. Refine the skybox toward a warm horizon and subdued upper sky."),
      text("替换原两条远山弧形轮廓为三层远山；第二轮降低山脊高度和对比，避免过于尖锐的背景围墙。", "Replace two background ridge arcs with three depth layers; lower ridge heights and contrast in the second iteration.")
    ],
    checks: [
      {title: text("保护现有地形", "Protected terrain"),detail: text("102个地形材质槽、166个云体槽完成配置；三域网格引用、顶点数量、世界变换和WorldVistaLayout序列化数据前后对照一致。", "Configured 102 terrain and 166 cloud material slots; domain mesh references, vertex counts, world transforms and serialized WorldVistaLayout data match before and after.")},
      {title: text("Unity实际渲染", "Actual Unity rendering"),detail: text("三种相关Shader均受支持且无ShaderUtil编译消息；固定总览与三个手动机位各生成1280×720图像。总览二次渲染消除首帧材质显示异常，两条瀑布可见。", "All three shaders are supported with no ShaderUtil messages. Captured four 1280×720 editor renders. A second render resolves the initial material display anomaly; both waterfalls remain visible.")}
    ],
    limitations: [
      text("远山仍偏几何化，云体局部仍有奶油状亮面；模型不重建。编辑器切换到001关卡运行状态，额外远山调整未执行成功，不强制中断其他测试。未运行完整PlayMode回归，未验证最终运行时效果。", "Distant ridges remain geometric and some cloud highlights retain a cream-like appearance. No regional remodeling. The editor switched to scene 001 in Play Mode; an additional mountain adjustment failed and other testing was not interrupted. Full PlayMode regression and final runtime verification remain pending.")
    ],
    nextStep: text("继续精修现有Unity表现层，优先云体受光、远景空气透视与笔刷深浅，不替换三域主体。", "Continue refining cloud lighting, distant atmospheric perspective and brush contrast on the existing Unity terrain without replacing the main regional meshes."),
    comparison: [
      image("worldmap-v066-look05-before-overview.png","修改前","Before","现有Unity场景固定总览。","Existing Unity scene, fixed overview.",1280,720)
    ],
    gallery: [
      image("worldmap-v066-look05-final-overview.png","当前总览","Current overview","Unity编辑器实际渲染。","Actual Unity Editor render.",1280,720),
      image("worldmap-v066-look05-final-0.png","蓝域","Blue","手动机位实际渲染。","Authored camera render.",1280,720),
      image("worldmap-v066-look05-final-1.png","黄域","Yellow","手动机位实际渲染。","Authored camera render.",1280,720),
      image("worldmap-v066-look05-final-2.png","红域","Red","手动机位实际渲染。","Authored camera render.",1280,720)
    ]
  },
  {
    id: "worldmap-v109-mother-reference-review",
    date: "2026-12-01T18:36:41+08:00",
    title: text("世界地图：母图对照与地貌重建试验", "World map: mother-reference comparison and terrain study"),
    summary: text("重新核对原始母图，完成v107至v109三轮实际建模。三轮均未通过一级形体验收。", "Recheck the original mother reference and complete three modeling studies, v107–v109. None passes primary-massing art review."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("v107尝试将母图裸露崖线和地标映射到原眺望相机；v108恢复红域早期雕塑形体并重构黄域崖面；v109改用世界空间山脊、坡面和谷地控制线建立连续地貌。", "v107 tests projection controls from exposed scarps and landmarks; v108 restores earlier Red relief and reconstructs Yellow cliff faces; v109 uses world-space ridge, slope and valley controls."),
      text("保留蓝域水系及两处瀑布；57个原相机参数未改动。各版本独立保存，未替换Unity正式地图。", "Retain the Blue water system and two cascades. All 57 existing camera parameters remain unchanged. Each version is preserved separately; the production Unity map is not replaced.")
    ],
    checks: [
      { title: text("原始母图", "Original mother reference"), detail: text("原始1536×1024参考图逐字节复制，SHA256与本地母图一致。", "The original 1536×1024 reference is copied byte-for-byte, with matching SHA256.") },
      { title: text("实际渲染及网格", "Actual renders and mesh checks"), detail: text("v109完成七张无云渲染；黄域、红域及中央山肩各为单一连通网格且无非流形边。两处瀑布分别32/35、35/35采样点通过地形遮挡检查。", "Seven cloud-free v109 renders completed. Yellow, Red and the central ridge are each connected meshes with no non-manifold edges. Waterfall visibility samples pass 32/35 and 35/35 respectively.") }
    ],
    limitations: [
      text("母图为宽幅构图，不能直接拉伸映射至16:9；v107的投影方法造成巨墙感，v108的崖面仍过于规则，v109黄域仍像巨型台地、红域峰脊过尖。三轮均未建立母图所要求的自然山川尺度与层次。网格检查不等于美术通过；尚未导入Unity。", "The wide reference cannot be stretched directly to 16:9. v107 creates wall-like masses, v108 remains overly regular, and v109 still has a mesa-like Yellow and overly sharp Red ridges. None establishes the landscape scale and hierarchy in the mother reference. Mesh checks do not imply art approval; no Unity integration.")
    ],
    nextStep: text("以原始母图而非历次失败模型作为最高视觉基准，重新建立真实自然山川的一级形体；保留已确定的蓝域水系。", "Use the original mother image, not previous failed studies, as the highest visual benchmark for primary natural landforms, while protecting the established Blue water system."),
    comparison: [
      image("worldmap-mother-original-reference.png", "原始母图", "Original mother reference", "原图完整保留，不拉伸、不重绘。", "Original image preserved without stretching or redrawing.",1536,1024),
      image("worldmap-v107-overview-color.png", "v107 投影试验", "v107 projection study", "实际无云渲染；未通过。", "Actual cloud-free render; rejected.",1280,720),
      image("worldmap-v108-overview-color.png", "v108 崖面试验", "v108 cliff study", "实际无云渲染；未通过。", "Actual cloud-free render; rejected.",1280,720)
    ],
    gallery: [
      image("worldmap-v109-overview-color.png", "v109 整体眺望", "v109 overview", "实际无云渲染，一级形体未通过。", "Actual cloud-free render; primary massing not approved.",1280,720),
      image("worldmap-v109-overview.png", "整体灰模", "Overview clay", "固定总览机位。", "Fixed overview camera.",1280,720),
      image("worldmap-v109-all-top.png", "三域俯视", "Regional top view", "真实空间布局。", "Actual spatial layout.",1280,720),
      image("worldmap-v109-world-top.png", "世界俯视", "World top view", "包含远山。", "Including distant ranges.",1280,720),
      image("worldmap-v109-blue.png", "蓝域", "Blue region", "原手动机位。", "Original authored camera.",1280,720),
      image("worldmap-v109-yellow.png", "黄域", "Yellow region", "原手动机位。", "Original authored camera.",1280,720),
      image("worldmap-v109-red.png", "红域", "Red region", "原手动机位。", "Original authored camera.",1280,720)
    ]
  },
  {
    id: "worldmap-v106-continuous-landscape",
    date: "2026-12-01T18:15:57+08:00",
    title: text("世界地图：大尺度山川与瀑布恢复", "World map: landscape-scale terrain and waterfall restoration"),
    summary: text("v102至v106从区域模型外壳转向连续山川地表，恢复两处蓝域可见瀑布；仍未通过母图美术验收。", "v102–v106 move from regional model shells to a continuous landscape surface and restore two visible Blue waterfalls. Art approval remains pending."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("核对v066与v101的原始瀑布，保留上层湖面及落水高度，重建被岩体遮挡的两处可见水面。", "Compare the original waterfalls in v066 and v101, retaining upper lake and water elevations and reconstructing the two visible cascade surfaces."),
      text("建立跨度18000、纵深11250世界单位的实际山谷及环绕远山；扩展黄域连续丘陵和红域断裂山系。", "Build an actual enclosing landscape spanning 18,000 units in width and 11,250 in depth, with extensive Yellow hills and Red fault ranges."),
      text("v105埋入区域坡脚的试验仍产生过大的前景岩面，未采用。v106恢复原蓝域海面轮廓，改用共享边界顶点的连续地表，省去独立区域的外露封口侧壁。", "The v105 buried-foot experiment still creates oversized foreground slopes and is rejected. v106 restores the prior Blue sea contour and uses a continuous topographic surface with shared seam vertices instead of exposed regional closure walls.")
    ],
    checks: [
      { title: text("瀑布可见性", "Waterfall visibility"), detail: text("v106固定总览机位对两处落水面采样，分别33/35和35/35个点通过地形遮挡射线检查；实际渲染中两处均可见。", "At the fixed overview camera, 33/35 and 35/35 sample points respectively pass terrain occlusion ray tests. Both cascades appear in the actual render.") },
      { title: text("连续地表试验", "Continuous surface experiment"), detail: text("v106中性、黄域、红域地表合计16956个三角面，来自同一地表三角网，检查边的最大面关联数为2。57个原相机参数不变。", "v106 has 16,956 triangles across neutral, Yellow and Red terrain patches generated from the same surface triangulation. Maximum edge incidence is two. All 57 existing camera parameters are unchanged.") }
    ],
    limitations: [
      text("仍不满足母图的山川形态：黄域大崖单调、红域峰群过于几何化，材质区域出现锯齿交界，蓝域落水表现仍为简化水面。v106只是开放的渲染地表试验，不是经过验证的实体碰撞或区域隔离资产；原始实体保留，未替换Unity场景。", "The mother reference is still not met: Yellow scarps remain monotonous, Red peaks are too geometric, material boundaries are jagged, and cascades remain simplified. v106 is an open render-surface experiment, not validated collision or regional isolation geometry. Original solids are retained and the Unity scene is unchanged.")
    ],
    nextStep: text("依据母图实际山川轮廓与空间层级重新组织大块山脊和崖面，保留蓝域水系，不以云雾掩盖形体。", "Reorganize large ridges and cliff masses using the actual landform silhouettes and spatial hierarchy in the mother reference, preserving Blue water without concealing shapes with clouds."),
    comparison: [
      image("worldmap-v102-overview-color.png", "v102 大尺度山系", "v102 extensive ranges", "实际无云渲染。", "Actual cloud-free render.",1280,720),
      image("worldmap-v103-overview-color.png", "v103 环绕山谷", "v103 enclosing basin", "实际无云渲染。", "Actual cloud-free render.",1280,720),
      image("worldmap-v104-overview-color.png", "v104 深谷", "v104 deep valley", "实际无云渲染。", "Actual cloud-free render.",1280,720),
      image("worldmap-v105-overview-color.png", "v105 埋入坡脚试验", "v105 buried-foot experiment", "前景遮挡过大，未采用。", "Rejected due to excessive foreground obstruction.",1280,720)
    ],
    gallery: [
      image("worldmap-v106-overview-color.png", "v106 整体眺望", "v106 overview", "实际无云渲染，两处瀑布可见。", "Actual cloud-free render, both waterfalls visible.",1280,720),
      image("worldmap-v106-overview.png", "整体灰模", "Overview clay", "固定总览机位。", "Fixed overview camera.",1280,720),
      image("worldmap-v106-all-top.png", "分区俯视", "Regional top view", "仅分区渲染地表，不包含中性谷底。", "Regional render surfaces without neutral valley.",1280,720),
      image("worldmap-v106-world-top.png", "完整世界俯视", "World top view", "连续山川布局。", "Continuous landscape layout.",1280,720),
      image("worldmap-v106-blue.png", "蓝域", "Blue", "原手动机位。", "Original authored camera.",1280,720),
      image("worldmap-v106-yellow.png", "黄域", "Yellow", "原手动机位，开放地表试验。", "Original authored camera, experimental open surface.",1280,720),
      image("worldmap-v106-red.png", "红域", "Red", "原手动机位，开放地表试验。", "Original authored camera, experimental open surface.",1280,720)
    ]
  },
  {
    id: "worldmap-v101-cloud-independent-layout",
    date: "2026-12-01T17:50:03+08:00",
    title: text("世界地图：独立于云层的地貌重构", "World map: cloud-independent landform reconstruction"),
    summary: text("v097至v101不再把母图中的云边当作地形轮廓，重构山原、断裂山谷及三域真实空间位置。", "v097–v101 reconstruct terrain independently of cloud boundaries, refining the uplands, fault valley and actual regional positions."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("v097至v100试验连续地形下盘、不同走向的左侧岩崖、右前下降坡面及红域连续断裂谷底。保留蓝域已有水系。", "v097–v100 study continuous lower terrain, directional western scarps, descending eastern foothills and a continuous Red fault valley, retaining Blue's existing water system."),
      text("移除独立的人工桥下岩柱，按实际地表射线采样调整桥墩底部；修复无云预览误隐藏新地形集合的问题。", "Remove artificial bridge support rocks, adjust pier bottoms using terrain raycasts, and correct a preview filter that accidentally hid new terrain."),
      text("v101按实际地面投影重新校准三域位置，黄域左移200、后移700，红域右移100、后移100世界单位；57个原相机的姿态及镜头参数保持不变。", "v101 uses sampled ground footprints to calibrate actual positions: Yellow shifts left 200 and back 700 units; Red shifts right 100 and back 100. All 57 existing camera poses and lens parameters are preserved.")
    ],
    checks: [
      { title: text("地面投影分离", "Ground footprint separation"), detail: text("50单位间隔采样下，黄红地面重叠格点165→1，黄蓝17→0，红蓝0→0；并非完整碰撞检测。", "At 50-unit sampling intervals, Yellow–Red overlap points decrease from 165 to 1, Yellow–Blue from 17 to 0, and Red–Blue remains 0. This is not exhaustive collision detection.") },
      { title: text("实际模型", "Actual geometry"), detail: text("v101黄域主体及红域谷底各为单一连通分量、0条非流形边，完成七张实际无云渲染。", "The v101 Yellow main terrain and Red valley floor each have one connected component and zero non-manifold edges. Seven actual cloud-free renders were completed.") }
    ],
    limitations: [
      text("一级形体仍未达到母图标准：黄域左崖仍需更自然的大体块层次，红域下盘仍过于规则，中央蓝灰岩体及远山尚不理想。被云遮挡的地形为推断而非母图直接可见事实；未导入Unity或完成全量碰撞验证。", "Primary massing remains below the mother reference: Yellow's western cliffs need more natural large-scale structure, Red's lower body remains too regular, and the central crag and distant mountains need refinement. Cloud-hidden terrain is inferred rather than directly visible in the reference. Unity integration and exhaustive collision tests remain pending.")
    ],
    nextStep: text("以裸露地形、实际山体结构及三域前后关系继续检验一级形体，不以云遮盖形体问题。", "Review the primary shapes against exposed terrain, actual geology and regional depth relationships, without hiding geometry problems with clouds."),
    comparison: [
      image("worldmap-v097-overview-color.png", "v097 连续下盘", "v097 continuous lower terrain", "实际无云渲染。", "Actual cloud-free render.",1280,720),
      image("worldmap-v098-overview-color.png", "v098 左崖切削", "v098 western scarp", "实际无云渲染。", "Actual cloud-free render.",1280,720),
      image("worldmap-v099-overview-color.png", "v099 斜向坡原", "v099 oblique upland", "实际无云渲染。", "Actual cloud-free render.",1280,720),
      image("worldmap-v100-overview-color.png", "v100 连续断裂谷", "v100 continuous fault valley", "实际无云渲染。", "Actual cloud-free render.",1280,720)
    ],
    gallery: [
      image("worldmap-v101-overview-color.png", "v101 整体眺望", "v101 overview", "固定总览机位，无云实际渲染。", "Fixed overview camera, actual cloud-free render.",1280,720),
      image("worldmap-v101-overview.png", "整体灰模", "Overview clay", "实际灰模。", "Actual clay render.",1280,720),
      image("worldmap-v101-all-top.png", "三域俯视", "Regional top view", "真实地形前后关系。", "Actual terrain depth relationships.",1280,720),
      image("worldmap-v101-world-top.png", "世界俯视", "World top view", "包含远山。", "Including distant mountains.",1280,720),
      image("worldmap-v101-yellow.png", "黄域", "Yellow region", "原手动机位。", "Original authored camera.",1280,720),
      image("worldmap-v101-red.png", "红域", "Red region", "原手动机位。", "Original authored camera.",1280,720),
      image("worldmap-v101-blue.png", "蓝域", "Blue region", "原手动机位。", "Original authored camera.",1280,720)
    ]
  },
  {
    id: "worldmap-v096-structural-landforms",
    date: "2026-12-01T17:09:16+08:00",
    title: text("世界地图：地貌实体融合与定向切削", "World map: fused landforms and directional cuts"),
    summary: text("记录v087至v096十轮一级形体试验。由规则剖面与岩柱转向原始地貌复用、闭合实体融合与定向平面切削；尚未通过母图美术验收。", "Record ten primary-massing studies from v087 to v096, moving from regular profiles and pillars to reused geological relief, closed-solid fusion and directional planar cuts. Mother-reference art approval remains pending."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("v087至v090尝试连续山原和断裂山脊；仍存在规则体块与平整大坡面的问题。v091恢复早期岩体的真实起伏，v092补足城堡支撑并试验实际平面切削。", "v087–v090 test continuous uplands and fractured ridges but retain overly regular masses and flat slopes. v091 recovers earlier geological relief; v092 adds actual castle support and tests planar cuts."),
      text("v093将黄域原始三块地形变形后实体合并，但逐点高度投射导致不自然折叠。v094改用统一仿射变换后合并，保留原拓扑起伏，并重新组织红域主城与右前山城的纵深。", "v093 fuses the three original Yellow volumes after deformation but produces unnatural folds through pointwise elevation projection. v094 uses a consistent affine transformation before union to preserve relief, and separates the main and nearer Red castles in depth."),
      text("v095将黄域中部深沟与右前低地补成连续坡体；v096使用三处斜向平面切削降低黄域右前缘，并调整红域右侧坡面和蓝域中央岩体位置。57个原有相机的位置、方向、焦距及裁剪距离保持不变。", "v095 fills Yellow's deep central depressions and front-right foreland into one continuous slope; v096 applies three oblique cuts to lower the front-right edge, adjusts the Red eastern slope and repositions the central Blue crag. Poses, lenses and clipping distances of all 57 existing cameras are preserved.")
    ],
    checks: [
      { title: text("黄域实体连通性", "Yellow solid connectivity"), detail: text("v096黄域主体为632个顶点、725个面、单一连通分量、0条非流形边，体积非零；此检查不等同于完整碰撞或美术验收。", "The v096 Yellow main terrain has 632 vertices, 725 faces, one connected component, zero non-manifold edges and nonzero volume. This is not full collision or art validation.") },
      { title: text("坡势采样", "Slope samples"), detail: text("v096在左后采样点(-900,3300)高度保持约243.5，右侧(550,3500)从64.7降至-20，前右(650,2800)从-120.2降至-192。", "v096 retains an elevation of about 243.5 at the back-left sample (-900,3300), reduces the right sample (550,3500) from 64.7 to -20, and lowers the front-right sample (650,2800) from -120.2 to -192.") },
      { title: text("实际渲染与版本保留", "Actual renders and preserved versions"), detail: text("v087至v096均独立保存；v096完成七张1280×720无云布局及区域渲染。没有改动正式Unity地图。", "v087–v096 are saved separately. v096 has seven actual 1280×720 cloud-free overview and regional renders. The production Unity map remains unchanged.") }
    ],
    limitations: [
      text("一级形体仍未通过母图验收：黄域右前坡面过大过平，局部左侧地貌仍显生硬；红域山体间的体量过渡仍不足，单域机位存在峰顶裁切；蓝域中央岩体和远山仍需重审。不能以网格闭合或版本数量代替视觉质量。未进入最终切片、笔刷与光照阶段，未导入Unity。", "Primary massing still fails mother-reference review: Yellow's front-right slope is too broad and flat, with awkward western terrain; Red's transitions remain insufficient, and its authored regional view clips the summit; Blue's central rock and distant mountains need review. Mesh closure and iteration count do not substitute for visual quality. Final slicing, brushwork, lighting and Unity integration have not begun.")
    ],
    nextStep: text("以母图为唯一整体视觉目标，继续校正区域体量、遮挡、连续坡面和主次山脊，不将未验收版本作为最终资产。", "Continue correcting regional masses, depth occlusion, continuous slopes and ridge hierarchy against the mother image as the sole overall visual target; do not promote unapproved candidates to final assets."),
    comparison: [
      image("worldmap-v087-overview-color.png", "v087 大形体", "v087 primary masses", "连续山原和山脊试验。", "Continuous upland and ridge study.",1280,720),
      image("worldmap-v090-overview-color.png", "v090 连续山脊", "v090 continuous ridges", "规则剖面试验，未通过验收。", "Regular profile study, not approved.",1280,720),
      image("worldmap-v091-overview-color.png", "v091 原地貌复用", "v091 geological relief", "恢复较早岩体形状。", "Restore earlier geological shapes.",1280,720),
      image("worldmap-v093-overview-color.png", "v093 实体融合", "v093 solid fusion", "逐点变形后的折叠问题。", "Folds caused by pointwise deformation.",1280,720),
      image("worldmap-v094-overview-color.png", "v094 仿射融合", "v094 affine fusion", "保留原始地貌拓扑。", "Preserve original geological topology.",1280,720),
      image("worldmap-v095-overview-color.png", "v095 连续坡体", "v095 connected slope", "填补中央深沟。", "Fill the deep central depression.",1280,720)
    ],
    gallery: [
      image("worldmap-v096-overview-color.png", "v096 总览色块", "v096 overview color", "实际Blender无云渲染，仍待美术验收。", "Actual cloud-free Blender render, not art-approved.",1280,720),
      image("worldmap-v096-overview.png", "整体灰模", "Overview clay", "固定总览机位。", "Fixed overview camera.",1280,720),
      image("worldmap-v096-all-top.png", "三域俯视", "Regional top view", "检查真实前后错位。", "Inspect actual depth staggering.",1280,720),
      image("worldmap-v096-world-top.png", "世界俯视", "World top view", "含远山布局。", "Including distant mountain layout.",1280,720),
      image("worldmap-v096-yellow.png", "黄域灰模", "Yellow clay", "原手动机位。", "Original authored camera.",1280,720),
      image("worldmap-v096-red.png", "红域灰模", "Red clay", "原手动机位，峰顶裁切待解决。", "Original authored camera; summit clipping remains.",1280,720),
      image("worldmap-v096-blue.png", "蓝域灰模", "Blue clay", "原手动机位。", "Original authored camera.",1280,720)
    ]
  },
  {
    id: "worldmap-v086-primary-massing",
    date: "2026-12-01T16:18:20+08:00",
    title: text("世界地图：一级体积重构试验", "World map: primary massing study"),
    summary: text("以母图为唯一视觉目标，完成v083至v086四轮宏观形体试验，尚未达到一级验收标准。", "Four primary massing studies from v083 through v086 against the mother image as the sole visual target; first-order art approval remains pending."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("以固定相机投影控制点重新建立黄域连续斜向高原，v086压缩纵深以强化横向体量。蓝域保留原水系，替换中央过大的岩体并撤掉临时海底外壳。", "Rebuild Yellow's continuous oblique upland using fixed-camera projection controls, shortening its depth in v086. Preserve Blue's water system, replace the oversized central crag, and remove the temporary seabed shell."),
      text("红域重建前后断裂山脊、较小断桥及连续主峰；增加远处三组山脉骨架。总览远裁剪距离由4000调整至12000，57个已有相机的位置、朝向与镜头参数中的焦距保持不变。", "Rebuild Red's fractured ridges, smaller bridge spans and continuous main ridge. Add three distant mountain chains. Extend the overview far clip from 4000 to 12000 while preserving poses and focal lengths of all 57 existing cameras.")
    ],
    checks: [
      { title: text("真实三维体积", "Actual 3D volumes"), detail: text("新增红黄主体地形为闭合平面网格；v086红域主山脊通过非流形边与非零体积检查。", "New Red and Yellow primary landforms use closed planar meshes; v086's main Red ridge passes manifold and nonzero-volume checks.") },
      { title: text("多视角实际渲染", "Actual multi-view renders"), detail: text("保存独立v083、v084、v085、v086模型及固定机位截图；v086完成七张无云布局渲染。", "Saved independent v083, v084, v085 and v086 models with fixed-camera screenshots; completed seven cloud-free layout renders for v086.") }
    ],
    limitations: [
      text("一级形体仍不合格：黄域前沿偏台座状，红域山峰及断桥仍像简化道具，三域轮廓交叠不足，远山概括过于机械。未用云雾隐藏问题，未进入次级切片和笔刷精修。未导入Unity，未核验关卡节点及完整碰撞。", "Primary massing has not passed art review: Yellow's front still reads as a pedestal, Red's peaks and bridges look like simplified props, regional silhouette overlap remains insufficient, and distant mountains are too mechanical. No cloud concealment or detailed slice/brush pass was used. Unity integration, node support and full collision checks remain pending.")
    ],
    nextStep: text("继续以母图自然山川的一级轮廓与体量为标准，先通过宏观形体验收。", "Continue refining the natural primary silhouettes and proportions against the mother image before any detailed pass."),
    comparison: [],
    gallery: [
      image("worldmap-v086-overview-color.png", "v086 总览色块", "v086 overview color", "Blender无云实际渲染，一级体积试验。", "Actual cloud-free Blender render, primary massing study.",1280,720),
      image("worldmap-v086-overview.png", "整体灰模", "Overview clay", "固定总览机位。", "Fixed overview camera.",1280,720),
      image("worldmap-v086-all-top.png", "三域俯视", "Regional top view", "检查前后错位及区域轮廓。", "Inspect depth and regional silhouettes.",1280,720),
      image("worldmap-v086-world-top.png", "含远山世界俯视", "World top view", "检查真实三维远山位置。", "Inspect actual distant ridge placement.",1280,720),
      image("worldmap-v086-blue.png", "蓝域", "Blue", "手动机位。", "Authored camera.",1280,720),
      image("worldmap-v086-yellow.png", "黄域", "Yellow", "手动机位。", "Authored camera.",1280,720),
      image("worldmap-v086-red.png", "红域", "Red", "手动机位。", "Authored camera.",1280,720)
    ]
  },
  {
    id: "v071",
    date: "2026-12-01T15:59:58+08:00",
    title: text("纸片设置：视觉职责与三阶构图", "Paper settings: visual roles and three-tone composition"),
    summary: text("按视觉职责建立层次，减少无意义外框；统一光向而不强制统一功能构图。", "Build hierarchy by visual role, removing redundant frames and sharing light direction without forcing identical functional layouts."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("五页保留三个纯净色阶，亮暗区域使用不同斜向切面，中央主面连续；画面页双蓝功能面不变。", "Five pages use three clean tones with distinct lit and shaded cuts and a continuous central field; the Display blue functional planes remain unchanged."),
      text("停止生成无用语言、控制器图示、联系页装饰底板，以及键盘和控制器绑定额外页背景；保留布局、控件、笔刷及交互。", "Stop generating unnecessary language, controller diagram, contact and binding-page background plates while preserving layout, controls, brushwork and interaction."),
      text("将按视觉职责建立层次、不堆无用方框的原则写入 AGENTS.md 与 UI 视觉交互约定，玻璃 v062 基线不变。", "Document visual-role hierarchy and the prohibition on redundant frames in AGENTS.md and the UI contract, without modifying the v062 glass baseline.")
    ],
    checks: [
      {title: text("专项回归","Targeted regression"), detail: text("Shader 正常受支持，4/4 PlayMode 通过：真实暂停设置操作、多语言标题、分类快捷键与笔刷层级、音频滑块间距。", "Shader supported; 4/4 PlayMode tests passed, covering real pause settings interaction, multilingual headings, category shortcuts and brush layering, and audio slider spacing.")},
      {title: text("逐页实机","Runtime review"), detail: text("逐页查看六页及控制器绑定共七张894×503真实运行截图。", "Reviewed seven real 894×503 runtime captures covering all six pages and controller bindings.")}
    ],
    limitations: [
      text("三阶切面仍较几何化，五页共享光照形状；音频笔刷与黄色背景对比、语言卡片灰度和各页色块比例仍需创作者验收。未执行全量、多分辨率回归。", "The three planes remain geometric and share lighting geometry across five pages; audio brush contrast, language card grays and tonal proportions await creator review. Full-suite and multi-resolution regression not performed.")
    ],
    nextStep: text("按逐页反馈收敛明暗形状和内部对比，不恢复无意义底框。", "Refine individual tonal shapes and internal contrast based on review without restoring redundant frames."),
    comparison: [
      image("v070-paper-audio.webp","规则平行切面","Previous parallel cuts","上一版三阶硬边。","Previous hard-edged tones.",595,335),
      image("v071-paper-audio.webp","连续主面与局部切面","Continuous central field","保持纯色，收敛局部受光和暗面。","Clean pigments and localized light and shade.",894,503)
    ],
    gallery: [
      image("v071-paper-display.webp","画面","Display","双蓝功能区。","Two blue functional planes.",894,503),
      image("v071-paper-audio.webp","音频","Audio","亮黄滑块与三阶纸面。","Bright yellow sliders and three tonal planes.",894,503),
      image("v071-paper-language.webp","语言","Language","连续绿色纸面。","Continuous green sheet.",894,503),
      image("v071-paper-keyboard.webp","键盘","Keyboard","无额外页面底框。","No redundant page frame.",894,503),
      image("v071-paper-controller.webp","控制器","Controller","暖橙纸面与保留的图示。","Orange sheet and retained diagram.",894,503),
      image("v071-paper-controller-bindings.webp","控制器绑定","Controller bindings","保留分组和键帽。","Retained groups and keycaps.",894,503),
      image("v071-paper-about.webp","关于","Contact","连续红色纸面。","Continuous red sheet.",894,503)
    ]
  },
  {
    id: "worldmap-v082-mother-layout",
    date: "2026-12-01T15:58:06+08:00",
    title: text("世界地图：母图三域纵深布局试验", "World map: mother-reference depth layout study"),
    summary: text("依据原始母图重排蓝前、黄后、红右中前的空间关系，重建黄域连续双向斜坡。", "Rearrange the three regions against the mother reference, with Blue in front, Yellow farther back, and Red on the right in front of Yellow, and rebuild Yellow's two-direction incline."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("v081重建黄域主体，左后高、右前低，右侧无明显收腰。v082进一步调整黄红域的投影比例，并收整蓝域过大的临时海面。", "v081 rebuilds Yellow's main terrain, higher to the back-left and lower toward the front-right without a pronounced right-side notch. v082 adjusts Yellow and Red's projected proportions and replaces Blue's oversized temporary sea plane."),
      text("蓝域原有地形、水系及地标一起调整位置；保留上层水面和瀑布。全部原有相机参数保持不变。", "Reposition Blue's terrain, water system and landmarks together; retain the upper water and waterfalls. Preserve all existing camera parameters.")
    ],
    checks: [
      { title: text("三域纵深及坡势", "Regional depth and incline"), detail: text("俯视检查与坐标采样确认黄域左高右低、后高前低；红域投影右缘回到画幅内。", "Top-view review and coordinate samples confirm Yellow's left-to-right and back-to-front descent. Red's right projected edge is back inside the frame.") },
      { title: text("实际渲染", "Actual renders"), detail: text("完成六张1280×720 Blender布局渲染，保留v080及v081原件。", "Completed six 1280×720 Blender layout renders, preserving the v080 and v081 source files.") }
    ],
    limitations: [
      text("仍未达到母图视觉目标。黄域岩壁及单体轮廓偏厚重，红域桥体比例偏大，蓝域水岸轮廓仍需进一步校对；无云布局渲染并非最终美术效果。未进行Unity导入或碰撞、节点验证。", "The mother-reference visual target has not been reached. Yellow remains too massive, Red's bridges are oversized, and Blue's shoreline needs further review. These cloud-free renders are layout studies, not final art. Unity integration, collision and node checks remain pending.")
    ],
    nextStep: text("按母图继续收整三域大轮廓、崖壁比例与前后遮挡，确认后再细化。", "Refine regional silhouettes, cliff proportions and depth occlusion against the mother reference before detailing."),
    comparison: [],
    gallery: [
      image("worldmap-v082-overview-color.png", "三域总览色块", "Regional overview", "Blender实际无云布局渲染。", "Actual cloud-free Blender layout render.",1280,720),
      image("worldmap-v082-all-top.png", "三域俯视布局", "Regional top view", "检查前后错位。", "Inspect depth staggering.",1280,720),
      image("worldmap-v082-overview.png", "整体灰模", "Overview clay render", "原总览机位。", "Original overview camera.",1280,720),
      image("worldmap-v082-yellow.png", "黄域", "Yellow", "原手动机位。", "Original manual camera.",1280,720),
      image("worldmap-v082-red.png", "红域", "Red", "原手动机位。", "Original manual camera.",1280,720),
      image("worldmap-v082-blue.png", "蓝域", "Blue", "原手动机位。", "Original manual camera.",1280,720)
    ]
  },
  {
    id: "worldmap-v080-continuous-ascent",
    date: "2026-12-01T14:07:26+08:00",
    title: text("世界地图：连续坡升与断崖折面", "World map: continuous ascent and fault slopes"),
    summary: text("将黄域重建为单一连续坡体，强化前低后高与宽窄收放，前移浮空城；红域保留断裂高差并重整崖壁过渡。", "Rebuild Yellow as a single continuous rising terrain with a broad-narrow-broad silhouette, move the floating city forward, and refine Red's cliff transitions while retaining its fractures."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("v079取消分段堆叠台地；v080加强上部斜坡与坡脚过渡，浮空城较v078前移约780世界单位。", "v079 replaces stacked terraces; v080 refines the inclined flanks and slope transitions. The floating city moves about 780 world units forward relative to v078."),
      text("红域重建23块岩体的侧面折转，保留峡谷与断桥。蓝域和原有相机不变。", "Rebuild the side profiles of 23 Red rock masses while retaining ravines and broken bridges. Preserve Blue and the existing cameras.")
    ],
    checks: [
      { title: text("连续坡体与净空", "Continuous terrain and clearance"), detail: text("24块新网格通过闭合与非零体积检查；黄域为单一主体网格，浮空城底部采样净空约51世界单位。", "All 24 new meshes pass closed-manifold and nonzero-volume checks. Yellow has one main terrain mesh, and sampled clearance below the floating city is about 51 world units.") },
      { title: text("多视角核对", "Multiple-view review"), detail: text("完成眺望、黄域、红域、黄域俯视及侧视五张实际灰模。", "Completed five actual clay renders: overview, Yellow, Red, Yellow top view and side profile.") }
    ],
    limitations: [
      text("仍是大形体草模；坡面尺度细节、岩壁断层、建筑与母图的融合待验收。净空是采样结果，并非完整碰撞验证，尚未导入Unity。", "This is still a macro blockout. Slope detail, cliff strata and architectural integration against the mother image remain subject to review. Clearance is sampled, not full collision validation. Unity integration is pending.")
    ],
    nextStep: text("以俯视、侧视及手动机位共同核对坡势与轮廓，再细化地貌。", "Review the incline and silhouette using top, side and manual views before refining the terrain."),
    comparison: [],
    gallery: [
      image("worldmap-v080-overview.png", "v080 整体眺望", "v080 overview", "Blender实际无云灰模。", "Actual cloud-free Blender clay render.",1280,720),
      image("worldmap-v080-yellow.png", "黄域连续坡体", "Yellow continuous slope", "固定手动机位。", "Fixed manual camera.",1280,720),
      image("worldmap-v080-yellow-top.png", "黄域俯视", "Yellow top view", "检查宽窄收放。", "Inspect the broad-narrow-broad outline.",1280,720),
      image("worldmap-v080-yellow-profile.png", "黄域侧视", "Yellow side profile", "检查连续坡势及浮空城净空。", "Inspect the continuous rise and floating city clearance.",1280,720),
      image("worldmap-v080-red.png", "红域断崖折面", "Red cliff transitions", "固定手动机位。", "Fixed manual camera.",1280,720)
    ]
  },
  {
    id: "v070",
    date: "2026-12-01T13:52:38+08:00",
    title: text("纸片设置：三层硬边色面", "Paper settings: three hard-edged tones"),
    summary: text("将五页柔光过渡改为三个明确的纯色面，保留画面页蓝色功能分区。", "Replace soft transitions on five pages with three discrete pigment planes, retaining the functional blue fields on Display."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("亮、中、暗三色以统一屏幕光向分布，取消大范围颜色插值，仅保留像素级边缘抗锯齿。", "Distribute three discrete tones along a shared screen-space light direction, with no broad color interpolation and only pixel-scale edge antialiasing."),
      text("保留已有色值、纸片轮廓、标题笔刷、控件布局、交互和展开动画；画面页蓝色分区不变。", "Retain existing pigments, paper contours, brushwork, layout, interactions and opening animation; keep the Display composition unchanged.")
    ],
    checks: [
      {title: text("专项回归", "Targeted regression"), detail: text("Shader支持正常，2/2项PlayMode测试通过。", "Shader supported; 2/2 PlayMode tests passed.")},
      {title: text("实机验收记录", "Runtime review"), detail: text("逐页查看六页和控制器绑定共七张595×335实机截图。", "Reviewed seven actual 595×335 captures of all pages and controller bindings.")}
    ],
    limitations: [
      text("仍为规则斜切构图，待创作者确认色面比例与形状；未执行全量、多分辨率回归。", "The planes still use regular diagonal cuts; their proportions and shapes await creator review. Full-suite and multi-resolution regression not performed.")
    ],
    nextStep: text("保持硬边纯色原则，按美术反馈校准色面形状与比例。", "Preserve hard-edged pigments and refine plane geometry and proportions based on art review."),
    comparison: [
      image("v069-paper-audio.webp","柔光过渡","Soft transitions","此前存在较宽的颜色过渡。","Previous broad color transitions.",595,335),
      image("v070-paper-audio.webp","三层硬边色面","Three hard-edged tones","取消柔光虚化。","Soft shading removed.",595,335)
    ],
    gallery: [
      image("v070-paper-display.webp","画面","Display","保留蓝色功能区。","Retained blue functional fields.",595,335),
      image("v070-paper-audio.webp","音频","Audio","三个明确的黄色色面。","Three discrete yellow planes.",595,335),
      image("v070-paper-language.webp","语言","Language","绿色硬边色面。","Hard-edged green planes.",595,335),
      image("v070-paper-keyboard.webp","键盘","Keyboard","蓝灰硬边色面。","Hard-edged blue-gray planes.",595,335),
      image("v070-paper-controller.webp","控制器","Controller","暖橙硬边色面。","Hard-edged orange planes.",595,335),
      image("v070-paper-controller-bindings.webp","控制器绑定","Controller bindings","暖橙纸面与原有分组。","Orange paper with existing groups.",595,335),
      image("v070-paper-about.webp","关于","Contact","红色硬边色面。","Hard-edged red planes.",595,335)
    ]
  },
  {
    id: "worldmap-v078-mother-landforms",
    date: "2026-12-01T10:35:37+08:00",
    title: text("世界地图：回归母图的山原与断裂山脉", "World map: mother-image plateaus and fractured mountains"),
    summary: text("以原始母图为最高标准重构v076过于规整的台阶与晶体山峰，保留情绪地势逻辑和固定切削平面。", "Return to the mother image to replace v076's regular terraces and crystal-like peaks, retaining emotion-led elevation and planar cuts."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("v077重建宽阔山原、主次山脊和横向断桥；v078增加16处中尺度岩壁结构，调整风车和城堡比例。", "v077 rebuilds broad uplands, major and minor ridges and transverse broken bridges; v078 adds sixteen intermediate cliff structures and adjusts landmark proportions."),
      text("保留蓝域所有原有网格和手动镜头，黄域仍从前沿攀升至浮空城，红域保持不连续的高差与断裂峡谷。", "Preserve Blue meshes and manual views; Yellow still ascends to the floating city, while Red retains irregular elevations and fractured ravines.")
    ],
    checks: [
      { title: text("模型完整性", "Geometry integrity"), detail: text("v078新增43块闭合、非零体积的平面网格，蓝域53个源对象网格与变换指纹不变（含隐藏对象）。", "v078 creates 43 closed, nonzero-volume flat-shaded meshes; fingerprints of all 53 Blue source objects including hidden ones remain unchanged.") },
      { title: text("实际固定机位", "Actual fixed-camera review"), detail: text("已核对眺望、黄域、红域三张1280×720无云灰模。", "Reviewed three actual 1280×720 cloud-free clay renders.") }
    ],
    limitations: [
      text("仍未达到母图的中小尺度地貌和建筑融合精度，局部岩壁有较大的平整色块；尚未核验相交、节点支撑、Unity光照或实际玩法。", "Intermediate and small landforms and architectural integration remain below the reference fidelity; some cliff planes remain too broad. Intersections, node support, Unity lighting and actual gameplay remain unverified.")
    ],
    nextStep: text("继续按母图收整山体与地标关系，再进行Unity分域导入验收。", "Refine landform-landmark relationships against the mother image before regional Unity integration."),
    comparison: [],
    gallery: [
      image("worldmap-v078-overview.png", "v078 整体眺望", "v078 overview", "实际Blender无云灰模。", "Actual cloud-free Blender clay render.",1280,720),
      image("worldmap-v078-yellow.png", "黄域山原", "Yellow uplands", "固定手动机位。", "Fixed manual camera.",1280,720),
      image("worldmap-v078-red.png", "红域断裂山脉", "Red fractured mountains", "固定手动机位。", "Fixed manual camera.",1280,720)
    ]
  },
  {
    id: "v069",
    date: "2026-12-01T10:33:47+08:00",
    title: text("纸片设置：统一光向的三层同色渐变", "Paper settings: shared light and three tonal planes"),
    summary: text("保留画面页有功能依据的蓝色分块，其余五页移除人为分割的大矩形，采用统一光向的三层主题色。", "Retain the functional blue fields on Display; replace arbitrary rectangular divisions on the other five pages with three themed tones under a shared light direction."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("音频、语言、键盘、控制器、关于页使用左上受光、中央中间色和右下暗面，直接定义三种纯净色值，避免灰棕乘色。两处渐变过渡收窄至0.12的光照参数宽度。", "Audio, Language, Keyboard, Controller and Contact use upper-left light, a middle tone and lower-right shade, with clean explicit pigments rather than muddy multiplication. Both transitions narrowed to 0.12 of the lighting parameter."),
      text("保留画面页蓝色音乐及预览分面。其他页的大矩形底板透明化，键位表保持分组结构、标题笔刷和实际控制项。", "Preserve the blue music and preview fields on Display. Make arbitrary plates on other pages transparent while retaining binding groups, heading brushwork and actual controls."),
      text("保留现有纸片轮廓、笔刷、小色块、交互动效及一级暂停菜单。", "Retain the paper contour, brushwork, small color marks, interaction animation and collapsed pause menu.")
    ],
    checks: [
      {title: text("专项回归", "Targeted regression"), detail: text("初版三层光照4/4项PlayMode通过，最终渐变宽度调整后2/2项通过，包含实际暂停设置操作与多语言标题布局。", "Initial three-tone version passed 4/4 PlayMode tests; final transition refinement passed 2/2 including actual pause settings interaction and multilingual heading layout.")},
      {title: text("实机截图", "Runtime captures"), detail: text("最终六页及控制器绑定七张595×335实机截图均已查看。", "Reviewed all seven final 595×335 runtime captures.")}
    ],
    limitations: [
      text("仍待美术验收，渐变幅度与亮黄笔刷对比可继续调整；尚未执行全量、多分辨率回归。", "Pending art approval; transition strength and yellow brush contrast remain open. Full-suite and multi-resolution regression not performed.")
    ],
    nextStep: text("根据实际视觉验收确定三层明暗的面积与过渡，不再机械复制功能矩形。", "Review the tonal proportions and transitions without mechanically duplicating functional rectangles."),
    comparison: [
      image("v068-paper-audio.webp","矩形分区","Rectangular division","上一版的音频硬边分区。","Previous hard-edged audio fields.",595,335),
      image("v069-paper-audio.webp","同色光照","Tonal lighting","同一光向的三层黄色。","Three yellow tones under a single light direction.",595,335)
    ],
    gallery: [
      image("v069-paper-display.webp","画面","Display","保留双蓝功能区。","Retain two blue functional faces.",595,335),
      image("v069-paper-audio.webp","音频","Audio","三层黄色。","Three yellow tones.",595,335),
      image("v069-paper-language.webp","语言","Language","三层绿色。","Three green tones.",595,335),
      image("v069-paper-keyboard.webp","键盘","Keyboard","连续蓝灰纸面。","Continuous blue-gray sheet.",595,335),
      image("v069-paper-controller.webp","控制器","Controller","三层暖橙色。","Three warm orange tones.",595,335),
      image("v069-paper-controller-bindings.webp","控制器绑定","Controller bindings","保留原有分组。","Retained functional groups.",595,335),
      image("v069-paper-about.webp","关于","Contact","三层红色。","Three red tones.",595,335)
    ]
  },
  {
    id: "v068",
    date: "2026-12-01T10:25:48+08:00",
    title: text("纸片设置：纯净色彩与主题分面", "Paper settings: clean pigments and themed planes"),
    summary: text("取消纸面的二次乘色，恢复明亮黄色，重整六页配色与功能分区。", "Replace multiplicative paper tinting with clean pigments, restore bright yellow and refine all six page compositions."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("画面页蓝色主题区细分为音乐与背景预览的两种蓝色；音频采用亮黄标签区和浅黄滑块区，去除滑条棕色混合。", "Split the blue theme area into music and preview planes; use bright yellow label and pale yellow slider fields, removing brown slider mixing."),
      text("绿色语言页调整选择卡片与当前语言的位置；蓝灰键盘、橙色控制器及红色联系区采用独立的干净色值，关于页内容重新居中组织。", "Reposition language cards and current language text; use clean independent pigments for slate keyboard, orange controller and red contact pages, with a more centered contact composition."),
      text("保留上一轮恢复的灰色双笔刷、主题笔刷、小色块及所有现有交互逻辑。", "Preserve restored charcoal and themed brushes, small color marks and existing interaction logic.")
    ],
    checks: [
      {title: text("Unity专项回归", "Unity targeted regression"), detail: text("Shader正常受支持，4/4项PlayMode测试通过，覆盖音频滑块间距、分类快捷键和标题笔刷层级、多语言标题布局及暂停设置真实鼠标/提交操作。", "Shader supported and 4/4 PlayMode tests passed, covering audio slider spacing, category shortcuts and marker layering, multilingual titles and real pointer/submit pause settings interaction.")},
      {title: text("实机截图", "Runtime captures"), detail: text("实际运行截取六页及控制器绑定共七张595×335截图，并逐页查看。", "Seven actual 595×335 runtime captures of six pages and controller bindings were reviewed.")}
    ],
    limitations: [
      text("尚待创作者美术验收。亮黄色底上的原黄色标题笔刷对比偏弱，部分功能区仍偏规整；未执行全量与多分辨率回归。", "Pending creator art review. Original yellow brushes have relatively weak contrast against the bright yellow field, and some planes remain regular. Full-suite and multi-resolution regression not performed.")
    ],
    nextStep: text("根据实机验收继续收敛各页块面比例、局部明暗与笔刷对比。", "Refine page proportions, local tonal planes and brush contrast based on runtime art review."),
    comparison: [
      image("v067-paper-audio.webp","此前音频配色","Previous audio palette","黄色受棕灰色混合影响。","Yellow affected by brown and gray mixing.",595,335),
      image("v068-paper-audio.webp","纯净黄色","Clean yellow","亮黄标签面与浅黄音量面。","Bright yellow label face and pale yellow slider face.",595,335)
    ],
    gallery: [
      image("v068-paper-display.webp","画面","Display","两块蓝色主题面。","Two blue theme planes.",595,335),
      image("v068-paper-audio.webp","音频","Audio","恢复亮黄色。","Restored bright yellow.",595,335),
      image("v068-paper-language.webp","语言","Language","绿色选择区域与当前语言。","Green selection and current language fields.",595,335),
      image("v068-paper-keyboard.webp","键盘","Keyboard","干净的蓝灰分区。","Clean slate groups.",595,335),
      image("v068-paper-controller.webp","控制器","Controller","浅橙图示区及橙色操作区。","Pale orange diagram and orange action field.",595,335),
      image("v068-paper-controller-bindings.webp","控制器绑定","Controller bindings","橙色功能分组。","Orange binding groups.",595,335),
      image("v068-paper-about.webp","关于","Contact","红色品牌与浅红联系区。","Red brand and pale red contact fields.",595,335)
    ]
  },
  {
    id: "worldmap-v076-cut-forms",
    date: "2026-12-01T10:23:27+08:00",
    title: text("世界地图：三种情绪的地貌骨架", "World map: emotion-led landform structure"),
    summary: text("拒绝v074的平滑山体，从v066重新设计黄红域宏观体积，以平面切削塑造快乐的递进与愤怒的断裂。", "Reject the smoothed v074 mountains and rebuild Yellow and Red macro volumes from v066 using planar cuts for Joy's ascent and Anger's fractures."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("v075建立24个可编辑切削体块；v076追加16次定向平面切削，收整高处地标。蓝域原有23个网格及变换不变。", "v075 builds 24 editable cut volumes; v076 adds 16 directional planar cuts and adjusts elevated landmarks. All 23 original Blue meshes and transforms remain unchanged."),
      text("黄域由前方高地逐级抬升至浮空城；红域采用不规则高差、断裂山脊和峡谷，而非相同的台阶结构。", "Yellow ascends from the foreland toward a floating city; Red uses irregular elevation changes, fractured ridges and ravines instead of the same staircase structure."),
      text("保留三个手动机位，所有新地形关闭平滑法线，不使用圆角、曲面细分或位移。", "Retain all three authored cameras. New terrain has flat face normals with no bevel, curved subdivision or displacement.")
    ],
    checks: [
      { title: text("切削几何", "Planar geometry"), detail: text("v076可见的21块新网格通过闭合性、非零体积和平面法线检查；v066与v075源文件哈希保持不变。", "All 21 visible new meshes in v076 passed closed manifold, nonzero volume and flat-normal checks. The v066 and v075 source file hashes remain unchanged.") },
      { title: text("固定机位渲染", "Fixed camera renders"), detail: text("完成1280×720无云眺望及黄红域灰模图；浮空城与主城堡投影进入各自机位画幅。", "Completed 1280×720 cloud-free overview and regional clay renders; the floating city and main castle project inside their respective camera frames.") }
    ],
    limitations: [
      text("目前是宏观体积草模，黄域仍偏整齐台阶、浮空城与地面间的分离感不足；红域大切面仍待细化，建筑只是尺度占位。未验证实际关卡路径、网格交叠与Unity节点支撑，不替换正式场景。", "This is a macro blockout: Yellow terraces are still too regular and the floating city lacks visual separation; Red's large planes need further cuts, with architecture serving as scale placeholders. Actual level routes, mesh intersections and Unity node support remain unverified. Production scene not replaced.")
    ],
    nextStep: text("围绕三域情绪与母图验收大形体，再细化独立的岩壁切削与建筑。", "Review the macro volumes against the emotion concepts and mother image before refining cliff cuts and architecture."),
    comparison: [],
    gallery: [
      image("worldmap-v076-overview.png", "v076 整体眺望", "v076 overview", "实际Blender无云灰模。", "Actual cloud-free Blender clay render.",1280,720),
      image("worldmap-v076-yellow.png", "黄域：逐级攀升", "Yellow: ascending terraces", "创作者选定的固定机位。", "Creator-authored fixed camera.",1280,720),
      image("worldmap-v076-red.png", "红域：断裂与高差", "Red: fractures and elevation", "创作者选定的固定机位。", "Creator-authored fixed camera.",1280,720)
    ]
  },
  {
    id: "worldmap-v074-sculpt",
    date: "2026-12-01T10:02:52+08:00",
    title: text("世界地图：黄红两域地形塑形试验", "World map: Yellow and Red landform sculpting study"),
    summary: text("从正式Unity地图采用的v066源模型另存v073、v074，重做黄域丘陵与浮空岩体、红域山峰与崖壁；不改动蓝域。", "Create v073 and v074 from the v066 source used by the production Unity map, reshaping Yellow hills and floating stones and Red peaks and cliffs without modifying Blue."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("v073重塑九块主体地貌；v074收束岩壁切面、限制外轮廓、重整法线并重新塑造三块浮空地形。", "v073 reshapes nine primary landforms; v074 refines cliff sections, limits the perimeter, reorganizes normals and reshapes three floating stones."),
      text("在Blender内复现创作者手动选择的三域机位，以同一套模型进行无云灰模检查。", "Reproduce the creator's selected regional camera poses in Blender for cloud-free clay review."),
      text("Unity定向光与深浅笔刷方案已准备，尚未装入正式场景。", "Unity directional lighting and brush contrast changes are prepared but not installed in the production scene.")
    ],
    checks: [
      { title: text("源模型完整性", "Source integrity"), detail: text("v066原文件哈希未变，蓝域网格指纹一致，v074十二块替换网格均通过非流形边检查。", "v066 file hash unchanged, Blue mesh fingerprints unchanged, and all twelve replacement meshes in v074 passed non-manifold edge checks.") },
      { title: text("实际灰模渲染", "Actual clay renders"), detail: text("完成1280×720眺望、黄域与红域灰模截图。", "Completed 1280×720 overview, Yellow and Red clay renders.") }
    ],
    limitations: [
      text("目前仍是待验收的地形试验：红域山体与建筑融合、崖壁大型切面、黄域地标及浮空城仍不够成熟。非流形检查不等于全部网格相交或节点支撑验证。Unity仍在运行，未替换地形、未执行游戏回归。", "This remains an unapproved geometry study: Red mountain/architecture integration, cliff facets, Yellow landmarks and floating ruins need more work. Manifold checks do not establish intersection or node support validity. Unity remains in Play mode; no production terrain replacement or game regression was performed.")
    ],
    nextStep: text("继续核对母图和无云几何，确认地貌后再分域导入并验证节点、光照及实际运行效果。", "Continue comparing cloud-free geometry with the mother reference; after landform review, import by region and validate nodes, lighting and runtime appearance."),
    comparison: [],
    gallery: [
      image("worldmap-v074-overview.png", "v074 无云眺望", "v074 cloud-free overview", "Blender实际灰模，非Unity实机。", "Actual Blender clay render, not Unity gameplay.",1280,720),
      image("worldmap-v074-yellow.png", "v074 黄域手动机位", "v074 Yellow manual view", "新丘陵与浮空岩体，保留机位。", "Revised hills and floating rocks at the retained camera pose.",1280,720),
      image("worldmap-v074-red.png", "v074 红域手动机位", "v074 Red manual view", "新山体与峡谷，保留机位。", "Revised mountains and canyon at the retained camera pose.",1280,720)
    ]
  },
  {
    id: "v067",
    date: "2026-12-01T09:45:00+08:00",
    title: text("纸片设置：恢复笔刷与六页一体化构图", "Paper settings: restored brushwork and six sheet compositions"),
    summary: text("恢复原有双层笔刷、标题及音频行绘制效果，六页色彩区域直接融入同一纸片轮廓。", "Restore original double brush marks, headings and audio row reveals; integrate each page's color composition into its sheet silhouette."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("恢复总标题灰色双笔刷、各页主题色笔刷及音频行双层笔刷原始参数和标题字形；保持原有动效时序。", "Restore original charcoal swooshes, themed double heading brushes, audio row brush parameters and title typography without changing reveal timing."),
      text("六页共用已有纸片材质与轮廓，分别组织金黄音频、蓝色画面、绿色语言、蓝灰键盘、暖橙控制器、深红联系信息的色面；移除与纸面重复的功能区底板。", "Reuse the existing paper material and silhouette, with individually composed gold audio, blue display, green language, slate keyboard, warm orange controller and red contact fields; remove redundant inset plates."),
      text("保留原有选择、悬停、焦点、导航、手柄图示标注及一级暂停菜单，不新增 UI 体系。", "Preserve selection, hover, focus, navigation, controller callouts and collapsed pause menu without introducing another UI system.")
    ],
    checks: [
      {title: text("笔刷恢复专项回归", "Brush restoration regression"), detail: text("恢复阶段六项 PlayMode 测试通过。六页扩展后已截取全部七个视图；后续测试运行器在完成三项后停滞，未取得完整结果。", "Six PlayMode tests passed after brush restoration. All seven views were captured after extending the compositions; the later test runner stalled after three completed tests, so no final suite result was obtained.")},
      {title: text("实机截图", "Runtime captures"), detail: text("七张 Unity 实机截图，595×335，未放大或生成替代画面。", "Seven actual Unity captures at 595×335, without upscaling or generated substitutes.")}
    ],
    limitations: [
      text("六页仍为构图试版；语言、关于页留白较多，未获得最终美术验收；截图分辨率较低，尚未完成全量回归。", "Composition study pending art review; language and contact retain substantial whitespace. Low-resolution captures and incomplete full regression.")
    ],
    nextStep: text("核对六页整体视觉，进一步校准色块比例与内部控件，保留原有笔刷。", "Review all six pages and refine tonal proportions and controls while preserving the brushwork."),
    comparison: [
      image("v066-paper-display.webp", "此前内嵌色块", "Previous inset fields", "色块与纸边独立。", "Fields separate from paper edges.", 1096,616),
      image("v067-paper-display.webp", "一体化纸面", "Integrated sheet", "深蓝面延伸至原纸片轮廓，笔刷恢复。", "Deep blue reaches the original paper contour; brushwork restored.",595,335)
    ],
    gallery: [
      image("v067-paper-audio.webp","音频","Audio","金黄色纸面。","Gold sheet.",595,335),
      image("v067-paper-display.webp","画面","Display","蓝色主题纸面。","Blue themed sheet.",595,335),
      image("v067-paper-language.webp","语言","Language","绿色选择纸面。","Green choice field.",595,335),
      image("v067-paper-keyboard.webp","键盘","Keyboard","蓝灰列表纸面。","Slate list sheet.",595,335),
      image("v067-paper-controller.webp","控制器","Controller","暖橙图示纸面。","Warm diagram sheet.",595,335),
      image("v067-paper-controller-bindings.webp","控制器绑定","Controller bindings","暖橙绑定列表。","Warm binding list.",595,335),
      image("v067-paper-about.webp","关于","Contact","红色品牌与联系区域。","Red brand and contact fields.",595,335)
    ]
  },
  {
    id: "worldmap-manual-views01",
    date: "2026-12-01T01:27:20+08:00",
    title: text("世界地图：采用手动取景的三域镜头", "World map: manually authored regional views"),
    summary: text("直接读取创作者在 Unity Scene 视图中选定的三个透视机位，原样应用至正式场景。", "Capture the creator's three manually selected perspective views from Unity Scene view and apply them to the production scene."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("蓝、黄、红域分别采用手动选定的位置及朝向，俯角约25.647°、29.543°、26.563°，垂直FOV均为60°。", "Use the manually selected positions and orientations for Blue, Yellow and Red, with pitches of approximately 25.647°, 29.543° and 26.563°, and vertical FOV of 60° each."),
      text("保留原有领域退场、镜头过渡、地形及节点数据。原始记录和场景备份保存在本地。", "Preserve domain retreat, camera transitions, terrain and node data. The original captures and scene backup are retained locally.")
    ],
    checks: [
      { title: text("机位核对", "Camera pose verification"), detail: text("正式场景保存成功；三个镜头与手动记录的四元数角度误差为0°（Unity计算精度），完成16:9实际相机渲染。", "Production scene saved; all three reconstructed rotations match the recorded quaternions to Unity's reported zero-degree error. Actual 16:9 camera renders captured.") }
    ],
    limitations: [
      text("16:9取景保留垂直FOV，因编辑器视窗宽高比不同，左右边缘可能略有变化。红域第一个现有节点位于画面下方，暂不擅自改变机位或节点。未执行本轮完整运行回归。", "Preserve vertical FOV at 16:9; horizontal edges may differ from the editor viewport. Red's first existing node projects below the frame; neither its position nor the camera is changed without approval. Full runtime regression is pending.")
    ],
    nextStep: text("以创作者选定的构图为准验收实际游戏画面，再按需调整节点。", "Review the in-game composition against the creator's selected views, then adjust nodes if needed."),
    comparison: [],
    gallery: [
      image("worldmap-manual01-blue.png", "蓝域手动机位", "Blue manual view", "正式配置的16:9 Unity相机渲染。", "16:9 Unity render of the saved camera.",1280,720),
      image("worldmap-manual01-yellow.png", "黄域手动机位", "Yellow manual view", "正式配置的16:9 Unity相机渲染。", "16:9 Unity render of the saved camera.",1280,720),
      image("worldmap-manual01-red.png", "红域手动机位", "Red manual view", "正式配置的16:9 Unity相机渲染。", "16:9 Unity render of the saved camera.",1280,720)
    ]
  },
  {
    id: "v066",
    date: "2026-12-01T01:05:00+08:00",
    title: text("纸片设置页：主题色与功能块面重构", "Paper settings: themed functional composition"),
    summary: text("将美术表达从屏幕明暗试验转向实际功能构图，保留六页各自的主题色。", "Shift from screen-light experiments to authored functional composition, preserving the six existing page palettes."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("将 v065 的屏幕光照降至极弱辅助，按功能组织大面积深浅色块。音频为金黄，画面为蓝，语言为绿，键盘为蓝灰，控制器为橙，关于为红。", "Reduce v065 lighting to a subtle accent and compose large tonal regions by function: gold audio, blue display, green language, slate keyboard, orange controller and red contact."),
      text("画面页深蓝主题区与浅色预览标题形成对比，辅助画面区域留白；音频滑轨与填充加厚并增强区分；键位表移除装饰性行列分割线；控制器图和原标注保留。", "Contrast the deep-blue theme area with pale preview labels, leave accessibility open, strengthen audio tracks, remove decorative binding-table dividers, and preserve controller diagrams and callouts."),
      text("保留已有选中、悬停、焦点下划线、导航、展开收回以及玻璃 UI；不修改未展开的暂停菜单。", "Preserve selection, hover, focus underlines, navigation, morphs and glass UI; leave the collapsed pause menu unchanged.")
    ],
    checks: [
      { title: text("专项回归", "Targeted regression"), detail: text("7/7 PlayMode 通过：四语言标题布局、暂停进入收回、分类快捷键、音频滑块与焦点、主页设置动画。", "7/7 PlayMode tests passed: four-locale headings, pause entry/collapse, category shortcuts, audio slider and focus behavior, title-menu Settings motion.") },
      { title: text("实机截图", "Runtime captures"), detail: text("001 场景截取六个设置页及控制器绑定页，1096×616。", "Capture all six Settings pages and controller bindings in scene 001 at 1096×616.") }
    ],
    limitations: [
      text("仍属块面构图试版，现有控件几何、字体细节及大片纸面留白需要后续视觉验收；未执行全量与多分辨率回归，游戏源码未冻结。", "Composition study pending art review; control geometry, typography details and paper whitespace still need review. Full-suite and multi-resolution testing not performed; game source not frozen.")
    ],
    nextStep: text("依据六页实机效果校准块面比例、主次及控件与纸面的一致性。", "Refine visual proportions, hierarchy and control-to-paper consistency using the six runtime views."),
    comparison: [
      image("v065-paper-after.webp", "上一版局部打光", "Previous lighting study", "明暗与功能区相互独立。", "Lighting and functional areas were independent.", 1107, 623),
      image("v066-paper-display.webp", "功能块面重构", "Functional composition", "按实际功能组织蓝色深浅区域。", "Organize blue tonal areas by actual function.", 1096, 616)
    ],
    gallery: [
      image("v066-paper-audio.webp", "音频", "Audio", "金黄色功能区与高对比滑轨。", "Gold functional areas and contrasting sliders.", 1096, 616),
      image("v066-paper-display.webp", "画面与主题", "Display & theme", "浅蓝设置区、留白辅助区与深蓝主题区。", "Pale blue settings, open accessibility and deep blue theme area.", 1096, 616),
      image("v066-paper-language.webp", "语言", "Language", "绿色选择区域。", "Green selection area.", 1096, 616),
      image("v066-paper-keyboard.webp", "键盘与鼠标", "Keyboard & mouse", "蓝灰功能组，减少装饰细线。", "Slate functional groups with fewer decorative lines.", 1096, 616),
      image("v066-paper-controller.webp", "控制器布局", "Controller layout", "橙色场域包含原控制器图及标注。", "Orange field containing the original diagram and callouts.", 1096, 616),
      image("v066-paper-controller-bindings.webp", "控制器绑定", "Controller bindings", "暖橙分组与保留的键帽控件。", "Warm orange groups and retained binding controls.", 1096, 616),
      image("v066-paper-about.webp", "关于与联系", "About & contact", "红色品牌块及浅色联系区。", "Red brand field and pale contact area.", 1096, 616)
    ]
  },
  {
    id: "worldmap-v066-focus07",
    date: "2026-12-01T00:51:00+08:00",
    title: text("世界地图：三域主视觉重新取景", "World map: regional landmark reframing"),
    summary: text("完成16个Unity试拍机位对照，调整蓝域前进与左转、黄域浮空结构及红域主峰的完整取景。", "Compare 16 actual Unity camera previews and reframe Blue's waterways, Yellow's airborne structures and Red's main summit."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("蓝域机位由(-260,260,430)移至(-70,300,830)，进一步向左看；黄域机位升至(0,1450,950)，完整纳入三处现有浮空岩体；红域改为(810,1020,370)，同时展现山顶城堡、主峰及前方断桥。", "Move Blue's camera forward and turn further left; raise Yellow's camera to include all three existing floating rock structures; frame Red's summit castle, mountain and frontal bridge together."),
      text("三域最终俯角约38.2°、41.9°、29.7°，FOV为60°、54°、55°。仅保存正式场景机位参数，节点、地形和领域退场逻辑不变。", "Final camera pitches are approximately 38.2°, 41.9° and 29.7°, with FOVs of 60°, 54° and 55°. Only production scene camera parameters change; terrain, nodes and domain retreat logic remain unchanged.")
    ],
    checks: [
      { title: text("实际试拍", "Actual editor previews"), detail: text("16张Unity相机渲染已核对；最终三域各四个节点的静态投影位于画面内部。正式场景保存成功。", "Reviewed 16 Unity camera renders; all four nodes per region project inside the selected static view. Production scene saved.") },
      { title: text("运行回归待确认", "Runtime regression pending"), detail: text("已启动三项专项PlayMode测试，但其他脚本导入触发Unity重载，连接中断，未取得最终测试结果。", "Started three targeted PlayMode tests, but concurrent script imports triggered an editor reload and disconnected the test bridge; final results are not confirmed.") }
    ],
    limitations: [
      text("现有黄域浮空部分仍主要是岩体占位模型，城体简陋；蓝域海面边界和远景山脉接缝仍可见。截图为实际编辑器相机渲染，不含运行UI。", "Yellow's floating structures remain rough rock placeholders; Blue's sea boundary and distant mountain seams remain visible. These are actual editor camera renders without runtime UI.")
    ],
    nextStep: text("验收新版机位和游戏内UI，再随后续模型更新调整构图。", "Review the new poses with runtime UI and adapt them as models evolve."),
    comparison: [
      image("worldmap-v066-focus06-red.png", "上一轮红域聚焦", "Previous Red focus", "Focus06运行截图。", "Focus06 runtime capture.",1096,616),
      image("worldmap-v066-focus07-red-preview.png", "新版完整主峰", "New summit framing", "实际Unity编辑器相机渲染。", "Actual Unity editor camera render.",960,540)
    ],
    gallery: [
      image("worldmap-v066-focus07-blue-preview.png", "蓝域水系聚焦", "Blue waterway focus", "向前推进并向左转。", "Forward approach and leftward view.",960,540),
      image("worldmap-v066-focus07-yellow-preview.png", "黄域浮空结构", "Yellow floating structures", "抬高机位后的实际试拍。", "Actual raised-camera preview.",960,540),
      image("worldmap-v066-focus07-red-preview.png", "红域主峰及山城", "Red summit and castle", "实际Unity试拍。", "Actual Unity preview.",960,540)
    ]
  },
  {
    id: "worldmap-v066-focus06",
    date: "2026-12-01T00:36:17+08:00",
    title: text("世界地图：独立聚焦机位与领域退场", "World map: independent regional cameras and domain retreat"),
    summary: text("放弃高空俯拍与原地长焦两个极端，在 Unity 实际试拍九个候选机位，分别确定三域的空间聚焦镜头。", "Replace both steep overhead and stationary telephoto views with independent regional camera poses, after nine candidate previews in Unity."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("蓝域从右侧升高向左下观察灯塔与湖盆，黄域向前升高越过前崖看台地，红域推进观察断桥与城堡前方。正式机位俯角约34.8°、32.5°、30.3°，FOV分别为46°、39°、45.5°。", "Raise the camera to the right of Blue and look leftward into the lighthouse and lake, rise over Yellow's frontal cliff, and approach Red's bridge and castle. Final pitches are approximately 34.8°, 32.5° and 30.3°, with FOVs of 46°, 39° and 45.5°."),
      text("保留崖尖至眺望的一次直接过渡。进入区域后非目标领域的渲染网格沉入云海，返回时恢复；碰撞面、漂移根节点与关卡节点不随退场移动。", "Retain the direct transition from the lookout to the overview. Non-focused regional render meshes descend into the cloud sea and return on exit; collision surfaces, drift roots and level nodes are unchanged."),
      text("机位位置、注视点、视野及领域隔离开关独立存储于场景布局，便于后续模型替换。", "Store camera positions, targets, fields of view and isolation settings separately in the scene layout for future mesh replacement.")
    ],
    checks: [
      { title: text("专项运行回归", "Focused runtime regression"), detail: text("6/6 PlayMode测试通过，覆盖崖尖直达、分域镜头推进、12节点承托与可见性、领域退场与恢复、微动、减少动态效果、营地可达性、旧节点兼容及中途返回。", "All six selected PlayMode tests passed, covering direct lookout entry, regional approach, 12 node supports and visibility, domain retreat and restoration, drift, reduced motion, camp access, legacy node compatibility and interrupted return.") }
    ],
    limitations: [
      text("当前模型仍是v066阶段性地貌。蓝域前方瀑布局部被画面底缘裁切，红域峰顶也被取景裁切，需进一步按美术目标验收。", "The terrain remains interim v066. Blue's frontal cascade is partly cropped at the lower frame edge and Red's summit is cropped; further art review is needed."),
      text("本轮未修改主线关卡、地形网格或节点位置，未执行全量回归和发布构建。", "Mainline levels, terrain meshes and node placement are unchanged. Full regression and release build remain pending.")
    ],
    nextStep: text("在当前独立机位与领域退场机制上进一步校正构图，后续模型更新时独立调整镜头与节点布局。", "Refine composition using the independent camera and retreat system, then adjust camera and node layout independently when the models are updated."),
    comparison: [
      image("worldmap-v066-focus04-yellow.png", "原高位黄域镜头", "Previous elevated Yellow view", "Focus04实机截图。", "Focus04 runtime capture.",1096,616),
      image("worldmap-v066-focus06-yellow.png", "新版黄域空间聚焦", "New Yellow spatial focus", "Focus06正式场景实机截图。", "Focus06 production scene capture.",1096,616)
    ],
    gallery: [
      image("worldmap-v066-focus06-overview.png", "世界总览", "World overview", "三域完整显示。", "All three domains visible.",1096,616),
      image("worldmap-v066-focus06-blue.png", "蓝域右侧斜向聚焦", "Blue oblique focus", "实际选关画面。", "Actual level selection.",1096,616),
      image("worldmap-v066-focus06-yellow.png", "黄域台地聚焦", "Yellow plateau focus", "实际选关画面。", "Actual level selection.",1096,616),
      image("worldmap-v066-focus06-red.png", "红域断桥聚焦", "Red bridge focus", "实际选关画面。", "Actual level selection.",1096,616),
      image("worldmap-v066-focus06-public.png", "公共岛", "Public island", "既有入口保留。", "Existing entry points retained.",1096,616)
    ]
  },
  {
    id: "worldmap-v066-focus04",
    date: "2026-12-01T00:02:20+08:00",
    title: text("世界地图：分域俯视聚焦、四节点与环绕远山", "World map: focused regional views, four nodes and distant mountains"),
    summary: text("按新的区域探索设计收紧三域镜头及节点布局，在现有地形基础上局部修形并补充远山。", "Tighten regional views and node layouts for the exploration direction, refine the western Blue terrain and add distant mountains."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("蓝、黄、红域分别采用49°、48°、46°俯角，取景围绕右前湖泊及灯塔、前中部台地、断桥与城堡前方。", "Use 49°, 48° and 46° camera pitches for Blue's front-right lake and lighthouse, Yellow's forward plateau and Red's bridge and castle approach."),
      text("每域暂配置四个节点，场景布局支持可配置节点数和独立聚焦范围；保留旧关卡ID和存档逻辑。", "Configure four nodes per region with independent scene-authored framing and node counts; retain existing level IDs and save logic."),
      text("在Unity中复制并局部调整蓝域西侧两个原网格，共727个焊接位置，使用相同位移更新承托碰撞面；新增两层后景环绕山脉。原Blender源文件不变。", "Refine 727 welded positions across copies of two western Blue meshes and update matching collider vertices; add two distant mountain arcs. The Blender source remains unchanged.")
    ],
    checks: [
      { title: text("专项运行回归", "Focused runtime regression"), detail: text("两轮各4项PlayMode测试均通过，覆盖12个节点、分域导航及俯角、区域漂移、减少动态效果、营地可达性和旧节点兼容。", "Both rounds passed all four selected PlayMode tests covering 12 nodes, regional navigation and camera pitch, drift, reduced motion, camp access and legacy node compatibility.") }
    ],
    limitations: [
      text("蓝域西侧仅局部修形，未完成母图要求的自然海蚀岩体；远山仍为阶段性轮廓，红域聚焦仍可见部分黄域。", "Western Blue refinement is local and does not yet achieve the reference's natural coastal rock; distant mountains are provisional, and part of Yellow remains visible in the Red view."),
      text("未重构主线关卡、区域营地或存档流程；后续模型替换仍需重新投射节点并验收，未执行全量回归。", "Mainline levels, regional camps and save flow are unchanged; future mesh replacements still require node reprojection and validation. Full regression is pending.")
    ],
    nextStep: text("以四节点及分域聚焦布局为当前基准，后续独立更新模型与构图，推进实际区域关卡制作。", "Use the four-node and focused-view layout as a working baseline; update models and composition independently while developing actual regional levels."),
    comparison: [
      image("worldmap-v066-look03-overview.png", "此前总览", "Previous overview", "Look03实机截图。", "Look03 runtime capture.", 1107,623),
      image("worldmap-v066-focus04-overview.png", "环绕远山总览", "Overview with distant mountains", "Focus04正式场景实机截图。", "Focus04 production scene capture.",1096,616)
    ],
    gallery: [
      image("worldmap-v066-focus04-blue.png", "蓝域右前方聚焦", "Blue front-right focus", "实际游戏内俯视与四节点。", "Actual in-game elevated view and four nodes.",1096,616),
      image("worldmap-v066-focus04-yellow.png", "黄域台地聚焦", "Yellow plateau focus", "实际游戏内俯视与四节点。", "Actual in-game elevated view and four nodes.",1096,616),
      image("worldmap-v066-focus04-red.png", "红域断桥聚焦", "Red bridge focus", "实际游戏内俯视与四节点。", "Actual in-game elevated view and four nodes.",1096,616),
      image("worldmap-v066-focus04-public.png", "公共岛", "Public island", "既有入口保留。", "Existing entrances retained.",1096,616)
    ]
  },
  {
    id: "worldmap-v066-look03",
    date: "2026-11-30T22:40:00+08:00",
    title: text("世界地图：云海絮团、天空与岩体纵深精修", "World map: cloud forms, sky and rock depth refinement"),
    summary: text("保持 v066 地形及独立领域布局，进行两轮云海、天空、结构材质和营地色调实验。", "Retain v066 terrain and independent domains through two iterations of cloud forms, sky, structural pigments and camp palette."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("重建不透明云团，以次级絮团和自遮光表现体积；减少重复排列并补充蓝域海缘絮团后，云实例由331减至166，分为24组漂移云体，远景使用低面数网格。", "Rebuild opaque clouds with secondary puffs and approximate self-shadowing; after reducing repetition and adding Blue sea-rim tufts, reduce 331 instances to 166 in 24 drifting banks, using lower-density distant meshes."),
      text("天空增加高空云纹及冷暖层次；岩体材质加入高度与距离相关的色彩淡化，不使用覆盖全景的半透明灰雾。营地部分材质降低黄绿色亮度。", "Add high-altitude sky patterns and warm/cool layering; introduce height- and distance-dependent opaque rock pigments rather than a translucent fog overlay. Mute selected camp greens."),
      text("保留蓝域独立海面与两处瀑布，三域主体网格、节点位置及漂移逻辑不变。", "Retain Blue's separate sea and two waterfalls; preserve domain geometry, node positions and drift logic.")
    ],
    checks: [
      { title: text("固定镜头审查", "Fixed-camera review"), detail: text("已核对两轮实际 Unity 渲染及无云对照。", "Both iterations of actual Unity renders and a cloud-free comparison were reviewed.") },
      { title: text("专项运行回归", "Focused runtime regression"), detail: text("最终版本4/4 PlayMode 通过，覆盖18个节点、分域导航、领域漂移与减少动态效果、营地可达性及旧节点兼容性。", "The final version passed 4/4 PlayMode tests covering all 18 nodes, regional navigation, drift and reduced motion, camp accessibility, and legacy node compatibility.") }
    ],
    limitations: [
      text("云海仍偏厚重，部分边缘呈规则团块；蓝域海面外缘仍有几何直切感，红域偏粉，母图的自然纵深与厚涂结构尚未达到。", "Cloud banks remain heavy and locally regular; Blue's sea still shows a geometric edge, Red remains pinkish, and the reference's natural depth and painterly structures are not achieved."),
      text("专项运行回归已通过，尚未执行全量回归及发布构建；优化仅为实例数和网格复杂度调整，未测帧率。", "Focused runtime regression passed; full regression and release build remain pending. Optimization concerns instance counts and mesh density, not measured frame-rate gains.")
    ],
    nextStep: text("继续精修云体轮廓、海云交界和远景质感，不重新推翻地形。", "Refine cloud silhouettes, the sea-cloud boundary and distant textures without rebuilding terrain."),
    comparison: [
      image("worldmap-v066-look02-main.png", "Look02 上轮效果", "Previous look", "实际固定镜头。", "Actual fixed-camera render.", 1280, 720),
      image("worldmap-v066-look03-final.png", "Look03 本轮最终候选", "Look03 final candidate", "实际固定镜头，补充海缘云团。", "Actual fixed-camera render with revised sea-rim clouds.", 1280, 720)
    ],
    gallery: [
      image("worldmap-v066-look03-first.png", "第一轮絮团实验", "First cotton-cloud iteration", "云实例较多，排列重复。", "Dense and repetitive cloud instances.", 1280, 720),
      image("worldmap-v066-look03-main.png", "第二轮云海实验", "Second cloud iteration", "补充海缘云团前的固定镜头。", "Fixed camera before adding sea-rim tufts.", 1280, 720),
      image("worldmap-v066-look03-final-no-cloud.png", "无云结构对照", "Cloud-free structure", "最终候选的实际 Unity 渲染。", "Actual Unity render of the final candidate.", 1280, 720),
      image("worldmap-v066-look03-overview.png", "游戏内眺望", "Runtime outlook", "正式场景运行截图。", "Production scene capture.", 1107, 623),
      image("worldmap-v066-look03-blue.png", "蓝域", "Blue region", "实际选关界面。", "Actual level selection.", 1107, 623),
      image("worldmap-v066-look03-yellow.png", "黄域", "Yellow region", "实际选关界面。", "Actual level selection.", 730, 411),
      image("worldmap-v066-look03-red.png", "红域", "Red region", "实际选关界面。", "Actual level selection.", 730, 411),
      image("worldmap-v066-look03-public.png", "公共岛", "Public island", "实际入口界面。", "Actual entry interface.", 730, 411)
    ]
  },
  {
    id: "v065",
    date: "2026-11-30T22:36:00+08:00",
    title: text("纸面局部明暗构成试验", "Localized tonal composition study"),
    summary: text("去掉宽幅渐变，以局部硬边明暗与大片稳定底色组织整页。", "Replace broad gradients with localized hard-edged contrast and large stable midtone regions."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("保持全屏共享坐标与材质，移除径向柔和衰减；左上亮区、右下暗区与大面积中间调分别构成，边界只保留像素级抗锯齿。", "Retain shared screen coordinates and material, remove radial falloff, and compose localized upper-left light and lower-right shadow against a broad midtone, with pixel-scale edge antialiasing."),
      text("不改几何、排版、交互、展开收回及玻璃体系。", "Preserve geometry, layout, interaction, morphs and glass UI.")
    ],
    checks: [
      { title: text("专项回归", "Targeted regression"), detail: text("4/4 PlayMode 通过，已核对实机截图。", "4/4 PlayMode tests passed; runtime capture reviewed.") }
    ],
    limitations: [
      text("当前仍为简单几何明暗试验，厚涂气质、色块轮廓与功能区整体关系待确认，小控件保持原材质；未执行全量及多分辨率回归。", "Still a simple geometric tonal study; painterly composition and functional grouping remain pending. Small controls retain original materials. Full-suite and multi-resolution QA not run.")
    ],
    nextStep: text("以局部明暗为基础，继续校准色块构图。", "Refine the localized tonal composition after review."),
    comparison: [
      image("v064-paper-after.webp", "上一版柔和渐变", "Previous soft gradient", "大范围连续衰减。", "Broad continuous falloff."),
      image("v065-paper-after.webp", "局部明暗试验", "Localized tonal study", "大面积稳定色值与硬边明暗。", "Stable large tonal regions and crisp boundaries.")
    ],
    gallery: [
      image("v065-paper-after.webp", "设置页运行截图", "Settings runtime capture", "局部受光与背光。", "Localized light and shade.")
    ]
  },
  {
    id: "worldmap-v066-look02",
    date: "2026-11-30T22:24:39+08:00",
    title: text("世界地图：独立情绪领域与结构着色", "World map: independent emotional domains and structural pigments"),
    summary: text("沿用 v066 原地形，恢复蓝域瀑布，取消全局海面，改为独立领域与实体云海，并加入极缓慢的领域微动。", "Retain v066 terrain, restore Blue cascades, replace the global ocean with independent domains and opaque cloud banks, and introduce subtle domain drift."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("蓝域保留限定范围的海面及上层湖水，两处原始瀑布使用独立白色下落水材质；全局海面停用。19 组实体云体填充域间及底部，不使用半透明灰雾。", "Confine sea and lake water to Blue and restore both original cascades with dedicated white descending-water materials. Disable the global ocean and fill the spaces between and below domains with 19 opaque cloud banks, without translucent haze."),
      text("对照母图重做天空及98个结构渲染器的着色，区分金黄台面与蓝灰岩壁、蓝域水岸与断崖、红色峰脊与深色建筑，并在山脚加入冷色过渡。", "Refer to the concept for a new sky and structural pigmentation on 98 renderers: gold plateau versus slate cliffs, Blue shore versus cliffs, and Red peaks versus dark architecture, with cooler lower rock."),
      text("三个领域及云层独立缓慢漂移，节点坐标、路线及对应碰撞面同步移动，尊重减少动态效果设置。", "Domains and cloud banks drift slowly and independently; nodes, routes and collision surfaces stay aligned, respecting reduced-motion settings.")
    ],
    checks: [
      { title: text("专项运行回归", "Focused runtime regression"), detail: text("四项 PlayMode 测试全部通过：领域微动与减少动态效果、18个节点与分域导航、营地可达性及旧节点兼容。", "Four selected PlayMode tests passed: independent drift and reduced motion, all 18 nodes and regional navigation, camp accessibility, and legacy node compatibility.") },
      { title: text("实际效果", "Actual captures"), detail: text("同一固定镜头的有云、无云及另一水流时刻截图；另有整体和各区域实际运行截图。", "Fixed-camera captures with and without clouds and at another water animation time, plus production runtime overview and regional captures.") }
    ],
    limitations: [
      text("云体仍偏大、光滑，絮边及红域右侧云海连续性待修；天空仍偏简洁，山体切片与厚涂细节距离母图较远。营地保持原样。", "Clouds remain oversized and smooth, with fringes and continuity on the Red side needing work; sky remains simple, and faceted terrain still lacks the concept's painterly detail. Camp is unchanged."),
      text("动态水为材质动画，不是流体物理模拟；未进行全量回归或发布构建。", "Moving water is shader animation, not fluid simulation. Full regression and a release build have not been completed.")
    ],
    nextStep: text("继续以母图核对云层大小、纵深与天空，精修结构色彩和水流，不重做 v066 地形。", "Refine cloud scale and depth, sky, structural pigments and water flow against the concept without rebuilding v066 terrain."),
    comparison: [
      image("worldmap-v066-look01-main.png", "Look01 全局海面", "Look01 global ocean", "上轮固定镜头。", "Previous fixed-camera capture.", 1280, 720),
      image("worldmap-v066-look02-main.png", "Look02 独立领域", "Look02 independent domains", "本轮真实 Unity 渲染。", "Actual Unity render.", 1280, 720)
    ],
    gallery: [
      image("worldmap-v066-look02-no-cloud.png", "无云结构对照", "Cloud-free structural comparison", "海面仅位于蓝域。", "Sea confined to Blue.", 1280, 720),
      image("worldmap-v066-look02-water-later.png", "动态水另一时刻", "Water at another time", "实际材质动画采样。", "Actual shader-animation sample.", 1280, 720),
      image("worldmap-v066-look02-overview.png", "游戏内眺望", "Runtime outlook", "正式场景截图。", "Production scene capture.", 1107, 623),
      image("worldmap-v066-look02-blue.png", "蓝域与瀑布", "Blue and cascades", "实际选关界面。", "Actual level selection.", 1107, 623),
      image("worldmap-v066-look02-yellow.png", "黄域结构着色", "Yellow structural pigments", "金黄台面和蓝灰断崖。", "Gold plateau and slate cliffs.", 1107, 623),
      image("worldmap-v066-look02-red.png", "红域与云海", "Red and cloud sea", "实际选关界面。", "Actual level selection.", 1107, 623),
      image("worldmap-v066-look02-public.png", "公共岛", "Public island", "实际入口界面。", "Actual entry interface.", 1107, 623)
    ]
  },
  {
    id: "v064",
    date: "2026-11-30T22:00:00+08:00",
    title: text("纸片 UI 统一屏幕光照", "Shared screen-space paper lighting"),
    summary: text("取消每张卡片重复的斜切明暗，改为整屏共享的连续虚拟光照。", "Replace repeated per-card diagonal shading with a continuous shared screen-space light field."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("纸面以实际屏幕坐标采样同一宽幅光源，保持宽高比校正及原透明度；设置主纸面、六张分类标签、画面页三个分区底板共享材质。", "Sample one broad light in screen coordinates with aspect correction and unchanged alpha; share a material across the Settings sheet, six tabs and three display-page section backgrounds."),
      text("保留纸片几何、布局、展开收回、焦点及交互；未展开暂停与玻璃 UI 不变。", "Preserve paper geometry, layout, morphs, focus and interactions; collapsed pause and glass UI unchanged.")
    ],
    checks: [
      { title: text("专项回归", "Targeted regression"), detail: text("4/4 PlayMode 通过，检查六标签共享材质、暂停展开收回、分类导航及主菜单设置。", "4/4 PlayMode tests passed, including shared tab material, pause morph, category navigation and main-menu Settings.") }
    ],
    limitations: [
      text("小控件仍保留原材质，暗部相对偏亮；当前光源位置和衰减是试验参数，待美术确认。全量、多分辨率回归未执行。", "Small controls retain original materials and appear relatively bright in shadow. Light position and falloff are trial parameters pending art review. Full-suite and multi-resolution QA remain outstanding.")
    ],
    nextStep: text("确认整屏光场及明暗强度，再按视觉职责扩大纸面材质覆盖。", "Review the global light field and contrast before extending paper material coverage by visual role."),
    comparison: [
      image("v063-paper-after.webp", "上一版重复明暗", "Previous repeated shading", "每张卡片独立分区。", "Independent planes on each card."),
      image("v064-paper-after.webp", "共享光照", "Shared lighting", "实际屏幕坐标统一取光。", "One light field in screen coordinates.")
    ],
    gallery: [
      image("v064-paper-before.webp", "无着色对照", "Unshaded comparison", "同一运行场景，恢复默认材质。", "Same runtime scene with default materials."),
      image("v064-paper-after.webp", "整屏光照", "Screen-space lighting", "主纸面、分类标签与功能区共享连续明暗。", "Continuous lighting across the sheet, tabs and section backgrounds.")
    ]
  },
  {
    id: "v063",
    date: "2026-11-30T21:45:00+08:00",
    title: text("纸面明暗 Shader 初次试验", "First paper-surface shading study"),
    summary: text("保留现有纸片几何与交互，试验同一纸面内的三阶明暗。", "Study three tonal planes on the existing paper geometry without changing interaction."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("新增可选用的 PaperSurface Shader，使用独立局部 UV、三阶明度与可调分区方向，保持原有透明度、Sprite 坐标和裁切。", "Add an opt-in PaperSurface shader with independent local UVs, three tones and adjustable plane direction, preserving alpha, sprite coordinates and clipping."),
      text("仅设置主纸面及六张分类标签应用；暂停卡片展开时逐渐引入着色，收回恢复原材质，玻璃 UI 不变。", "Apply only to the Settings sheet and six tabs; fade shading in with the existing pause-card morph and restore the original material on collapse. Glass UI unchanged.")
    ],
    checks: [
      { title: text("专项回归", "Targeted regression"), detail: text("4/4 PlayMode 通过，包含暂停展开收回、材质恢复、分类导航及主菜单设置。", "4/4 PlayMode tests passed, covering pause expansion/collapse, material restoration, category navigation and main-menu Settings.") }
    ],
    limitations: [
      text("第一版斜向明暗有扫光感，内部功能分区仍为原有平涂；这是待美术确认的试验，不是全局纸片定稿。未执行全量或全分辨率验收，场景既有缺失脚本等警告仍存在。", "The first diagonal planes can read like a light sweep; interior groups retain their original flat fill. This is a study pending art review, not a global redesign. Full-suite and all-resolution validation remain outstanding; existing scene warnings remain.")
    ],
    nextStep: text("确认大明暗是否符合秩序与体块方向，再决定内部色块重构。", "Review tonal composition before redesigning interior color masses."),
    comparison: [
      image("v063-paper-before.webp", "原纸面", "Original paper", "相同场景，默认材质。", "Same scene, default material."),
      image("v063-paper-after.webp", "三阶明暗试验", "Three-tone study", "相同场景，新纸面着色。", "Same scene, new surface shading.")
    ],
    gallery: [
      image("v063-paper-after.webp", "三阶明暗试验", "Three-tone study", "新纸面着色运行截图。", "Runtime capture of the new paper shading.")
    ]
  },
  {
    id: "worldmap-v066-look01",
    date: "2026-11-30T22:05:47+08:00",
    title: text("世界地图：v066 光影、实体云与动态水效果实验", "World map: v066 lighting, solid clouds and moving water"),
    summary: text("冻结 v066 地形，在正式 Unity 场景中进行两轮视觉实验，独立制作方向性材质、纯净天空、实体白云与动态水。", "Freeze v066 terrain and run two visual studies in the production Unity scene, using separate directional materials, clear sky, solid white clouds and moving water."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("保留三域网格与节点位置，使用新的方向性地形材质，强化大块明暗并移除天空中的旧三色渐变和装饰。", "Retain regional meshes and nodes, strengthen broad directional shading and remove the previous decorated three-colour sky."),
      text("生成四组不透明实体云网格；第二轮调整云层位置和体积。扩展海面覆盖范围，加入动态水纹、瀑布与上层湖岸白沫实验。", "Generate four opaque mesh cloud banks and revise their positions and volume. Extend sea coverage and test animated strokes, waterfalls and upper-lake shore foam.")
    ],
    checks: [
      { title: text("专项运行回归", "Focused runtime regression"), detail: text("18 个节点与分域导航、营地可达性及旧节点兼容三项 PlayMode 测试全部通过。", "All three selected PlayMode tests passed: 18 nodes and regional navigation, camp accessibility and legacy node compatibility.") },
      { title: text("效果对照", "Look comparison"), detail: text("实际 Unity 固定主镜头有云、无云及不同时刻水面截图，另有五张正式场景运行截图。", "Actual fixed-camera Unity captures with and without clouds, two water animation times, and five production runtime captures.") }
    ],
    limitations: [
      text("仍为实验效果：白云偏团块化且局部与地形相交，絮边不够自然，山体仍有低多边形沙盘感。天空与海平线衔接、营地美术尚需调整。", "Experimental look only: cloud banks remain lumpy with local terrain intersections, fringes need refinement, and terrain still reads as low-poly. Horizon and camp art need work."),
      text("水为方向性动态材质及岸边白沫网格，未实现真实流体模拟或完整自然河道流向场；未执行全量回归与发布构建。", "Water uses directional animated shaders and shoreline foam geometry, not physical fluid simulation or a complete natural river flow field. Full regression and release build remain pending.")
    ],
    nextStep: text("对照原始母图判断光影与云层尺度，继续减少云块贴附感、调整天空海平线与营地；不改变 v066 地貌。", "Review lighting and cloud scale against the original concept, reduce attached-cloud appearance and refine sky, horizon and camp without altering v066 terrain."),
    comparison: [
      image("worldmap-v066-unity-editor.png", "原 v066 Unity 效果", "Original v066 Unity look", "实际旧固定镜头。", "Actual previous fixed-camera render.", 1280, 720),
      image("worldmap-v066-look01-main.png", "新版效果实验", "New look study", "实际 Unity 渲染。", "Actual Unity render.", 1280, 720)
    ],
    gallery: [
      image("worldmap-v066-look01-no-cloud.png", "无云效果", "Cloud-free look", "相同固定镜头。", "Same fixed camera.", 1280, 720),
      image("worldmap-v066-look01-water-later.png", "动态水另一时刻", "Water at another time", "同镜头的动画材质采样。", "Animated material at the same camera.", 1280, 720),
      image("worldmap-v066-look01-overview.png", "游戏内眺望", "Runtime outlook", "正式场景截图。", "Production scene capture.", 1107, 623),
      image("worldmap-v066-look01-blue.png", "蓝域", "Blue region", "实际选关界面。", "Actual level selection.", 1107, 623),
      image("worldmap-v066-look01-yellow.png", "黄域", "Yellow region", "实际选关界面。", "Actual level selection.", 1107, 623),
      image("worldmap-v066-look01-red.png", "红域", "Red region", "实际选关界面。", "Actual level selection.", 1107, 623),
      image("worldmap-v066-look01-public.png", "公共岛", "Public island", "实际入口界面。", "Actual entry interface.", 1107, 623)
    ]
  },
  {
    id: "worldmap-v066-unity",
    date: "2026-11-30T21:47:12+08:00",
    title: text("世界地图：v066 三色地貌接入正式 Unity 场景", "World map: v066 regional terrain integrated into Unity"),
    summary: text("暂停后续地貌重建实验，按用户指定的 v066 原始三色版本替换正式世界地图，重新布置选关节点，保留营地及公共岛的现有功能。", "Pause later terrain rebuilds and replace the production world map with the requested original v066 regional palette, relocating level nodes while retaining camp and public-island functions."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("导入 102 个可见模型网格与六组实际承托面，保持源模型比例、法线和原始分区材质；不导入云雾、导引代理或比例参考人物。", "Import 102 visible model meshes and six support surfaces, preserving source scale, normals and regional materials; exclude cloud previews, guides and scale-reference avatar."),
      text("替换 WorldMap 场景的旧远景主体；保留营地、NPC、私人小屋及现有交互，适配固定眺望镜头、分域取景、公共岛位置和 18 个节点。", "Replace the legacy vista in WorldMap, retaining the camp, NPCs, cottage and existing interactions; adapt the fixed outlook, regional framing, public-island placement and 18 nodes.")
    ],
    checks: [
      { title: text("实际碰撞面", "Actual collision surfaces"), detail: text("18 个节点全部命中对应承托面，预定 1.5 m 抬高量误差小于 0.15 m。", "All 18 nodes hit their designated support surfaces; their intended 1.5 m lift is accurate within 0.15 m.") },
      { title: text("PlayMode 专项", "Focused PlayMode"), detail: text("三项测试全部通过：新地图节点及选域导航、营地入口与居民可达性、旧自定义节点坐标兼容。实际运行截取五个视图。", "All three selected tests passed: authored nodes and regional navigation, camp accessibility, and legacy custom node positions. Five runtime views were captured.") }
    ],
    limitations: [
      text("当前为阶段性游戏内替换，未通过最终美术验收；仍使用旧营地和天空，红域低处节点离底栏较近，路线标记的远景可读性待精修。", "This is an interim in-game replacement, not final art approval. The legacy camp and sky remain; the lower Red node is close to the footer and distant route marks need readability review."),
      text("未完成正式动态水和实体白云，也未执行全部世界地图回归或发布构建。", "Production moving water and opaque white clouds remain unimplemented; the full world-map regression suite and release build have not run.")
    ],
    nextStep: text("检查各域节点卡片避让、红域镜头、公共岛及营地与三色地形的衔接；保留当前玩法流程。", "Review card clearance, Red-region framing and the public island and camp transition; preserve current gameplay flows."),
    comparison: [
      image("worldmap-v066-unity-editor.png", "Unity 固定主镜头", "Unity fixed overview", "实际编辑器相机渲染，不含运行 UI。", "Actual editor camera render without runtime UI.", 1280, 720),
      image("worldmap-v066-unity-overview.png", "游戏内眺望", "Runtime outlook", "正式 WorldMap 场景运行截图。", "Runtime capture of the production WorldMap scene.", 1107, 623)
    ],
    gallery: [
      image("worldmap-v066-unity-blue.png", "蓝域节点", "Blue nodes", "实际选关界面。", "Actual expedition interface.", 1107, 623),
      image("worldmap-v066-unity-yellow.png", "黄域节点", "Yellow nodes", "地面与浮空节点重新定位。", "Relocated ground and airborne nodes.", 1107, 623),
      image("worldmap-v066-unity-red.png", "红域节点", "Red nodes", "保留未开放状态。", "Existing unavailable-level state retained.", 1107, 623),
      image("worldmap-v066-unity-public.png", "公共岛入口", "Public island", "保留创作及多人入口。", "Creator and multiplayer entry points retained.", 1107, 623)
    ]
  },
  {
    id: "worldmap-v072",
    date: "2026-11-30T21:18:38+08:00",
    title: text("世界地图：连续岩床与分级水系重建", "World map: continuous bedrock and stepped drainage"),
    summary: text("放弃旧岩块拼接路线，从 v068 独立重建 v070、v071、v072，保留母图构图与建筑位置，重新组织蓝域地貌和水系。", "Branch from v068 for three independent terrain rebuilds, v070–v072, replacing the assembled mainland while preserving the reference composition and landmarks."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("v070 将旧主体地形与水面归档，建立单一闭合大陆岩床，按地形和水位交线生成河流、湖泊与东侧溪流。首轮仍过平。", "v070 archives the old mainland and water meshes, builds continuous closed bedrock and derives river, lake and eastern creek surfaces from terrain intersections. The first study remains too flat."),
      text("v071 引入两级台地，上层湖泊 −250 m、下层水域 −282 m、海面 −320 m，形成分级落水；保留灯塔、石桥及固定主镜头。", "v071 introduces two rock terraces with an upper lake at −250 m, lower pool at −282 m and sea at −320 m, retaining the lighthouse, bridge and fixed overview."),
      text("v072 增加后方连续山脊，调整岩面方向与桥头承托，按接收水面重建三个瀑布的落点。", "v072 adds connected hinterland ridges, revises cliff orientation and bridge supports, and rebuilds the three cascade endpoints against receiving water surfaces.")
    ],
    checks: [
      { title: text("保存模型复查", "Saved-model verification"), detail: text("v072 主体岩床顶面 11735 顶点、23276 三角面，闭合岩床非流形边为零。三类水面合计 2209 个三角面中心采样均未发现缺床或岩体高于水面。", "v072 has 11,735 top vertices and 23,276 top triangles, with zero non-manifold bedrock edges. All 2,209 water-triangle centre samples have a bed and no rock above the surface.") },
      { title: text("瀑布与建筑", "Cascade and landmark contacts"), detail: text("三个瀑布顶部采样与上游水面重合，底部采样距离接收水面约 0.035 m；灯塔与两个桥头的承托点检查完成。54 台原摄像机保留。", "Cascade top samples coincide with upstream surfaces; foot samples are about 0.035 m from receiving water. Lighthouse and both bridge support points are checked. All 54 original cameras are retained.") }
    ],
    limitations: [
      text("v070、v071 为过程实验，v072 仍是候选而非验收版本。地势仍偏平，山脊具有人工台阶感，宏大切片岩体与侵蚀形态尚不符合母图。", "v070 and v071 are intermediate studies; v072 remains an unapproved candidate. Terrain is still too flat, ridges look stepped, and monumental sliced rock and erosion do not yet match the reference."),
      text("已准备 FlowUV，但未加入正式动态水、蓝金厚涂材质或实体白云；未替换 Unity 地图。", "FlowUV is prepared, but production moving water, painterly blue-gold materials and opaque white clouds are not implemented. The Unity map is unchanged.")
    ],
    nextStep: text("继续重塑连续岩床的大切面、海岸断层和山脊起伏，以无云灰模和母图对照判断自然度，再进入动态水与材质阶段。", "Continue shaping the bedrock's large fault faces, coast and ridges. Compare cloud-free geometry with the concept before moving to animated water and materials."),
    comparison: [
      image("worldmap-v068-main.png", "v068 回退基准", "v068 rollback baseline", "原机位，旧地貌整体降高。", "Original camera; lowered legacy terrain.", 1248, 702),
      image("worldmap-v072-main.png", "v072 重建候选", "v072 rebuilt candidate", "同一固定机位，未通过美术验收。", "Same fixed camera, not art-approved.", 1248, 702)
    ],
    gallery: [
      image("worldmap-v070-main.png", "v070 主视", "v070 overview", "连续岩床首轮。", "First continuous bedrock study.", 1248, 702),
      image("worldmap-v070-close.png", "v070 局部", "v070 close view", "单层湖盆仍偏人工。", "Single basin still looks artificial.", 1248, 702),
      image("worldmap-v070-top.png", "v070 俯视", "v070 top view", "首轮地貌与水路。", "First terrain and drainage layout.", 1248, 702),
      image("worldmap-v071-main.png", "v071 主视", "v071 overview", "高低台地实验。", "Stepped terrace study.", 1248, 702),
      image("worldmap-v071-close.png", "v071 局部", "v071 close view", "两级湖泊与落水。", "Two pools and cascades.", 1248, 702),
      image("worldmap-v071-top.png", "v071 俯视", "v071 top view", "三级水面与地貌关系。", "Three water elevations and terrain.", 1248, 702),
      image("worldmap-v072-close.png", "v072 蓝域局部", "v072 blue close view", "山脊、桥头及瀑布修整。", "Revised ridges, bridgeheads and cascades.", 1248, 702),
      image("worldmap-v072-top.png", "v072 蓝域俯视", "v072 blue top view", "后方山脊与水路检查。", "Hinterland and drainage inspection.", 1248, 702),
      image("worldmap-v072-color.png", "v072 分区色预览", "v072 regional colour preview", "基础分区色，非正式美术。", "Basic regional colours, not production art.", 1248, 702)
    ]
  },
  {
    id: "worldmap-v069",
    date: "2026-11-30T21:04:00+08:00",
    title: text("世界地图：撤回地貌修改与降高对照", "World map: terrain rollback and elevation comparison"),
    summary: text("v067 地貌被否决，回到 v057 建立 v068；v069 继续尝试岸线和岩崖调整，但仍未达到自然度要求。", "Reject the v067 terrain, return to v057 for v068, then test further shoreline and cliff edits in v069 without achieving the desired natural form."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("v068 将蓝域 17 个可见主体网格整体降低 25 m，保留原始拓扑、灯塔、石桥与固定镜头，海面保持 −320 m，湖面降至 −250 m，调整瀑布高度。", "v068 lowers 17 visible Blue meshes by 25 m without changing their topology, retaining the landmarks and fixed overview. Sea remains at −320 m, lake becomes −250 m and falls are shortened."),
      text("v069 对原有地形和水岸施加共同平面变形，并调整朝海岩崖，未新增拼接岩块。", "v069 deforms existing rock and water boundaries together and reshapes the seaward escarpment without introducing assembled rock blocks.")
    ],
    checks: [
      { title: text("拓扑与水岸", "Topology and shoreline"), detail: text("v068 保留移动网格拓扑。v069 对应水面采样 2528 个，2523 个仍命中水面，其中未发现新增岩体穿出，另有 5 个采样点丢失。", "v068 retains moved mesh topology. Of 2,528 corresponding wet samples in v069, 2,523 still hit water without new rock protrusions; five samples were lost.") }
    ],
    limitations: [
      text("v068 仅为回退与降高基准；v069 仍有蓄水池、围墙与独立岩块感，并出现局部水岸接缝，自审未通过。两版均不作美术定稿。", "v068 is only a rollback and elevation baseline. v069 retains artificial basin walls and isolated rock shapes, with local shoreline seams; neither is art-approved."),
      text("动态水实验不继承至本轮，Unity 地图不变。", "The moving-water experiment is not carried into this round; the Unity map remains unchanged.")
    ],
    nextStep: text("不再修补旧网格，改为在 v068 标高与构图约束下重建蓝域主体岩床。", "Stop patching legacy meshes and rebuild the Blue mainland under v068's elevation and composition constraints."),
    comparison: [
      image("worldmap-v067-main.png", "v067 否决版本", "Rejected v067", "地貌与水岸关系被破坏。", "Disrupted terrain and shoreline relationships.", 1248, 702),
      image("worldmap-v068-main.png", "v068 降高基准", "v068 elevation baseline", "恢复 v057 地貌。", "Restore the v057 terrain.", 1248, 702)
    ],
    gallery: [
      image("worldmap-v068-close.png", "v068 局部", "v068 close view", "恢复旧岩体与水系。", "Restored legacy rocks and water.", 1248, 702),
      image("worldmap-v068-top.png", "v068 俯视", "v068 top view", "降高后的原有平面关系。", "Original plan after lowering.", 1248, 702),
      image("worldmap-v069-main.png", "v069 主视", "v069 overview", "岸线试验，自审未通过。", "Shoreline study, not art-approved.", 1248, 702),
      image("worldmap-v069-close.png", "v069 局部", "v069 close view", "仍有人工围墙感。", "Artificial enclosure remains.", 1248, 702),
      image("worldmap-v069-top.png", "v069 俯视", "v069 top view", "岩岸与水面共同变形。", "Shared rock and water deformation.", 1248, 702)
    ]
  },
  {
    id: "v062",
    date: "2026-11-30T21:05:00+08:00",
    title: text("玻璃 UI 阶段冻结与浏览比例定稿", "Glass UI design freeze and browser proportions"),
    summary: text("恢复独立分页器，适度收紧外部留白；统一玻璃设计职责、光学、圆角与布局，建立阶段冻结基线。", "Restore external pagination with balanced margins; establish the shared glass roles, optics, corners and layout as a frozen development baseline."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("三套浏览页统一底部留白为 68 参考像素，分页高度 36，与面板间隔 14；恢复面板悬浮感，取消内部额外分页预留。", "Set a shared bottom margin of 68 reference pixels, footer height 36 and panel-to-footer gap 14. Remove the internal footer reservation."),
      text("保留 v061 的中性玻璃、薄控件、快速切换坐标修复、在线独立横栏及原有交互。", "Preserve v061 neutral glass, thin controls, rapid-switch coordinate fix, separate online query strip and interactions."),
      text("玻璃按视觉职责统一，不限制固定层数；完整玻璃与薄控件共用光学，连续圆角按尺寸分级，密集键帽和内容卡片保留必要填充。工作台保留 v059 横栏留白。", "Share optics across full and thin glass by visual role, with size-based continuous corners and appropriate content/keycap fills, rather than a fixed layer count. Retain v059 workbench strip spacing."),
      text("游戏源码与设计契约已归档至 d3ad1a3；后续进入维护阶段，优先复用现有 UI 体系，不再进行无目的的全局玻璃重构。", "Game source and design contracts are archived in d3ad1a3. Enter maintenance, reuse the existing UI system, and avoid further unneeded global glass redesigns.")
    ],
    checks: [
      { title: text("专项回归", "Targeted regression"), detail: text("6/6 PlayMode 通过，检查外置分页间距及九宫格切换。", "6/6 PlayMode tests passed, including footer spacing and grid switching.") },
      { title: text("阶段归档", "Source freeze"), detail: text("游戏源码冻结提交 d3ad1a3 已推送并核对远端哈希；现行 UI 契约与工作台、浏览布局及相关测试一并归档。", "Source freeze commit d3ad1a3 was pushed and its remote hash verified; current UI contracts, workbench/browser layout and related tests are archived.") }
    ],
    limitations: [
      text("满载为测试数据，未执行全量及全分辨率回归。", "Full-capacity captures use fixtures; full regression and all resolutions remain unverified."),
      text("阶段设计冻结不等同于发行或最终美术验收；叠层弹窗透影、结算视觉归属及真实设备验证仍待处理。", "A design freeze is not a release or final art approval. Stacked-dialog ghosting, results styling and physical-device validation remain open.")
    ],
    nextStep: text("保持玻璃基线，后续按卡片与实际玩法需求局部精修。", "Maintain the glass baseline and refine individual cards as gameplay requires."),
    comparison: [
      image("v061-creator-grid.webp", "原内置分页", "Previous internal footer", "修改前。", "Before."),
      image("v062-creator.webp", "独立分页", "External footer", "修改后。", "After.")
    ],
    gallery: [
      image("v062-workshop.webp", "创意工坊", "Workshop", "满载测试数据。", "Full fixture grid."),
      image("v062-local.webp", "本地同屏", "Local browser", "统一底部比例。", "Shared bottom proportions."),
      image("v062-online.webp", "在线多人", "Online browser", "保留独立横栏。", "Separate query strip retained.")
    ]
  },
  {
    id: "v061",
    date: "2026-11-30T20:55:00+08:00",
    title: text("浏览页玻璃与工作台视觉统一", "Align browser glass with the workbench"),
    summary: text("统一主面板透射、恢复薄玻璃工具控件，并将分页纳入主体面板。", "Align main-panel transmission, restore thin optical controls and integrate pagination."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("主浏览面板统一使用 68% 中性深色混合，关闭历史蓝紫渐变，复用编辑器玻璃 Shader、反光及模糊参数；搜索和主要工具恢复薄玻璃，保留金色主要操作、分类反馈和封面内容。", "Use 68% neutral dark tint on browser plates, remove legacy colour gradients, and reuse editor shader optics. Restore thin optical search and tools while preserving gold actions, category feedback and covers."),
      text("屏幕底部外部留白从 100 收至 32 参考像素，分页及状态融入左侧面板；九宫格与五条列表容量、在线独立横栏和交互保留。", "Reduce external bottom space from 100 to 32 reference pixels and integrate footer controls. Preserve grid/list capacity, independent online query strip and interactions."),
      text("修复快速切换视图时旧淡入动画恢复旧坐标的缺陷，三套浏览页共享布局前保护，不改动画参数。", "Restore outgoing animation geometry before relayout, preventing stale card positions after rapid view changes without changing animation parameters.")
    ],
    checks: [
      { title: text("定向回归", "Targeted regression"), detail: text("7/7 初测、4/4 控件复测、6/6 最终浏览页复测通过；工坊九宫格坐标断言通过。", "7/7 initial tests, 4/4 control retests and 6/6 final browser retests passed, including workshop grid coordinates.") }
    ],
    limitations: [
      text("浏览页依然采样静态美术背景，和编辑器实时场景存在自然光学差异。满载使用测试数据，工坊测试关卡无实际封面。未执行全量或全分辨率验收。", "Static browser art differs optically from the live editor scene. Full-capacity screenshots use fixtures, with no real workshop covers. Full-suite and all-resolution validation remain outstanding.")
    ],
    nextStep: text("按实机确认通透程度、工具视觉和底部空间。", "Review runtime glass transmission, tool appearance and footer space."),
    comparison: [
      image("v060-creator-grid.webp", "原浏览比例", "Previous browser proportions", "外置分页与历史玻璃底色。", "External pager and legacy tint."),
      image("v061-creator-grid.webp", "统一后的玻璃", "Unified browser glass", "分页融入玻璃面板。", "Pager inside the glass panel.")
    ],
    gallery: [
      image("v061-workshop.webp", "创意工坊满载", "Workshop grid", "测试数据，无真实封面。", "Fixtures without actual covers."),
      image("v061-creator.webp", "创作模式", "Creator browser", "稀疏内容。", "Sparse content."),
      image("v061-creator-list.webp", "创作列表", "Creator list", "满载测试。", "Full fixture list."),
      image("v061-local-grid.webp", "本地同屏九宫格", "Local grid", "满载测试。", "Full fixtures."),
      image("v061-local-list.webp", "本地同屏列表", "Local list", "满载测试。", "Full fixtures."),
      image("v061-local.webp", "本地同屏", "Local browser", "稀疏内容。", "Sparse content."),
      image("v061-online-grid.webp", "在线九宫格", "Online grid", "模拟房间。", "Fixture rooms."),
      image("v061-online-list.webp", "在线列表", "Online list", "模拟房间。", "Fixture rooms."),
      image("v061-online.webp", "在线大厅", "Online browser", "保留独立筛选。", "Separate query strip.")
    ]
  },
  {
    id: "worldmap-v067",
    date: "2026-11-30T20:40:00+08:00",
    title: text("世界地图：蓝域低地与动态水系实验", "World map: lower blue terrain and moving-water study"),
    summary: text("降低蓝域地势，重组上游河道、前湖与支流，测试具有独立流向和流速的动态水材质。", "Lower the blue terrain, restructure the upstream river, forelake and branch, and test animated water materials with independent flow directions and speeds."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("前湖由 −225 m 降至 −270 m，海面保持 −320 m。上游河道保留渐降高程，前湖保持等高，支流另行流向低海；灯塔和石桥随地形调整。", "Lower the forelake from −225 m to −270 m, retaining sea level at −320 m. Grade the upstream channel downhill, keep the lake level, and drain the branch separately. Adjust the lighthouse and bridge with the terrain."),
      text("河道、湖、支流、海面与瀑布采用独立水材质，添加 FlowUV、流向和流速属性；通过 Blender 时间轴验证纹理运动。", "Separate river, lake, branch, sea and waterfall materials with FlowUV, flow direction and speed attributes; verify texture motion on the Blender timeline.")
    ],
    checks: [
      { title: text("保存模型复查", "Saved-model checks"), detail: text("5 m 网格的 10194 个湿采样点全部连通，水面三角面中心未发现缺床或岩体穿出。旧前湖采样点已变为岸边，最近湿点距离 5 m。", "All 10,194 wet samples on a 5 m grid are connected. Triangle-centre checks found no missing riverbed or rock protruding through the water. The former forelake sample is now on the bank, 5 m from the nearest wet sample.") },
      { title: text("动态材质验证", "Animated material verification"), detail: text("重新打开保存工程，五类水材质的 UV 偏移在第 1、60、120 帧均按时间变化。", "After reopening the saved model, UV offsets for all five water materials change across frames 1, 60 and 120.") }
    ],
    limitations: [
      text("河岸仍有人工切割感，瀑布顶部与水面局部相距最多约 4.98 m，水纹密度偏高。动态纹理不等于流体物理模拟；Unity 正式水体尚未集成。", "Banks still look artificially cut, waterfall lips retain local gaps up to about 4.98 m, and water texture is too dense. Animated textures are not a fluid simulation; production Unity water is not integrated."),
      text("固定主镜头与其他域仍保留，整体美术、云絮边与地貌自然度未通过验收。", "The fixed overview and other regions are preserved; overall art, fluffy cloud edges and natural terrain remain unapproved.")
    ],
    nextStep: text("继续重塑自然河谷与岩体断面，收紧瀑布接缝，降低水纹密度，并为 Unity 流向材质、岸边白沫与海浪做好接口。", "Resculpt natural valleys and cliff faces, close waterfall seams, simplify water patterns and prepare Unity flow materials, shoreline foam and waves."),
    comparison: [
      image("worldmap-v066-main.png", "v066 原地势", "v066 previous elevation", "实际 Blender 固定机位。", "Actual fixed-camera Blender render.", 1248, 702),
      image("worldmap-v067-main.png", "v067 降低蓝域", "v067 lower blue terrain", "同一机位，海面保持不变。", "Same camera, fixed sea level.", 1248, 702)
    ],
    gallery: [
      image("worldmap-v067-flow001.png", "动态水第 1 帧", "Animated water frame 1", "实际材质预览。", "Actual material preview.", 1248, 702),
      image("worldmap-v067-flow060.png", "动态水第 60 帧", "Animated water frame 60", "同机位，纹理随时间变化。", "Same camera; textures change over time.", 1248, 702),
      image("worldmap-v067-top.png", "蓝域俯视", "Blue region top view", "真实无云灰模。", "Actual cloud-free clay render.", 1248, 702),
      image("worldmap-v067-cloud.png", "整体眺望", "Overview with clouds", "实体白云与动态水材质实验，非定稿。", "Opaque cloud and moving-water study, not final art.", 1248, 702)
    ]
  },
  {
    id: "worldmap-v066",
    date: "2026-11-30T20:32:05+08:00",
    title: text("世界地图：回退基准、断崖切片与实体云", "World map: baseline return, fault faces and solid clouds"),
    summary: text("重新从 Blender v057 分支制作 v065、v066 两次造型实验，明确自然断层的大体块语言，并检验不透明白云。当前仅为候选，未通过美术自审。", "Branch directly from Blender v057 for the v065 and v066 studies of large geological fault faces and opaque clouds. These are candidates, not art-approved terrain."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("保留 v057 原工程及固定主视，另存两个版本。v065 的环形台阶过于规则；v066 改为较长的连续断面和不对称山脚，调整西侧海岬与前湖的水陆交界。黄域、红域和营地不在本轮地貌修改范围。", "Preserve v057 and its fixed overview, and save two independent variants. The regular terraces in v065 are replaced in v066 with longer fault faces and an asymmetric foot. Revise the western headland and forelake interface, leaving the gold and red regions and camp outside the terrain edit scope."),
      text("新增独立的实体白云网格集合，供渲染时切换，不使用半透明灰雾。测试岩面朝向驱动的蓝金色材质，仅为临时预览，尚非正式绘画材质。", "Add a separate switchable collection of opaque white cloud meshes rather than translucent haze. Test directional blue-gold shading as a temporary render experiment, not production painterly material.")
    ],
    checks: [
      { title: text("结构与水系", "Structure and water"), detail: text("两个新增岩体为闭合网格；四处关键水面采样点保持连通，水面无非流形边，但有两处微小独立水片。", "Both added rock masses are closed meshes. Four key water samples remain connected and the surface has no non-manifold edges, although two tiny separate fragments remain.") },
      { title: text("实际 Blender 渲染", "Actual Blender renders"), detail: text("从保存的 v066 工程生成 5 张 1248×702 预览；主镜头沿用 v057。云层与材质测试单独标识。", "Render five 1248×702 previews from the saved v066 model using the original v057 overview. Clouds and material experiments are labelled separately.") }
    ],
    limitations: [
      text("灯塔山体块与前湖仍有人为拼接和围墙感；主视的宏大纵深尚未达到母图。白云虽为实体，但轮廓仍偏平滑；蓝金色测试过于平涂。", "The lighthouse mass and forelake still read as constructed pieces and enclosing walls. The overview has not achieved the reference's monumental depth. Cloud edges remain too smooth and directional colour too flat."),
      text("未完成全面水岸、建筑承托、Unity 导入或正式材质验收；不替换 Unity 正式地图。", "Full shoreline, building-support, Unity integration and production material validation are pending. The live Unity map remains unchanged.")
    ],
    nextStep: text("以原始母图为构图依据，优先重塑完整大崖体及自然岸线；并行检验无云灰模、实体白云和绘画材质，避免以云遮挡代替几何验收。", "Use the original concept as the composition authority. Prioritize coherent large cliffs and natural shores; review cloud-free geometry, opaque clouds and painterly material in parallel, without letting clouds substitute for geometry approval."),
    comparison: [
      image("v032-01-v057-main-grey.png", "v057 回退基准", "v057 rollback baseline", "真实 Blender 原机位渲染。", "Actual Blender render at the original camera."),
      image("worldmap-v066-main.png", "v066 第二轮灰模", "v066 second-pass clay", "同一固定机位，未通过美术自审。", "Same fixed camera; not art-approved.", 1248, 702)
    ],
    gallery: [
      image("worldmap-v066-cloud.png", "实体白云测试", "Opaque white cloud study", "真实 Blender 预览；云为不透明网格，絮边待改。", "Actual Blender preview with opaque mesh clouds; fringe requires revision.", 1248, 702),
      image("worldmap-v066-material.png", "蓝金方向色实验", "Directional blue-gold experiment", "仅为临时材质渲染，不代表最终效果。", "Temporary material render, not the final result.", 1248, 702),
      image("worldmap-v065-close.png", "v065 首轮局部", "v065 first-pass close view", "保留规则环形台阶的失败对照。", "Retained comparison showing overly regular terraces.", 1248, 702),
      image("worldmap-v066-close.png", "v066 蓝域局部", "v066 blue region close view", "第二轮连续断面与水岸。", "Second-pass fault faces and shoreline.", 1248, 702),
      image("worldmap-v066-top.png", "蓝域俯视", "Blue region top view", "同一保存工程的无云检查。", "Cloud-free inspection of the same saved model.", 1248, 702)
    ]
  },
  {
    id: "v060",
    date: "2026-11-30T20:30:00+08:00",
    title: text("三类浏览页面空间规范统一", "Shared browser layout proportions"),
    summary: text("统一创作、同屏选关和在线房间浏览的空间基线，保留在线独立筛选横栏。", "Align creator, local and online browser spacing while retaining the separate online query strip."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("共用 BrowserCardLayout 的内容内边距、卡片间距、工具行高度、底部基线、分页与详情预览规格；在线结果区按单行工具预留空间，创作与本地浏览保留两行。", "Share content insets, card gaps, toolbar row heights, footer alignment, pagination and detail preview dimensions. Reserve one result toolbar row online and two in creator/local browsing."),
      text("创作详情按实际简介长度收束信息和谱系入口，长内容保留滚动；本地详情重新分配模式、安装及确认区域。现有功能、交互、材质、九宫格与五条列表容量不变。", "Fit creator information and lineage to content while retaining scrolling for long descriptions; regroup local mode, install and confirmation areas. Preserve interaction, materials and nine-grid/five-list capacity.")
    ],
    checks: [
      { title: text("跨界面回归", "Cross-interface regression"), detail: text("6/6 专项 PlayMode 通过；后续满载截图复测 2/2，状态栏对齐后 1/1。", "6/6 targeted PlayMode tests passed, followed by 2/2 full-capacity capture retests and 1/1 footer-alignment retest.") }
    ],
    limitations: [
      text("满载截图为测试数据，不代表实际已发布关卡或在线房间。少量内容的空白仍保留，未执行全量及全分辨率回归。", "Full-capacity captures use test fixtures, not published levels or live rooms. Sparse content retains empty space. Full regression and all resolutions remain unverified.")
    ],
    nextStep: text("按实机满载和稀疏状态共同确认三套页面比例。", "Review the shared proportions in sparse and full-capacity runtime views."),
    comparison: [],
    gallery: [
      image("v060-creator.webp", "创作模式", "Creator browser", "实际稀疏内容。", "Sparse content."),
      image("v060-local.webp", "本地同屏", "Local browser", "实际稀疏内容。", "Sparse content."),
      image("v060-online.webp", "在线多人", "Online browser", "保留独立查询横栏。", "Separate query strip retained."),
      image("v060-creator-grid.webp", "创作九宫格", "Creator grid", "测试数据满载。", "Full test fixtures."),
      image("v060-local-grid.webp", "本地九宫格", "Local grid", "测试数据满载。", "Full test fixtures."),
      image("v060-online-grid.webp", "在线九宫格", "Online grid", "模拟房间。", "Fixture rooms."),
      image("v060-creator-list.webp", "创作列表", "Creator list", "五条测试内容。", "Five fixture items."),
      image("v060-local-list.webp", "本地列表", "Local list", "五条测试内容。", "Five fixture items."),
      image("v060-online-list.webp", "在线列表", "Online list", "五条模拟房间。", "Five fixture rooms.")
    ]
  },
  {
    id: "v059",
    date: "2026-11-30T20:10:00+08:00",
    title: text("紧凑工具栏留白精修", "Refine compact toolbar spacing"),
    summary: text("保留内容自适应宽度，为按钮及缩放读数增加外框留白。", "Keep the content-fit width while adding space around controls and the zoom readout."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("装饰玻璃外框上下增加 3、左侧增加 4、末尾增加 12 个参考像素；采用 16 圆角，内部按钮仍为 12。按钮排列、输入区域、玻璃反光和交互不变。", "Expand only the decorative glass by 3 units vertically, 4 on the left and 12 at the end. Outer radius 16, control radius 12. Preserve layout, input rectangles, reflections and interaction.")
    ],
    checks: [
      { title: text("定向回归", "Targeted regression"), detail: text("2/2 PlayMode 通过，验证内外间距、圆角、内容边界和画布输入。", "2/2 PlayMode tests passed, covering spacing, radii, content bounds and canvas input.") }
    ],
    limitations: [
      text("未执行全量回归及全分辨率验收。", "Full regression and all-resolution validation not performed.")
    ],
    nextStep: text("确认横栏留白比例。", "Review the strip spacing."),
    comparison: [
      image("v058-editor.webp", "原紧凑横栏", "Previous compact strip", "修改前。", "Before."),
      image("v059-editor.webp", "留白精修", "Refined spacing", "修改后。", "After.")
    ],
    gallery: [
      image("v059-strip.webp", "横栏局部对照", "Strip comparison", "上旧下新，等比例实机裁切。", "Before above, after below; proportional runtime crops.", 1200, 170)
    ]
  },
  {
    id: "v058",
    date: "2026-11-30T20:05:00+08:00",
    title: text("紧凑工具栏随内容收束", "Compact toolbar fits its content"),
    summary: text("缩短显示工具栏的装饰玻璃，消除右侧空白和重复边缘反光。", "Fit the display strip's decorative glass to its content and remove redundant rim reflections."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("外框右边界跟随最后一个布局元素；保留原有按钮宽度、间距、画布范围及交互。紧凑横条共享外缘反光，内部薄玻璃保留透射和选中颜色。", "Fit the glass to the last laid-out item without changing button widths, spacing, viewport or interaction. Share the rim reflection while retaining thin-control transmission and selection tint."),
      text("沿用现有 Shader 的反光强度参数；其他玻璃控件维持原值。修复按钮初始化后移入横栏时未更新材质角色的问题。", "Reuse the existing shader reflection-strength parameter; leave other glass controls unchanged. Update the visual role when initialized controls are reparented into the strip.")
    ],
    checks: [
      { title: text("定向回归", "Targeted regression"), detail: text("最终 3/3 PlayMode 通过，涵盖横栏边界、圆角、共享反光、画布输入及原有选中反馈。", "Final 3/3 PlayMode tests passed, covering strip boundaries, corners, shared reflections, canvas input and existing selection feedback.") }
    ],
    limitations: [
      text("未执行全量回归及全分辨率验证。", "Full regression and all-resolution validation not performed.")
    ],
    nextStep: text("确认紧凑工具栏的实机比例。", "Review the compact strip proportions in runtime."),
    comparison: [
      image("v057-editor.webp", "原通长横栏", "Previous full-width strip", "修改前。", "Before."),
      image("v058-editor.webp", "紧凑横栏", "Compact strip", "修改后。", "After.")
    ],
    gallery: [
      image("v058-strip.webp", "顶部横栏对照", "Display strip comparison", "上旧下新，实机裁切。", "Before above, after below; runtime crops.", 1300, 214)
    ]
  },
  {
    id: "v057",
    date: "2026-11-30T19:50:00+08:00",
    title: text("通用玻璃职责与完整键盘字符", "Shared glass roles and keyboard character coverage"),
    summary: text("按视觉职责共享玻璃配置，补齐手柄键盘大小写、数字及标点。", "Share glass configuration by visual role and complete controller keyboard letters, digits and punctuation."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("统一 AuthoredGlassSurface 光学配置与内容填充入口；编辑器继续使用已有主玻璃和薄控件光学，不按固定层数删除玻璃。修正模态采样时覆盖已设定圆角的问题。", "Centralize optical and content styling in AuthoredGlassSurface, preserve approved editor optics and avoid fixed layer counts. Preserve configured corner radius during modal capture."),
      text("补齐 26 个大小写字母、10 个数字、32 个 ASCII 标点及四个中文标点；字符页使用同一组居中键位，保留原有提交、取消与退格行为。", "Support both cases of 26 letters, ten digits, all 32 ASCII punctuation characters and four CJK marks. Reuse centered key positions and existing commit, cancel and backspace behavior.")
    ],
    checks: [
      { title: text("专项回归", "Targeted regression"), detail: text("7/7 跨界面 PlayMode 通过，键盘最后一次文字精修后 1/1 复测通过。实际验证 q! 输入及符号显示。", "7/7 cross-interface PlayMode tests passed, then 1/1 keyboard retest after final label refinement. Verified q! entry and symbol rendering.") }
    ],
    limitations: [
      text("键盘叠层文字仍有透影；同帧打开两层弹窗可能导致背景采样异常。未实现中文输入法，未执行全量回归。结算与云存档的纸片/玻璃归属仍待确认。", "Stacked modals retain text ghosting; simultaneous opening can affect backdrop capture. No Chinese IME or full regression. Results and cloud-dialog visual classification remains undecided.")
    ],
    nextStep: text("按视觉职责继续核对通用规范，并单独评估叠层采样与可读性。", "Continue role-based consistency review and evaluate stacked-modal capture and legibility separately."),
    comparison: [],
    gallery: [
      image("v057-keyboard-upper.webp", "大写与数字", "Uppercase and digits", "实机键盘。", "Runtime keyboard.", 1107, 623),
      image("v057-keyboard-lower.webp", "小写输入", "Lowercase entry", "实机键盘。", "Runtime keyboard.", 1107, 623),
      image("v057-keyboard-symbols.webp", "标点与符号", "Punctuation and symbols", "实机输入 q!。", "Runtime q! entry.", 1107, 623),
      image("v057-editor.webp", "关卡编辑器", "Level editor", "保留原有薄玻璃。", "Existing thin glass retained."),
      image("v057-creator.webp", "创作模式", "Creator browser", "共享光学配置。", "Shared optical configuration."),
      image("v057-online.webp", "在线多人", "Online multiplayer", "共享光学配置。", "Shared optical configuration.")
    ]
  },
  {
    id: "v056",
    date: "2026-11-30T19:40:00+08:00",
    title: text("编辑器双层玻璃恢复与键帽精修", "Restore editor glass layers and refine keycaps"),
    summary: text("恢复编辑器原有主体与薄控件光学，键盘保留玻璃底板并使用中性半透明键帽。", "Restore the editor's original main and thin-control optics; keep a glass keyboard plate with neutral translucent keys."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("撤回 v055 编辑器内部普通填充，恢复 v054 的共享薄玻璃材质、实时柔焦与选中颜色。不恢复多余中框，不改圆角对齐、布局、Shader 或交互。", "Undo v055's flat editor control fills and restore v054's shared thin glass, live diffusion and selection tint. No redundant frames, layout, corner alignment, shader or interaction changes."),
      text("虚拟键盘普通键帽采用中性灰色半透明填充，保留原有焦点、按压、确认键及底板玻璃。其他界面维持 v055。", "Use neutral translucent keycap fills while retaining keyboard focus, press feedback, confirm action and glass plate. Other interfaces remain as in v055.")
    ],
    checks: [
      { title: text("定向回归", "Targeted regression"), detail: text("4/4 PlayMode 通过；实际键盘仅有一个独立光学表面，普通键帽使用 UI/Default。", "4/4 PlayMode tests passed; runtime keyboard has one optical surface and ordinary keys use UI/Default.") }
    ],
    limitations: [
      text("键盘叠层仍有底层文字透影；未执行全量回归。", "Underlying text remains visible through stacked dialogs; full regression not run.")
    ],
    nextStep: text("保留编辑器两层玻璃规则，按实机确认键帽表现。", "Preserve the editor's two-layer rule and review the runtime keycaps."),
    comparison: [
      image("v055-editor.webp", "上一版编辑器", "Previous editor", "内部光学被移除。", "Thin optics removed."),
      image("v056-editor.webp", "双层玻璃恢复", "Restored glass layers", "恢复薄控件光学。", "Thin control optics restored.")
    ],
    gallery: [
      image("v056-camera.webp", "演出工具", "Camera tools", "恢复属性控件薄玻璃。", "Restored thin glass on property controls."),
      image("v056-keyboard.webp", "虚拟键盘", "Virtual keyboard", "独立玻璃底板与中性键帽。", "One glass plate and neutral keycaps.", 1107, 623)
    ]
  },
  {
    id: "v055",
    date: "2026-11-30T19:25:00+08:00",
    title: text("玻璃层级精简与内容表面分离", "Simplify glass layers and content surfaces"),
    summary: text("主体玻璃保留完整光学，内部工具、输入框和列表改为轻量内容填充。", "Keep full optics on primary glass surfaces and use lightweight fills for nested controls, fields and rows."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("编辑器外围面板及紧凑显示横条保留玻璃；按钮与输入框不再独立折射，选中青绿色、悬停线条、焦点、动效和几何边界均保留。", "Retain glass on editor panels and the compact strip; controls and fields no longer refract independently. Preserve selection hue, hover lines, focus, animation and geometry."),
      text("创作搜索框、多人搜索与房间列表采用内容填充；本地入座共用一块玻璃，保留两名玩家色标与分区。", "Use content fills for creator search, multiplayer search and room rows. Local seating shares one glass surface with both player colour markers and sections."),
      text("创建关卡去除重复内框与描边，虚拟键盘去除按键独立光学。结算和云存档等通用功能弹窗的纸片/玻璃归属暂不改动。", "Remove the redundant inner plate and outline in the create dialog and independent key optics in the virtual keyboard. Defer paper/glass classification for results and general functional dialogs.")
    ],
    checks: [
      { title: text("专项回归", "Targeted regression"), detail: text("6/6 PlayMode 通过；编辑器未选中填充再次降低后 2/2 复测通过。创建关卡与键盘实机均确认只有一个独立玻璃表面，背景采样有效。", "6/6 PlayMode tests passed; 2/2 retests passed after reducing idle editor fills. Runtime checks confirm one optical surface and valid backdrop capture in each utility dialog.") }
    ],
    limitations: [
      text("键盘叠在创建弹窗上仍有底层文字透影；本地入座截图的标题与返回文字有重叠，未在本轮改动。未执行全量回归。", "The stacked keyboard still shows underlying text; the local seating title overlaps the back label in the capture and is outside this pass. Full regression not run.")
    ],
    nextStep: text("根据玩法语境确认结算与通用弹窗的纸片/玻璃归属，单独验收叠层可读性。", "Determine the paper/glass roles of results and general dialogs by gameplay context, and review stacked-dialog legibility separately."),
    comparison: [
      image("v054-editor.webp", "原版编辑器", "Previous editor", "内部独立光学。", "Independent control optics."),
      image("v055-editor.webp", "单层玻璃工作台", "Simplified glass workbench", "内部状态填充。", "Content state fills.")
    ],
    gallery: [
      image("v055-creator.webp", "创作模式", "Creator browser", "主体双面板。", "Two main panels."),
      image("v055-filter.webp", "创作筛选", "Creator filters", "独立筛选弹出层。", "Independent filter popup."),
      image("v055-camera.webp", "编辑器演出", "Camera tools", "属性控件使用内容填充。", "Content fills for properties."),
      image("v055-online.webp", "在线大厅", "Online lobby", "房间和详情保留主体玻璃。", "Main glass on room and detail areas."),
      image("v055-online-filter.webp", "在线筛选", "Online filters", "紧凑工具栏。", "Compact toolbar."),
      image("v055-local.webp", "本地入座", "Local seating", "共享一块主体玻璃。", "One primary glass surface."),
      image("v055-local-browser.webp", "本地选关", "Local browser", "共享浏览规则。", "Shared browser treatment."),
      image("v055-create-modal.webp", "创建关卡", "Create level", "移除重复内框。", "Redundant inner plate removed.", 1107, 623),
      image("v055-keyboard.webp", "虚拟键盘", "Virtual keyboard", "键帽无独立光学。", "Keys without independent optics.", 1107, 623)
    ]
  },
  {
    id: "v054",
    date: "2026-11-30T19:09:00+08:00",
    title: text("紧凑横条轮廓对齐", "Align compact toolbar contours"),
    summary: text("将显示工具横条视为一体化按钮组，而非嵌套大面板。", "Treat the display toolbar as one compact control strip rather than a nested panel."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("外框采用与按钮一致的 12 连续圆角，视觉边界对齐原有按钮行；不新增内边距、不调整按钮尺寸和交互。", "Match the frame to the controls' 12-unit continuous corners and existing row envelope without adding padding or altering control sizes or interaction.")
    ],
    checks: [
      { title: text("几何回归", "Geometry regression"), detail: text("专项 PlayMode 通过，验证首个按钮与外框左侧上下角点重合以及圆角规格一致。", "Targeted PlayMode test passed, checking coincident leading corners and matching corner radii.") }
    ],
    limitations: [
      text("本轮只核验编辑器显示工具栏，未执行全量回归。", "Only the editor display strip was checked; full regression not run.")
    ],
    nextStep: text("以实机局部对照确认紧凑横条轮廓。", "Review the compact strip using the runtime comparison."),
    comparison: [
      image("v053-editor.webp", "原版横条", "Previous strip", "修改前。", "Before."),
      image("v054-editor.webp", "对齐后的横条", "Aligned strip", "修改后。", "After.")
    ],
    gallery: [
      image("v054-strip.webp", "横条局部对照", "Strip comparison", "上旧下新，实机裁切。", "Before above, after below; cropped runtime captures.", 1300, 128)
    ]
  },
  {
    id: "v053",
    date: "2026-11-30T19:02:00+08:00",
    title: text("编辑器选中态对比度恢复", "Restore editor selection contrast"),
    summary: text("恢复工具、放置类型及演出列表选中态的明显色彩区分。", "Restore distinct colour feedback for selected tools, placement types and camera entries."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("现有薄玻璃 Shader 接收编辑器选中态的顶点色，保留背景透射；选中使用低饱和青绿色及亮文字，未选中保持中性色。原有选择状态、悬停线条、点击变色及动画时序不改。", "The existing thin glass shader carries the editor's selected vertex tint while retaining transmission. Selected controls use muted teal and brighter text; idle controls remain neutral. Selection logic, hover lines, click feedback and animation timing are unchanged.")
    ],
    checks: [
      { title: text("专项回归", "Targeted regression"), detail: text("3/3 PlayMode 通过；新增单格与矩形工具实际切换后的色彩区分断言，Shader 无编译错误。", "3/3 PlayMode tests passed, including colour contrast after switching brush shapes; no shader compilation errors.") }
    ],
    limitations: [
      text("本轮针对编辑器 UI 控件，未修改画布对象选中标记。未执行全量回归或全分辨率测试。", "This pass targets editor UI controls, not canvas object selection markers. Full regression and all resolutions remain unverified.")
    ],
    nextStep: text("核对选中底色与玻璃通透程度。", "Review selection contrast and glass transmission."),
    comparison: [
      image("v052-editor.webp", "原选中表现", "Previous selection", "原本主要依靠透明度和文字变化。", "Previously relied mainly on alpha and text."),
      image("v053-editor.webp", "新版选中表现", "Revised selection", "明显的青绿色选中底色。", "Distinct muted teal selection fill.")
    ],
    gallery: [
      image("v053-camera.webp", "演出工具与区域列表", "Camera tools and region list", "现有选中状态共享同一颜色表现。", "Existing selection states share the same colour treatment.")
    ]
  },
  {
    id: "v052",
    date: "2026-11-30T18:55:00+08:00",
    title: text("全局玻璃圆角规范", "Shared glass corner scale"),
    summary: text("取消创作模式圆角特判，按视觉职责共享圆角常量。", "Replace creator-specific corner overrides with a shared role-based scale."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("主面板 30、紧凑工作台 24、内嵌面板与卡片 18、主要按钮 16、标准控件 12、小工具 10、小标签预留 8。各界面复用现有 SoftUiSurface 和 AuthoredGlassSurface，按职责传入规格。", "Shared radii: main panel 30, compact workbench 24, nested panel/card 18, primary action 16, standard control 12, small tool 10, reserved tag 8. Reuse existing SoftUiSurface and AuthoredGlassSurface by role."),
      text("保留创作模式已经认可的弧度；多人、创建弹窗、结算等同步使用通用规格。不改 Shader、颜色、透明度、反光或交互。", "Retain approved creator corner proportions and extend the common scale to multiplayer, creation dialogs and results. No shader, colour, transparency, reflection or interaction changes.")
    ],
    checks: [
      { title: text("跨界面回归", "Cross-interface regression"), detail: text("7/7 专项 PlayMode 通过。", "7/7 targeted PlayMode tests passed.") }
    ],
    limitations: [
      text("未进行全量回归或全分辨率验收，001 既有缺失脚本警告仍未处理。", "Full regression and all resolutions remain unverified; the existing level 001 missing-script warning remains.")
    ],
    nextStep: text("新增玻璃界面沿用通用规格，避免页面专属半径。", "Reuse the shared scale for future glass interfaces."),
    comparison: [],
    gallery: [
      image("v052-creator.webp", "创作模式", "Creator browser", "保留已认可圆角。", "Approved corner proportions retained."),
      image("v052-editor.webp", "关卡编辑器", "Level editor", "紧凑工作台规格。", "Compact workbench scale."),
      image("v052-online.webp", "在线多人", "Online multiplayer", "通用主面板规格。", "Shared main-panel scale."),
      image("v052-filter.webp", "多人筛选", "Multiplayer filters", "通用内嵌面板规格。", "Shared nested-panel scale.")
    ]
  },
  {
    id: "v051",
    date: "2026-11-30T18:47:00+08:00",
    title: text("创作模式圆角比例微调", "Creator browser corner proportions"),
    summary: text("仅提高创作模式主面板、筛选弹窗和主要操作按钮的圆角。", "Increase only the creator browser's panel, filter and primary-button radii."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("列表与详情主面板 24→30，筛选弹窗 16→18，主要按钮 12→16；其余控件、编辑器及交互保持不变。", "Main browser panels 24→30, filter 16→18, primary action 12→16; other controls, editor and interaction remain unchanged.")
    ],
    checks: [
      { title: text("定向回归", "Targeted regression"), detail: text("3/3 PlayMode 通过，包括圆角规格、悬停和选择反馈、创建关卡弹窗。", "3/3 PlayMode tests passed, covering corner sizes, hover/selection and create dialog.") }
    ],
    limitations: [
      text("仅测试创作模式；圆润程度仍待视觉确认。", "Only creator mode tested; curvature remains subject to visual approval.")
    ],
    nextStep: text("确认主面板圆润程度。", "Confirm the main panel curvature."),
    comparison: [
      image("v050-creator.webp", "原圆角", "Previous corners", "主面板 24。", "Main radius 24."),
      image("v051-creator.webp", "新版圆角", "Revised corners", "主面板 30。", "Main radius 30.")
    ],
    gallery: [
      image("v051-filter.webp", "筛选弹窗", "Filter popup", "圆角 18。", "Radius 18.")
    ]
  },
  {
    id: "v050",
    date: "2026-11-30T18:06:00+08:00",
    title: text("玻璃 UI 连续圆角统一", "Continuous corners for glass UI"),
    summary: text("统一现有玻璃 Shader、圆角蒙版及按钮轮廓的连续曲线，保持既有交互与光学参数。", "Unify the continuous corner profile across the existing glass shader, masks and outlines while preserving interaction and optical parameters."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("采用三次超椭圆连续角近似，统一轮廓与折射法线；保留原有双向反光和模糊。", "Use a cubic superellipse corner approximation for matching outlines and refraction normals, retaining opposing reflections and diffusion."),
      text("主面板 24、子面板 16、标准控件 12、小工具控件 10、标签预留 8，统一为参考画布单位。现有纸片体系及点击、焦点、悬停和返回逻辑不改。", "Reference-canvas radii: 24 for panels, 16 for nested panels, 12 for controls, 10 for small tools, and 8 reserved for tags. Preserve the paper UI and existing click, focus, hover and back behaviour.")
    ],
    checks: [
      { title: text("专项回归", "Targeted regression"), detail: text("7/7 PlayMode 通过，Shader 无编译错误；覆盖创作浏览、选中反馈、编辑器、创建弹窗、多人、键盘及结算。", "7/7 PlayMode tests passed without shader compilation errors, covering browser, selection feedback, editor, create dialog, multiplayer, keyboard and results.") }
    ],
    limitations: [
      text("连续角为数学近似而非 Apple 官方私有实现。未执行全量回归及所有分辨率验收；001 仍有既有缺失脚本警告。", "The continuous corner is an approximation, not Apple's proprietary implementation. Full regression and all resolutions remain unverified; the existing level 001 missing-script warning remains.")
    ],
    nextStep: text("以实机截图确认弧度及内容卡片的视觉比例。", "Review curvature and content card proportions against runtime captures."),
    comparison: [
      image("v049-editor.webp", "普通圆角", "Previous rounded corners", "修改前。", "Before."),
      image("v050-editor.webp", "连续圆角", "Continuous corners", "修改后。", "After.")
    ],
    gallery: [
      image("v050-closeup.webp", "局部对照", "Corner close-ups", "左旧右新，实机裁切放大。", "Before left, after right; cropped runtime captures.", 960, 900),
      image("v050-creator.webp", "创作模式", "Creator browser", "统一主面板、卡片与按钮。", "Unified panels, cards and buttons."),
      image("v050-filter.webp", "筛选弹窗", "Filter popup", "连续圆角与较弱边缘反光。", "Continuous corners and subdued edge reflections."),
      image("v050-online.webp", "在线多人", "Online multiplayer", "同源玻璃轮廓。", "Shared glass profile.")
    ]
  },
  {
    id: "v049",
    date: "2026-11-30T18:00:00+08:00",
    title: text("交互规范恢复与嵌套边框精简", "Restore interaction feedback and simplify nested frames"),
    summary: text("恢复悬停线条及点击变色，降低小按钮底色，去除编辑器工具组多余中框。", "Restore hover lines and selected colour feedback, reduce small-button fill and remove redundant tool-group frames."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("工程 AGENTS.md 增加全局约束：未经用户明确同意不得修改已建立的交互逻辑。", "AGENTS.md now explicitly prohibits changes to established interaction logic without user approval."),
      text("恢复分类按钮悬停与焦点下划线；选中后变色并保留。小按钮恢复低不透明度深色底，去除过亮暖色填充。", "Restore hover/focus underlines with a persistent selected colour, and replace bright warm button fills with restrained dark fills."),
      text("停止生成编辑器左侧三个布局组的 ThinToolTray 装饰，保留按钮、布局与现有玻璃光学。", "Stop generating decorative ThinToolTray frames around three editor tool groups; preserve buttons, layout and glass optics.")
    ],
    checks: [
      { title: text("专项回归", "Targeted regression"), detail: text("5/5 PlayMode 通过，涵盖悬停、焦点、选中变色、左侧布局组及创作与多人玻璃。", "5/5 PlayMode tests passed covering hover, focus, selection colour, editor tool groups and shared glass.") }
    ],
    limitations: [
      text("本轮为定向测试与实机截图检查，未执行全量回归。", "Targeted runtime and screenshot review only; full regression not run.")
    ],
    nextStep: text("保持已确立的交互规则，后续视觉修改仅限用户授权范围。", "Preserve established interaction rules and limit further visual edits to user-approved scope."),
    comparison: [
      image("v048-editor.webp", "原工具组外框", "Previous tool-group frames", "修改前实机。", "Before."),
      image("v049-editor.webp", "移除多余中框", "Redundant frames removed", "修改后实机。", "After.")
    ],
    gallery: [
      image("v049-creator.webp", "创作模式", "Creator browser", "低调底色与选中变色。", "Restrained fills and selected colour."),
      image("v049-filter.webp", "筛选弹窗", "Filter popup", "现有玻璃与按钮状态。", "Existing glass and button states.")
    ]
  },
  {
    id: "v048",
    date: "2026-11-30T17:45:00+08:00",
    title: text("玻璃 UI 层级与选中反馈", "Glass hierarchy and selection feedback"),
    summary: text("保持大面板双向反光，弱化嵌套表面和薄控件，并区分真实选中与临时焦点。", "Retain the main panel reflections, soften nested surfaces and separate persistent selection from transient focus."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("嵌套筛选和多人子面板的边缘反光降为 52%；薄控件主光与补光分别降至 .075 和 .032。折射、模糊、圆角和布局不变。", "Nested filter and multiplayer panels use 52% edge reflection; thin controls use .075 and .032 key/fill weights. Refraction, blur, radius and layout are unchanged."),
      text("现有 SoftUiInteraction 统一处理状态：普通静止按钮无额外底色，焦点保留临时轮廓，真实选中使用暖色文字、轻填充与更明显的下划线。", "The existing SoftUiInteraction separates idle, focused and selected states using transparent idle surfaces, transient focus outlines and warm selected text, fill and underline.")
    ],
    checks: [
      { title: text("专项回归", "Targeted regression"), detail: text("Shader 无编译错误，5/5 PlayMode 通过；新增创作分类焦点与选中分离测试。", "No shader compilation errors; 5/5 PlayMode tests passed, including the new creator focus-versus-selection test.") }
    ],
    limitations: [
      text("选中填充在明亮背景上可能仍偏暖；筛选弹窗仍可见底层文字透影。本轮未执行全量测试或验证所有语言和分辨率。", "Selected fill may still look warm over bright backgrounds; filter popups retain some underlying text ghosting. Full regression and all locales/resolutions remain unverified.")
    ],
    nextStep: text("以实机画面确认选择反馈和反光层级。", "Review the selection and reflection hierarchy in runtime captures."),
    comparison: [
      image("v047-creator-after.webp", "原选中反馈", "Previous selection feedback", "v047 实机。", "v047 runtime capture."),
      image("v048-creator.webp", "新版选中反馈", "Revised selection feedback", "实际选中与焦点分离。", "Persistent choice separated from focus.")
    ],
    gallery: [
      image("v048-filter.webp", "创作筛选", "Creator filters", "嵌套面板与选项。", "Nested panel and options."),
      image("v048-online-filter.webp", "在线筛选", "Online filters", "共享选择反馈。", "Shared selection feedback."),
      image("v048-editor.webp", "关卡编辑器", "Level editor", "大型玻璃反光保持，薄控件减弱。", "Main reflections retained, thin controls subdued.")
    ]
  },
  {
    id: "v047",
    date: "2026-11-30T17:30:00+08:00",
    title: text("液态玻璃：双向边缘反光试验与旧 UI 清理", "Liquid glass: opposing edge reflections and legacy UI cleanup"),
    summary: text("清理已被世界地图替代的主菜单界面，在现有玻璃 Shader 中仅调整边缘反光，保留折射、模糊、配色及布局。", "Retire title interfaces superseded by the world map and refine only edge reflections in the existing glass shader."),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("移除十组旧主菜单对象、五个废弃 UI 脚本及两套旧多人备用界面，同步调整生成器、验证器与 QA。保留当前世界地图、排行榜、云存档与多人共享组件。", "Remove ten retired title object groups, five obsolete scripts and two fallback multiplayer interfaces; update generators, validators and QA without removing shared systems."),
      text("复用 SDF 边缘法线，引入偏左上主光与偏右下补光、窄高光带及较柔和的内侧衰减；薄控件使用同一方向规律但更低强度。仅改变高光合成。", "Reuse SDF edge normals for opposing key and fill lights with a narrow rim and soft inner falloff; apply weaker directional reflections to thin controls. Only highlight composition changes.")
    ],
    checks: [
      { title: text("旧 UI 清理", "Legacy UI cleanup"), detail: text("11/11 PlayMode、2/2 EditMode 专项通过；StartMenu 缺失脚本数为 0。", "11/11 PlayMode and 2/2 EditMode targeted tests passed; zero missing scripts in StartMenu.") },
      { title: text("玻璃试验", "Glass experiment"), detail: text("DX11 Shader 无编译错误，5/5 专项 PlayMode 通过。使用相同测试关卡和创作浏览场景截取修改前后画面。", "No DX11 shader compile errors; 5/5 targeted PlayMode tests passed. Before/after captures use the same editor fixture and creator browser.") }
    ],
    limitations: [
      text("此版为待确认的静态双光源试验，并非苹果原始 Shader；高光尚未随环境或设备移动。小控件边缘可能略显过亮。未完成全部图形 API 和分辨率验收。", "This is a pending static two-light experiment, not Apple's original shader. Lights do not yet move with the environment or device; small controls may be slightly bright. Other graphics APIs and resolutions remain unverified."),
      text("001 关卡既有缺失脚本警告仍待排查；游戏工作区未提交，未完成全量回归。", "The existing missing-script warning in level 001 remains; the game worktree is uncommitted and full regression has not run.")
    ],
    nextStep: text("根据实际截图确认大面板和薄控件高光强度，必要时降低小控件补光。", "Review the large-panel and thin-control highlights, reducing fill on small controls if necessary."),
    comparison: [
      image("v047-editor-before.webp", "编辑器：原高光", "Editor: previous highlights", "同一测试关卡。", "Same test level."),
      image("v047-editor-after.webp", "编辑器：双向高光", "Editor: opposing highlights", "仅调整边缘光照。", "Only edge lighting changes.")
    ],
    gallery: [
      image("v047-edge-closeup.webp", "边缘局部放大", "Edge close-up", "左侧原版、右侧新版；上方为顶部控件，下方为面板底边，均为实机裁切放大。", "Previous on left, revised on right; upper controls and lower panel edge cropped from runtime captures.", 1280, 740),
      image("v047-creator-before.webp", "创作模式：原版", "Creator: previous", "高饱和背景下的基准。", "Baseline against a saturated background."),
      image("v047-creator-after.webp", "创作模式：新版", "Creator: revised", "上下边缘产生方向性反光。", "Directional reflections on upper and lower edges."),
      image("v047-modal.webp", "创建关卡弹窗", "Create level modal", "真实背景采样与新版边缘反光。", "Actual backdrop sampling and revised reflections.", 1107, 623),
      image("v047-filter.webp", "筛选弹窗", "Filter popup", "高饱和背景中的面板效果。", "Panel over a saturated background.")
    ]
  },
  {
    id: "v046",
    date: "2026-11-30T16:30:00+08:00",
    title: text("全局玻璃 UI：功能弹窗与旧控件统一", "Global glass UI: functional dialogs and legacy controls"),
    summary: text("在关卡编辑器玻璃光学基准之上，统一创作与多人界面的玻璃表面，并将旧排行榜、启动确认、云存档弹窗和虚拟键盘接入现有玻璃与控件系统。", "Extend the established editor glass optics to creator and multiplayer surfaces, legacy rankings, launch and cloud dialogs, and the virtual keyboard."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("大型玻璃面板共享原有折射、内部模糊与圆角规范；功能弹窗打开时采集下层画面，避免把自身采入背景。修正 DX11 截图纹理方向以及虚拟键盘缺失 CanvasGroup 的问题。", "Large panels share the existing refraction, diffusion and corner rules. Functional dialogs capture the underlying frame on opening, excluding themselves; fix DX11 texture orientation and the keyboard's missing CanvasGroup."),
      text("旧启动确认、排行榜及云存档弹窗复用现有圆角、按钮与选择状态；保留事件、导航和业务逻辑。标题页高饱和背景下采用 80% 深色混合及已有色彩吸收参数；键盘恢复 68% 混合。", "Legacy launch, ranking and cloud dialogs reuse existing rounded surfaces, buttons and selection states without replacing events or navigation. Use an 80% dark blend and existing hue absorption against saturated title art; restore a 68% keyboard blend."),
      text("保持原 Shader 源码及纸片菜单、暂停、设置的视觉体系不变。", "Keep the shader source and the existing paper menu, pause and settings visual system unchanged.")
    ],
    checks: [
      { title: text("专项回归", "Targeted regression"), detail: text("最终 8/8 PlayMode 通过，包含弹窗开启与返回、排行榜选中状态、键盘实际背景采样、创作与多人玻璃、关卡结算和编辑器。", "Final 8/8 PlayMode passed, including dialog opening/return, ranking selection, actual keyboard backdrop, creator/multiplayer glass, victory and editor.") },
      { title: text("实机验收", "Runtime review"), detail: text("检查创作、多人、结算、旧弹窗和键盘实际运行截图。云存档展示使用 QA 时间文字，未选择或覆盖存档。", "Inspect runtime screenshots of creator, multiplayer, victory, legacy dialogs and keyboard. Cloud dialog timestamps are QA text; no save was selected or overwritten.") }
    ],
    limitations: [
      text("功能弹窗使用打开时采集的背景，并非持续实时更新；叠层键盘和高亮背景仍有少量文字透影。旧标题页只用于验收，不代表新标题美术定稿；未完成所有语言、分辨率和图形 API 的测试。", "Functional dialogs sample on opening rather than continuously. Stacked keyboard and bright backgrounds retain some text ghosting. The old title is a QA context, not final title artwork; all locales, resolutions and graphics APIs remain unverified."),
      text("本轮关卡结算测试通过，但运行日志仍提示缺失脚本引用；游戏工程未混合提交。", "Victory tests pass, but runtime logs still report a missing script reference. Game changes have not been bundled into a commit.")
    ],
    nextStep: text("核对新标题背景下的玻璃对比度、键盘叠层和剩余弹窗，保持现有光学实现。", "Review glass contrast over the new title, stacked keyboard and remaining dialogs while retaining the current optics."),
    comparison: [
      image("v046-launch-before.webp", "旧启动确认", "Legacy launch dialog", "旧纸片按钮与玻璃外框混用。", "Legacy plaque buttons inside the glass window.", 1107, 623),
      image("v046-launch.webp", "统一后的启动确认", "Unified launch dialog", "现有共享圆角按钮与明确的继续操作。", "Shared rounded buttons and a clear continue action.", 1107, 623)
    ],
    gallery: [
      image("v046-cloud.webp", "云存档冲突", "Cloud conflict", "QA 时间示例，统一玻璃与按钮。", "QA timestamps with unified glass and buttons.", 1107, 623),
      image("v046-leaderboard.webp", "官方排行榜", "Official rankings", "范围与关卡选项沿用共享选择反馈。", "Scope and level selections use shared feedback.", 1107, 623),
      image("v046-keyboard.webp", "手柄虚拟键盘", "Gamepad keyboard", "下层创建弹窗参与背景采样。", "The underlying create dialog participates in backdrop capture.", 1107, 623),
      image("v046-creator.webp", "创作模式", "Creator browser", "实际关卡浏览测试画面。", "Actual browser test capture.", 1920, 1080),
      image("v046-create.webp", "创建关卡", "Create level", "真实下层界面采样。", "Actual underlying interface capture.", 1107, 623),
      image("v046-local.webp", "本地多人入座", "Local multiplayer seats", "两名测试手柄入座。", "Two test gamepads seated.", 1920, 1080),
      image("v046-online.webp", "在线大厅", "Online lobby", "空房间列表状态。", "Empty room-list state.", 1920, 1080),
      image("v046-victory.webp", "关卡结算", "Victory results", "保持章节主题配色。", "Chapter palette retained.", 1107, 623)
    ]
  },
  {
    id: "v045",
    date: "2026-11-30T15:50:00+08:00",
    title: text("关卡编辑器：玻璃视觉基准与工具分组", "Level editor: glass baseline and tool grouping"),
    summary: text("保留实时折射、边缘形变及内部模糊，在两种获认可的深色混合方案之间确定 68% 的材质混合权重，并细化工具分区。", "Retain live refraction, edge deformation and internal diffusion, settle on a 68% authored tint blend between two approved options, and refine tool grouping."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("撤回固定采样纹理与输入框实底，恢复原有玻璃光学。仅使用已有材质颜色混合参数，Shader 源码及共享交互组件保持不变。大面板圆角统一为 18，小控件为 9 参考像素。", "Remove fixed sampling textures and flat field fills, restoring the original glass optics. Use existing tint parameters only; shader and shared interaction source remain unchanged. Main panel radii are 18 and small controls 9 reference pixels."),
      text("对照 60% 与 76% 两个方案后，将深色混合权重设为 68%，并非整体面板透明度。", "After comparing 60% and 76% variants, set the authored dark tint blend to 68%; this is not overall panel alpha."),
      text("重新分配顶部按钮宽度，以纯布局间距区分历史操作、保存与测试发布、教程和返回；左侧基础工具分组标题增加 6 参考像素的空间，组内保持紧凑。保留右侧属性栏宽度及底部素材布局。", "Rebalance toolbar widths and separate history, save/test/publish, tutorial and return through layout gaps. Add six reference pixels to basic tool section headings while retaining compact rows, the wider inspector and existing asset dock.")
    ],
    checks: [
      { title: text("实机检查", "Runtime review"), detail: text("实际移动平台属性与固定构图编辑画面，均使用 68% 混合权重。", "Actual platform inspector and fixed-framing authoring captures use the 68% blend.") },
      { title: text("专项回归", "Targeted regression"), detail: text("5/5 PlayMode 通过，覆盖玻璃、共享坐标、保存返回、镜头模式及画布交互。", "5/5 PlayMode tests passed, covering glass, shared coordinates, save/return, camera modes and canvas interaction.") }
    ],
    limitations: [
      text("高亮背景下属性对比度、更多属性页及多语言、多分辨率验收仍待完成。游戏工程未提交。", "Inspector contrast over bright scenery, additional property pages and multilingual/multi-resolution review remain pending. Game changes are not yet committed.")
    ],
    nextStep: text("固定玻璃光学基准，继续精修属性信息密度及素材栏空间利用率。", "Keep the glass optics fixed and refine inspector density and asset dock space."),
    comparison: [
      image("v045-glass-restored.webp", "60% 混合试验", "60% blend trial", "已认可的较通透方案。", "Approved more transmissive variant.", 1107, 623),
      image("v045-glass-76.webp", "76% 混合试验", "76% blend trial", "已认可的较深色方案。", "Approved darker variant.", 1107, 623)
    ],
    gallery: [
      image("v045-glass-68.webp", "68% 基准与工具分组", "68% baseline and tool groups", "当前工程实际运行画面。", "Actual current runtime capture.", 1107, 623),
      image("v045-camera.webp", "固定构图编辑", "Fixed-framing authoring", "当前玻璃基准下的镜头属性。", "Camera properties with the current glass baseline.", 1107, 623)
    ]
  },
  {
    id: "v044",
    date: "2026-11-30T15:35:00+08:00",
    title: text("关卡编辑器：恢复清晰分区与工作台比例", "Level editor: restoring clear divisions and workbench proportions"),
    summary: text("试验一种介于原先不透明方框与通透玻璃之间的工作台：让控件的可读性独立于关卡背景，同时保留既有玻璃边缘与交互反馈。", "Test a workbench between the original opaque panels and clear glass, keeping controls legible independently of level scenery while retaining existing glass edges and interaction feedback."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("现有玻璃底面混合权重提高至 0.94，主要面板圆角由 18 降至 8。工具按钮以固定深青绿为采样底色；数值输入和下拉框采用稳定深色实底。", "Raise the existing authored glass blend weight to 0.94 and reduce main panel radii from 18 to 8. Tools sample a stable deep-teal tone; numeric inputs and dropdowns use stable dark fills."),
      text("右侧属性栏由 300 增至 344 参考像素，左栏仍为 284；画布与上下工具栏同步调整右边界。底部素材左对齐，素材卡宽由 104 增至 116。部分属性行重新分配标签与输入空间。", "Increase the inspector from 300 to 344 reference pixels while retaining the 284-pixel tool sidebar. Adjust the canvas and its toolbars together. Align the asset dock left and widen cards from 104 to 116; rebalance several property labels and fields."),
      text("不重建 UI 系统，不修改创作数据、操作规则或原有教程。", "No new UI system, authoring data changes, operation rules or tutorial redesign.")
    ],
    checks: [
      { title: text("实机对照", "Runtime comparison"), detail: text("独立临时草稿中比较改前、改后移动平台属性，并检查固定构图与结构视图。", "Compare the old and revised platform inspector in an isolated draft, and inspect fixed framing and structure view.") },
      { title: text("专项回归", "Targeted regression"), detail: text("最终 5/5 PlayMode 通过，覆盖共享画布、玻璃、保存退出、镜头五模式及教程/画布命中。", "Final targeted PlayMode: 5/5 passed, covering shared canvas, glass, save and exit, five camera modes, and guide/canvas hit testing.") }
    ],
    limitations: [
      text("亮背景仍有少量透射，顶部操作组尚未重分组；尚未完成窄屏、多语言及全量回归。此版为视觉试验，不代表最终验收。", "Some bright scenery remains visible through panels, and top actions have not been regrouped. Narrow-screen, multilingual and full regression remain pending. This is a visual trial, not final acceptance.")
    ],
    nextStep: text("先确认新旧工作台分区与比例的取舍，再精修顶部操作组、属性信息密度与素材栏。", "Review the trade-off between the two workbench layouts before refining top action groups, property density and the asset dock."),
    comparison: [
      image("v044-before.webp", "修改前：通透玻璃", "Before: clear glass", "移动平台属性，背景颜色穿过工作台。", "Platform inspector with scenery transmitting through the workbench.", 1107, 623),
      image("v044-after.webp", "修改后：稳定底面", "After: stable surfaces", "同类平台示例；右侧加宽、输入实底与素材栏左对齐。", "Equivalent platform example with wider inspector, stable inputs and left-aligned assets.", 1107, 623)
    ],
    gallery: [
      image("v044-after.webp", "新版工作台", "Revised workbench", "实际 Unity 运行截图，待视觉验收。", "Actual Unity runtime capture, awaiting visual review.", 1107, 623),
      image("v044-camera.webp", "镜头区域属性", "Camera region properties", "实际固定构图编辑画面。", "Actual fixed-framing authoring view.", 1107, 623),
      image("v044-structure.webp", "结构视图", "Structure view", "保留共享坐标与深色工作台。", "Shared coordinates and dark workbench retained.", 1107, 623)
    ]
  },
  {
    id: "v043",
    date: "2026-11-30T15:00:00+08:00",
    title: text("关卡编辑器：三类创作指南与实机操作示例", "Level editor: three guide sections and hands-on examples"),
    summary: text("将原有顺序教程重组为基础放置、演出进阶、地图设置三套独立目录，共 25 页。每页聚焦一个操作主题，以真实 Unity 编辑器截图解释操作，沿用深色玻璃工作台。", "Reorganize the linear tutorial into three independent sections with 25 pages: build basics, advanced direction and map settings. Each page focuses on one task, illustrated with actual Unity editor captures and presented in the existing dark-glass workbench."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("顶部切换三类指南，左侧仅显示当前类别的 9、9 或 7 个条目。翻页不跨类别；切换目录及重新打开时保留阅读位置。", "Three top tabs switch between independent directories of nine, nine and seven topics. Paging stays within the selected section, and switching or reopening preserves the reading position."),
      text("基础放置覆盖视图、画笔、矩形、填充、自动拼接、关卡对象、框选移动、撤销与恢复、移动平台。撤销和恢复采用原有按钮系统与镜像回转箭头。", "Build basics covers views, brushes, rectangles, fill, auto-tiling, objects, marquee movement, undo/redo and moving platforms. Undo and redo reuse the existing controls with mirrored curved arrows."),
      text("演出进阶分开解释固定构图、偏移跟随、镜头档位 Zoom、区域尺寸 Dimension、地平线、竖墙、横墙、文字触发及 NPC 与独白；地图设置则解释尺寸、胜利规则、三态背景、音乐、验证及工坊发布等。", "Advanced direction separates fixed framing, offset follow, Zoom, region Dimension, horizon, vertical and horizontal barriers, text triggers, and NPC/monologue. Map settings covers dimensions, victory rules, emotional backgrounds, music, validation and Workshop publishing."),
      text("将只展示按钮的部分旧图替换为真实操作场景：封闭空腔填充、浮动框选移动、三点循环平台、不同镜头构图、镜头几何组合及带正文的 NPC。每页只保留一张针对性截图，不新增玻璃或按钮体系。", "Replace several button-only illustrations with actual authoring examples: enclosed fill, floating marquee, a three-point platform loop, distinct camera compositions, combined camera geometry and an NPC with dialogue. Each page retains one focused capture; no new glass or button system is introduced.")
    ],
    checks: [
      { title: text("专项 PlayMode 复测", "Targeted PlayMode regression"), detail: text("本轮重新导入资源并编译；4/4 项专项通过，覆盖共享画布、玻璃、三目录隔离、分类记忆、单图及编辑器保存返回。", "Assets were reimported and scripts compiled. All four targeted PlayMode tests passed, covering shared canvas, glass, isolated directories, remembered reading positions, single illustrations and editor save/return.") },
      { title: text("逐页实际画面", "Page-by-page runtime captures"), detail: text("25 页均生成中文 1107×623 运行截图并检查，未发现正文溢出、缺图或目录混排。填充操作、平台路径配置、镜头区域创建、NPC 布置均在独立临时草稿执行。", "All 25 pages were captured and reviewed in Chinese at 1107×623, with no text overflow, missing illustrations or mixed directories found. Fill, platform path configuration, camera region creation and NPC placement were exercised in an isolated temporary draft.") }
    ],
    limitations: [
      text("部分工具栏截图仍偏细长；移动平台、NPC 属性和三态背景截图在低分辨率下仍需改善可读性。示例截图为中文，尚未完成全语言及多分辨率视觉验收。", "Some toolbar captures remain narrow, and platform/NPC properties and background illustrations need better low-resolution readability. The example captures are Chinese; all-language and multi-resolution review remains pending."),
      text("镜头组合示例证明布置能力，不代表该组合的实际游玩表现已验收。游戏工程本轮尚未提交，未执行全量回归。", "The combined camera example demonstrates authoring, not acceptance of its in-game behavior. This game iteration is not yet committed and full regression has not been run.")
    ],
    nextStep: text("继续提高截图的信息密度与清晰度，特别是属性面板、三态背景与镜头组合；随后核对实际游玩表现和多语言布局。", "Improve illustration clarity and focus, especially property panels, emotional backgrounds and camera combinations; then review gameplay behavior and multilingual layouts."),
    comparison: [
      image("v043-fixed.webp", "固定构图", "Fixed framing", "青色激活区与黄色构图区分别定义。实际教程运行截图。", "Cyan activation and yellow framing are independently authored. Actual guide capture.", 1107, 623),
      image("v043-offset.webp", "偏移跟随", "Offset follow", "黄色构图向右偏移，与固定构图的使用目的不同。", "The yellow composition shifts right, illustrating a different purpose from fixed framing.", 1107, 623)
    ],
    gallery: [
      image("v043-basics.webp", "基础放置目录", "Build basics directory", "九个基础操作主题，保留独立目录。", "Nine basic tasks in their own directory.", 1107, 623),
      image("v043-fill.webp", "填充工具", "Fill tool", "以封闭地形内部的连通空格解释填充。", "A terrain enclosure illustrates connected empty cells.", 1107, 623),
      image("v043-marquee.webp", "框选移动", "Marquee move", "左侧暗淡地形为源区域，右上蓝框为浮动预览。", "Dim source terrain on the left and a blue floating preview above right.", 1107, 623),
      image("v043-platform.webp", "移动平台与三点路径", "Moving platform and three-point path", "真实路径配置及属性；青线展示循环路线。", "Actual path configuration and properties; cyan lines show the loop.", 1107, 623),
      image("v043-barrier.webp", "演出进阶：镜头几何组合", "Advanced direction: combined camera geometry", "粉色竖墙与蓝色地平线、镜头区域共同布置的测试草稿。", "A test draft combining a pink vertical barrier, blue horizon and camera regions.", 1107, 623),
      image("v043-npc.webp", "NPC 与独白", "NPC and monologue", "实际 NPC 触发框、提示位置和对话正文示例。", "An authored NPC trigger, prompt position and dialogue text.", 1107, 623),
      image("v043-settings.webp", "地图设置独立目录", "Independent map settings directory", "七项地图属性及发布相关主题，截图展示关卡尺寸。", "Seven map and publishing topics; this capture shows level dimensions.", 1107, 623)
    ]
  },
  {
    id: "v042",
    date: "2026-11-30T01:10:00+08:00",
    title: text("标题页与四存档：阶段回退与设计收束", "Title and four save slots: rollback and design consolidation"),
    summary: text("将四个独立世界存档接入开始游戏流程。经历景观标题页构图实验后，暂时恢复 Emotion Mask 原版首页，只保留存档展开动效，正式标题页留待后续设计。", "Integrate four independent world saves into the start flow. After experimenting with a landscape title composition, temporarily restore the original Emotion Mask artwork, retaining the save-card transition while deferring the final title design."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("存档上限由三增至四，保留原有存档键及前三个槽位的身份。浏览和退出不创建存档；确认槽位才进入对应世界。", "Expand from three slots to four while retaining the original save key and identities of the first three slots. Preview and back do not create a save; confirmation enters the chosen world."),
      text("四张竖向纸卡依次从左侧拉出，返回时逆向收回。卡片共用主菜单纸层和选择反馈；放大至画面高度约 73%、总宽约 90%，背景保持原图，取消额外标题、注释和右上贴纸式关闭按钮，底部仅保留文字返回。", "Four vertical paper cards slide in from the left in sequence and retract in reverse. They reuse the menu's paper stack and selection feedback, now occupying about 73% of screen height and 90% of width together. The original background remains visible, with no extra heading or annotation; a bottom text-only Back replaces the corner sticker."),
      text("景观型首页实验暴露了主体与功能区松散的问题，因此回退该原型。正式方案改为面罩自身右前方的极近特写，左侧和上下裁出画幅，右侧留给标题与菜单；点击开始后沿面罩右侧旋转，逐步揭示反射中的三域世界。", "The landscape experiment exposed a weak focal hierarchy and was rolled back. The planned title instead uses a cropped extreme close-up from the visor's own front-right, with the menu on the screen's right. Starting rotates around the visor's right side, progressively revealing the reflected three-region world."),
      text("以“以我观物，故物皆著我之色彩”为意象，探索从观察面罩到通过面罩观察世界的魔幻现实主义转场。面罩无实体眼孔，精确三维形制与右侧环境未定；目前没有实现这一正式方案。", "Drawing on the idea that the observer colours what is observed, explore a magical-realist transition from looking at the visor to seeing through it. The visor has no physical eye holes; its exact 3D form and right-side environment are unresolved. The final concept is not implemented.")
    ],
    checks: [
      { title: text("专项运行回归", "Targeted runtime regression"), detail: text("最终存档布局三项 PlayMode 测试通过：四卡展开与返回、预览不写入存档、键盘及手柄导航。未执行全量回归。", "Three PlayMode tests passed for the final save layout: four-card opening and return, preview without save writes, and keyboard/gamepad navigation. Full regression was not run.") },
      { title: text("工程阶段快照", "Development checkpoint"), detail: text("游戏工程提交 75d3d02，包含 99 个文件的跨系统调整。正式标题页与按钮统一尚未验收。", "Game commit 75d3d02 records cross-system changes across 99 files. The final title and button consolidation remain unaccepted.") }
    ],
    limitations: [
      text("卡片内的预览仍是色块占位，旧首页仅为过渡版本。不能将面罩反射概念或当前按钮形制视为成品。", "Card previews are colour placeholders and the restored title is temporary. Neither the visor concept nor the current button shapes are final."),
      text("纸片、玻璃及不同页面的按钮规则尚未充分统一；暂停扩展新界面，优先收束已有组件。", "Paper and glass button rules remain inconsistent across pages. Pause new interface expansion and consolidate existing components first.")
    ],
    nextStep: text("统一同类按钮的形制、字号、尺寸、状态、动效及导航，再逐页进行实机验收；正式标题页暂缓。", "Unify shape, typography, dimensions, states, motion and navigation for equivalent controls, then review each existing page in-game. Defer the final title."),
    comparison: [
      image("v042-rejected.webp", "已撤回的景观首页白模", "Rejected landscape title blockout", "历史运行截图，仅记录失败的构图实验。", "Historical runtime capture of the rejected composition experiment.", 893, 502),
      image("v042-title.webp", "恢复原版首页", "Restored original title", "当前过渡版本的实际 Unity 截图。", "Actual Unity capture of the current temporary title.", 882, 496)
    ],
    gallery: [
      image("v042-slots.webp", "四张大幅存档纸卡", "Four large save cards", "最终本轮实机截图；原始背景保持不变，卡片内容仍为占位。", "Final capture for this iteration; original background retained, card content remains placeholder.", 882, 496)
    ]
  },
  {
    id: "v041",
    date: "2026-11-29T22:00:00+08:00",
    title: text("界面语言：纸片与玻璃的跨页面实验", "Interface language: paper and glass across screens"),
    summary: text("将纸片交互与玻璃透射扩展到世界选关、排行榜、创作与多人浏览器和结算，检查组件复用及情绪色；仍处于探索阶段，未形成最终统一规范。", "Extend paper interactions and glass transmission to world level selection, rankings, creator and multiplayer browsers, and results. Explore reuse and emotion colours without claiming a final unified system."),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("世界选关采用情绪色节点、实际关卡预览、纸片展开及详情侧栏；排行榜压缩为五条摘要并保留完整排行入口，本地与全球切换复用语言选择卡片的交互。", "World selection uses emotion-coloured nodes, real level previews, paper expansion and a detail sidebar. Ranking summaries show five entries and link to the full board; local/global selectors reuse language-choice card interactions."),
      text("共享玻璃着色器支持本地背景采样、原有色调及透明度，并将多人三态背景的混合结果提供给玻璃。关卡完成界面尝试使用章节情绪色，而非随意根据当前形态染色。", "The shared glass shader supports local backdrop sampling, authored tint and opacity, and the composite of the multiplayer browser's three background states. Results experiment with chapter emotion colours rather than arbitrary tint based on the current form."),
      text("曾尝试用公共岛实时画面快照作为创作与多人浏览器背景，后取消覆盖：创作恢复原 CreatorMaster 美术，多人恢复原 Dark/Mid/Bright 三态及渐变，浏览器仍为独立场景。", "An experiment used a public-island capture behind creator and multiplayer browsers. The override was removed: creator restores its authored artwork, multiplayer its Dark/Mid/Bright states and crossfade. Both remain separate scenes."),
      text("暂停、设置、成就、输入弹窗和世界地图交互继续进行局部纸片、焦点、布局及返回修订；目前仍有不同规则并存，不能视为统一完成。", "Pause, settings, achievements, input dialogs and world interactions receive local paper, focus, layout and return revisions. Multiple rules still coexist; consolidation is incomplete.")
    ],
    checks: [
      { title: text("历史实机对照", "Historical runtime comparisons"), detail: text("保留排行榜、章节色结算以及两类浏览器的实际测试截图。浏览器截图属于后来撤回背景覆盖之前的实验阶段，不代表现状。", "Retain genuine test captures of ranking, chapter-tinted results and both browsers. The browser captures precede the rollback of the backdrop override and do not represent the current backgrounds.") }
    ],
    limitations: [
      text("排行榜截图中的成绩为测试数据，不是线上排行结果；真实 Steam 联机及全量视觉回归未完成。", "Scores in ranking captures are fixture data, not live online results. Actual Steam multiplayer and full visual regression remain unverified."),
      text("纸片、玻璃与各类小控件尚未形成统一验收标准；背景恢复不代表其他视觉细节获认可。", "Paper, glass and small controls do not yet share an accepted standard. Restoring backgrounds does not imply approval of other details.")
    ],
    nextStep: text("暂停新增样式，建立同类组件的复用与状态规范，检查每个页面的实际表现。", "Stop adding new styles; establish reuse and state rules for equivalent components, then review every page in-game."),
    comparison: [],
    gallery: [
      image("v041-ranking.webp", "选关详情与排行摘要", "Level detail and ranking summary", "真实测试界面，排行为测试数据。", "Actual test interface with fixture ranking data.", 885, 498),
      image("v041-victory.webp", "章节情绪色结算实验", "Chapter-tinted results experiment", "真实测试截图，结算内容与材质仍待收尾。", "Actual test capture; results content and material remain unfinished.", 890, 500),
      image("v041-creator.webp", "创作浏览器背景实验（已撤回）", "Creator backdrop experiment (reverted)", "历史截图；公共岛背景覆盖已取消。", "Historical capture; public-island backdrop override has been removed.", 890, 500),
      image("v041-multiplayer.webp", "多人浏览器背景实验（已撤回）", "Multiplayer backdrop experiment (reverted)", "历史截图；目前恢复原有三态背景。", "Historical capture; the original three-state background is restored.", 890, 500)
    ]
  },
  {
    id: "v040",
    date: "2026-11-29T18:00:00+08:00",
    title: text("世界地图：公共岛与创作、多人入口", "World map: public island and creator/multiplayer entrances"),
    summary: text("保留三片情绪域的主线选关，将创作与多人入口移至独立公共岛，形成营地眺望、选区、子类选择与场景切换的流程。", "Preserve the three emotional regions for story levels and move creator and multiplayer entrances to an independent public island, linking camp overview, region selection, category selection and scene transitions."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("公共岛是独立于三情绪域的第四个区域，不含主线关卡及星级。营地保留眺望、家与商店三个交互位置，旧建筑场景暂留兼容。", "The public island is a fourth area outside the emotional regions, without story levels or stars. The camp retains lookout, home and shop interactions; legacy building scenes remain for compatibility."),
      text("相机飞抵公共岛后显示创作及多人纸卡，选中卡成长并展开子类，再通过已有场景过渡进入独立大厅。返回逐层恢复子类、双卡、眺望和营地；公共岛会话不扩展存档格式。", "After the camera reaches the island, creator and multiplayer paper cards appear. Selecting one grows it and reveals categories before the existing scene transition enters a separate hub. Back restores category, cards, overview and camp in layers; the island session does not extend the save format."),
      text("保留既有三域节点位置、星级解锁和真实预览；章节定义移入 Resources 以供运行时解析关卡所属区域。营地 NPC 指引调整为公共岛路线。", "Retain existing region node positions, star unlocks and actual previews. Move chapter definitions into Resources for runtime region lookup; update camp NPC directions to the public-island route.")
    ],
    checks: [
      { title: text("运行时白模记录", "Runtime blockout record"), detail: text("保留真实 Unity 总览、双卡及选关详情截图；公共岛是可替换白模，不代表 Blender 正式地貌或最终交互验收。", "Retain genuine Unity captures of the overview, two cards and level details. The island is a replaceable blockout, not final Blender terrain or accepted interaction art.") }
    ],
    limitations: [
      text("公共岛最终地貌、镜头构图及建筑仍待制作；商店经济、私人小屋及剧情进展未定。", "Final island terrain, framing and buildings remain pending; shop economy, private cottage content and narrative progression are undecided."),
      text("真实联机离岛流程及全量回归未完成；不把阶段实现视为发行就绪。", "Actual online departure and full regression remain unverified; the checkpoint is not release-ready.")
    ],
    nextStep: text("保留公共岛独立流程，优先完成已有按钮规范与三域美术，再验收第四区域。", "Preserve the independent island flow, consolidate existing button rules and finish three-region art before accepting the fourth area."),
    comparison: [],
    gallery: [
      image("v040-overview.webp", "三域与公共岛总览", "Three regions and public-island overview", "真实 Unity 灰模截图，不是正式地貌。", "Actual Unity blockout capture, not final terrain.", 890, 500),
      image("v040-public.webp", "公共岛双卡入口", "Public-island two-card entrance", "真实测试截图，展示创作与多人入口。", "Actual test capture showing creator and multiplayer entry cards.", 890, 500),
      image("v040-region.webp", "情绪域选关详情", "Emotional-region level detail", "早期纸片详情实验，非最终按钮样式。", "Earlier paper-detail experiment, not final button styling.", 890, 500)
    ]
  },
  {
    id: "v039",
    date: "2026-11-29T03:00:00+08:00",
    title: text("关卡编辑器：统一画布与薄玻璃工作台", "Level editor: one canvas and a thin-glass workbench"),
    summary: text("把场景与结构视图统一到同一套关卡坐标，分离关卡建构和演出工具。界面从厚重、重复的玻璃控件收敛为深青绿工作台、无色柔焦主面板和轻薄的前景控件。", "Unify scene and structure views in one level coordinate system and separate construction from direction tools. Replace heavy, repetitive glass controls with a deep teal workbench, colourless diffused panels and thin foreground controls."),
    technicalStatus: "pending",
    artStatus: "accepted",
    changes: [
      text("场景视图与结构视图共享文档坐标、中心与缩放；平移、全图、视图切换沿用同一画布状态，草稿按身份记忆视图。", "Scene and structure views share document coordinates, centre and zoom. Panning, fit-to-level and view switching preserve one canvas state, remembered per draft."),
      text("左侧分为关卡建构与演出：地形、物体及快捷栏留在建构；镜头区域和叙事入口进入演出，支持选择并定位已有镜头区域。", "The sidebar separates construction from direction: terrain, objects and the hotbar belong to construction; camera regions and narrative tools belong to direction, with selection and location of existing camera regions."),
      text("玻璃从两个视图的真实内容取样。场景只显式渲染一次，结构使用已有纹理，共享全屏合成和低分辨率柔焦；中央编辑区域保持清晰。", "Glass samples actual content in both views. Render the scene explicitly once or use the existing structure texture, with a shared full-screen composite and lower-resolution diffusion. The central editing area remains sharp."),
      text("审美迭代：完全清透中心让底图抢视觉，强折射让小控件鼓起，过强压暗又呈灰板感。最终削弱主面板折射及压暗，小控件取消折射位移，改为依据透射背景亮度变化的薄片。深青绿色属于工作台而不是玻璃染色。", "Art iteration: a perfectly clear centre competed with foreground text, strong refraction made each control bulge, and excessive attenuation produced a grey plate. The final direction weakens panel refraction and dimming, removes control displacement, and varies the transmitted luminance instead. Deep teal belongs to the workbench, not the glass."),
      text("左栏工具共用分组底板，素材列表不再默认描边；标题、选中反馈、主要动作与快捷卡片采用不同视觉权重。青绿色只作为信息强调。开发者认可此次明显改善。", "Tools share group trays, navigation rows lose persistent borders, and headings, selection, primary actions and hotbar cards have distinct visual weights. Teal is an information accent. The developer approved this improvement for the current iteration.")
    ],
    checks: [
      { title: text("共享画布与透射", "Shared canvas and transmission"), detail: text("最终两轮专项 PlayMode 各 2/2，通过双视图坐标、平移、编辑后取景、玻璃像素与状态切换检查。", "Both final targeted PlayMode runs passed 2/2, covering shared coordinates, panning, framing after edits, glass pixels and state changes.") },
      { title: text("实际渲染与美术评审", "Native rendering and art review"), detail: text("保留上一轮凸起玻璃与本轮薄玻璃的同场景截图，并复核结构、平静和愤怒视图；本轮获开发者认可，不代表最终发行美术。", "Retain same-scene captures of the previous raised controls and current thin glass, and review structure, calm and anger views. Accepted for this iteration, not final release art.") }
    ],
    limitations: [
      text("明亮地图上的文字对比度仍需改善；GPU 帧耗、低配环境及全部语言/分辨率未完成专项验证。", "Text contrast on bright scenery needs further work; GPU cost, low-spec devices and all language/resolution combinations have not been fully checked."),
      text("本轮只修改游戏内创作编辑器，不代表主菜单、设置、创作大厅或世界地图美术同步更新。", "This iteration is scoped to the in-game editor, not the main menu, settings, creator browser or world-map art.")
    ],
    nextStep: text("在保留清透材质和信息层级的基础上，继续检查明亮背景可读性、焦点及输入、性能和全量回归。", "Preserve the clear material and information hierarchy while checking bright-background readability, focus and input, performance and full regression."),
    comparison: [
      image("v039-before.webp", "上一轮：凸起的重复玻璃", "Previous: repetitive raised glass", "真实 Unity 测试场景截图；独立小控件的折射与亮边过重。", "Actual Unity test-scene capture; individual controls have excessive refraction and rims."),
      image("v039-scene.webp", "本轮：薄片与分组", "Current: thin controls and grouping", "相同测试场景的最终实机截图；弱化边界，保留透射轮廓。", "Final native capture of the same test scene, with restrained borders and transmitted silhouettes.")
    ],
    gallery: [
      image("v039-scene.webp", "场景视图", "Scene view", "真实运行时截图，地图延伸至右侧玻璃下。", "Native runtime capture showing scenery extending beneath the right glass panel."),
      image("v039-structure.webp", "结构视图", "Structure view", "结构纹理与场景视图共享画布坐标。", "The structure texture shares the scene view's canvas coordinates."),
      image("v039-anger.webp", "情绪切换后的透射", "Transmission after emotion switching", "愤怒背景的真实运行截图，玻璃不额外染色。", "Actual anger-state capture; glass does not add a separate colour tint."),
      image("v039-direction.webp", "演出模块", "Direction module", "镜头区域工具与属性面板的实际测试截图。", "Actual test capture of camera-region tools and the properties panel.")
    ]
  },
  {
    id: "v038",
    date: "2026-11-28T22:32:00+08:00",
    title: text("横版镜头：从复杂过渡回到统一构图", "Side-scrolling camera: converging on one continuous composition"),
    summary: text("完整记录旧状态收敛、空间边界修正、跨墙特写与独立阻尼废案、高台轻跟随和屏幕空间增益的尝试与否决，以及最终认可的直接跟随和阻尼方案。", "Chronological record of legacy convergence, geometry fixes, rejected close-ups and separate filters, high-platform gain experiments, and the accepted direct-follow damping."),
    technicalStatus: "pending",
    artStatus: "accepted",
    changes: [
      text("统一旧平台状态：移除独立 H、旧高度门槛及落地计时。常态脚下留白统一为 7 格，地平线只约束画面下沿；旧字段仅保留序列化兼容。", "Consolidate legacy platform states: remove H, height thresholds and landing timers. Use a shared seven-unit foot margin; horizons constrain only the lower edge. Old fields remain for serialization only."),
      text("复杂交接由上一实际输出机位和速度接续，20 条路线扩至 28 条。初期分轴制动消除反向水平过冲，但 4:3 仍有轻微纵向回摆。", "Inherit actual rendered pose and velocity through compound handoffs. Expand 20 routes to 28. Initial per-axis braking removes lateral overshoot, but a minor vertical recoil remains at 4:3."),
      text("修复水平单墙与外边界：单纯平移无法容纳视野时才动态夹窄；地平线不是第二道硬墙，只有真实外边界要求缩放时才优先保留其下沿。首个有效渲染帧检查地平线。", "Fix a single horizontal barrier against outer bounds: shrink only when translation cannot fit. The horizon is not a second hard barrier; preserve it when the real outer bound already requires fitting. Check the first effective rendered frame."),
      text("废案：跨墙收镜从基础半高 30% 调整到 65%，但开阔到开阔也会无意义缩放。强制完成 0.36 秒、独立释放 0.18 秒让运动拖沓分段。取消特写，墙厚内直接混合两侧真实合法构图。", "Rejected: crossing close-up at 30%, then 65% of base half-height still causes unnecessary zoom between open spaces. A 0.36 s completion hold and 0.18 s release create segmented motion. Remove these and blend actual adjacent legal shots across wall thickness."),
      text("废案：分别求解平移和缩放。尝试两端短缓动、中间线性及 0.105～0.19 秒自适应响应；仍能看出分别起步、追赶、停稳。线性半高变化也不等于均匀视觉倍率。最终改为由对数尺度计算统一构图步长，平移、缩放和制动预算共同限制运动。", "Rejected: separate pan/lens filtering. Try short easing at both ends, a longer linear segment and adaptive 0.105–0.19 s response, but start, chase and settle phases remain distinct. Linear half-height is not uniform visual magnification. Finally compute a shared composition step from log lens size, jointly limited by pan, lens and braking budgets."),
      text("废案：高台短跳 10% 轻跟随、高跳固定高度混合，绝对机位混合导致追赶速度异常。先改为积分跟随增益，再按屏幕头部余量设计软边缘。虽通过定向物理测试，实机仍出现上方视野压缩、新平台落地时突然牵引，因此否决。", "Rejected: 10% short-hop follow and height-based blending of absolute shots caused excessive catch-up. Integrate follow gain, then try a headroom-based screen shoulder. Despite passing targeted physics tests, manual play revealed compressed upper framing and sudden pulls at new-platform landings; reject this approach."),
      text("最终高台直接跟随实时脚点，取消起跳快照、最高点历史、动态死区及专用增益；空中与落地共用同一构图。水平阻尼 1.00→0.75、竖直 0.20→0.40，保留几何与安全保护。开发者实机认可。", "Final: direct live-foot follow without takeoff snapshots, apex history, dynamic dead zones or special jump gains. One composition through air and landing. X damping 1.00 to 0.75, Y 0.20 to 0.40; retain geometry and safety. Accepted in manual play.")
    ],
    checks: [
      { title: text("阶段性全量回归", "Intermediate full regression"), detail: text("旧状态收敛后 EditMode 810/810，PlayMode 325/326（一项配置跳过）；不代表最终版本。", "After legacy convergence: EditMode 810/810, PlayMode 325/326 (one configured skip); not the final build.") },
      { title: text("边界和首帧", "Bounds and first frame"), detail: text("水平墙测试稳定半高 5.75、下沿 -9、上沿 2.5；移除后半高 9.5。该阶段专项 EditMode 45/45。", "Horizontal barrier fixture settles at half-height 5.75, bottom -9, top 2.5; removal restores 9.5. Focused EditMode 45/45 at that stage.") },
      { title: text("统一构图与直接跟随", "Unified composition and direct follow"), detail: text("28 条路线统一构图版最大稳定相邻帧速度差 5.35 格/秒，直接跟随后 5.28（阈值 8）。均在最终阻尼调整之前。", "Across 28 routes: peak stable frame-to-frame velocity difference 5.35 for unified composition, 5.28 after direct follow (threshold 8). Both predate the final damping retune.") },
      { title: text("最终阻尼专项", "Final damping retune"), detail: text("PlayMode 10/10；3、5、8、12 格预设跳跃保持角色可见并归位；8 格起跳峰值速度差 8.08→4.37。六组进出窄区停止后归一化平移/缩放进度差最大约 2%。", "Targeted PlayMode 10/10; nominal 3/5/8/12-unit jumps retained visibility and recovered the shot; 8-unit peak velocity difference 8.08 to 4.37. Six narrow-space traversals had about 2% maximum remaining pan/lens phase discrepancy after stopping.") }
    ],
    limitations: [
      text("最终阻尼调整后仅复测专项 10/10，未重跑全量及全部 28 条轨迹。最高点后惯性略增；快速冲刺仍可能触发安全保护。", "Only 10 targeted tests were rerun after the final retune, not the entire project or all 28 routes. Apex inertia is slightly greater; fast traversal may still trigger safety protection."),
      text("Offset Follow 待独立精修，关卡编辑器镜头工具为下一阶段。", "Offset Follow remains a separate refinement; level-editor geometry tools are next.")
    ],
    nextStep: text("同步地平线、横竖墙和 Zone 到关卡编辑器第一版，后续独立优化 Offset Follow。", "Bring horizon, horizontal and vertical barriers and Zones to the first editor iteration, then refine Offset Follow separately."),
    comparison: [image("v038-motion.webp", "跨墙运动对照", "Crossing motion comparison", "实测展开到位时间与最大单帧半高变化。", "Measured expansion settling times and maximum per-frame lens change.", 1280, 720)],
    gallery: [image("v038-motion.webp", "统一构图运动", "Unified composition", "基于真实测试数据的图表，非游戏截图。", "Chart from measured tests, not a game screenshot.", 1280, 720), image("v038-jumps.webp", "最终直接跟随", "Final direct follow", "最终阻尼下四种物理跳跃的镜头抬升。", "Measured camera lift for four physics jumps at final damping.", 1280, 720)]
  },
  {
    id: "v037",
    date: "2026-11-28T16:30:00+08:00",
    title: text("横版镜头：地平线几何与连续运动", "Side-scrolling camera: horizon geometry and continuous motion"),
    summary: text("把地平线直接定义成镜头下沿的几何约束，让没有地平线的关卡也共享七格常态构图。进一步逐帧检查墙体、Zone 和主动观察的交接速度，修复重复帧、速度突变与限位后的加速。", "The horizon rectangle now directly constrains the lower edge of the camera. Levels without a horizon share the seven-unit ordinary framing. Frame-by-frame audits of barriers, Zones and manual look expose and reduce duplicate frames, velocity impulses and accumulated motion behind limits."),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("地平线的上下沿与厚度直接决定缓冲范围，不再叠加额外参考偏移。没有地平线时同样使用常态七格构图和高台跳跃跟随规则。", "The actual upper and lower edges and thickness of the authored horizon determine its shoulder, without an additional reference offset. Levels without a horizon use the same seven-unit ordinary framing and high-platform jump rules."),
      text("墙体端点沿几何距离与重叠关系衔接。双墙仅在空间不足时收窄视野；Fixed Zone 保留作者构图，Offset Follow 继续与墙和地平线配合。", "Barrier endpoints use geometric distance and overlap. Facing barriers narrow the lens only when necessary; Fixed Zones retain their authored shot, while Offset Follow works with barriers and horizons."),
      text("Zone 过渡继承上一渲染帧的位置和速度，避免切换帧停顿；角色可见性保护提前软介入，横向限位反馈实际位置与速度，避免隐藏缓动积累后突然释放。", "Zone transitions inherit the previous rendered position and velocity instead of pausing at a switch. Visibility protection has a soft shoulder, and lateral clamping feeds the actual position and velocity back into the filter to prevent windup."),
      text("主动观察反向增加独立的速度控制；在地平线与 Zone 重叠、原过渡剩余时间不足时，将末段重定向的最短时间提高到 0.30 秒。", "Manual look reversal receives independent speed control. A late horizon retarget uses up to a 0.30-second minimum remaining transition, preserving the authored deadline when enough time remains.")
    ],
    checks: [
      { title: text("逐帧轨迹", "Frame-by-frame trajectories"), detail: text("末段重定向调整前，20 条 16:9 / 4:3 路线共 4,487 帧；4,424 个稳定计时的速度变化样本无一超过本轮诊断阈值 8 格/秒，23 个计时波动样本单列。官方 001、002 六条路线也未超过阈值。", "Before the final late-retarget change, 20 scripted routes at 16:9 and 4:3 recorded 4,487 frames. None of the 4,424 stable-timing velocity-change samples exceeded the diagnostic threshold of 8 world units/s; 23 timing-disturbed samples were separated. Six scripted routes in official levels 001 and 002 also stayed below the threshold.") },
      { title: text("速度改善", "Velocity improvement"), detail: text("60 FPS 下 Zone 中断峰值从 17.50 降到 3.74，主动观察反向从 21.32 降到 2.84；官方 002 短跳的横向速度突变由 24.34 降至 1.30。数值为相邻帧速度变化，不是镜头移动速度。", "At 60 FPS, the Zone interruption peak fell from 17.50 to 3.74 and manual-look reversal from 21.32 to 2.84. The official 002 short-hop lateral impulse fell from 24.34 to 1.30. These are frame-to-frame velocity changes, not camera speed.") },
      { title: text("实际物理与回归", "Physics and regression"), detail: text("末段重定向复测在 30/60/120 FPS 的峰值分别为 9.10/4.97/2.58，原值为 15.18/9.24/5.02。末段调整前专项 EditMode 85/85；调整后四项定向 PlayMode 全部通过。", "The final physical-overlap retest peaks at 9.10/4.97/2.58 at 30/60/120 FPS, down from 15.18/9.24/5.02. Focused EditMode was 85/85 before the last retarget adjustment; the four targeted PlayMode tests passed afterward.") }
    ],
    limitations: [
      text("30 FPS 复杂重叠仍有一次超过诊断阈值；早期完整镜头回归保留 18 项旧基线失败，最后修改后未重跑全量测试。主动观察回中测试保留位置容差，观察窗口延长 0.2 秒。", "One complex overlap sample at 30 FPS still exceeds the diagnostic threshold. The earlier broader camera regression retains 18 legacy assertion failures, and the full suite was not rerun after the final change. The look recenter test retains its position tolerance with a 0.2-second longer observation window."),
      text("测试是 Unity 运行时脚本路线与真实物理探针，不等同于人工完整通关或正式发行验收。图表由实际采样数据制作，不是游戏截图。", "These are scripted Unity runtime routes and physical probes, not a complete manual playthrough or release acceptance. The charts are derived from actual samples, not gameplay screenshots.")
    ],
    nextStep: text("继续核对低帧率复杂交接，迁移旧基线断言，并用真实关卡进行手动通关与全量回归。", "Continue reviewing complex low-frame-rate handoffs, migrate legacy assertions, and complete manual level playthroughs and full regression."),
    comparison: [
      image("v037-velocity.webp", "典型过渡速度变化前后对照", "Before/after transition velocity changes", "真实轨迹的峰值统计，单位为世界单位/秒。", "Peak frame-to-frame velocity changes from recorded trajectories, in world units/s.", 1280, 720)
    ],
    gallery: [
      image("v037-velocity.webp", "镜头连续性实测", "Measured camera continuity", "Zone、主动观察、002 短跳的相邻帧速度变化。", "Frame-to-frame velocity changes for Zone interruption, manual look and the 002 short hop.", 1280, 720),
      image("v037-physics.webp", "不同刷新率的重叠区域实测", "Physical overlap at different frame rates", "30 FPS 仍有一个样本超过本轮诊断阈值。", "One sample at 30 FPS still exceeds the diagnostic threshold.", 1280, 720)
    ]
  },
  {
    id: "v036",
    date: "2026-11-28T10:00:00+08:00",
    title: text("横版镜头：对白近景、视觉屏障与地平线", "Side-scrolling camera: dialogue, view barriers and ground references"),
    summary: text(
      "同一台镜头现在要处理跑跳、地形遮挡、设计师指定的构图和进入对白。最难的是这些规则交接时，画面能不能一次走到位。这里记录各自负责什么、哪些试验走了弯路，以及最后保留了怎样的操控手感。",
      "The same camera has to cover platforming, terrain visibility, authored compositions and dialogue. The difficult part is moving between those rules in one continuous shot. This entry records what each rule owns, which experiments failed, and what feel survived the iteration."
    ),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("所有打开横版底部纸框的对白共用一套近景，包括 NPC 对话、独白和社区关卡试玩。镜头先取角色脚底和纸框上缘的净空，再求目标位置与倍率，一次完成移动和缩放。镜头进场时纸框随后淡入，退出时先收框，再按同一节奏归位。换发言人和选分支时沿用开场构图。减弱动态效果可直接落到目标。", "Every side-scrolling line that opens the bottom paper box uses the same close-up, including NPC dialogue, monologue and community playtests. The camera solves for clearance between the player's feet and the paper, then moves and zooms in one transition. The paper fades in as the camera enters and closes before the return. Speaker changes and branches keep that composition. Reduced motion goes directly to the destination."),
      text("正常对白近景从现有镜头放大，靠边时只在开始采样一次横向修正。原来已被 Camera Zone 或两侧屏障收窄的取景优先沿用可用空间。早期试过固定向下平移、固定下沿后强行放大，两种在特殊构图下都可能露出太多地底或把人压到框后。现在以脚底净空和共享过渡为准。", "The standard conversation close-up zooms from the current shot and samples any sideways adjustment once, at the start. A shot already constrained by a Camera Zone or facing barriers keeps its available space as the basis. A fixed downward pan and a zoom around a fixed bottom edge both caused bad compositions in some setups. Clearance under the feet and a unified transition now govern the shot."),
      text("视觉屏障是一条有固定厚度的手绘竖条或横条。竖条只决定镜头可看到的左右范围，横条只决定上下范围。角色穿过厚度后才确认换侧，屏障也可以在空中绕过。爬到竖条顶端时先往墙后放出约 35% 的横向视野，角色碰撞体完全跨过去才放开剩下部分。回到原侧也由当前机位接着过渡。", "A view barrier is an authored strip with fixed thickness. Vertical strips constrain horizontal visibility, and horizontal strips constrain vertical visibility. Crossing the whole thickness confirms a side change, and players can also bypass the strip in the air. At a vertical strip's top, around 35% of the horizontal view opens first. The remaining view opens once the player's full collider clears the far side. Turning back continues from the current shot."),
      text("双墙间距比当前视野窄才收紧镜头。左右夹窄时，脚底保留常态画面里的相对高度，避免只为解决横向遮挡就突然掀起画面。上下夹窄以实际边界为准。Fixed Camera Zone 拥有作者指定的构图，Offset Follow 继续与屏障配合。交接时从当前可见画面出发，将横移、纵移和倍率合在同一段过渡。", "A pair of barriers only tightens the lens when its gap is narrower than the current view. Horizontal narrowing preserves the normal relative height of the player's feet, avoiding an abrupt vertical lift. Vertical narrowing follows the actual bounds. Fixed Camera Zones own their authored composition, while Offset Follow zones work with the barriers. The handoff starts at the visible shot and blends both axes and the lens together."),
      text("参考地面可以在 Unity 里单独框选，紫色水平线标记基准 G。横向范围决定可以采用哪些参考，重叠高低层用脚下承托和画面可见范围来裁决。普通地平线下沿留 3.5 格，高台和空中常态脚下留 7 格，相差 3.5 格。高处下落时镜头继续追脚底，参考层切换沿续已有运动。两项留白可在共享 Camera Tuning 中调整，关卡里的框和线各自布置。", "Ground references are authored separately in Unity, with a purple line marking height G. Horizontal coverage selects candidates, while support under the player and the visible frame govern transitions between overlapping elevations. The ground reference leaves 3.5 units below the line, and the normal high-platform and airborne shot leaves 7 units below the feet. During a fall, the camera continues to track the feet as reference layers change. Shared Camera Tuning controls the clearances, while each level owns its reference areas."),
      text("曾用自定义跳跃和落点目标去掉 Cinemachine 的原生纵向死区。同一点的最后机位虽然更容易一致，换到新平台时却会把大部分镜头位移挤在落地后的头几帧。随后试过额外的收敛曲线，手感仍偏离原版，最终退回原生死区版本。现在沿用原来的短跳缓冲、阻尼和进退节奏，只更新两态留白。", "An experimental jump and landing target removed Cinemachine's native vertical dead zone. It made resting positions easier to reproduce, but concentrated most of the camera motion in the first frames of landing on a new platform. A further settling curve still changed the feel, so the native dead-zone version was restored. Its short-jump buffer, damping and timing are retained, with the two clearance values updated.")
    ],
    checks: [
      { title: text("逐帧与站稳构图", "Frame timing and resting composition"), detail: text("在 002 右侧署名砖台对照直接攀上和原地再跳。试验分支证明终点一致无法说明过程顺滑。回退后重新检查了高台短跳、长跳下降、相邻参考层、边界夹窄和 Fixed Zone 交接。", "The signed brick shelf on level 002 compared a direct climb with a jump in place. The experimental branch showed that matching final poses does not establish smooth motion. The restored baseline was checked for short hops, long-jump descent, reference-layer transfers, narrow bounds and Fixed Zone handoffs.") },
      { title: text("近景与屏障样板", "Dialogue and barrier fixtures"), detail: text("此前开发版用官方关卡和独立塔楼样板检查过贴边对白、正常结束与取消、越过墙顶、折返、窄段和快速下落。公开画面是这些迭代的实际采样。", "Earlier development builds exercised edge-adjacent dialogue, completion and cancel, roof crossings, reversals, narrow runs and fast drops in the official levels and a separate tower fixture. The published frames are captures from those iterations.") }
      ,{ title: text("发布时的自动回归", "Automated checks for this release"), detail: text("新留白同步后，52 项镜头与社区玩法 PlayMode、808 项 EditMode 和 Windows 开发构建通过。合成高台样板中，两条路线稳定后的镜头下沿均为 9.016。", "After applying the clearances, 52 camera and community PlayMode tests, 808 EditMode tests and the Windows development build passed. Both routes in the controlled high-platform fixture settled with the bottom of the camera at 9.016.") }
    ],
    limitations: [
      text("截图为实机开发样板，其中部分保留较早的留白数值和测试场景美术。调整后的 3.5 与 7 是本轮配置，最终手感仍需人工跑图确认。", "The images are development captures. Some show earlier clearances and fixture art. The revised 3.5 and 7 values are the current configuration, with final feel still subject to a manual playthrough.")
    ],
    nextStep: text("用 001 和 002 跑完整路线，优先复查快速下落、连续矮台和对白收框后的回位。", "Play complete routes through 001 and 002, paying particular attention to fast descents, repeated small platforms and the return from dialogue."),
    comparison: [
      image("v036-ground.webp", "地平线构图", "Ground-reference framing", "早期塔楼样板，从地面的基准线构图。", "An earlier tower fixture framed from its ground reference.", 1280, 720),
      image("v036-high.webp", "高台构图", "High-platform framing", "同一塔楼样板在高台站稳后的实际画面。", "The same tower fixture after settling on an upper platform.", 1280, 720)
    ],
    gallery: [
      image("v036-narrow.webp", "两墙夹窄", "Horizontal narrowing", "样板中两侧屏障限定可见宽度。", "Facing barriers limit the visible width in the fixture.", 1280, 720),
      image("v036-dialogue.webp", "002 横版对白近景", "Side-scrolling dialogue close-up in 002", "纸框仍在画面底部，角色脚底完整露在框上沿。", "The paper stays at the bottom while the player's feet remain fully above it.", 1280, 720)
    ]
  },
  {
    id: "v035",
    date: "2026-11-28T09:00:00+08:00",
    title: text("从头顶提示到条件对白：创意关卡的文字演出", "From overhead prompts to conditional dialogue in creator levels"),
    summary: text(
      "上一轮的纸片对白已经能在 Unity 里独立编排。这次把靠近时的提示、按键后的条件判断和实际演出接起来，再放进玩家使用的关卡编辑器。重点是少填配置也能做出第一段，复杂条件需要时再展开。",
      "The paper dialogue from the previous round could already be authored in Unity. This round connects proximity prompts, conditional interactions and presentation, then brings the workflow into the player-facing level editor. A first scene should take little setup, with more complex conditions available when needed."
    ),
    technicalStatus: "pending",
    artStatus: "pending",
    changes: [
      text("把交互拆成靠近、执行和结果三步。玩家进入范围时可见当前输入设备的按键提示。确认交互后，头顶跟随的文字退场，再交给对白、短提示或场景跳转。默认的小提示只做文字渐显与渐隐，可以贴着对象，无需占用一个对白框。", "An interaction separates proximity, confirmation and outcome. Entering range displays the control for the active device. After confirmation, the overhead text recedes and hands off to dialogue, a short message or a scene transition. Lightweight prompts can follow an object and fade without needing a dialogue box."),
      text("状态判断和呈现可以组合。一个入口可以在可用时直接进入，在未开放时只给一条提示，也可以在拾取后播角色独白。官方关卡的配置可依据道具、进度或状态连接结果。创作模式开放了可随地图保存的条件内容，首批用法以收集数量为例。", "Conditions and presentation can be combined. An entrance can open when available and show a brief explanation otherwise. A pickup can lead into a monologue. Official scenes can connect outcomes to inventory, progression or state. Creator levels support conditional content saved with the map, with collectible counts as the first example."),
      text("整理文字的显示位置。底部纸框承接完整对白。对象跟随提示贴在 NPC 或其他交互物上。区域文字能固定在场景中，随进入范围显现并在离开时淡出。短字幕可以固定在屏幕中下方。触发框、提示锚点和世界正文框可以分开摆放。", "Each kind of text has its own placement. The bottom paper box carries full conversations. Attached prompts track an NPC or another object. Area text stays in the world and fades as the player enters or leaves range. Short subtitles can appear in the lower part of the screen. A trigger, prompt anchor and world-text rectangle are placed independently."),
      text("游戏内关卡编辑器新增区域文字、NPC 对话和角色独白。创作者在画布拖出触发范围，再在侧边栏写台词、添加下一句、切换发言者和挂选项。文字、位置、条件和分支存入地图，编辑操作支持撤销与重做。试玩使用实际的触发和播放链路，修改内容后需要重新试玩才能发布新版本。", "The in-game level editor adds area text, NPC dialogue and player monologue. Creators draw a trigger on the canvas, then write lines, choose speakers and connect choices in the sidebar. Text, positions, conditions and branches are saved with the map and support undo and redo. Playtests use the runtime interaction and presentation, and new edits require a fresh playtest before publishing."),
      text("条件对白在每次触发时重查，按顺序使用第一条满足条件的内容，默认版本兜底。一次进行中的对白保留开场时选中的内容。可以先放一个普通向导，再做拾取碎片前后的两套说法。碎片能够只用于剧情条件，同时保持抵达终点的胜利规则。", "Conditional dialogue is re-evaluated on every interaction. The first matching version wins, with default lines as a fallback. An open conversation keeps the version chosen at its start. A simple guide can therefore grow into separate conversations for before and after a shard pickup, while the level still uses a reach-the-goal win condition."),
      text("大场景用角色走到入口发起交互，移除常驻的移动说明和屏幕角落的返回按钮，Esc 统一打开暂停。未开放的小屋在入口当地短显说明。结局按同样的分工编排：先判定通关条件，再让选中的演出串起 Timeline、对白、音乐和结算。", "In the overworld, players walk up to entrances to interact. Persistent movement instructions and the corner back button were removed, with Esc opening the common pause menu. A room that is not yet available shows a short message at its entrance. Endings use the same division of responsibilities: evaluate completion conditions, then play the chosen Timeline, conversation, music and results."),
      text("创作关卡的文字演出随新版地图包传递，旧包继续保留自己的哈希和存档坐标语义。草稿可以暂时不完整，正式试玩和发布会检查正文与分支。移动向导会刷新静态地图预览，改台词或条件会使上一轮试玩记录失效。", "Narrative data travels in the newer creator-level package format. Existing packages retain their hashes and save-coordinate semantics. Drafts may be incomplete, while playtest and publish validate their lines and branches. Moving a guide updates the static preview; editing dialogue or conditions invalidates the previous playtest result."),
      text("文字继续沿用共享 Tuning、对白资源默认值、分段覆盖与正文内联标记。先确认补全当前行，再确认才推进。发言者变更同步姓名和可选立绘。横版 NPC 固定在左、玩家在右，独白发言者在左，选项始终靠右。没有立绘的内容可以直接使用纸框、姓名签和场景角色。", "Text retains shared Tuning, conversation defaults, per-line overrides and inline markup. The first confirmation reveals the line and the next one advances it. Speaker changes update the name and optional portrait together. Side-scrolling NPCs are on the left, the player on the right, solo speakers on the left, and choices on the right. Conversations can use the paper box, nameplate and in-world actors without portraits."),
      text("纸片选项沿用主界面的按压反馈。选项依次浮现，箭头在聚焦时出现并轻微往复移动。确认后未选项先退场，已选项留一拍再淡出。鼠标按住后移开可放弃这次点击，为玩家保留反悔的机会。", "Choices borrow the main menu's pressed-card feedback. Cards appear in sequence, and the focus arrow enters and gently oscillates. Unchosen cards leave first after confirmation, while the chosen one lingers briefly before fading. Dragging the pointer away before release cancels the click.")
    ],
    checks: [
      { title: text("编辑到试玩", "From editor to playtest"), detail: text("公开截图来自社区地图开发样板，依次显示编辑布局、头顶提示和进入对白后的实际状态。测试覆盖放置、编辑、撤销重做、地图内容重载和条件对白。", "The public frames come from a community-map development fixture and show the editor, the overhead prompt and the active conversation. Tests cover placement, editing, undo and redo, map reload and conditional dialogue.") },
      { title: text("多语言与输入", "Languages and input"), detail: text("样板曾以中、英、日、韩运行。交互提示跟随输入设备。翻译缺失时显示原文，开发者试播跳过业务事件。", "The fixture was exercised in Chinese, English, Japanese and Korean. Prompts follow the input device. Missing translations use the original text, and developer previews skip gameplay events.") }
    ],
    limitations: [
      text("试玩样板用于检查工具和运行效果。创作者面对的是有限的条件与动作界面。多人保留 NPC 外观，单人对白按单人流程播放。本轮专项回归已验证拾取后重新判定，测试会等待对白镜头到位再核对构图。", "The fixture checks the authoring tools and runtime presentation. Creator-facing conditions and actions are a constrained set. Multiplayer retains the NPC visuals while single-player dialogue uses the single-player flow. Targeted regression checks passed for post-pickup re-evaluation, with the camera assertion waiting for the conversation shot to settle.")
    ],
    nextStep: text("用完整的创作关卡走通初次对话、拾取、返回对话和发布重开，检查这些操作是否足够容易发现。", "Use a complete creator level to walk through its first conversation, pickup, return conversation and reopening after publication, then check how easy each action is to discover."),
    comparison: [
      image("v035-prompt.webp", "靠近 NPC", "Approaching the NPC", "按键标签在角色上方出现。", "The interaction label appears above the character.", 1280, 720),
      image("v035-dialogue.webp", "确认交互", "Confirming the interaction", "提示退场，底部纸框和右侧选项接力。", "The prompt steps aside for the bottom paper box and right-hand choices.", 1280, 720)
    ],
    gallery: [
      image("v035-editor.webp", "游戏内文字演出编辑", "In-game narrative authoring", "画布框选演出点，侧边栏编辑内容和条件。", "The canvas places the narrative area and the sidebar edits content and conditions.", 1280, 720)
    ]
  },
  {
    id: "v034",
    date: "2026-11-20T13:40:00+08:00",
    title: text("对白系统：从场景编排到纸片演出", "Dialogue: from scene authoring to paper cards"),
    summary: text(
      "这轮把触发范围、对白编排和播放预览接成了一条工作流。开发时可以在场景里框出一个对白区域，回到同一个窗口写正文、设分支和试播。横版沿用纸片对白框，世界地图则先调整近景，让玩家和发言角色完整露在正文上方。",
      "This round connects trigger placement, writing and playback preview in a single workflow. A dialogue area can be drawn in the scene, then written, branched and previewed in the same window. Side-scrolling dialogue uses paper cards, while a reframed world-map close-up keeps the player and speaker visible above the text."
    ),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("Text & Dialogue Studio 可管理 NPC 和环境文字。共享 Tuning、整条对白默认值、分段覆盖和正文内联标记可以一起使用，试播直接走游戏里的文字演出。", "Text & Dialogue Studio handles NPC conversations and environmental text. Shared tuning, conversation defaults, line overrides and inline markup work together. Preview uses the in-game text presentation."),
      text("同一 NPC 可以按进度或状态选取对白。分支、确认和结束由一次独立会话管理，编辑器试播不会触发游戏事件。", "The same NPC can choose a conversation based on progress or state. Each playback owns its branches, confirmation and ending, and editor previews skip gameplay events."),
      text("纸片对白框支持随名字伸缩的单行姓名签、角色底色和可选立绘。选项依次出现，确认后其他项先退，选中项短暂停留再淡出。", "The paper dialogue box has single-line nameplates that fit the name, per-speaker tints and optional portraits. Choices enter in sequence, and the chosen card lingers briefly after the others fade."),
      text("暂停菜单保留扇形抽出手感。选中大卡有一张右下错位的半透明灰白衬纸，展开确认分支时衬纸淡下来。", "The pause menu keeps its fan-shaped pull-out motion. A translucent grey-white sheet sits behind the focused card and recedes as the confirmation branch opens."),
      text("世界地图降低对白近景的瞄点和机位，角色本体可以完整出现在纸框上方。", "Lowering the world-map conversation camera and its aim brings both in-world characters fully above the paper box.")
    ],
    checks: [
      { title: text("Unity 运行回归", "Unity regression checks"), detail: text("核对了对白分支、镜头返回、鼠标与手柄选择，以及暂停分支打开和取消。", "Verified dialogue branches, camera return, mouse and gamepad selection, and opening and cancelling pause confirmations.") },
      { title: text("实际画面对照", "Rendered comparison"), detail: text("以山崖营地绘图员的对白对照镜头调整前后，并检查了英文长名和暂停确认分支。", "Compared the cartographer conversation before and after reframing, and checked a long English name and the pause confirmation branch.") }
    ],
    limitations: [
      text("对白布局和动效已有可用基线。常规世界对白是否采用立绘，以及最终纸面与角色美术仍在评估。", "The dialogue layout and motion have a working baseline. Routine world-map portraits and the final paper and character art are still under review.")
    ],
    nextStep: text("先用世界里的角色和近景完成日常对白构图，再按剧情需要决定哪些时刻值得加立绘。", "Review everyday conversations with the in-world characters and close-up camera, then choose which story moments warrant portraits."),
    comparison: [
      image("v034-world-dialogue-before.png", "调镜头前", "Before reframing", "正文框挡住了玩家和绘图员。", "The dialogue box obscures the player and cartographer.", 2267, 1246),
      image("v034-world-dialogue.png", "调镜头后", "After reframing", "两名角色都露在正文框上方。", "Both characters are visible above the dialogue box.", 1280, 720)
    ],
    gallery: [
      image("v034-world-dialogue.png", "山崖营地对白", "Cliff camp dialogue", "绘图员的话题分支与新的对白近景。", "The cartographer's choices in the reframed close-up.", 1280, 720),
      image("v034-nameplate.png", "长姓名预览", "Long nameplate preview", "姓名签随译名长度伸展，保持单行。", "The nameplate fits the localized name on a single line.", 1280, 720),
      image("v034-pause-branch.png", "暂停确认分支", "Pause confirmation branch", "左侧父卡在展开时保留一线淡灰白衬纸。", "The source card keeps a thin grey-white edge as the branch opens.", 1280, 720)
    ]
  },
  {
    id: "v033",
    date: "2026-11-15T11:04:47+08:00",
    title: text("蓝域地貌重建反思：三版原生拓扑试验全部否决", "Blue geology reset: three native topology-rebuild trials rejected"),
    summary: text(
      "针对 v057 完全不像自然地形的反馈，重新核对最高参考 Mother Composition 与灯塔局部参考，并暂停既有半圆湖墙上不断抬顶点、减面、塞岬角的做法。本轮直接在 Blender 从 v051 原件另存 v058、v059、v060 三份完整地貌重建试验：先用水岸距离场重新生成前湖左岸，后将前岸与后岸合并重建，最后以实际桥梁与瀑口为锚点重新生成变宽连续的右前转弯河道。但三版真实渲染均未过审：v058 留下不自然的矩形拼接与大盆口，v059 仍是巨大平滑山坡且出现大量河床穿水，v060 虽不再使用圆形湖墙，却出现了人工挖槽式水渠、边岸尖刺与水陆裂缝。三版均作为失败实验保留，不推荐作为正式场景。",
      "After feedback that v057 looked nothing like natural terrain, the highest-priority Mother Composition and blue-detail reference were reviewed again. Incremental vertex pushes, low-poly modifiers and inserted capes on the circular reservoir wall were abandoned. Three separate native Blender geology rebuilds started from the preserved v051: v058 replaced the forelake land via a shoreline distance field, v059 replaced the disconnected front/back coast with an integrated landscape, and v060 regenerated a curved river around the preserved bridge, lighthouse and waterfall. All three failed visual review: v058 shows an obvious rectangular land-mesh join; v059 retains featureless broad slopes and extensive rock/water intersections; v060 creates an artificial trench with jagged edges and terrain/water gaps. None is accepted or recommended as a production scene."
    ),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("重新打开原始母图与蓝域局部母图，对照确认：母图要的是成组海岸岩层、峡谷与近景水域，不是单一半圆蓄水池。", "Reopened the actual master composition and blue detail to confirm the intended coastal archipelago, strata and natural valley are not one semicircular reservoir."),
      text("v058：独立替换前岸地形网格，用水岸距离和分层岩脊重新生成 12,816 个面；近景出现方形拼接和水边悬空，否决。", "v058 independently rebuilt the near-cape terrain with 12,816 faces from shoreline distance and strata; visible rectangular joins and suspended water edges caused rejection."),
      text("v059：独立替换后岸与前岸为一个整合的 36,590 面地形，试图修复地貌割裂；近景仍像巨大单调土坡，且水底露石问题加重，否决。", "v059 replaced the mismatched back/near banks with one 36,590-face land mesh; it remained a featureless mass with worsened rock/water intersection and was rejected."),
      text("v060：以曲线水路重建河道与两岸，保持原有灯塔、石桥、瀑口和镜头位置；实际渲染显示深挖人工渠、尖刺与河岸断裂，否决。", "v060 rebuilt a curved river and surrounding banks while retaining lighthouse, bridge, falls and cameras; genuine renders showed an excavated artificial trench, spikes and broken bank transitions, so it was rejected."),
      text("没有替换 Unity 场景，也没有把任何失败工程覆盖到 v051、v057 的历史源文件。", "No Unity scenes were replaced and none of these failed experiments overwrote the v051 or v057 source models.")
    ],
    checks: [
      {
        title: text("实机多角度审查", "Native multi-angle review"),
        detail: text("每个试验均保存独立 Blender 源工程，并渲染相同灯塔近景和蓝域俯视；对比图包括 v057、v058、v059、v060 与最高母图，没有概念合成冒充实际模型。", "Each trial has a separate saved native Blender model and genuine matching close-up and top renders; the page compares v057–v060 with the master art reference without passing off concept imagery as models.")
      },
      {
        title: text("v059 水床技术失败", "v059 lakebed technical failure"),
        detail: text("以 2,939 个水面三角中心检查，整合后的陆地有 123 处高于水面；不符合“水道自然贴合岩床”的基本要求。", "Across 2,939 sampled water triangle centres, v059 had 123 above-water terrain hits, violating basic riverbed continuity.")
      },
      {
        title: text("v060 水岸仍未正确接合", "v060 river/shore joins remain defective"),
        detail: text("v060 新水网为 360 个三角面、面积约 310,060 平方米。在 120 个水面中心抽样中有 1 处岩体穿水，虽然样本数较少，但原生近景暴露了更明显的裂口和直线拼接问题。", "v060 generated a 360-triangle upper-water strip covering about 310,060 m². One above-water rock hit was found across 120 sampled triangle centres; the native render exposes more significant cracks and straight-edged joins despite the lower sample count.")
      },
      {
        title: text("明确不通过美术验收", "No art approval"),
        detail: text("三版相较母图都存在结构性错误：真实岩层主次缺失、河岸与山脊互不支撑、前缘瀑口不像自然出水口。各版本保留用于问题复盘，不作为下一轮默认底模。", "All three remain structurally unlike the mother composition: missing geological mass hierarchy, banks disconnected from ridge formation, and an implausible waterfall mouth. They remain archived studies rather than the next production baseline.")
      }
    ],
    limitations: [
      text("这轮没有制作出合格的新蓝域。程序性距离场和规则高度场即使替换了旧拓扑，也无法自动获得符合母图的地质构造和视觉节奏；继续在错误造型上加法线或岩块不是答案。", "No acceptable new blue region emerged. Even replacing old topology using procedural distance/height fields did not reproduce the reference's geological structures or visual rhythm; more modifiers or rock inserts will not solve it."),
      text("仅检查了水面三角中心的部分岩床关系，尚无全网格自交、路径、碰撞和 Unity 导入验收；技术状态同样不能通过。", "Only sampled waterbed intersections were assessed. Full self-intersections, collision, traversal and Unity import remain unverified."),
      text("原始母图中的蓝域主要是灯塔高地、分层海岸、桥与下层海面，以及从上层水域向前溢流的视觉关系。新地形必须先形成这套大体量结构，再谈低多边形风格。", "The blue mother art is structured around lighthouse highlands, layered coastal landforms, bridges and lower sea, with foreground spilling from a higher watercourse. A new large-scale geological blockout must establish that composition before low-poly stylization.")
    ],
    nextStep: text(
      "停止对现有错误湖盆及本轮失败的程序性高度场继续打补丁。下一阶段以母图中的大块分层海岸、岩脊方向及峡谷开口为优先，先独立确定多视角自然地质体量，再将真实连续水道嵌入岩层；未获实机视觉通过前不进入正式地图。",
      "Stop patching the old enclosed basin or these unsuccessful generated heightfields. The next stage needs a geology-first blockout with large stratified coasts, coherent ridge directions and an open gorge, verified against multiple reference camera angles before fitting a truly continuous watercourse. Do not replace the production world before visual acceptance."
    ),
    comparison: [
      image("v033-08-v057-v060-close.png", "旧围墙与新挖渠：两条错误路线", "Old retaining wall vs excavated channel: both rejected", "v057 是人工水库墙，v060 是过深的人工水渠，两者都不是自然地形。", "v057 looks like a constructed retaining wall; v060 looks like a dug trench. Both are rejected.", 1960, 610),
      image("v033-09-v058-v059-close.png", "整体地貌试验：明显拼接与大斜坡", "Geology prototypes: rectangular seam and broad slope", "v058 的方形接缝、v059 的大块平坡均不符合母图。", "v058's visible seam and v059's broad monotone hill do not match the reference.", 1960, 610),
      image("v033-10-mother-v060.png", "最高母图与失败试验同屏", "Master reference and failed prototype", "用于检视差距，不暗示已符合最高参考。", "Shows the discrepancy rather than implying acceptance.", 1960, 610)
    ],
    gallery: [
      image("v033-01-v060-main-grey.png", "v060 否决 · 固定主视", "v060 rejected · fixed overview", "真实渲染，展示错误地貌的大体量关系。", "Authentic render revealing the incorrect landform hierarchy."),
      image("v033-02-v060-blue-top.png", "v060 否决 · 蓝域俯视", "v060 rejected · overhead", "河道重画了，但岩岸连接仍不自然。", "River planform changed but land joints remained unnatural."),
      image("v033-03-v060-local-close.png", "v060 否决 · 灯塔近景", "v060 rejected · lighthouse close-up", "可见不合理沟槽、尖刺及破面。", "Exposes artificial channel, spikes and visible breaks."),
      image("v033-04-v060-blue-side.png", "v060 否决 · 地形侧视", "v060 rejected · terrain side", "用于审查高差和断面。", "Checking elevation and geological profile."),
      image("v033-05-v058-failure.png", "v058 否决 · 方形地形拼接", "v058 rejected · rectangular seam", "前湖承托面被重建后仍有明显人工接缝。", "The rebuilt forelake bed visibly fails to merge with the natural coast."),
      image("v033-06-v059-failure.png", "v059 否决 · 过度光滑的大片山体", "v059 rejected · featureless hillside", "整合后岸也不能凭程序生成自然岩层。", "Merging terrain does not automatically generate realistic strata."),
      image("v033-07-v057-baseline.png", "v057 废弃基线", "v057 rejected baseline", "旧环形高墙的失败形态，用作反面比较。", "Legacy enclosing cliff retained only as a negative comparison.")
    ]
  },
  {
    id: "v032",
    date: "2026-11-15T10:26:20+08:00",
    title: text("Blender 蓝域返工：重塑左岸岩层与前崖，否决三角形灯塔山", "Blender blue-region rework: stratified left bank, fractured front cliff, rejected triangular hill"),
    summary: text(
      "针对 v051 的前湖左岸像平滑三角土坡、前缘崖壁像规则半圆水库的问题，直接用已连接的 Blender 进行 v052—v057 六轮独立建模与相同机位实拍。v052 抬出连续的斜切岸坡，v053 改动既有前崖的立面斜度与厚度，v054 在干燥岩壁雕出不等距的地质断槽，v055 让前崖上缘不再全是同一条圆弧。v056 试图扩张灯塔山脚却在实拍中出现另一块突兀大三角，立即否决；v057 回到 v055，微调前崖断口作可回退候选。所有这些实际地形修改都不是最终美术通过：旧版 C 形水库感仍然明显，说明后续必须动前崖的整体轮廓拓扑，不能继续靠小范围加减高度堆迭。",
      "Six independent Blender iterations (v052–v057) address v051's flat triangular reclaimed shore and man-made semicircular retaining cliff. v052 builds broad continuous angular bank planes; v053 inclines and shears the original exterior cliff; v054 erodes nonuniform stratal gullies; v055 varies the existing dry rim geometry. v056 expanded the lighthouse base but native captures revealed an unwanted triangular rock protrusion, so it was rejected. v057 restarts from v055 for a limited broken escarpment experiment. This is not art-approved: the C-shaped reservoir look still persists and a more fundamental outer-cliff topology redesign is required rather than incremental local deformations."
    ),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("v052：在原有 V007_Blue_Near_Cape 网格雕刻连续岩层，调整 18,117 个干岸顶点，最大高程变化约 67.7 米；不添加独立岩块。", "v052 sculpts the existing Near Cape into continuous strata, changing 18,117 dry-bank vertices with up to 67.7 m uplift, without adding detached rocks."),
      text("v053：调整 16,807 个前崖顶点，使崖壁下部呈不等距倾斜岩面，最大水平移动约 52.9 米；不改变上湖水网。", "v053 moves 16,807 existing exterior-cliff vertices to create asymmetric inclined faces, with up to 52.9 m horizontal displacement; the water mesh remains unchanged."),
      text("v054、v055：继续在既有崖面雕刻断槽与分层，并对局部干燥崖缘作水平剪切，试图打破人工连续圆墙。", "v054/v055 add faulted strata and localized dry-cliff shear on the same source mesh to break the monotonous circular retaining wall."),
      text("v056 灯塔山脚扩建实拍出现突兀的三角块，与之前被否决的插入式岬角同类，明确否决；v057 不继承 v056 的任何灯塔山网格修改。", "v056's lighthouse-hill expansion produced an obvious triangular projection and was rejected. v057 inherits none of that trial's lighthouse geometry."),
      text("v057 在 v055 基础上对 12,745 个干燥前崖顶点进行不规则轮廓下切，最大降低 11 米，另存独立 Blender 文件并渲染 16:9 主视、近景、俯视、侧视及淡彩。", "v057 performs a bounded erosion pass on 12,745 dry escarpment vertices from v055 (maximum lowering 11 m) and saves a separate native Blender model with authentic overview, close-up, top, side and muted-colour renders.")
    ],
    checks: [
      {
        title: text("水网与地标锁定", "Water and landmark constraints"),
        detail: text("v051 → v057 保持同一张 8,815 三角面的高位水网，面积约 382,239 平方米、水位 −225 米。v057 没有移动塔、桥、瀑口和固定相机；被否决 v056 的山脚放大没有进入保留版。", "v051 → v057 retains the same 8,815-triangle upper-water mesh covering approximately 382,239 m² at −225 m. Tower, bridge, outlet and frozen cameras are untouched in v057; the rejected v056 headland expansion is excluded.")
      },
      {
        title: text("真实水底承托复测", "Actual lakebed sampling"),
        detail: text("相同 2,939 个水面三角形抽样位置：v051、v055、v057 的漏床数量均为 0，旧模型微小岩体穿水均为 3 处，未因为这一轮新增。这只是采样，并非完整碰撞与自交回归。", "The same 2,939 sampled water-triangle positions show zero missing bed in v051, v055 and v057, with the same three inherited minor exposed-rock hits. These samples do not replace a complete collision and self-intersection regression.")
      },
      {
        title: text("失败方案主动否决", "Rejection of malformed candidate"),
        detail: text("v056 实机近景出现明显新三角大岩块，故没有将它误标为成功；v052—v057 源文件彼此独立，旧版不覆盖。", "Actual v056 close-up revealed a large inserted-looking triangular rock face, so the model was rejected. v052–v057 are independent native Blender files and earlier versions remain available.")
      },
      {
        title: text("当前保留源文件", "Retained native Blender candidate"),
        detail: text("v057 原生文件 SHA256 为 f1577c12cd0bbb539adbda9b933a4c26bb3c4f2b70e98d567d29b4106b3a4d61。真实截图均来自这一已保存的模型或明确标记的失败版，不能用作艺术完成证明。", "The native v057 model SHA256 is f1577c12cd0bbb539adbda9b933a4c26bb3c4f2b70e98d567d29b4106b3a4d61. Every capture is from the saved model or an explicitly rejected native trial; none establishes art sign-off.")
      }
    ],
    limitations: [
      text("虽然岩层方向和崖壁底部有所调整，C 字形的前湖环岸仍然过于像人工蓄水池；v057 与最高 Mother Composition 差距明显，当前不建议替换 Unity 正式世界。", "Despite different rock directions and cliff slopes, the C-shaped retaining rim still resembles an artificial reservoir. v057 remains visibly far from the master composition and is not recommended as a Unity production-map replacement."),
      text("旧网格拓扑已经成为视觉瓶颈。靠降低、拉伸、零星切角很难从根本上改掉环形峡谷，下一次需要在锁定瀑口、河道和灯塔后局部重建前崖几何轮廓。", "The legacy mesh topology is the visual bottleneck. Incremental lifts, stretches and small cuts cannot reliably remove the artificial ring; the front escarpment needs topology-level reconstruction while preserving the river, outlet and lighthouse."),
      text("尚未完成全网格自交、路径、碰撞、Unity 导入与最终水墨材质回归；技术和美术都保持待验证状态。", "Full mesh-intersection, navigation, collision, Unity import and ink-wash material regression remain unverified. Both technical and art statuses are pending.")
    ],
    nextStep: text(
      "不再沿 C 字形旧外墙逐段雕泥塑。下一轮应该先重新画多折面悬崖的开放前缘轮廓，再重建局部岸床与水面交接处的真正拓扑，确保水只在所需出口形成瀑布。固定相机和母图将继续作为最高验收参考。",
      "Stop incrementally sculpting around the old C-shaped wall. Redraw an open faceted escarpment silhouette, then reconstruct the local cliff/shore topology around the river and waterfall while keeping all protected landmarks and evaluating the master reference from fixed cameras."
    ),
    comparison: [
      image("v032-08-v051-v057-close.png", "近景对比：旧平滑盆壁与局部斜切岩面", "Close-up: original smooth rim vs local angular geology", "这组是相同 Blender 相机下的真实岩体变化；外圈人工环墙仍未彻底解决。", "True same-camera rock changes, but the old artificial enclosing rim remains unresolved.", 1960, 610),
      image("v032-09-v051-v057-top.png", "俯视：湖面范围不变、干岸有局部调整", "Top view: same water footprint with changed dry shore", "水网没有被再缩小；检查旧 C 字形环岸仍存在的问题。", "Water was not further narrowed; the C-shaped ring remains a known failure.", 1960, 610),
      image("v032-10-v051-v057-main.png", "主视：同机位实机灰模", "Overview: native fixed-camera clay comparison", "未移动任何主镜头，重点看蓝域实际可见体量变化。", "No main-camera changes; evaluates visible blue-region massing.", 1960, 610),
      image("v032-11-v055-v056-failure.png", "否决 v056：灯塔山脚变成大三角", "Rejected v056: triangular lighthouse-foot protrusion", "左为继承基底，右为错误扩建；该错误没有进入最终候选。", "The rejected triangular expansion on the right was not kept in the retained candidate.", 1960, 610),
      image("v032-12-mother-v057.png", "最高母图与 v057 灰模", "Master composition versus v057 clay", "如实保留美术差距，不宣称已达到目标。", "Documents the remaining art discrepancy; no acceptance claimed.", 1960, 610)
    ],
    gallery: [
      image("v032-01-v057-main-grey.png", "v057 · 固定主视", "v057 · fixed clay overview", "来自保存的真实 Blender 工程。", "Native render from the saved Blender project."),
      image("v032-02-v057-main-color.png", "v057 · 三域淡彩主视", "v057 · muted three-region overview", "诊断用配色，不是正式材质。", "Diagnostic colours, not final materials."),
      image("v032-03-v057-blue-top.png", "v057 · 蓝域俯视", "v057 · blue-region top", "检查水陆分配与人工环岸问题。", "Reviewing water/land massing and the circular-rim issue."),
      image("v032-04-v057-local-close.png", "v057 · 灯塔与前崖近景", "v057 · lighthouse and front cliff close-up", "主要观察面片与前缘岩层。", "Inspection of facets and escarpment layers."),
      image("v032-05-v057-blue-side.png", "v057 · 蓝域侧视", "v057 · blue-region side view", "对照高位水和下海的悬崖高差。", "High lake and lower sea cliff-height relationship."),
      image("v032-06-rejected-v056.png", "否决 v056 形体", "Rejected v056 geometry", "山体多出不自然的三角形巨块。", "Unnatural triangular projection from the mountain base."),
      image("v032-07-v052-diagnostic.png", "岩体对象分色诊断", "Object-colour terrain diagnostic", "显示前崖与左岸是同一块绿色实体网格，非独立拼接石块。", "Confirms the front cliff and left shore belong to the same green solid rock mesh.")
    ]
  },
  {
    id: "v031",
    date: "2026-11-15T02:12:09+08:00",
    title: text("Blender 蓝域轮廓重做：收窄左湖，水湾向右前方弯出", "Blender blue-region reshaping: narrower left lake, forward-right curved bay"),
    summary: text(
      "按俯视图反馈，撤回 v046 在湖里顶出两块岩岬的方案，回到没有岩岬的 v043。逐行测量原高位水域，确认前湖左侧由约 300 米宽的河道骤增为 600 多米宽的湖面。先后尝试 v047 的大幅抬湖床与 v048、v049 的水平拉伸，实际渲染出现巨大土坡、岩帘和裂缝，均否决。v050 依据旧湖床实际高程，将左侧多余水域收回为与原陆地相连的浅坡；v051 在同一地形网格上增加不同方向的大块岩层切面。湖面保持单体与平滑曲线，主体逐渐向右前鼓出，原有灯塔、石桥、瀑口及镜头不动。该版是更稳定的构图候选，但前缘人工环形岩岸仍需精修，未通过美术总验收。",
      "The new review rejects v046's protruding capes and restarts from clean v043. Measured cross-sections confirmed that a roughly 300 m upstream river spread into a 600+ m-wide left forelake. v047's extreme uplift and v048/v049's broad planar warps were rejected after native renders revealed huge wedges, geological curtains and cracks. v050 instead uses surveyed lakebed elevation to form a shallow connected shore while clipping only the oversized left water; v051 adds large directional strata on the same rock mesh. The smooth upper water now bends forward-right. Lighthouse, bridge, spillways and cameras stay fixed. This is a safer composition candidate, not an accepted final landscape: the old ring-like front cliff still needs art work."
    ),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("从 v043 独立另存多轮候选，完全放弃 v046 往湖内顶出两块凸起岩肩的错误造型。", "Returned to a clean independent v043 baseline, abandoning v046's two protruding interior headlands."),
      text("实际扫描蓝域水位、岸床与多条俯视剖面：v=−240 米处的原有水宽约 660 米，后方河道约 300 米；明确问题是左侧整体水面过宽，而非缺少湖中装饰。", "Surveyed actual terrain and lake cross-sections: at v=−240 m the former water was roughly 660 m wide versus a roughly 300 m river upstream. The issue was over-broad water to the left, not missing decorative rocks."),
      text("否决 v047、v048、v049：过度抬高地形或水平拉扯旧网格产生无法接受的巨型坡面、薄岩带与破缝，所有失败截图和工程保留用于复盘。", "Rejected v047, v048 and v049; excessive vertical uplift or horizontal warping produced large artificial wedges, thin rock strips and visible cracks. Their files and genuine failed renders remain preserved."),
      text("v050 只对旧湖床浅层抬高，最大约 25.4 米，不再上抬百余米；在现有湖面对象上重建水面三角网，形成前湖向右前方弯出的收窄主体。", "v050 raised the surveyed bedrock shelf by at most about 25.4 m—not hundreds of metres—and retriangulated the original water object to create a narrowed, forward-right bend."),
      text("v051 在同一实体岸床上添加两组非均匀斜切地层，局部最多再抬约 16.3 米；未新增独立岛屿、环形外堤、第二水面，也未移动固定镜头与灯塔。", "v051 formed two nonuniform angled strata across the same underlying bank, raising it at most a further 16.3 m locally. No islands, exterior ring, second water body or camera/landmark shifts were introduced.")
    ],
    checks: [
      { title: text("真实水宽对照", "Actual cross-section widths"), detail: text("在相同的世界坐标 v=−240 米剖面，原 v043 约 660 米宽，新 v051 约 350 米；在 v=−300 米，新水道约 240 米宽，延续向右前收束的弧线。此为地形 UV 中的水平剖面，并非相机截图像素宽度。", "At the same world-space v=−240 m cross-section, water width changed from roughly 660 m in v043 to 350 m in v051. At v=−300 m the channel is about 240 m wide and bends toward the front-right. These are terrain-plane measurements, not screenshot pixel lengths.") },
      { title: text("上层水域面积与连通", "Upper-water area and connectivity"), detail: text("高位水面从 452,585.9 平方米调整为 382,239.2 平方米，减少约 70,346.7 平方米（15.5%）。最终仍是一个连续水网，8,815 个三角面，水位维持 −225 米；上游河道、前湖出口均得到保留。", "Upper water area fell from 452,585.9 m² to 382,239.2 m², a reduction of roughly 70,346.7 m² (15.5%). The result remains a single continuous network of 8,815 triangles at −225 m, retaining upstream and forelake outlet witnesses.") },
      { title: text("实地形岩床抽样", "Actual terrain-bed sampling"), detail: text("从实际评估后的岩体顶面向下抽检最终水面 2,939 个三角形位置，发现漏床 0 处、穿水岩体 3 处；这 3 处均位于未修改的远处旧网格，原 v043 在相同测试方案下有 5 处。仍不能算完整技术验收。", "Across 2,939 final-water triangle samples, evaluated rock geometry showed no missing bed and three small exposed-rock intersections, located in distant unchanged older geometry; the v043 baseline had five in the same test. This is not full technical acceptance.") },
      { title: text("保留原件、地标与 16:9 实拍", "Preserved originals, landmarks and native renders"), detail: text("v043 原件、v047 至 v051 独立文件均保留；v051 SHA256：9b800cbecd24bca4e85ec2599e7f87efb332907cf6474f365adecf106a9fed57。灯塔山、石桥、两瀑口和 54 台相机保持不变，5 张 1920×1080 主视/俯视/近景/侧视/淡彩图均真实渲染于 v051。", "The original v043 and independent v047–v051 files remain intact. v051 SHA256: 9b800cbecd24bca4e85ec2599e7f87efb332907cf6474f365adecf106a9fed57. Lighthouse, bridge, two falls and 54 cameras retain their placement; five genuine 1920×1080 views come from v051.") },
    ],
    limitations: [
      text("虽然水域由左侧大圆盆改为渐窄、向右前弯的水湾，但旧前缘石墙仍有明显人工环形感，左岸新露出的部分岩面也比较平，尚不能称为真实地质效果。", "The lake now narrows into a forward-right curve rather than a broad left bowl, but the original front stone rim still looks artificially circular and portions of the reclaimed bank are too flat for a finished natural-geology treatment."),
      text("后岸、灯塔山及外湖岸并未整体重做。新地形还没有完成全网格自交、碰撞、路径导航和 Unity 导入回归；本轮艺术状态仍为需要继续修订。", "The rear coast, lighthouse hill and entire outer shore have not been fully rebuilt. Complete intersection, collision, navigation and Unity-import regressions remain undone; art status stays revision-needed."),
      text("v047 的高土坡和 v048 的破碎岸面是明确失败案例，不将它们用于下一轮基底；v051 只是当前最稳的可回退候选，不应直接替换正式 Unity 地图。", "v047's giant bank and v048's torn coast are explicitly rejected. v051 is a stable, reversible candidate rather than an approved replacement for the Unity scene.")
    ],
    nextStep: text(
      "围绕 v051 继续精修前缘圆形人工岩墙，将其处理为有主次切片和自然破角的开放海岸，同时强化左岸与后岸的地层连接。所有后续改动仍需保留前缘瀑布、灯塔和右前弧形水道，固定俯视及主镜头逐轮真实验收。",
      "Continue from v051 by replacing the circular-looking front retaining rim with an open rocky coastline of hierarchical large and small angular strata, and better integrating the left/rear banks. Preserve the front waterfall, lighthouse and forward-right water curve, reviewing actual overhead and fixed-camera captures each round."
    ),
    comparison: [
      image("v031-08-v043-v051-blue-top.png", "俯视对照：大圆湖 → 右前弯水湾", "Top comparison: oversized bowl → forward-right curve", "v043 与 v051 的相同真实俯视镜头；这是本次最重要的轮廓修改。", "Matching genuine top views, the principal planform change in this round.", 1960, 610),
      image("v031-09-v043-v051-local-close.png", "灯塔近景：左岸从大水面变成连续岩岸", "Lighthouse close-up: water replaced by connected shore", "仍能看到前缘人工岩墙，保留问题供下一轮精修。", "The artificial front rim remains visible and is not concealed.", 1960, 610),
      image("v031-10-v043-v051-main-grey.png", "固定主视：三域整体与蓝域占比", "Fixed overview: regional scale and blue share", "真正相同镜头，用于观察蓝域水陆体量变化是否可读。", "Same authentic camera, used to judge the water/land massing shift.", 1960, 610),
      image("v031-11-mother-v051.png", "最高母图与 v051 原生灰模", "Mother reference and native v051 clay", "左为最高母图，右为实际 Blender 渲染；不将技术连通等同美术通过。", "Master reference versus actual Blender render; topology is not art approval.", 1960, 610)
    ],
    gallery: [
      image("v031-01-v051-main-grey.png", "v051 固定主视灰模", "v051 fixed overview clay", "16:9 实际 Blender 输出，镜头位置未更改。", "Actual 16:9 Blender render with the original camera."),
      image("v031-02-v051-main-color.png", "v051 蓝黄红淡彩体块", "v051 three-region muted clay", "淡彩为审查区域关系，不是最终材质。", "Colour identifies regions, not final materials."),
      image("v031-03-v051-blue-top.png", "v051 蓝域真实俯视", "v051 true blue-region top", "湖湾轮廓向右前方收束，左岸不再大片铺水。", "The bay narrows and turns toward the right front, reducing the left water bowl."),
      image("v031-04-v051-local-close.png", "v051 岸坡与灯塔近景", "v051 bank and lighthouse close-up", "便于检查新岸的切片效果及残留问题。", "Shows new angled strata and remaining unfinished details."),
      image("v031-05-v051-blue-side.png", "v051 蓝域真实侧视", "v051 blue-region real side", "观察湖水、岸坡与前缘悬崖的高差。", "Elevation relationship of water, banks and forward cliff."),
      image("v031-06-rejected-v047.png", "否决 v047：过高地形形成岩帘", "Rejected v047: excessive uplifting rock curtains", "失败截图公开记录，不冒充完成版。", "True failed render retained as transparent evidence."),
      image("v031-07-rejected-v048.png", "否决 v048：旧网格水平拉裂", "Rejected v048: horizontally torn legacy mesh", "水平压缩虽然使水湾变窄，却造成不可接受的结构破坏。", "Planform became narrower, but inherited mesh geometry tore under horizontal warping.")
    ]
  },
  {
    id: "v030",
    date: "2026-11-15T01:15:09+08:00",
    title: text("Blender 蓝域体量重分配：两道折面山肩切入空湖", "Blender blue-region massing: faceted hill shoulders reclaim lake space"),
    summary: text(
      "针对 v043 蓝域前湖太大太空、山体显得小而单薄的问题，本轮直接在原有蓝域承托岩床上试雕塑两道不对称的折面岬角：一处从灯塔侧山脚压入湖中，另一处从左侧山岸延伸。水体、外湖轮廓、灯塔、石桥、瀑口和固定镜头均不移动。v044 初稿突起太陡、像人工岩盒而被否决；v045 调整连接与坡度；v046 形成从山侧高、向湖侧降低的多面折脊。最终保留 v046 为可回退的艺术候选，实际可见水面抽样减少约 6.6%，水路未被截断，但湖盆环岸仍明显过圆，未通过整体美术验收。",
      "To address the oversized, visually empty lake and under-scaled hills in v043, this pass sculpted two asymmetric angular headlands directly out of the existing blue rockbed: one projecting from the lighthouse-side hills and another advancing from the left coast. The water mesh, external lake boundary, lighthouse, bridge, spillways and fixed cameras remain intact. v044 rose too abruptly and was rejected as box-like; v045 softened and attached the shoulders; v046 introduced stronger directional rock strata, higher inland and tapering toward the water. v046 is retained as a reversible art candidate. Sampled visible water coverage fell by 6.6% without obstructing the water route; the old circular lake rim still needs correction."
    ),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("从 v043 原始硬面风格工程独立保存 v044、v045、v046；未叠加外围山墙、独立岛屿对象或第二张水面。", "Built independent v044, v045 and v046 projects from the preserved faceted v043, adding no exterior enclosing wall, separate island object or second water plane."),
      text("仅修改现有 V007_Blue_Near_Cape 的 10,283 个网格顶点，以两片不规则多边形占地和有方向的折脊塑造岸地；最大世界高度调整约 83.9 米。", "Modified only 10,283 vertices of the existing V007_Blue_Near_Cape mesh, using two irregular polygonal extents and directional facet ridges; maximum world-height change is approximately 83.9 m."),
      text("重点从塔山近岸和左侧山岸向内湖推进，山体靠近内陆更厚、接近水面逐步变低；从视觉上打断整片空水皮，而不缩小原湖水对象。", "The lighthouse and left coastal shoulders now project toward the inner lake, with bulkier uphill sides descending toward the water to break up the empty visible surface without shrinking the actual lake object."),
      text("v044 出现过高的块状岩台后主动否决；v045 调整山脚联系，v046 以多方向倾斜面取代单一水平平台。保留所有版本以供回退。", "Rejected the excessively box-like v044. v045 reinforced the landward transition, and v046 replaced flat mesa-like tops with multiple inclined rock planes. Every candidate remains saved for rollback."),
      text("没有改动海岸外轮廓、营地尖角、黄红域、灯塔、桥、两处瀑布及 54 台相机；沿用 v043 的岩体多切面与原水面平滑效果。", "Preserved the outer coast, pointed campsite, yellow/red domains, lighthouse, bridge, both waterfalls and 54 cameras, retaining v043's angular rock treatment and original smooth water.")
    ],
    checks: [
      { title: text("可见湖面的实际减少", "Measured visible-water reduction"), detail: text("在固定蓝域采样窗口以 12 米间隔比较原 v043 与 v046 的水面被岩岸遮挡情况：原有 1,536 个可见水面位置，新版为 1,435 个，减少 101 个，约 6.58%。这是限定窗口内的可见面积估计，不是水体对象面积减少。", "A 12-metre sampling grid across the fixed blue-region window found 1,536 visible-water locations in v043 versus 1,435 in v046: 101 fewer, a 6.58% reduction. This estimates visible water in the sampled region, not a reduction in water-mesh area.") },
      { title: text("水面与瀑口保护", "Water and outlet protection"), detail: text("原有 9,355 个高位水面三角面完全保留，水位仍为 −225 米；从上游河谷到前方湖口的采样连通路径未阻断。未新增外围水面，也没有删减原水体。", "All 9,355 upper-water triangles remain intact at −225 m. A visible-water connectivity grid retains a path from the upstream valley to the foreground outlet. No exterior water was added and none of the original upper-water mesh was deleted.") },
      { title: text("地标与源文件独立", "Landmark and source preservation"), detail: text("灯塔山本体、塔身、桥梁和瀑布对象保持原网格和变换；54 台相机变换与镜头参数保持。v046 独立工程 SHA256 为 a5b8b712766bcc821fc71c094f2815876a457672c7c28ba15d48c10bdc973993。", "Lighthouse landmass, tower components, bridge and waterfall object geometry/transforms are unchanged; all 54 cameras retain their transforms and lens settings. Independent v046 model SHA256: a5b8b712766bcc821fc71c094f2815876a457672c7c28ba15d48c10bdc973993.") },
      { title: text("真实 16:9 多机位", "Genuine 16:9 multi-angle renders"), detail: text("主视、灯塔近景、蓝域俯视、侧视与淡彩识别图均由保存的 v046 Blender 原生工程真实渲染；比较图为相同镜头的 v043 与 v046 拼接。", "Overview, lighthouse close-up, blue top/side and muted-region images were genuinely rendered from the saved v046 Blender source; comparisons juxtapose v043 and v046 from matching cameras.") }
    ],
    limitations: [
      text("可见水面只减少约 6.6%，并未彻底解决湖过大、形状过圆的问题；现有前湖仍显得像一片被环岸围住的空水盘，当前只能作为体量实验。", "Only about 6.6% of sampled visible water has been reclaimed; the lake remains overly large and circular, with an old ring-like retaining bank. This is a massing experiment, not a complete design fix."),
      text("岩岬的斜切面仍有部分规整、人工感，且目前没有对整张模型进行高精度布尔自交、角色移动、碰撞与 Unity 运行时回归。", "Some new planar cliff sections are still rather regular and artificial. High-resolution self-intersection, navigation, collision and Unity runtime regressions have not been completed."),
      text("旧湖盆外围在本轮未修改，避免重演 v035 大幅外扩的问题；后续不能把限制修改范围理解为要求保留不合理的整圈高墙。", "The original outer lake geometry was left untouched to avoid repeating v035's runaway exterior expansion. Preserving the editing boundary does not mean the unrealistic ring wall should be artistically accepted.")
    ],
    nextStep: text(
      "以 v046 的原生工程为体量对照，继续针对灯塔山肩与左岸接合处去掉过于规则的岩面，同时优先解决旧湖盆的环形高岸；保持前方瀑口、开放水岸、单一水路和冻结镜头，必要时回退到 v043。",
      "Use v046 as the massing reference, refine still-regular facet transitions at the lighthouse and left shore, then correct the pre-existing artificial circular bank. Keep the spillway, open shore, continuous water route and frozen cameras, with v043 available for rollback."
    ),
    comparison: [
      image("v030-07-v043-v046-main.png", "相同固定主视：v043 → v046", "Same fixed overview: v043 → v046", "对照山肩向湖内延伸后主视可见水面是否减少，以及湖仍然过空的地方。", "Compare how landward shoulders reclaim visible lake area, including what remains overly empty.", 1960, 610),
      image("v030-08-v043-v046-local.png", "灯塔近景：岩面体量与水岸", "Lighthouse close-up: facet massing and shore", "实际网格变化，不是二维贴片；水仍平滑，岩面朝湖方向降低。", "Genuine mesh changes, not a painted overlay; smooth water and descending angular geology.", 1960, 610),
      image("v030-09-v043-v046-top.png", "俯视：水路连续、外围保持", "Top view: open water, unchanged exterior", "可看出两个不对称岸岬和仍未解决的湖盆圆形外岸。", "Shows the two asymmetric rocky projections and the old unresolved circular rim.", 1960, 610),
      image("v030-10-mother-v046.png", "最高母图与 v046 实机", "Master reference versus native v046", "母图仍为绝对构图与造型最高参考，本版未宣称通过。", "The mother reference remains authoritative for all shape and composition checks; v046 is not art-approved.", 1960, 610)
    ],
    gallery: [
      image("v030-01-main-v046.png", "v046 固定主视灰模", "v046 fixed overview clay", "真实 1920×1080 Blender 渲染。", "Native 1920×1080 Blender capture."),
      image("v030-02-local-v046.png", "v046 灯塔与湖岸近景", "v046 lighthouse and shore close-up", "重点检视不对称岩肩、折面大小与人工感。", "Inspecting asymmetric rocky shoulders, facet size and remaining artificial planes."),
      image("v030-03-top-v046.png", "v046 蓝域俯视", "v046 blue top view", "保留原水网和外侧轮廓，新增地貌位于原湖水内侧。", "Original water network and exterior remain, with land rising inside the former lake footprint."),
      image("v030-04-side-v046.png", "v046 蓝域侧视", "v046 blue side view", "检查山体相对湖面的高度。", "Verifying relative rock and lake heights."),
      image("v030-05-color-v046.png", "v046 三域淡彩结构识别", "v046 muted three-region overview", "淡彩仅用于识别体量，非最终水墨材质。", "Muted colour identifies terrain massing, not final ink-wash materials."),
      image("v030-06-rejected-v044.png", "否决的 v044 高岩台", "Rejected v044 box-like rock mesa", "第一轮过于突兀，故另存重做 v045 与 v046。", "First attempt rose too abruptly and was replaced by v045/v046.")
    ]
  },
  {
    id: "v029",
    date: "2026-11-14T19:00:08+08:00",
    title: text("Psykeidos 地貌风格试验：多边形硬折面，水面保留曲线", "Psykeidos geology style test: angular rock planes, smooth water"),
    summary: text(
      "从 v040 独立试验整体地貌的多边形切面语言，回应原模型山坡、峡谷和岸壁过于圆滑的问题。v041 仅取消地形平滑着色，实际渲染出现密集碎三角纹理，判为不合适；v042、v043 进一步在蓝、黄、红地貌采用可撤销的 Decimate 减面修改器与硬面法线，形成更大、方向不同的斜切岩面。最终保留 v043 作风格候选，水、瀑布、塔桥及相机均未改动。前湖沿岸原本过圆的围岸仍存在，需要另行重塑，不能视为美术验收通过。",
      "Starting from immutable v040, this pass tests a more polygonal art direction across blue, yellow and red rock masses. Simply disabling smooth normals in v041 produced excessive tiny triangle noise and was rejected. v042 and v043 instead combine unsmoothed face normals with reversible decimation modifiers to produce fewer, larger, differently oriented rock planes. v043 is retained as a style candidate; water, waterfalls, landmarks and cameras remain unedited. The old overly circular forelake bank remains a separate art problem."
    ),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("把“地貌多切面、水流保留平滑曲线”作为分开的两种造型规则，不再整场景统一抹圆。", "Separated polygonal terrain geology from the smooth curvature intended for water."),
      text("v041 仅取消平滑法线，实机发现高密度微小三角纹，否决这种假低模效果。", "v041 switched off terrain smoothing only, but dense microfacets made the result noisy and were rejected."),
      text("v042 与 v043 针对蓝域海岸、灯塔山、黄域丘陵、红域山峰等地貌单独调整面片密度，采用非破坏性可调节减面修改器。", "v042/v043 applied independent, non-destructive face-density settings to the blue coast, lighthouse hill, yellow highlands and red mountains."),
      text("保留 v040、v041、v042 和 v043 独立原生工程。未重新生成湖水、未增建前湖外围岩圈，灯塔、桥、瀑口及相机保持不变。", "Preserved all four standalone Blender models, without regenerating water, adding an outer rock ring, or editing lighthouse, bridge, outlets or cameras.")
    ],
    checks: [
      { title: text("蓝域实际渲染", "Blue-region native rendering"), detail: text("固定主视、灯塔近景、蓝域俯视与侧视，以及主视淡彩识别图，均从 v043 保存工程真实渲染，不是二维叠图伪装模型。", "Fixed overview, lighthouse close-up, blue-region top/side and muted-colour view were rendered natively from the saved v043 model, not fabricated 2D model edits.") },
      { title: text("硬面与水面分离", "Faceted terrain, smooth water"), detail: text("共 29 个地貌对象切换到多边形面法线，其中 15 个主要地形对象使用不同强度的可撤销减面修改器；原始水体三角面数量与平滑法线设置保持不变。", "Twenty-nine terrain objects use flat polygon normals and fifteen major terrain objects gain separately tuned, reversible decimation modifiers. Water topology and smooth shading remain unchanged.") },
      { title: text("湖床抽样回归", "Sampled lakebed regression"), detail: text("对 9,355 个高位水面三角形间隔抽样 1,560 个位置：v040、v042 与 v043 均为 0 个漏床、0 个岩体穿出水面。减面改变评估后的地形面数，但原始网格数据不被覆盖。", "Across 1,560 sampled positions from 9,355 upper-water triangles, v040, v042 and v043 each showed zero missing bed and zero exposed rock. Decimation changes evaluated terrain geometry while preserving original base meshes.") },
      { title: text("版本可回退", "Independent model and reversibility"), detail: text("v043 SHA256：84d5b0dc0a47fccdcfb3d9b48f71b5480f91d05cb6b3c0ef751e3f38d1406222。减面为 Blender 修改器，可直接禁用或调节比例，未经应用，不覆盖 v040 基线。", "v043 SHA256: 84d5b0dc0a47fccdcfb3d9b48f71b5480f91d05cb6b3c0ef751e3f38d1406222. Decimation remains editable and unapplied; v040 is not overwritten.") }
    ],
    limitations: [
      text("该轮改变的是地貌光照切面和评估后的面片疏密，并没有完成方向明确的手工断层雕刻。部分三角面仍偏均匀，需要进一步塑造大块不等距、棱脊有层次的岩层。", "This pass changes facet normals and evaluated polygon density, not a fully hand-sculpted fault and stratum system. Some triangles remain uniform; larger irregular planes and stratified ridges are still needed."),
      text("前湖盆的旧圆形岸壁和灯塔山脚关系仍未符合最高母图；水系虽然平滑连通，但不代表外围地貌的造型已经正确。", "The old round forelake bank and lighthouse foothill relationship still differ from the master composition. Smooth connected water does not establish shoreline art approval."),
      text("本轮没有完整测试 Unity 导入、碰撞、路径与所有地形布尔自交；水面抽样不等于整项技术验证。", "Unity import, collision, traversal and full self-intersection checks were not rerun. Sampled water support is not a full technical sign-off.")
    ],
    nextStep: text(
      "下一轮按大块不规则平面与分层棱脊造型，手工处理灯塔山及蓝域岸壁，优先消除前湖外围圆形高墙的视觉语言；河流水面、灯塔、桥与固定镜头必须保留，并在每轮真实渲染中比较。",
      "Next sculpt asymmetric broad rock planes and layered ridges at the lighthouse and blue coast, especially replacing the circular visual language of the forelake retaining wall. Preserve river water, lighthouse, bridge and fixed camera and compare in native renders."
    ),
    comparison: [
      image("v029-07-v040-v043-main.png", "固定主视：弧形 v040 与多切面 v043", "Fixed overview: rounded v040 vs faceted v043", "相同固定镜头的真实灰模，用来检查整体蓝黄红三域的造型变化。", "Same camera and genuine blockout captures showing the style shift across all regions.", 1960, 608),
      image("v029-08-v040-v043-close.png", "蓝域近景：山坡与岩壁切面比较", "Blue close-up: angular geology comparison", "v043 的灯塔山与前岸切面更大，水面则保留平滑。", "The lighthouse and bank show larger planar faces in v043, while water stays smooth.", 1960, 608),
      image("v029-09-v041-v043-close.png", "错误的微三角纹理 vs 大块岩面", "Tiny-triangle failure vs larger planar rock faces", "左侧 v041 只取消平滑产生高密度纹理，已否决；右侧为减面后的 v043。", "Rejected v041 merely disabled smoothing, creating small facets; v043 reduces geometry density.", 1960, 608),
      image("v029-10-mother-v043.png", "最高母图与 v043 实机主视", "Master reference vs native v043 overview", "这是审美差距记录，不表示符合母图或已经被验收。", "Documents the remaining visual gap rather than claiming master-reference acceptance.", 1960, 608)
    ],
    gallery: [
      image("v029-01-faceted-main.png", "v043 16:9 主视灰模", "v043 16:9 fixed clay overview", "蓝黄红三域的地貌切面层次。", "Terrain face hierarchy across blue, yellow and red."),
      image("v029-02-faceted-local.png", "v043 灯塔山局部近景", "v043 lighthouse close-up", "清晰查看地形面片大小与方向。", "Inspecting size and direction of real terrain facets."),
      image("v029-03-faceted-blue-top.png", "v043 蓝域俯视", "v043 blue-region top", "用于检查水域范围与岸线是否保持。", "Reviewing preserved water extent and shore."),
      image("v029-04-faceted-side.png", "v043 蓝域侧视", "v043 blue-region side", "检查多切面后山体和上下水位的层级。", "Checking faceted hills and height separation between water levels."),
      image("v029-05-faceted-color.png", "v043 淡彩主视", "v043 muted region overview", "配色仅用于识别地貌，非最终材质。", "Region colour remains diagnostic, not final art."),
      image("v029-06-rejected-flat-only.png", "被否决的 v041 微小三角纹", "Rejected v041 microfacet noise", "不将密集三角纹理冒充真正的大块硬面地貌。", "Dense triangles alone are not proper angular geology.")
    ]
  },
  {
    id: "v028",
    date: "2026-11-13T18:06:17+08:00",
    title: text("Blender 蓝域：只补灯塔左下缺失水面，不再改外湖岸", "Blender blue region: fill only missing lighthouse-left water, preserve outer shore"),
    summary: text(
      "恢复 Chat On Steroids 连接后，继续从 v038 独立另存 Blender v040。分色实机渲染确认前湖入口附近的橙色后岸和绿色前岸有重叠视觉，同时发现一批岩床已低于 −225 米水位、但高位水面没有覆盖的空缺。此次仅重建同一个高位水面的局部三角面片，补齐小范围缺水约 4,336 平方米；岩岸、湖盆外围、灯塔山、桥、瀑布和相机均不动。结构抽查通过，但旧环状岩岸的美术问题依旧存在，不作美术通过判定。",
      "After reconnecting to the desktop tools, a separate Blender v040 was built from v038. Object-coloured diagnostic renders exposed the overlapping back/near banks and a series of genuine gaps where the rockbed lay below −225 m but the upper-water mesh was absent. This pass retriangulates only the existing upper-water object, filling roughly 4,336 m² of missing local water without sculpting terrain, changing the outer lake, lighthouse, bridge, waterfalls or cameras. Structural sampling passes; the old circular-looking cliff rim still needs art work."
    ),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("基于 v039 标记的唯一连接口检查高程、岩体归属和水面覆盖，不把上层水网连通性误当成视觉已解决。", "Surveyed terrain height, mesh ownership and actual wet coverage in the small v039-marked connector; topological connection alone is not treated as visual acceptance."),
      text("利用独立分色实机渲染辨识灯塔左下橙色后岸、绿色前岸及蓝色水面，确认部分空缺实质上是水面三角网遗漏。", "Rendered true object-coloured diagnostics for the orange back coast, green near cape and blue water, showing that some apparent separations were missing water triangles."),
      text("v040 只修改 V015 蓝域高位水面的已有网格；以原水体边缘为约束，重新三角化并在限定范围补水，没有创建第二张湖面或增添一圈外岸。", "v040 modifies the existing V015 upper-water mesh only. Constrained triangulation preserves the original shoreline while filling a tightly bounded gap—no separate pond or new exterior berm."),
      text("未修改任一地形网格，未动灯塔山、桥、瀑口或固定镜头，原 v038 保留。", "No terrain meshes, lighthouse, bridge, outlets or frozen cameras were edited; v038 remains intact.")
    ],
    checks: [
      { title: text("水域外圈保护", "Outer lake footprint protected"), detail: text("对连接口以外的水面覆盖范围以 10 米步长抽查，v038 与 v040 差异为 0。水位继续为世界坐标 −225 米。", "A 10-metre coverage comparison outside the local connector found zero differences between v038 and v040. World-space water elevation stays at −225 m.") },
      { title: text("局部真实补水", "Measured local water fill"), detail: text("原水面面积 448,249.51 平方米，新水面 452,585.94 平方米，增加约 4,336.43 平方米；原连接区域 5 米采样覆盖点为 916，新版为 1,084。", "Upper-water area increased from 448,249.51 to 452,585.94 m² (+4,336.43 m²). The count of locally wet 5-metre sample positions rose from 916 to 1,084.") },
      { title: text("单一水面与承托", "Single water mesh and rockbed"), detail: text("v040 高位水面为 1 个连通分量，5,172 顶点、9,355 个三角面。连接区域内 1,084 个水面覆盖采样位置没有检测到漏床或水面上方岩体穿插。", "v040 upper water remains one connected component containing 5,172 vertices and 9,355 triangles. No missing terrain bed or exposed rock was found across 1,084 wet positions in the local five-metre sample.") },
      { title: text("独立源工程与真实渲染", "Independent model and genuine renders"), detail: text("v040 原生源工程 SHA256：149adf7cd40057a5c5705ba05de3ec14845a38e1947c3e7c4bb3af9187d4ac2c。五张 1920×1080 的正式角度截图均来自这份已保存的模型。", "Blender v040 model SHA256: 149adf7cd40057a5c5705ba05de3ec14845a38e1947c3e7c4bb3af9187d4ac2c. Five native 1920×1080 angle captures were rendered directly from the saved model.") }
    ],
    limitations: [
      text("本轮仅补齐原有水面缺口，原来人工环形岩岸与山脚过渡仍然没有完成美术精修；不能将增水面积或连通分量数视为母图验收通过。", "This pass fills missing water only. The artificial circular bank and hill-to-water transition remain unresolved artistically; water area and component count do not establish mother-reference art acceptance."),
      text("新增三角网经过局部湖床抽样与外围覆盖保护，但尚未进行全场网格碰撞、行走路径、渲染材质、Unity 联调和完整物理回归。", "New triangles passed local lakebed sampling and outer footprint checks, but global mesh collisions, traversal, materials, Unity integration and a full physics regression remain outstanding."),
      text("诊断分色图及对比图是用于说明真实问题的评审资料，颜色并非最终美术材质，也没有伪装为完成地形。", "The object-colour and comparison images explain the observed issue; their colours are diagnostic, not final art materials.")
    ],
    nextStep: text(
      "下一轮继续严格以 v039 的内部连接口为唯一施工边界，重点去除橙色后岸和绿色前岸重叠造成的突兀岩舌；只在不改变外围轮廓与灯塔山体量的前提下修顺岸坡。每次修改后必须实际渲染并复验水面范围和湖床承托。",
      "Next work only inside the v039 connector boundary, smoothing the overlapping orange/green rock tongue while keeping the entire outer footprint and lighthouse mass unchanged. Every sculpt must be checked with genuine renders and water/bed sampling."
    ),
    comparison: [
      image("v028-07-v038-v040-close.png", "局部近景：原 v038 与补水 v040", "Local close-up: v038 versus filled-water v040", "同镜头真实渲染；新增水面只在内部缺口，不是外围陆地扩建。", "Real same-camera comparison; water fills internal gaps only, without exterior terrain expansion.", 1960, 610),
      image("v028-08-v038-v040-top.png", "蓝域俯视：外围形状不变", "Blue top view: unchanged outer boundary", "对照原有湖盆形状与内部补水范围。", "Compares the protected lake footprint with the small internal fill.", 1960, 610),
      image("v028-09-mother-v040.png", "原始母图与真实主视", "Mother composition and genuine overview", "结构仍未完全达到母图，美术状态保持待修。", "The terrain remains short of the master composition, so art acceptance stays pending.", 1960, 610)
    ],
    gallery: [
      image("v028-01-main-grey.png", "v040 固定主视灰模", "v040 fixed overview clay", "来自已保存 Blender 工程的 16:9 真实渲染。", "Genuine 16:9 render from the saved Blender model."),
      image("v028-02-main-color.png", "v040 三域淡彩主视", "v040 muted region overview", "用于区分区域结构，非正式材质。", "Region distinction only; not finished material."),
      image("v028-03-blue-top.png", "v040 蓝域俯视", "v040 blue-region top", "用于确认湖盆原有外缘未改变。", "Checks the unchanged outer forelake footprint."),
      image("v028-04-local-close.png", "v040 连接处近景", "v040 connector close-up", "补水后仍有需精修的山脚岩岸。", "The hill banks still need sculpting after the water repair."),
      image("v028-05-blue-side.png", "v040 蓝域侧视", "v040 blue-region side", "用于检查上湖与下海的高差关系。", "Shows height separation between upper lake and lower sea."),
      image("v028-06-diagnostic-source.png", "v038 岩岸对象分色诊断", "v038 source terrain ownership diagnostic", "橙色后岸、绿色前岸与蓝色水面来自实际 Blender 对象，帮助识别连接处缺水原因。", "Orange back-coast, green near-cape and blue water are real Blender objects, revealing missing water at the connector.")
    ]
  },
  {
    id: "v027",
    date: "2026-11-13T13:49:00+08:00",
    title: text("Blender 蓝域：锁定开放水岸与唯一连接处，停止外围扩建", "Blender blue region: lock open shoreline and the only editable inlet"),
    summary: text(
      "重新对照原始 Mother Composition 与现有蓝域实机俯视，确认前湖不应被新建的环形岸墙当作封闭水池。把 v035 的外围陆地扩建与湖面缩小明确列为禁改方案。以 v038 保留灰模为基础，独立保存 v039 评审指引：在 Blender 视图中添加不参与渲染的边界线，在真实俯视和近景上标记唯一允许修改的灯塔左下短连接处。v039 没有变更任何实体地形、水网或镜头，本轮用于锁定美术方向，不冒充模型修改成功。",
      "Reviewed the original mother composition against genuine Blender blue-region views. The projecting lake should not be treated as an enclosed pond requiring a new perimeter wall. The rejected v035 exterior expansion and lake shrinkage are explicitly forbidden. Starting from retained v038, an independent v039 review guide adds viewport-only lines and marked real top/close-up captures identifying just the short internal inlet below-left of the lighthouse. No terrain, water or camera meshes were changed in v039; it is an art-direction boundary lock, not a sculpting acceptance."
    ),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("固定母图中的开放水岸关系：水沿连续山岸自然扩展，不能将前湖变为外圈围墙的水库。", "Locked the open-shore interpretation of the mother reference: the water broadens naturally against continuous coast, not into a reservoir with a new wall around it."),
      text("明确禁止把 v035 的外缘扩建和缩湖引入后续版本；现有 v038 的湖水覆盖范围及灯塔山体量是本轮的暂时保护基线。", "Prohibited reinstating v035's exterior expansion or shrunken lake. v038's water footprint and lighthouse mass are the current protected baseline."),
      text("只在灯塔左下内部连接带设置局部可编辑范围；青色水流轴线表达河道接入前湖，而不是一张新水面。", "Marked only the lower-left interior connector as editable; the cyan flow guide represents continuity, not a new water surface."),
      text("独立创建 v039 Blender 评审工程，添加四组仅在视图中显示的曲线。原始地形、水面、地标及所有相机的网格数量、变换保持不变。", "Created an independent v039 Blender review guide with four non-rendering viewport curves. Original terrain, water, landmarks and all camera geometry/transforms were verified unchanged.")
    ],
    checks: [
      { title: text("不改动已有几何", "No original geometry changes"), detail: text("v039 检查所有原有网格对象的变换、顶点与面数及可渲染状态，和 v038 基线一致；相机的变换与参数亦一致。", "v039 checks preserved all original mesh object transforms, vertex/face counts and render visibility, plus camera transforms and settings, against v038.") },
      { title: text("独立评审版本", "Independent review version"), detail: text("原 v038 完整保留。v039 单独保存，SHA256 为 dda0f97c49ca4b909939bd5d66bed8b5d297a576287fdd57713537694775c8ca；没有把指导曲线当作地形提交。", "v038 remains intact. The separate v039 guide has SHA256 dda0f97c49ca4b909939bd5d66bed8b5d297a576287fdd57713537694775c8ca, and its guide curves are not terrain.") },
      { title: text("真实截图标注", "Annotations on genuine captures"), detail: text("俯视、近景均来自 v038 保存工程的 1920×1080 原始 Blender 灰模，只叠加颜色与说明；不是渲染修改后的新地形。", "Both top and close-up images originate in true 1920×1080 v038 Blender captures. Coloured lines and captions were overlaid for review; they do not show newly modified geography.") }
    ],
    limitations: [
      text("当前仍有明显人工圆盆感，这份图示只是把设计意图与施工禁区明确下来，未修正湖岸模型；不能标记美术通过。", "The old bowl-like appearance remains. The guide clarifies intent and exclusion zones but does not yet correct the lake coast; art remains unaccepted."),
      text("绿色只表示原有湖面占地和外围位置不可进一步改动，不表示必须保留高出水面的规则围堤。后续需要在不改变范围的条件下处理不合理的围堤视觉。", "Green marks the protected water footprint and outer spatial position, not an endorsement of a raised artificial ring. Future sculpting must address the unnatural berm without enlarging the land or shrinking water.")
    ],
    nextStep: text(
      "以 v039 保护区域为边界，先测内部岩埂的真实高程，再仅修灯塔左下连接口。保留湖面范围和灯塔山，完成后重新从真实主视、局部近景、俯视和侧视验收，不扩大至外围重构。",
      "Using the v039 boundary lock, measure the true ridge profile first, then change only the short inlet below-left of the lighthouse. Preserve the lake footprint and lighthouse hill, and validate genuine overview, close-up, top and side views without revisiting the outer landscape."
    ),
    comparison: [
      image("v027-01-water-boundary-top.png", "蓝域俯视 · 施工禁区与水路", "Blue top view · locked shoreline and flow direction", "黄色为唯一可改范围，青色为连续水路轴线，绿色只锁位置和范围，不表示保留圆形围墙。标注依据真实灰模，并非新模型。", "Amber is the sole editable connector, cyan is the flow axis, green locks footprint only—not a circular wall. Annotation on a real blockout, not a new model."),
      image("v027-02-connector-close.png", "局部近景 · 只动连接处", "Close-up · connector only", "没有移动灯塔或外岸；画面用于避免后续再次误改整片湖。", "Lighthouse and outer shore are untouched; this is a scope guide for the next sculpting pass.")
    ],
    gallery: [
      image("v027-03-original-top.png", "v038 原始俯视（未标注）", "Original v038 top view without annotation", "提供无标注灰模供判断实际地形。", "Unannotated Blender reference for evaluating actual geometry."),
      image("v027-04-original-close.png", "v038 原始近景（未标注）", "Original v038 close-up without annotation", "旧盆口和内部割裂仍在，此图不是已完成修复。", "The former rim and separation still remain; this is not a finished repair.")
    ]
  },
  {
    id: "v026",
    date: "2026-11-13T13:26:00+08:00",
    title: text("Blender 蓝域返工：撤销外围重构，只修灯塔左下连接处", "Blender blue-region rollback: restore coast, edit only the lighthouse-left connector"),
    summary: text(
      "针对上一轮 v035 改动范围错误、在湖盆外侧增添大块地形并使灯塔山显小的问题，明确否决该版。重新从 v026 原件出发，保持灯塔山和前湖全部外围轮廓，仅在灯塔山左下、河道与前湖之间的短岩埂做平滑下沉，让原本分开的观感转为一处连续浅水连接。v036、v037 的布尔切割产生生硬缺口而被否决，保留 v038 局部塑形候选，并提供真实同镜头对照。美术仍需用户验收。",
      "The previous v035 iteration went outside the requested scope, added a large exterior land mass and made the lighthouse hill read smaller; that version is rejected. Restarting from untouched v026, v038 preserves the lighthouse and every outer forelake boundary, smoothly lowering only the short internal ridge connecting the river and forelake. Boolean-cut v036/v037 created hard openings and were rejected. Native same-camera comparisons are provided; art still awaits review."
    ),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("v035 全域重构被撤销：不再采用新增的外围陆地、重新生成的外岸和变小的灯塔山视觉比例。保留历史文件仅供问题复盘。", "The v035 whole-landscape rebuild was rolled back; its oversized exterior, regenerated coast and visually reduced lighthouse mass are not retained. Historical files remain for review only."),
      text("从原始 v026 另存新工程，锁定灯塔山、外湖岸、石桥、瀑口及主视相机；仅操作左下连接处的后岸与前岸两块现有实体。", "Created new isolated models from v026, locking the lighthouse, original lake perimeter, bridge, outlets and main camera; only the two existing rock meshes at the local connection were sculpted."),
      text("v036、v037 使用局部布尔开口，但真实近景出现垂直切口和尖角，均被否决；v038 改为沿原网格平滑降低岩埂，不新建外围地形。", "v036/v037 attempted local Boolean cuts, but genuine close-up renders showed harsh creases and spikes. v038 instead smoothly lowers the existing ridge vertices without adding outer terrain."),
      text("v038 在原水面边界约束下只补齐连接处水面，其他岸线保持原状；水位仍为 −225 米。", "v038 extends only the short connecting segment of the existing planar water, preserving all other shoreline geometry and keeping the level at −225 m.")
    ],
    checks: [
      { title: text("原模型与灯塔保护", "Source model and lighthouse protection"), detail: text("v026 原件 SHA256 为 6a6b106e3945aee45d9d11b6b3a3c25aa93570f5bb2698320c32b1f770b775dd。新 v038 的灯塔山主体、塔身、桥梁、两处瀑口和原有摄像机经过脚本核对，保持原网格或变换参数。", "The v026 source keeps SHA256 6a6b106e3945aee45d9d11b6b3a3c25aa93570f5bb2698320c32b1f770b775dd. Script checks protected the headland, tower components, bridge, both falls and existing cameras.") },
      { title: text("外围轮廓未变", "Unchanged outer shoreline"), detail: text("围绕连接处排除局部范围后，以 10 米步长抽检原水面与 v038 的覆盖区域，发现 0 个差异点；两块被修改的岩体仅在连接带局部平滑下沉，未更改其网格拓扑。", "Outside the connector ROI, a 10 m coverage sampling comparison between original and v038 upper water found zero differences. The two affected rock bodies were smoothly lowered only within the connector band, with their topology preserved.") },
      { title: text("水网和局部湖床", "Water network and local lakebed"), detail: text("v038 上层水面为一个连通分量，4,431 顶点、7,907 个三角面。按 5 米网格复核连接区附近 2,959 个被水覆盖位置，未发现漏床和岩体穿出水面的情况；这仍不是全工程的技术回归。", "v038 upper water remains one connected component with 4,431 vertices and 7,907 triangles. A five-metre grid sampled 2,959 wet positions around the connector with no missing bed or exposed rock, but this does not constitute full project validation.") },
      { title: text("独立工程与真实截图", "Independent Blender source and native captures"), detail: text("v038 独立工程 SHA256 为 48ad5160006f67662b523cb6d455883c8fff165f3bcb4b6df4667c6616848adb，保留 v026、v035、v036 和 v037；展示的 1920×1080 灰模均为真实 Blender 渲染。", "The independent v038 model has SHA256 48ad5160006f67662b523cb6d455883c8fff165f3bcb4b6df4667c6616848adb. v026, v035, v036 and v037 remain preserved. All 1920×1080 blockout shots are genuine Blender renders.") }
    ],
    limitations: [
      text("本次只解决被错误扩大的修改范围与局部连接口，不将这一轮宣布为整体母图美术通过。湖缘的自然过渡和塔山规模观感仍须以主镜头及原始 Mother Composition 继续检验。", "This corrects the over-broad edit and local connection only, not the entire mother-reference composition. Natural banks and lighthouse visual scale still require final art review in the preserved camera."),
      text("脚本验证的是局部采样、保护对象及水面连通性，没有完成岩体全局自交、碰撞、路径、Unity 导入或完整项目回归。", "Checks cover local sampling, protected meshes and water connectivity; global intersections, collision, navigation, Unity import and full-project regression remain unverified."),
      text("v035 是明确否决版本，不作为继续施工基底。v038 是当前局部修正候选，并非自动通过美术验收。", "v035 is explicitly rejected as a future base. v038 is the current localized correction candidate, not automatically art-approved.")
    ],
    nextStep: text(
      "仅针对 v038 的连接口近景检查水岸是否自然贯通；如需继续，仍以 v026 外轮廓和灯塔体量为不可变条件，只微调局部过渡，不触碰湖盆外围。",
      "Review only the v038 connector close-up for natural water-to-land continuity. Further changes must keep the v026 outer perimeter and lighthouse scale fixed, adjusting only the local transition."
    ),
    comparison: [
      image("v026-07-v026-v038-close.png", "局部近景：原 v026 与仅改连接处的 v038", "Local close-up: v026 vs connector-only v038", "相同镜头，重点观察灯塔左下短岩埂与两片水面的衔接，不以新增外岸掩盖问题。", "Same camera shows the original short bank and newly opened local transition; no new outer coast is used.", 1960, 608),
      image("v026-08-v026-v038-top.png", "蓝域俯视：外圈不变", "Blue top view: original shoreline retained", "验证前湖外缘仍是 v026 形态，仅改变内部连接处。", "Confirms the forelake perimeter stays as in v026, with the edit confined to the inner connection.", 1960, 608),
      image("v026-09-v035-v038-main.png", "撤销错误外围：v035 与 v038", "Rejecting enlarged exterior: v035 vs v038", "左图为否决的额外外围地形，右图重新恢复 v026 的主视构图。", "The rejected oversized exterior appears left; right restores the original v026 composition.", 1960, 608),
      image("v026-10-mother-v038.png", "原始 Mother Composition 与新灰模", "Original mother composition and revised clay view", "母图永远高于灰模，v038 不改变母图约束。", "The mother reference remains authoritative over the blockout.", 1960, 608)
    ],
    gallery: [
      image("v026-01-local-v038.png", "v038 · 灯塔与湖盆近景", "v038 · lighthouse and forelake close-up", "独立保存工程的真实局部灰模，展示仅修改连接处。", "Native close-up of the saved model showing the local change."),
      image("v026-02-top-v038.png", "v038 · 蓝域俯视", "v038 · blue-region top", "外围轮廓保留，便于检查局部连通。", "Preserved outer lake footprint, with the connection visible."),
      image("v026-03-main-v038.png", "v038 · 固定主视 16:9", "v038 · fixed 16:9 overview", "与 v026 相机一致，灯塔山及其他区域均保留。", "Same original camera, lighthouse and other regions preserved."),
      image("v026-04-side-v038.png", "v038 · 蓝域侧视", "v038 · blue-region side", "对照水面与地形体量。", "Terrain volume and water-level relationship."),
      image("v026-05-color-v038.png", "v038 · 淡彩三域主视", "v038 · muted three-region overview", "仅用于识别区域，不代表最终材质。", "Colour is diagnostic, not final art."),
      image("v026-06-rejected-v035.png", "被否决的 v035 近景", "Rejected v035 close-up", "此前错误增加外围地形的案例，保留用于解释为什么回滚。", "Shows the unwanted outer-landmass changes that were rolled back.")
    ]
  },
  {
    id: "v025",
    date: "2026-11-13T12:44:00+08:00",
    title: text("Blender 蓝域重构：打通灯塔左下水湾与前湖盆", "Blender blue-region rebuild: unify lighthouse inlet, river and forelake"),
    summary: text(
      "针对灯塔山左下水域仍像两块独立池塘的问题，不再继续拉伸旧网格，而是实机重建了蓝域主体的一块连续实体地形，并依照新河谷重新生成单一高位水面。河道、桥下水湾、灯塔侧水路与前伸湖盆如今都位于同一个地形系统。最终保留 Blender v035，完整保留旧地形作隐藏档案。结构连通与抽样湖床检查通过，但外侧崖壁仍有规则的灰模条纹，整体美术尚未验收。",
      "Responding to the separated-looking water below-left of the lighthouse, this pass replaces the old split coast meshes with one contiguous closed terrain solid and regenerates one upper-water mesh across the river, bridge bay, lighthouse inlet and projecting forelake. The retained Blender v035 keeps the old terrain hidden for rollback. Connectivity and sampled lakebed checks pass, while the stepped outer rock faces still need artistic refinement."
    ),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("v028 在真实三维岩体中尝试布尔开宽河谷，v029 重建水面；实机暴露水岸悬空和切割痕迹，两版均否决。", "v028 carved an actual 3D inlet with booleans; v029 regenerated the water. Native review revealed exposed gaps and cutting artifacts, so both were rejected."),
      text("v030 从 v026 基础重新采样，将后方海岸、前伸湖岸和灯塔山脚重建为一块闭合的连续地形；三块旧地形仅隐藏，没有删除。", "v030 resampled v026 to rebuild the mainland, forelake shores and lighthouse hillside as one closed continuous terrain; the three original source meshes remain archived and hidden."),
      text("v031 按实际新河谷重建同一张高位水面，删除 5 个面、约 36 平方米的离散残片；六个水路验证节点保留在唯一主体连通分量内。", "v031 regenerated one planar upper-water mesh on the actual riverbed, dropping only a five-face, roughly 36 m² detached fragment while retaining all six approved water witnesses in the main component."),
      text("v032 重新雕塑连续的灯塔山肩和湖盆过渡，v033、v034 分别处理外海崖壁与河岸，不再把每处水边都做成直立围墙。", "v032 resculpted the connected lighthouse shoulders and lake transition; v033/v034 refined the distinction between offshore cliffs and submerged riverbanks instead of treating every shore as an upright wall."),
      text("v035 依据最终真实地形重新裁剪水面，消除抽样发现的水面—岩岸穿插；没有移动灯塔、石桥、瀑口和冻结镜头。", "v035 reclipped the upper water to the final terrain, removing sampled water/rock overlaps while leaving the lighthouse, bridge, outlets and frozen cameras in place.")
    ],
    checks: [
      { title: text("实体地形一体化", "Single connected terrain solid"), detail: text("v035 蓝域主体网格包含 36,296 顶点、36,294 面，封闭边检查为 0 条非流形边；源自一块单连通实体，而非三个并列灰模。", "The v035 main blue solid has 36,296 vertices and 36,294 faces with zero nonmanifold edges and descends from one topologically connected terrain mesh rather than three adjacent blockouts.") },
      { title: text("上层水系连续", "Contiguous upper water"), detail: text("v035 最终高位水面为 4,703 顶点、8,510 个三角面，只有 1 个连通分量。上游、桥下、前湖盆、右支与两瀑入口六个节点均属于同一水网，水平水位 −225 米。", "The final upper water contains 4,703 vertices and 8,510 triangles in one connected component. All six witnesses—from upstream and bridge bay through forelake and right branch to two outlet inlets—remain connected at world elevation −225 m.") },
      { title: text("实际湖床抽样复核", "Actual lakebed sample validation"), detail: text("抽查 2,837 个最终水面三角形位置，漏床 0、水面上方岩体穿插 0；相较重裁剪前的 39 处穿插已修正。此为抽样，不等于全工程完整技术验收。", "Sampling 2,837 final water triangles found zero missing terrain bed and zero exposed rock above the water; 39 sampled overlaps found before reclipping were corrected. This is sampled evidence, not full technical sign-off.") },
      { title: text("独立版本与真实截图", "Independent files and actual renders"), detail: text("保留 v026 及 v028—v035 的独立工程记录。v035 源工程 SHA256 为 2ec47423865636bf6cd65f81c0593783e2a1f9a75ffd90d7424c223a9ff8dff2，7 张 1920×1080 无云渲染均来自这一保存工程。", "v026 and independent v028–v035 candidates remain intact. Retained v035 source SHA256: 2ec47423865636bf6cd65f81c0593783e2a1f9a75ffd90d7424c223a9ff8dff2. Seven native 1920×1080 cloud-free images were rendered from that saved model.") }
    ],
    limitations: [
      text("完成的是实际拓扑与水路的一体化，不等于母图美术完成：当前外海崖壁仍有明显规则条纹，灯塔山—湖盆的自然曲折仍需修形，主视整体尺度、黄红域和营地纵深仍有差距。", "Actual land and water connectivity are rebuilt, but this is not mother-reference art approval. Offshore cliffs retain repetitive bands, the hill–lake bends need sculpting, and the world-scale composition, yellow/red regions and camp depth remain unfinished."),
      text("本轮尚未重跑完整岩体自交检测、碰撞、角色路径、瀑布近景物理细节或 Unity 实机联动。旧版的技术通过结论不能直接移植到新网格。", "Full mesh self-intersection, collision, traversal, waterfall close-up and Unity runtime checks have not been rerun. Earlier technical acceptance cannot simply be inherited by the rebuilt solid."),
      text("v028 与 v031 的截图用作失败案例，不能当作正式采用版本；水面裁剪完成的最终评审版本为 v035。", "v028 and v031 screenshots document rejected candidates rather than approved art; v035 is the saved candidate for this review.")
    ],
    nextStep: text(
      "继续精修 v035 的外海岸坡与近湖岩层，消除规则条纹和人工高度场边缘；保持已验证的单连通水网、岩床与灯塔地标位置，然后按最高母图复验蓝域体量、俯视轮廓和实际 Unity 眺望镜头。",
      "Next refine the outer shore slope and near-lake cliff strata to remove repeating heightfield bands without undoing the verified continuous water, rockbed or landmark anchors. Reassess the reference composition and eventual Unity vantage afterwards."
    ),
    comparison: [
      image("v025-10-v026-v035-main.png", "旧 v026 与重构 v035 · 同一主视", "Original v026 vs rebuilt v035 · fixed overview", "左右均为真实 Blender 灰模，右侧结构已重建，但仍不代表美术完成。", "Both are genuine Blender blockout renders; the rebuilt structure still needs artistic finishing.", 1960, 610),
      image("v025-11-v026-v035-blue-top.png", "蓝域俯视 · 河道—前湖连续性", "Blue top view · river–forelake continuity", "比较两轮的河谷、灯塔山、前湖岸床关系。", "Comparing the river valley, lighthouse landmass and forelake banks.", 1960, 610),
      image("v025-12-mother-v035-main.png", "最高母图对照", "Highest-priority mother comparison", "左侧是母图的整体眺望主画面，右侧是保存的 v035 实机灰模。", "The original primary reference vista is left; the actual saved v035 clay render is right.", 1960, 610)
    ],
    gallery: [
      image("v025-01-main-grey.png", "v035 · 固定 16:9 灰模", "v035 · fixed 16:9 clay overview", "真实主镜头渲染。", "Real fixed-camera render."),
      image("v025-02-main-color.png", "v035 · 三域淡彩主视", "v035 · muted three-region overview", "淡彩仅作为结构识别，不是完成材质。", "Colours are structural markers, not final materials."),
      image("v025-03-blue-top.png", "v035 · 蓝域俯视", "v035 · blue-region top", "可检查水面与山体连续关系。", "Shows the water and landmass continuity."),
      image("v025-04-local-close.png", "v035 · 灯塔与前湖近景", "v035 · lighthouse/forelake close-up", "可见目前仍有过于规整的岩层，保留真实问题。", "Retains evidence of unfinished repetitive rock layers."),
      image("v025-05-blue-side.png", "v035 · 蓝域侧视", "v035 · blue side", "观察真实高差与承托关系。", "Actual heights and rockbed relationships."),
      image("v025-06-blue-rear.png", "v035 · 蓝域斜后视", "v035 · blue rear", "检查从后方看到的实体岩岸。", "Checks the solid terrain from behind."),
      image("v025-07-global-top.png", "v035 · 三域整体俯视", "v035 · global top", "确保重建没有借用透视掩盖空间问题。", "Checks actual spatial placement independent of perspective."),
      image("v025-08-rejected-v028.png", "否决候选 · 初次实体开谷", "Rejected candidate · first CSG inlet", "开谷后水面尚未适配，出现真实缺口，已被后续方案替代。", "Exposed openings before water was regenerated; replaced later."),
      image("v025-09-rejected-v031.png", "否决候选 · 未精修的连续地形", "Rejected candidate · raw unified land", "虽已合成实体，但粗糙采样造成岩齿和折面，不能当作成果。", "Although physically unified, rough sampling caused faceted spikes, so it was rejected.")
    ]
  },
  {
    id: "v024",
    date: "2026-11-13T11:59:00+08:00",
    title: text("Blender 蓝域：灯塔山、河道与前湖盆连续性试雕塑", "Blender blue region: lighthouse hill, river and forelake continuity review"),
    summary: text(
      "围绕灯塔山显得孤立、前湖盆像独立圆盘的问题，从 v022 独立保存并实机比较 v023 至 v027 多个 Blender 候选。v023、v024 的上层局部抬升产生竖直岩帘，v027 过度收窄湖岸造成缺口，均主动否决。当前保留 v026：岸床与同一连通水面采用协调的水平曲线变形，并在避开水道和塔桥基础的干岸区域扩宽灯塔山肩。真实 16:9 灰模与多角度截图齐全，但整体美术仍未通过。",
      "Addressed the isolated lighthouse mound and disconnected-looking circular forelake by saving and reviewing independent Blender v023–v027 candidates from v022. v023/v024 created torn vertical rock curtains and were rejected. v027 over-constricted the forelake and created a shoreline gap, also rejected. The retained v026 uses coordinated horizontal deformation of the continuous water and banks and expands dry lighthouse shoulders without touching channels or tower/bridge foundations. Native 16:9 renders and multi-view captures are provided, but artistic acceptance is still pending revision."
    ),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("核实原 v022 高位水面本来就是单一连通网格；问题不在于水被拆成两个对象，而在于湖盆环岸、灯塔山脚和后方曲折河谷在主镜头中不连贯。", "Confirmed that the v022 upper water was already one connected mesh. The mismatch is visual: the circular forebank, lighthouse foothills and winding rear river do not read as one coherent landform."),
      text("v025 先将前湖湾水面与两块大型岸床同步进行曲线平面变形，保留上下水位、桥与瀑口位置，避免另建独立湖面。", "v025 first reshaped the existing lake surface and supporting coast meshes together in the horizontal plane, preserving the water levels, bridge and waterfall outlets without adding a separate pond."),
      text("v026 在实际干岸区域对灯塔山肩和后方地貌做整柱平滑升降，保留灯塔台基不动，试图加厚山体并增强与后方山地的联系。", "v026 used smooth full-column displacement on dry lighthouse and hinterland shoulders to broaden the terrain without moving the lighthouse footing."),
      text("主动否决 v023/v024 岩帘和 v027 前湖岸缘缺口，只保留经过实机截图比较后较稳妥的 v026 独立工程。", "Rejected the v023/v024 rock curtains and the v027 forelake gap, retaining only the comparatively stable independently saved v026 model."),
      text("所有版本均独立保存，未覆盖 v020、v022；未修改 Unity 世界地图、角色、玩法、相机或菜单逻辑。", "Saved each candidate independently without overwriting v020/v022, and made no changes to the Unity overworld, characters, gameplay, cameras or menus.")
    ],
    checks: [
      { title: text("水面连通性", "Water connectivity"), detail: text("保留模型中高位水网为 1 个连通分量、4,111 个顶点、7,258 个面；世界水位 −225 米未变。", "The retained upper-water mesh remains one connected component with 4,111 vertices and 7,258 faces at world height −225 m.") },
      { title: text("湖床抽样对照", "Lakebed probe comparison"), detail: text("从水面三角形间隔抽检 1,452 个位置，v022 与 v026 均为 0 个漏床；此为抽样结果，不替代 v020 的完整 29,032 点验证。", "A 1,452-position subsample of upper-water faces found no missing bed in either v022 or v026. This sampling is not a substitute for the earlier comprehensive 29,032-point v020 verification.") },
      { title: text("相机和重要地标", "Camera and landmark preservation"), detail: text("建模脚本核对 54 台摄像机的参数，以及灯塔组件、石桥结构和两处瀑布对象的变换与顶点数保持。", "Build scripts verified the original 54 cameras and preserved transforms/vertex counts for lighthouse components, bridge elements and both waterfall objects.") },
      { title: text("已保存工程与渲染", "Saved model and native captures"), detail: text("v026 独立模型 SHA256 为 6a6b106e3945aee45d9d11b6b3a3c25aa93570f5bb2698320c32b1f770b775dd，7 张无云评审图由同一保存工程在 1920×1080 真实渲染。", "The separate v026 model has SHA256 6a6b106e3945aee45d9d11b6b3a3c25aa93570f5bb2698320c32b1f770b775dd. Seven cloud-free 1920×1080 images were rendered from this same saved model.") }
    ],
    limitations: [
      text("固定主视与俯视下，前湖盆仍有较强的独立椭圆盆口感，灯塔山与湖水的自然咬合尚不充分。没有宣布蓝域一体化完成，整体美术需要继续修改。", "The forelake still reads as a distinct oval basin in fixed overview and top view, and the lighthouse hill does not yet interlock naturally with the lake. No full integration or art approval is claimed."),
      text("本轮验证了水面拓扑和部分湖床抽样，但没有完整重跑三大岩体自交、细部岸线密封、关卡行走路径、碰撞以及 Unity 实机流程。", "Water topology and sampled bed support were checked, but complete rock self-intersection, fine bank sealing, navigation, collision and Unity runtime tests have not been rerun."),
      text("失败候选图片是明确的反例，不能视作可采用美术。黄色和红色区域的整体体量、营地主构图也仍需按最高母图继续验收。", "Rejected candidate screenshots document failure, not usable artwork. Yellow/red massing and the camp composition still require review against the original mother image.")
    ],
    nextStep: text(
      "下一轮优先用连续重拓扑／局部布尔融合重塑灯塔山—前湖岸床的实体关系，再根据真实水路重新生成不规则湖缘，而非反复对已有细密网格施加大幅单独变形；沿用固定主镜头和原始母图验收。",
      "Next, rebuild the lighthouse–forelake rock relationship through coherent local remeshing or boolean fusion, then regenerate the irregular shore based on the actual river network instead of repeatedly warping dense existing meshes. Validate against the fixed camera and original mother image."
    ),
    comparison: [
      image("v024-10-v022-v026-main.png", "固定主视：v022 与保留 v026", "Fixed overview: v022 and retained v026", "相同 16:9 镜头；改动仍不足以宣布整体视觉完成。", "Same fixed 16:9 camera; changes are not sufficient for artistic acceptance.", 1960, 610),
      image("v024-11-mother-v026-main.png", "原始最高母图对照", "Original mother-reference comparison", "左侧为构图母图的主要眺望部分，右侧为真实 Blender 灰模。", "The primary vista from the mother reference is on the left; actual Blender clay render is on the right.", 1960, 610),
      image("v024-12-v022-v026-top.png", "蓝域俯视：v022 与 v026", "Blue top view: v022 and v026", "显示现有连续水网和前湖盆的实际轮廓，仍有独立盆口感。", "Shows the real contiguous water footprint and still-overisolated forelake outline.", 1960, 610)
    ],
    gallery: [
      image("v024-01-main-grey.png", "v026 固定主镜头灰模", "v026 fixed overview clay", "同一保存工程的真实 1920×1080 无云渲染。", "Native cloud-free 1920×1080 render of the retained model."),
      image("v024-02-main-color.png", "v026 三域淡彩主视", "v026 muted region overview", "颜色只区分地貌，不是正式材质。", "Region colour is diagnostic, not finished material."),
      image("v024-03-blue-top.png", "v026 蓝域俯视", "v026 blue-region top", "用于检验河谷、湖盆与灯塔山的真实平面关系。", "Checks the real river valley, lake and lighthouse footprint."),
      image("v024-04-blue-side.png", "v026 蓝域侧视", "v026 blue-region side", "检查上湖、厚岩岸与下海高差。", "Verifies upper lake, solid banks and lower sea from the side."),
      image("v024-05-blue-rear.png", "v026 蓝域斜后视", "v026 blue-region rear", "确认后方地貌的实体厚度和山地延伸。", "Checks the thickness and continuity of the rear terrain."),
      image("v024-06-global-top.png", "v026 全局俯视", "v026 global top", "确认三域构图和营地均保留，不以局部代替全局。", "Confirms all regions and camp are retained; local views do not replace global review."),
      image("v024-07-local-close.png", "v026 前湖与灯塔近景", "v026 lighthouse and forelake close-up", "核查保留塔桥和岸线，仍可见未解决的分离感。", "Inspecting preserved bridge/tower and the still unresolved shoreline split."),
      image("v024-08-rejected-v023.png", "被否决的 v023 岩帘", "Rejected v023 rock curtains", "过强的分层变形造成突兀岩壁和网格缺陷。", "Over-aggressive partial-height sculpt generated unnatural rock curtains."),
      image("v024-09-rejected-v027.png", "被否决的 v027 湖岸缺口", "Rejected v027 shoreline gap", "过度收窄湖盆时，水岸承托出现明显裂口。", "Over-constriction produced a clear break in the forelake bank.")
    ]
  },
  {
    id: "v023",
    date: "2026-11-13T10:50:00+08:00",
    title: text("Blender 世界地图：构图接管、黄域塑形与红域失败回退", "Blender overworld: composition takeover, yellow-land sculpt and rejected red spur"),
    summary: text(
      "从保存的 Blender v020 出发，独立保存 v021 与 v022，围绕原始母图开展第一轮整体灰模修正。黄域调整连续丘陵起伏，营地局部收窄；v021 尝试的红域前伸山脊在固定主视中形成巨大遮挡，经真实截图评审后主动否决。v022 移除失败岩脊，改为现有红域实体的局部雕塑。模型已保存、6 张 1920×1080 截图真实生成；整体美术仍需继续修改。",
      "Started from saved Blender v020 and created separate v021/v022 models for a first composition-oriented blockout pass against the original mother reference. Sculpted continuous yellow hills and slightly narrowed the camp lookout. The v021 red forward spur became an oversized occluding wall in the fixed camera and was explicitly rejected from genuine renders. v022 removes that spur and sculpts existing red terrain instead. The model and six native 1920×1080 captures are saved; overall art still requires revision."
    ),
    technicalStatus: "pending",
    artStatus: "revision-needed",
    changes: [
      text("黄域在原有三块实体地形上调整大尺度丘陵起伏，共变动 1,208 个网格顶点，并保留风车、城镇基础的局部接地位置。", "Reshaped large-scale rolling relief on three existing yellow landforms, editing 1,208 mesh vertices while masking windmill and town foundations."),
      text("v021 新增真实体积的红域前伸岩脊，但固定主镜头显示其形成过大的斜向岩墙，阻挡远景；该修改已在 v022 删除，没有将失败版本作为完成效果。", "A volumetric red forward spur was created in v021, but the fixed camera showed an oversized diagonal wall obstructing the vista. It was removed in v022 rather than presented as a finished result."),
      text("v022 改为塑形红域原有前崖、峡谷西侧、城镇肩部与东侧坡脊，避免再次增加独立巨型山体。", "v022 instead sculpts the existing red forecrag, western canyon, city shoulder and eastern flank, avoiding another massive freestanding landform."),
      text("营地眺望尖角局部收窄并增加轻微崖壁起伏；角色锚点及 54 台原有相机均未移动。", "Slightly narrowed the camp lookout and adjusted cliff relief while preserving the player anchor and all 54 existing cameras."),
      text("保留蓝域湖盆、水网、灯塔和桥的现有结构，本轮没有修改 Unity 正式地图。", "Retained blue basin, water network, lighthouse and bridge structures without modifying the production Unity world.")
    ],
    checks: [
      { title: text("原始工程与独立版本", "Source and version isolation"), detail: text("v020 原工程 SHA256 仍为 3f0e360deca79a8a305bdb5f759ab5320e2002bb587d88755e175f5d2607b904；分别另存 v021 与 v022。v022 模型 SHA256 为 48729ad9fb4ff8fd82de16b95d81035d56ee67cfdcfdbe49185c5cc7b8a7ca62。", "The untouched v020 source retains SHA256 3f0e360deca79a8a305bdb5f759ab5320e2002bb587d88755e175f5d2607b904. Both v021 and v022 were saved separately. v022 SHA256: 48729ad9fb4ff8fd82de16b95d81035d56ee67cfdcfdbe49185c5cc7b8a7ca62.") },
      { title: text("镜头与蓝域保护", "Camera and blue-region protection"), detail: text("建模脚本核对 54 台原有相机的变换与参数保持；蓝域水网相关对象的顶点／面数量保持。本轮没有重跑 v020 全部水网与自交验证。", "The build script confirmed preserved transformations and parameters for all 54 cameras and unchanged vertex/face counts on blue-water objects. The full v020 water and intersection suite was not rerun.") },
      { title: text("真实截图与主动否决", "Genuine captures and explicit rejection"), detail: text("v022 同一保存模型生成 6 张原生 1920×1080 渲染；另保留 v021 失败主视与俯视，并制作 v020→v022 和母图→v022 比较图。", "Six native 1920×1080 renders come from the same saved v022 model. The rejected v021 overview and top view remain available, alongside v020/v022 and mother/v022 comparisons.") }
    ],
    limitations: [
      text("母图的宏大纵深尚未实现。黄域整体仍偏单峰台地，红域仍有规则岩块与背景墙感，营地尖角的前景面积依然偏大；美术状态明确为需要继续修改。", "The reference's monumental depth is still missing. Yellow reads too much like a single plateau, red remains blocky and wall-like, and the camp lookout still occupies too much foreground. Art review explicitly requires revision."),
      text("这次为构图试雕塑，没有做全工程碰撞、节点路径、岩体自交或 Unity 实机验收；不能继承 v020 的完整技术通过结论。", "This was a composition sculpting pass, not a full validation of collisions, navigation, mesh self-intersections or Unity runtime. It cannot inherit v020's full technical acceptance."),
      text("v021 的红色斜向岩墙是失败候选，截图仅用于展示问题和回退依据，不应作为正式视觉成果。", "The v021 diagonal red wall is a rejected candidate, shown solely to document the failure and subsequent correction.")
    ],
    nextStep: text(
      "下一轮仍以原始 Mother Composition 为 P0，先重新安排黄域前中后丘陵与红域的遮挡层级，控制右下营地在主镜头中的占幅；保持蓝域水网、原镜头和地标不动，直到灰模轮廓真正成立。",
      "Next, retain the mother composition as P0 and revise the yellow landform's near/mid/far rhythm, red occlusion hierarchy and camp footprint in the main camera. Blue waterways, established cameras and landmarks remain protected until the blockout silhouette works."
    ),
    comparison: [
      image("v023-09-v020-v022-comparison.png", "固定 16:9 主视：v020 → v022", "Fixed 16:9 overview: v020 → v022", "相同主镜头，记录本轮较小的有效变化；不代表母图构图已经达成。", "Same camera: small retained changes only; not acceptance of the mother composition.", 1960, 608),
      image("v023-10-mother-v022-comparison.png", "最高母图与 v022 灰模", "Highest-priority mother reference vs v022", "左侧是原始视觉目标，右侧是真实 Blender v022；母图不是当前实现画面。", "The original visual reference is on the left and actual Blender v022 on the right; they are not the same artifact.", 1960, 608)
    ],
    gallery: [
      image("v023-01-main-grey.png", "v022 · 固定眺望灰模", "v022 · fixed grey overview", "同一保存工程的无云 1920×1080 灰模。", "Cloud-free 1920×1080 render of the saved model."),
      image("v023-02-main-color.png", "v022 · 三域淡彩", "v022 · muted region colours", "仅用于区分三域形态，不代表完成的艺术材质。", "Muted region colours are for identification, not finished art."),
      image("v023-03-global-top.png", "v022 · 世界俯视", "v022 · global top view", "核对三域实际空间分布和红域回退后的地形范围。", "Inspecting the three regions and the revised red-land footprint."),
      image("v023-04-blue-top.png", "v022 · 蓝域俯视", "v022 · blue top view", "蓝域保持原有 v020 河谷与湖盆水网结构。", "Blue valley, basin and water network retain their v020 structure."),
      image("v023-05-blue-side.png", "v022 · 蓝域侧视", "v022 · blue side view", "从侧面检查保存地形中的岩体与水位关系。", "Side view of saved land geometry and water levels."),
      image("v023-06-blue-local-close.png", "v022 · 蓝域湖盆近景", "v022 · blue basin close-up", "局部对比所保护的灯塔、桥梁和湖盆关系。", "Close-up of the preserved lighthouse, bridge and forelake."),
      image("v023-07-rejected-v021-main.png", "v021 失败候选 · 红域遮挡", "Rejected v021 · red occlusion", "巨大斜向岩墙挡住远景，已经在 v022 删除。", "An oversized diagonal rock wall obstructed the vista and was removed in v022."),
      image("v023-08-rejected-v021-top.png", "v021 失败候选 · 狭长岩脊", "Rejected v021 · narrow spur", "俯视说明该体量缺乏自然前伸高地的形态，不能通过验收。", "Top view shows the narrow spur was not a convincing natural foreland.")
    ]
  },
  {
    id: "v022",
    date: "2026-11-12T23:55:00+08:00",
    title: text("Blender 世界地图：蓝域河谷、前湖与双瀑地形", "Blender overworld: blue-region river valley, forelake and two waterfalls"),
    summary: text(
      "以 v019 三域灰模为基础，保存独立可编辑的 Blender v020 工程，重新塑造蓝域内陆河谷、灯塔左前湖盆与前瀑，并检查桥塔承托、岩体闭合及水面连通。14 张评审画面均来自本次保存模型。技术结构检查通过；构图、美术及正式游戏中的效果仍待验收。",
      "Built on the v019 three-region blockout and saved a separate editable Blender v020 scene. Reshaped the blue-region inland river valley, the lake before the lighthouse and the front waterfall, while checking bridge/lighthouse support, solid meshes and continuous water. Fourteen review images come from the saved model. Technical geometry checks passed; composition, art and in-game presentation remain unapproved."
    ),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("保持原有灯塔山网格、塔桥位置、营地及相机，针对蓝域河谷与海岸主体塑形；对相关地貌进行 5 米重采样重拓扑，并为前湖增加连续岩足与湖床。", "Preserved the original lighthouse hill mesh, bridge, camp and cameras while reshaping the blue-region valley and coastal masses. Applied 5 m remeshing to affected terrain and added continuous solid support and a bed beneath the forelake."),
      text("将内陆弯曲河道接入桥下水湾，再向灯塔左前展开为湖盆；右支沿低谷通往第二处瀑布，两条水路共用上层水位。", "Connected the winding inland river to the bay beneath the bridge and widened it into a lake in front-left of the lighthouse. A second branch follows the low valley to the other waterfall at the same upper water level."),
      text("将前湖溢流口真实下切至低海，降低原有中间平顶结构并补齐灯塔山左前岸肩；在后方陆地补充连续坡脊。", "Cut the front-lake spillway down toward the lower sea, lowered a former flat intermediate shelf, filled the lighthouse hill's front-left coastal shoulder and extended continuous dry ridges behind the water."),
      text("保留六个已确认的选关节点平面位置，并在地形修改后核对接地；节点仅用于本轮结构评审，非最终章节配置。", "Retained the approved plan positions of six level-selection nodes and checked their ground contact after the terrain edits. These markers are review aids, not final chapter configuration."),
      text("生成同一模型的 14 张 1920×1080 无云评审图，包含固定主镜头、蓝域俯侧后视、河湖水网和 v019／母图对照。", "Generated fourteen cloud-free 1920×1080 review captures of the same model: fixed overview, blue-region top/side/rear views, water-network inspection and comparisons against v019 and the composition reference.")
    ],
    checks: [
      { title: text("模型与原始场景保护", "Model and scene preservation"), detail: text("检查原有 487 个对象的位置、层级与可见性，以及 54 台相机参数；灯塔山、塔桥与 PLAN 节点保持。", "Verified transforms, hierarchy and visibility for 487 original objects and parameters for 54 cameras, preserving the lighthouse hill, bridge and PLAN nodes.") },
      { title: text("岩体拓扑与基础承托", "Solid topology and ground support"), detail: text("三块重点岩体均闭合、正体积、自交为 0；基础承托通过，最大地面偏差 0.98 毫米。", "All three inspected rock masses are closed and positively oriented with zero self-intersections; ground-support checks passed with 0.98 mm maximum deviation.") },
      { title: text("湖床、水网与双瀑", "Lakebed, water connectivity and waterfalls"), detail: text("六个核心水点处于同一上层连通水网；29,032 个湖床探针漏床为 0；两处瀑布的源水接触、堰床和落海检查通过。", "Six key water points belong to one connected upper network; 29,032 lakebed probes found zero missing beds. Both waterfall outlets passed source, sill and lower-sea checks.") },
      { title: text("水位与区域边界", "Water levels and region boundaries"), detail: text("模型内上层水位比低海高 95 米；三域实体分离、右岸干地及黄红相邻边界检查通过。", "The model's upper water level sits 95 m above the lower sea. Three-region separation, dry right bank and yellow/red adjacency checks passed.") },
      { title: text("真实模型与渲染证据", "Saved scene and render evidence"), detail: text("保存 Blender v020 源工程；14 张评审图附相机与哈希记录，最终模型 SHA256 为 3f0e360deca79a8a305bdb5f759ab5320e2002bb587d88755e175f5d2607b904。", "Saved the Blender v020 source project. Fourteen captures have camera and hash records; final model SHA256: 3f0e360deca79a8a305bdb5f759ab5320e2002bb587d88755e175f5d2607b904.") }
    ],
    limitations: [
      text("这是 Blender 蓝域结构阶段的可编辑模型，不是已经导入 Unity 的最终 Overworld，也未获得美术或用户验收。", "This is an editable Blender model at the blue-region structural stage, not the final Overworld imported into Unity. Neither art nor user acceptance has been granted."),
      text("前湖岸缘仍偏连续、局部左岸接缝与上游右岸尖角待修；有一处岸缘岩唇仅高于水面约 1.7 厘米。", "The forelake banks remain too continuous in places, with left-bank seams and a sharp upstream right bank still requiring polish. One local rock lip rises only about 1.7 cm above the water."),
      text("上游河源、部分后方坡脊与选关节点落点尚待确定；固定主镜头的整体纵深、黄红体量和营地比例仍需与母图对照。", "The precise river source, some hinterland ridges and node placements remain provisional. Overall depth, yellow/red massing and camp proportions still need reference-based composition review."),
      text("本页的水网标注图和母图对比是评审材料；标注节点不是游戏内最终 UI，母图也不是已实现的游戏画面。", "Water-network overlays and reference comparisons are review evidence. Node annotations are not final in-game UI, and the composition reference is not a completed game render.")
    ],
    nextStep: text(
      "先验收蓝域前湖与河谷在固定 16:9 镜头中的实际轮廓、上下水位和两处瀑布，再修整岸岬与河源；之后再推进三域整体构图与 Unity 接入。",
      "First review the forelake/valley silhouette, water levels and both waterfalls in the fixed 16:9 camera; then refine shoreline shapes and the river source before global three-region composition and Unity integration."
    ),
    comparison: [
      image("v022-13-main-v019-v020.png", "固定主镜头 · v019 与 v020", "Fixed overview · v019 vs v020", "同机位版本对照，检查蓝域结构修改对整体构图的实际影响。", "Same-camera version comparison showing the effect of blue-region geometry edits on the overall composition.", 1920, 630),
      image("v022-14-mother-blue-comparison.png", "蓝域母图对照", "Blue-region reference comparison", "母图是构图目标，右侧为实际 Blender 评审模型；两者不可混淆。", "The reference shows the intended composition; the other view is actual Blender review geometry. The reference is not a finished model.", 1920, 630)
    ],
    gallery: [
      image("v022-01-main-grey.png", "正式眺望 · 灰模", "Primary vista · clay render", "无云遮挡、固定 16:9 主视角。", "Cloud-free fixed 16:9 overview."),
      image("v022-02-main-color.png", "正式眺望 · 淡彩", "Primary vista · muted regions", "以区域色区分蓝、黄、红三个地貌主体，尚非正式材质。", "Region colours distinguish blue, yellow and red terrain masses; not final materials."),
      image("v022-06-local-close.png", "蓝域近景 · 灯塔与前湖", "Blue close-up · lighthouse and forelake", "观察湖盆、岸肩及溢流口的局部实体关系。", "Inspecting the local lake basin, coastal shoulder and spillway."),
      image("v022-03-local-top.png", "前湖局部俯视", "Forelake top view", "检查河道进入湖盆、岸线围合与前溢流路径。", "Checking river inflow, lakebank enclosure and fore-spillway routing."),
      image("v022-04-blue-top.png", "蓝域全貌俯视", "Blue region top view", "检查蓝域河谷、灯塔山和海岸的总体占地。", "Reviewing the footprints of the river valley, lighthouse hill and coastal masses."),
      image("v022-05-global-top.png", "三域整体俯视", "Three-region top view", "核对蓝、黄、红地形的真实空间分布。", "Checking the actual spatial arrangement of all three regions."),
      image("v022-07-blue-side.png", "蓝域侧视 · 水位与岩层", "Blue side view · water and rock", "侧面核对湖床、厚岩岸、瀑布及低海。", "Inspecting lakebed, solid banks, waterfall and lower sea from the side."),
      image("v022-08-blue-rear.png", "蓝域斜后视", "Blue rear oblique", "从主镜头以外检查后陆连续性与真实地形厚度。", "Assessing dry hinterland continuity and solid terrain depth beyond the main camera."),
      image("v022-09-formal-code-camera.png", "正式镜头基准对照", "Formal camera baseline", "保留固定镜头的代码基准；并非 Unity 最终稳定态验收。", "A reference for the fixed production camera, not acceptance of the final Unity runtime view."),
      image("v022-10-global-noderoute.png", "全局选关节点与路线", "Global node and route review", "评审用节点标注，非最终玩家界面。", "Planning node annotations for review only, not final gameplay UI.", 1920, 1164),
      image("v022-11-blue-noderoute.png", "蓝域选关路线", "Blue-region node routing", "六个节点的地形接地与路径位置核对。", "Review of six node positions, ground contact and route.", 1920, 1164),
      image("v022-12-local-waterstructure.png", "湖盆水网结构", "Forelake water-network structure", "展示前湖、桥下水湾、右支与双瀑的模型关系。", "Visualizing the model relationships between forelake, bridge bay, right branch and two waterfalls.", 1920, 1164)
    ]
  },
  {
    id: "v021",
    date: "2026-11-12T17:30:00+08:00",
    title: text("NPC 对话统一：立绘身份、镜头与世界地图接入", "Unified NPC dialogue: speaker portraits, cameras and world-map integration"),
    summary: text(
      "将 2D 关卡与 2.5D 世界地图 NPC 接入同一套立绘对话框与播放状态机。玩家固定左侧、NPC 固定右侧，姓名跟随发言立绘；正文始终从左侧排版，选项左对齐。新增镜头进退与异常退出恢复，并通过定向自动化测试。",
      "NPC conversations in 2D levels and the 2.5D world map now share the same portrait dialogue box and playback state machine. Player portraits remain left, NPC portraits right, with names beneath the active portrait. The text body stays left-aligned and choices remain on the left. Camera transitions and invalidation recovery received targeted automated coverage."
    ),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("世界地图 NPC 从独立纸张会话切换到统一 DialoguePlayback + DialogueBox；纸张信息面板继续服务非 NPC 地点。", "World-map NPCs now use the shared DialoguePlayback + DialogueBox instead of a separate paper conversation; the paper panel remains for non-NPC location information."),
      text("新增显式的玩家／NPC 身份字段及角色资源继承，避免根据本地化姓名猜测立绘左右位置。姓名跟随发言者，正文不随立绘换边。", "Explicit player/NPC identity and speaker-profile inheritance prevent guessing portrait positions from localized names. Speaker labels follow the active portrait without moving the dialogue body."),
      text("2D 对话通过现有 GameplayCameraDirector 以 Dialogue 优先级平滑拉近和恢复；世界地图保留既有 NPC 聚焦镜头。", "2D conversations smoothly zoom using the existing GameplayCameraDirector at Dialogue priority; the world map retains its established NPC focus camera."),
      text("分支确认改为报告真实推进结果，避免把快显误判为已选择；新增 NPC 失效、镜头与输入恢复的回归测试。", "Branch confirmation now reports actual advancement rather than treating quick reveal as a choice; regression coverage includes NPC invalidation, camera return and input recovery."),
      text("将布局、镜头时序、文本继承和验收边界写入版本化设计规则，并同步 Text & Dialogue Studio 的角色侧设置。", "Versioned design rules now cover layout, camera timing, text inheritance and acceptance boundaries; the authoring tool exposes speaker-side controls.")
    ],
    checks: [
      { title: text("角色身份解析", "Speaker identity resolution"), detail: text("EditMode 13/13 通过：角色资源身份、单段显式覆盖与多语言姓名独立解析。", "13/13 EditMode tests passed for speaker-profile identity, explicit per-line overrides and localized speaker names.") },
      { title: text("统一对话回归", "Unified dialogue regression"), detail: text("文字系统 PlayMode 12/12 通过，包含左右立绘与姓名、正文位置不变、分支和输入生命周期。", "12/12 text-system PlayMode tests passed, including portrait/name sides, fixed body placement, branching and input lifecycle.") },
      { title: text("世界地图交互", "World-map interaction"), detail: text("NPC 分支与镜头回归、鼠标/手柄混合输入、NPC 中途禁用恢复三项定向 PlayMode 均通过。", "Targeted PlayMode checks passed for NPC branches/camera, mixed mouse/controller input and recovery when an NPC is disabled mid-conversation.") },
      { title: text("源码与发布", "Source and release"), detail: text("实现与设计文档已合入 Emotion-Mask main，提交 5083058；本轮没有发布游戏安装包。", "Implementation and design rules merged into Emotion-Mask main at commit 5083058. No downloadable game build was released.") }
    ],
    limitations: [
      text("v021 新截图来自 2026-11-12 重新构建的 Windows 开发版，使用真实 Unity 运行画面和测试角色资源；不是实际剧情关卡的最终美术。", "New v021 screenshots come from a freshly built Windows development player on 2026-11-12, using real Unity runtime captures with test speaker assets, not final story-level art."),
      text("本次完成立绘左右、姓名与选项的实机截图；世界地图 NPC 实际场景与 2D 镜头拉近/退出的逐帧视觉截图仍待补拍。", "Runtime captures now cover left/right portraits, speaker names and choices. Real world-map NPC scenes and frame-by-frame 2D camera transitions still await dedicated screenshots."),
      text("本轮不代表全工程零缺陷；完整 EditMode 批量运行曾在旧预览渲染阶段遇到 Unity 原生崩溃。", "This does not establish project-wide defect-free status; a full EditMode batch previously encountered a native Unity crash during legacy preview rendering.")
    ],
    nextStep: text(
      "继续采集真实世界地图 NPC 场景与 2D 镜头进退截图；补齐角色最终立绘并进行排版人工验收。",
      "Next, capture NPC conversations in the real world map and 2D camera entry/exit; finish portrait assets and perform final visual review."
    ),
    comparison: [
      image("v021-player-left.png", "v021 实机 · 玩家左侧发言", "v021 runtime · player speaking on left", "2026-11-12 Windows 开发版 1600×900：玩家立绘及其下方姓名，正文仍从大对话框左侧开始。", "2026-11-12 Windows development player at 1600×900: player portrait and name beneath it, with body text starting at the left."),
      image("v021-npc-right.png", "v021 实机 · NPC 右侧发言", "v021 runtime · NPC speaking on right", "同一构建同一对话框：NPC 立绘及其下方姓名位于右侧，正文阅读起点保持不变。", "Same build and shared dialogue box: NPC portrait and name on the right while body alignment stays unchanged.")
    ],
    gallery: [
      image("v021-choices-left.png", "v021 实机 · 左侧分支选项", "v021 runtime · left-aligned choices", "NPC 发言后的分支选项仍在大对话框左侧排版。", "Branch choices remain aligned to the left of the shared dialogue box after the NPC speaks."),
      image("v021-expression.png", "v021 实机 · 表情立绘切换", "v021 runtime · portrait expression", "对话播放中的角色立绘表情切换截图。", "Runtime capture of a speaker portrait expression change."),
      image("v021-missing-portrait.png", "v021 实机 · 缺少立绘的台词", "v021 runtime · line without portrait", "没有指定立绘资源时的文字与姓名显示，用于检查降级布局。", "Text/name fallback when no portrait resource is assigned."),
      image("v020-zh-worldpaper.png", "历史对照 · 世界地图旧纸张对话（v020）", "Historical comparison · old world-map paper dialogue (v020)", "这是改造前的 v020 运行画面，不是 v021 世界地图实机验收。", "This is a pre-change v020 runtime image, not v021 world-map acceptance evidence.")
    ]
  },
  {
    id: "v020",
    date: "2026-11-12T15:00:00+08:00",
    title: text("文字与多语言系统：统一播放框架", "Text and localization: unified playback foundation"),
    summary: text(
      "将场景旁白、NPC 对话与世界地图纸张对话接入统一的文字解析、播放状态和演出参数体系；完成四语言、双分辨率的运行截图验证。本轮是文字系统基础设施更新，并非剧情内容全部完成。",
      "Unified parsing, playback state and presentation tuning across environmental text, NPC conversations and world-map paper dialogue. Captured runtime validation in four languages at two resolutions. This is a foundation update, not completion of all narrative content."
    ),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("统一文字播放状态、TMP 字符渐显与播放请求生命周期，兼容原有自动文字、NPC 对话和世界地图展示端。", "Unified playback state, TMP glyph fades and request lifecycle while preserving existing environmental, NPC and world-map presentation surfaces."),
      text("建立共享 Tuning → 对话默认值 → 单段覆盖 → 段内标记的演出参数体系；旧内容默认保持兼容。", "Introduced shared tuning, sequence defaults, per-line overrides and inline markup, with legacy content remaining compatible by default."),
      text("完善简体中文、英语、日语和韩语的正文、角色名称与分支选项解析；切换语言时重建当前播放段。", "Expanded Simplified Chinese, English, Japanese and Korean resolution for lines, speakers and choices; language switches rebuild the active line."),
      text("场景文本总控支持 NPC / 非 NPC 分类、Scene 矩形触发区、正文编辑、参数来源检查和独立预览。", "The scene authoring tool now covers NPC and non-NPC entries, Scene-view trigger rectangles, content editing, parameter-source inspection and isolated preview.")
    ],
    checks: [
      { title: text("编辑器与运行时测试", "Editor and runtime tests"), detail: text("原任务验收记录：706 项 EditMode 与 285 项 PlayMode 通过；另有 1 项预览重生成测试跳过。之后独立复测文字播放状态 8/8 通过。", "Original acceptance: 706 EditMode and 285 PlayMode tests passed; one preview-regeneration test was skipped. A subsequent independent playback-state retest passed 8/8.") },
      { title: text("四语言视觉矩阵", "Four-language visual matrix"), detail: text("简中、英、日、韩 × 1280×720、1920×1080，共 80 张实际运行截图；下方选取 1920×1080 样本展示。", "Simplified Chinese, English, Japanese and Korean at 1280×720 and 1920×1080 produced 80 runtime screenshots; selected 1920×1080 samples appear below.") },
      { title: text("Windows 构建", "Windows build"), detail: text("开发构建通过，Steam 独立门禁通过；此次未发布新游戏版本。", "Development build and standalone Steam gate passed; no new public game build was released.") }
    ],
    limitations: [
      text("旧 Feature Validator 与 Runtime Menu 综合门禁仍有 26 项和 4 项失败记录，主要涉及既有菜单、设置及场景配置；不能称为全工程零缺陷。", "Legacy Feature Validator and Runtime Menu gates still report 26 and 4 failures, mostly concerning existing menus, settings and scene configuration; the entire project is not defect-free."),
      text("Scene 视图拖框、撤销重做和真实关卡交互尚待完整人工验收；截图为测试场景记录，不代表最终 UI 美术。", "Scene-view dragging, undo/redo and full in-level interaction still need hands-on verification. Screenshots are test-scene evidence, not final UI art."),
      text("本轮未完成剧情文本填充，也未宣布全部语言的最终译文与排版验收。", "Narrative writing and final translation/layout acceptance for all languages remain incomplete.")
    ],
    nextStep: text("在实际关卡中完成触发、快显、分支、暂停与语言切换的端到端验收，再逐步替换测试文本并优化排版。", "Verify triggering, quick reveal, branching, pause and language switching end to end in production levels, then replace test copy and refine layouts."),
    comparison: [
      image("v020-zh-complete.png", "简体中文 · 对话完整显示", "Simplified Chinese · complete line", "1920×1080 实机测试截图，验证中文正文及对话展示。", "1920×1080 runtime validation of Chinese dialogue text."),
      image("v020-en-complete.png", "英语 · 同一对话", "English · same dialogue", "同分辨率下的英语排版与字符显示检查。", "English layout and glyph display at the same resolution.")
    ],
    gallery: [
      image("v020-zh-choices.png", "简体中文 · 分支选项", "Simplified Chinese · choices", "对话分支选项在实际运行中的显示。", "Branch choices shown in the runtime test."),
      image("v020-en-choices.png", "英语 · 分支选项", "English · choices", "核对较长英文选项的布局。", "Checking layout of longer English choices."),
      image("v020-ja-complete.png", "日语 · 正文", "Japanese · dialogue", "日文字形与对话框的运行截图。", "Japanese glyphs and dialogue box in the runtime capture."),
      image("v020-ko-complete.png", "韩语 · 正文", "Korean · dialogue", "韩文字形与对话框的运行截图。", "Korean glyphs and dialogue box in the runtime capture."),
      image("v020-zh-worldpaper.png", "简体中文 · 世界地图纸张对话", "Simplified Chinese · world-map paper", "验证世界地图展示端的文字接入。", "Validating the world-map paper presentation surface."),
      image("v020-en-worldpaper.png", "英语 · 世界地图纸张对话", "English · world-map paper", "世界地图纸张对话的英文显示。", "English display in the world-map paper dialogue."),
      image("v020-ja-worldpaper.png", "日语 · 世界地图纸张对话", "Japanese · world-map paper", "世界地图纸张对话的日文显示。", "Japanese display in the world-map paper dialogue."),
      image("v020-ko-worldpaper.png", "韩语 · 世界地图纸张对话", "Korean · world-map paper", "世界地图纸张对话的韩文显示。", "Korean display in the world-map paper dialogue.")
    ]
  },
  {
    id: "v019",
    date: "2026-11-05T13:17:00+08:00",
    title: text("灯塔左前湖盆与前瀑", "The lake in front of the lighthouse"),
    summary: text(
      "打开灯塔左前的高位湖面，让围岸、岩槛与瀑布接回同一套地貌。保留右侧连通水湾和后方陆地，继续用固定镜头检验空间。",
      "Opening the upper lake to the front-left of the lighthouse, reconnecting its rocky banks, sill and waterfall while retaining the right bay and dry hinterland. The overview camera stays fixed."
    ),
    technicalStatus: "passed",
    artStatus: "pending",
    changes: [
      text("局部调整已保存的岸床与岸肩，把湖面向灯塔左前打开；后方仍是山地与陆地。", "Reshaped the existing bed and shoulders to open water to the front-left of the lighthouse. The rear remains dry, mountainous land."),
      text("修整连续低岩岸和真实溢流口，原前瀑随岸线前移，落入低海；没有增加第三条瀑布。", "Reconnected the low rocky forebank and spillway. The existing front waterfall moved with the shoreline and still reaches the lower sea; no third waterfall was added."),
      text("左湖与右湾保持同一水平水位、真实连通，上下水面高差为 95 米；右瀑与低矮侧山保留。", "The left lake and right bay share one connected, level water surface, 95 metres above the sea. The right waterfall and low side hills are retained."),
      text("保留桥台、塔基、固定 16:9 机位、人物与营地；本轮不改黄红区域，也未替换 Unity 正式地图。", "Preserved the bridge and lighthouse support, fixed 16:9 camera, character and camp. The yellow and red regions and the production Unity map were not changed.")
    ],
    checks: [
      { title: text("实体与承托", "Solid geometry and support"), detail: text("闭合、法线、自交及桥塔承托检查通过。", "Closed geometry, normals, self-intersection and bridge/lighthouse support checks passed.") },
      { title: text("水陆关系", "Water and land"), detail: text("上湖保持同高连通；围岸、岩床和两处瀑口均有真实几何承接。", "The upper lake is level and connected, with actual rocky banks, bed and support beneath both waterfall outlets.") },
      { title: text("同模型取景", "One model, consistent views"), detail: text("9 张原生 1920×1080 渲染出自同一保存模型；原镜头和受保护内容保持。", "Nine native 1920×1080 renders come from one saved model; original cameras and protected content remain unchanged.") }
    ],
    limitations: [
      text("固定总览中，左湖仍偏向画面左缘，可见面积有限，尚未达到母图的水陆节奏。", "In the fixed overview, the lake still sits close to the left edge with limited visible area. The reference's water–land rhythm has not yet been reached."),
      text("长直岸墙、规则折面和瀑布占位感仍然明显，需要继续整理大型轮廓。", "Long straight cliffs, angular surfaces and placeholder waterfalls remain visible. The larger silhouettes still need work."),
      text("技术检查通过仅证明本轮结构条件；构图、美术与最终体验仍待验收。", "Technical checks confirm structural conditions only. Composition, art direction and the final experience still await review.")
    ],
    nextStep: text(
      "下一轮先核对左前湖在总览中的占幅、围岸高低与前瀑关系，再继续调整大型地貌；暂不进入精细建筑、复杂水材质或云雾制作。",
      "Next, review the front-left lake's overview footprint, bank heights and front waterfall before adjusting the larger landforms. Detailed buildings, complex water materials and clouds remain deferred."
    ),
    comparison: [
      image("v019-local-comparison.jpg", "灯塔与湖盆：v018 → v019", "Lighthouse and lake: v018 → v019", "同机位真实渲染。左前湖面扩大，前缘接回厚实岩岸与瀑口。", "Actual renders from the same camera: the expanded front-left lake meets the solid rocky bank and spillway.", 2048, 810),
      image("v019-top-comparison.jpg", "俯视水陆分布：v018 → v019", "Water and land from above: v018 → v019", "从真实三维分布检查左前湖、右湾与后方陆地，而非只依赖主镜头遮挡。", "Checking the actual arrangement of the front-left lake, right bay and dry hinterland beyond the overview's occlusion.", 2048, 810),
      image("v019-main-comparison.jpg", "固定 16:9 主视：v018 → v019", "Fixed 16:9 overview: v018 → v019", "镜头不变。局部结构改善，但总览的水面可读性仍是未解决项。", "The camera is unchanged. Local structure improves, while overview water visibility remains unresolved.", 2048, 810),
      image("v019-mother-comparison.jpg", "原始母图与当前灰模", "Original reference and current blockout", "左侧为构图参考，右侧为实际 Blender 灰模。参考图不代表已完成效果。", "The composition reference is on the left; the actual Blender blockout is on the right. The reference is not a finished result.", 2048, 810)
    ],
    gallery: [
      image("v019-main-grey.jpg", "无云灰模 · 正式眺望主视", "Cloud-free blockout · overview", "固定 16:9 画幅，直接检验三域与营地的轮廓、落差和遮挡。", "The fixed 16:9 frame exposes the silhouettes, height differences and occlusion between the three regions and camp."),
      image("v019-main-color.jpg", "同机位淡彩预览", "Muted colour · same overview", "颜色仅用于辨认区域，不以复杂材质或云雾遮盖结构。", "Colour identifies regions without complex materials or clouds masking their structure."),
      image("v019-local-close.jpg", "灯塔、湖盆与前瀑近景", "Lighthouse, lake and front waterfall", "近景核对真实岸床、塔基和湖口，但不代替总览构图验收。", "A close view checks the actual bank, lighthouse footing and spillway; it does not replace overview review."),
      image("v019-local-top.jpg", "局部俯视 · 湖与陆地", "Local top view · water and land", "左前湖与侧后水道同层连通，后方保留大片陆地。", "The front-left basin and side/rear channel remain at one level, while the hinterland stays dry."),
      image("v019-blue-top.jpg", "蓝域整体俯视", "Blue region · top view", "检查海岸山地系统、岛链与低海的真实占地范围。", "The coastal landform system, islands and lower sea seen in their actual footprint."),
      image("v019-blue-overview.jpg", "蓝域区域总览", "Blue region · regional overview", "从蓝域整体视角核对湖盆、灯塔山与海岸系统。", "A regional view of the basin, lighthouse hill and surrounding coastal system."),
      image("v019-blue-side.jpg", "蓝域正交侧视", "Blue region · orthographic side", "直接查看上湖、岩壁、瀑布与最低海面之间的厚度和落差。", "An orthographic view of the upper lake, cliffs, waterfalls and lowest sea level."),
      image("v019-bridge-side.jpg", "桥塔承托 · 局部侧视", "Bridge and lighthouse support", "石桥连接高位岩体，灯塔保留完整的山体承托。", "The bridge connects supported high ground, while the lighthouse retains its rock footing."),
      image("v019-blue-rear.jpg", "蓝域斜后视", "Blue region · oblique rear view", "从非主视方向检查实体厚度、山地延伸和水陆关系。", "Checking solid depth, hinterland extent and water–land relations away from the primary camera."),
      image("v019-side-levels.jpg", "实际高度关系", "Actual water levels", "上湖比低海高 95 米。标高来自当前模型，不是对母图的测绘结论。", "The upper lake is 95 metres above the sea. These are model heights, not a geographic survey of the reference.", 2300, 1200)
    ]
  },
  {
    "id": "gameplay-world-direction-20261130",
    "chapter": "adventure-design",
    "date": "2026-11-30T11:07:00+08:00",
    "title": {
      "zh-cn": "从情绪寓言到可玩的世界：一次玩法架构转折",
      "en": "From emotional allegory to a playable world: a turning point in game design"
    },
    "summary": {
      "zh-cn": "回顾 11 月 30 日对作品主题、面具开场、多级选关及关卡生产的连续反思。由人与世界的相互塑造出发，重新确立情绪平台跳跃的核心，以及分域探索和共享玩法内容的方向。",
      "en": "A retrospective of the November 30 discussion about theme, the visor opening, layered level selection and content production. The relationship between player and world reframes emotional platforming, regional exploration and shared playable content."
    },
    "technicalStatus": "pending",
    "artStatus": "pending",
    "changes": [
      {
        "zh-cn": "背景｜年初 Emotion Mask 的 48 小时 Game Jam 原型以三情绪切换、平台解谜和独立挑战建立了明确体验。随后编辑器、世界地图、交互、存档、对话与多人等系统逐步生长，视觉趋向严肃、简约、安静；正式关卡内容却没有同步增加。此次讨论首先追问作品究竟表达什么，而不是再增加外围系统。",
        "en": "Background | The original 48-hour Emotion Mask jam prototype offered a clear experience through three emotions, platform puzzles and standalone challenges. Editors, the world map, interactions, saves, dialogue and multiplayer gradually expanded, with a serious, restrained visual tone; playable campaign content did not grow at the same pace. The discussion began by questioning what the work should express, not by adding another peripheral system."
      },
      {
        "zh-cn": "主题选择｜曾讨论情绪与认知、自由、身份、成长、距离，并以 GRIS、Journey、Celeste 作为用简洁命题和游玩过程承载情感的设计对照。最终明确关注人与世界的关系：同一个世界因情绪而产生不同的可达路径，世界中的经历也改变角色能够做什么。具体剧情、结局与台词尚未确定。",
        "en": "Theme | Cognition, freedom, identity, growth and distance were considered. GRIS, Journey and Celeste were qualitative references for emotional expression through a clear premise and play. The developer chose the relationship between person and world: emotion changes accessible routes, and experience changes what the character can do. Specific plot, ending and dialogue remain open."
      },
      {
        "zh-cn": "面具开场的取舍｜此前设想由极近面具、旋转和反射进入三域（见 v042），但字面上的内外世界会引发外部人物、戴面具动机及回归现实的叙事预期，与实际探索主体割裂。讨论改为独立存在的世界，面具作为感知及作用于世界的媒介；标题与世界的视觉过渡仍可保留。面具穿越叙事暂缓，具体镜头和面具造型未在此轮验收。",
        "en": "The visor opening | The earlier concept revealed three regions through an extreme visor close-up, rotation and reflection (v042). Literal inner and outer worlds imply a person outside, a motive for wearing the mask and an eventual return, distracting from the journey itself. The discussion instead favoured a world that exists in its own right, with the mask mediating perception and action. Visual transitions remain possible. Literal traversal through the mask is deferred; no final camera or visor design was approved here."
      },
      {
        "zh-cn": "成长即双向作用｜用户指出逐步解锁技能与卡牌本来就承担这一意义。切换情绪改变人与地形的交互，探索所得能力反过来改变可达空间及组合方式；后期卡牌可扩展个人游玩方式。此前取消知识锁的方向继续保留。前、中、后三层表达是讨论中的归纳，不是新增剧情分期或已实现能力。",
        "en": "Growth as reciprocal influence | The developer pointed out that gradual ability unlocks and cards already serve this purpose. Emotion switching changes interaction with terrain; acquired abilities change reachable spaces and combinations. Later cards may expand personal play styles. The earlier move away from knowledge locks is retained. A three-stage reading is an interpretation, not a new campaign schedule or implemented abilities."
      },
      {
        "zh-cn": "关卡制与旅程｜用户主动以《茶杯头》为反例：大地图加独立关卡本身并不意味着小游戏。讨论对照《蔚蓝》的章节与房间、《空洞骑士》《奥日》的连通探索、GRIS 的旅程与《超级马力欧惊奇》的区域地图。关键是关卡是否具有空间和意义上的联系。灯塔点亮、支路和场景自然连接是候选例子；并未制作这些新内容。独立加载可与连续旅程并存，工坊无须模仿主线的组织方式。",
        "en": "Levels and journeys | The developer cited Cuphead as a counterexample: an overworld plus standalone levels does not automatically make a minigame. Celeste's rooms, Hollow Knight and Ori's connected exploration, GRIS's journey and Super Mario Bros. Wonder's regional maps informed the discussion. What matters is the spatial and meaningful relationship between challenges. A lighthouse lighting up, branches and natural scene transitions were examples, not new content. Independent loading can coexist with a continuous journey; Workshop need not mirror campaign structure."
      },
      {
        "zh-cn": "入口不统一｜旧流程让玩家反复经过眺望、抬高视角、选域、拉近、选关、开始。用户指出点击多且割裂，随后评价非常不统一。3D 空间与镜头应表达地理和行动结果，而不是不断增加确认层级。让行动触发镜头、抵达后自然进入场景以及域内连续挑战均是候选方向；没有实测点击数、过渡时长，也未授权重做镜头或删除现有入口。",
        "en": "Fragmented entry | The old flow repeatedly moved through lookout, raised viewpoint, region choice, zoom, level choice and Start. The developer objected to redundant clicks and inconsistency. 3D space and camera movement should express geography and the consequences of action, not add confirmation layers. Action-driven framing, entering naturally on arrival and continuous challenges were proposals; no click-count or timing study was performed and no camera overhaul or removal was authorised."
      },
      {
        "zh-cn": "重新审视原作｜一度提出回归 Emotion Mask 的精致单关制、重构为冒险或将两个作品分离。没有决定分拆或改名。真正的反馈是将近一年仍主要游玩最初 48 小时的关卡，缺少移动机关与敌人等正式内容。编辑器中已有移动平台配置示例（v043），因此工具存在不等于主线已经用它形成成熟关卡。",
        "en": "Reconsidering the original | Returning to focused standalone challenges, restructuring into an adventure, and separating two projects were briefly considered. No split or rename was decided. The decisive feedback was that nearly a year later, playable levels still largely came from the first 48 hours and lacked developed moving mechanisms and enemies. The editor already had moving-platform examples (v043); tool availability is not evidence of a developed campaign."
      },
      {
        "zh-cn": "内容驱动的方法｜先构思实际谜题，按需制作机关，完成灰盒并游玩，再提炼复用能力。移动、升降、旋转平台、动态地形、风水流、逻辑开关、周期危险及有自主行为的生物都是候选素材；敌人可以是动态解谜元素，不必先引入数值战斗系统。十个测试关卡仅为建议数量，不是完成指标，也没有在此轮产生新增机制、参数或代码。",
        "en": "Content-led development | Begin with an actual puzzle, make the necessary mechanism, build and play a greybox, then extract reusable capabilities. Moving, lifting and rotating platforms, dynamic terrain, wind and water, logic switches, periodic hazards and autonomous creatures are candidates. Enemies can be dynamic puzzle elements without a separate stat-based combat system. Ten test levels were a suggested experiment, not a delivery target; this discussion produced no new mechanisms, parameters or code."
      },
      {
        "zh-cn": "阶段转折｜11 月 30 日上午，开发者在另一讨论中明确了作品应如何呈现，并总结此前一直造轮子、现在要思考如何使用轮子。同期方向文档核对得到三个独立情绪域、域内连续探索、中央和区域营地、检查点、捷径及同一地图上的营地间竞速。技能、情绪、地形与路线学习共同支撑多种体验。具体规则仍须原型验证，不能把另一对话的提案当作逐项实现和验收。",
        "en": "Turning point | That morning, the developer clarified the intended presentation in a separate discussion, describing the shift from building wheels to deciding how to use them. The contemporaneous design document confirms three separate emotional regions, continuous exploration within each, central and regional camps, checkpoints, shortcuts and possible camp-to-camp racing on the same map. Abilities, emotions, terrain and route knowledge serve multiple experiences. Specific rules still require prototypes; proposals from the other discussion are not completed or individually accepted features."
      },
      {
        "zh-cn": "与后续记录的关系｜12 月 1 日进一步提出同一个真实三维世界承载首页、存档选择与进度渐显；12 月 2–3 日 v072 冒险结构进一步明确《怪物猎人》式分营地、《空洞骑士》式域内探索、《蔚蓝》式快速重试，以及参考《死亡细胞》的每日挑战和冒险信息层。它们是后续补充，不倒填为 11 月 30 日已实现结果。原独立关卡、工坊、公共岛和冻结组件仍保留。",
        "en": "Later development | December 1 extended the real 3D world into the title, save selection and progressive appearance of world state. On December 2–3, v072 clarified Monster Hunter-style regional camps, Hollow Knight-style exploration, Celeste-style retries, Dead Cells-inspired daily challenges and an adventure information layer. These are later design extensions, not November 30 implementations. Existing standalone levels, Workshop, the public island and frozen components remain."
      }
    ],
    "checks": [
      {
        "title": {
          "zh-cn": "历史工程基线",
          "en": "Historical engineering baseline"
        },
        "detail": {
          "zh-cn": "11 月 30 日 WIP 提交 75d3d02 记录四档及旧世界入口。WorldSaveService 仍以四槽及 X/Z、LastLocation、关卡完成与评级数据为基线；WorldMapController、WorldExpeditionPanel、SceneTransitionService 与 MatchSession 是现有职责入口，不证明新主线或营地竞速已落地。",
          "en": "The November 30 WIP commit 75d3d02 records four slots and the old world flow. WorldSaveService uses four slots, X/Z, LastLocation, completion and ratings; WorldMapController, WorldExpeditionPanel, SceneTransitionService and MatchSession are existing entry points, not proof of the new campaign or camp races."
        }
      },
      {
        "title": {
          "zh-cn": "证据边界",
          "en": "Evidence boundaries"
        },
        "detail": {
          "zh-cn": "下方复用 v040、v042、v043 已公开的真实 Unity 截图，分别说明旧流程、四档及编辑器能力。旧四档专项三项通过属于 v042 的历史测试。本对话没有新运行测试或专属实机截图。",
          "en": "The genuine Unity captures below are reused from v040, v042 and v043 to illustrate the old flow, four slots and editor capabilities. Three passing save-slot regressions belong to v042's historical tests. This discussion has no new runtime tests or exclusive gameplay captures."
        }
      }
    ],
    "limitations": [
      {
        "zh-cn": "这是 11 月 30 日设计讨论的历史补录，不是 12 月 3 日的新功能发布。首条消息精确时间不可恢复，实际日期按同期文档及可见消息标记确定；另一窗口的完整原始讨论未包含在本记录中。",
        "en": "This is an archive of November 30 design discussions, not a December 3 feature release. The exact opening timestamp is unavailable; the date is grounded in contemporaneous documents and visible message markers. The full source discussion in the other conversation is not included."
      },
      {
        "zh-cn": "正式剧情、地图连通性、技能和卡牌规则、敌人及机关、存读档迁移、竞速公平性与实际入口仍需内容与原型验证。没有新增实现提交、算法参数或运行验收可以归因于此轮。",
        "en": "Story, connectivity, ability and card rules, enemies and mechanisms, save migration, race fairness and actual entry flow still require playable prototypes. No implementation commit, algorithm parameters or runtime acceptance can be attributed to this discussion."
      }
    ],
    "nextStep": {
      "zh-cn": "先用真实可玩的区域灰盒串联两个营地、检查点、情绪挑战与捷径，验证快速重生、路径差异与回程；按谜题需要制作新机关，再决定哪些系统值得抽象与复用。随后以同一路线验证多人竞速。",
      "en": "First build a playable regional greybox connecting two camps, checkpoints, emotional challenges and a shortcut. Validate rapid respawn, route differences and return travel; build mechanisms for actual puzzles before extracting reusable systems. Then test multiplayer racing on the same route."
    },
    "comparison": [],
    "gallery": [
      {
        "file": "v040-overview.webp",
        "title": {
          "zh-cn": "历史基线 · 三域与公共岛",
          "en": "Historical baseline · Three regions and public island"
        },
        "caption": {
          "zh-cn": "2026-11-29 v040 Unity 灰模总览，非正式地貌，也非连续探索实机。",
          "en": "Nov 29 v040 Unity blockout overview; neither final terrain nor continuous exploration gameplay."
        },
        "width": 890,
        "height": 500
      },
      {
        "file": "v040-region.webp",
        "title": {
          "zh-cn": "历史基线 · 情绪域选关详情",
          "en": "Historical baseline · Regional level detail"
        },
        "caption": {
          "zh-cn": "2026-11-29 v040 真实选关详情，说明旧流程中的额外选择层级，非最终 UI。",
          "en": "Nov 29 v040 actual level detail, illustrating the old selection layers, not final UI."
        },
        "width": 890,
        "height": 500
      },
      {
        "file": "v042-rejected.webp",
        "title": {
          "zh-cn": "历史试验 · 已撤回的景观首页",
          "en": "Historical trial · Rejected landscape title"
        },
        "caption": {
          "zh-cn": "2026-11-30 v042 景观标题页白模已回退；不是尚未实现的面罩反射方案。",
          "en": "Nov 30 v042 reverted title blockout; not the unimplemented visor-reflection concept."
        },
        "width": 893,
        "height": 502
      },
      {
        "file": "v042-slots.webp",
        "title": {
          "zh-cn": "历史基线 · 四张存档卡",
          "en": "Historical baseline · Four save cards"
        },
        "caption": {
          "zh-cn": "2026-11-30 v042 实际运行截图，卡片内容当时仍为占位。",
          "en": "Nov 30 v042 actual Unity capture; card content was placeholder."
        },
        "width": 882,
        "height": 496
      },
      {
        "file": "v043-platform.webp",
        "title": {
          "zh-cn": "已有工具 · 移动平台配置",
          "en": "Existing tool · Moving-platform setup"
        },
        "caption": {
          "zh-cn": "v043 编辑器真实三点路径配置示例，仅说明制作工具能力，不是新的正式主线关卡。",
          "en": "v043 actual three-point path setup in the editor; evidence of tooling, not a new campaign level."
        },
        "width": 1107,
        "height": 623
      }
    ],
    "archive": {
      "type": "retrospective",
      "developmentStart": "2026-11-30T00:00:00+08:00",
      "developmentEnd": "2026-11-30T11:07:00+08:00",
      "archivedAt": "2026-12-03T15:47:00+08:00",
      "relatedIds": [
        "v040",
        "v042",
        "v043",
        "v072-adventure-design"
      ]
    }
  },
{
  "technicalStatus": "pending",
  "artStatus": "revision-needed",
  "id": "worldmap-v008-origins",
  "date": "2026-10-31T13:30:00+08:00",
  "title": {
    "zh-cn": "从 Unity 切片到 Blender 山川：三域世界的早期构图",
    "en": "From Unity slices to Blender landforms: the origins of the three-region world"
  },
  "summary": {
    "zh-cn": "10月下旬至10月31日的历史补录：原母图、蓝金厚涂参考、三域独立空间与16:9构图，以及从程序地形转向真实可编辑地貌的 v003–v008 研究。阶段性认可不等于最终美术通过。",
    "en": "Retrospective for late October through October 31: the original composition, blue-gold painterly references, independent regions and 16:9 framing, and the transition from procedural terrain to editable landforms in v003–v008. Provisional progress was not final art approval."
  },
  "changes": [
    {
      "zh-cn": "设计动机｜将原本独立的横版关卡入口组织为有真实空间的世界。营地在右下悬崖，角色面对左近低蓝域、中央较远黄域、右侧高耸红域。三域各自独立、各有高度基准；蓝黄只需视觉交错，不能强行连成一块陆地，海水只归蓝域。",
      "en": "Motivation | Give the standalone level entrances a spatial world: a camp on the lower-right cliff facing the near, low blue region, distant central yellow plateau and towering red region. Each has its own elevation datum; blue and yellow overlap visually without physically joining. The sea belongs to blue."
    },
    {
      "zh-cn": "视觉母图｜原图上方1536×520宽幅全景确定山川轮廓、留白、建筑群与前后关系；实际游戏16:9应重新组织真实空间。早期生成图越迭代越繁复、添加无用装饰而被否决。蓝域面积大可接受，不要求三域平均分配画面。",
      "en": "Composition | The original 1536×520 panorama defines silhouettes, negative space, landmark groups and depth. The game's 16:9 image requires spatial recomposition. Earlier generated concepts were rejected for increasing ornament and losing style. Blue may occupy substantial screen area; equal coverage is unnecessary."
    },
    {
      "zh-cn": "参考分工｜Hyper Light Breaker 的造型概括与地形制作、三维国画山水的虚实、Illine 的地形组织、王国之泪的起伏与少量浮空、八方旅人的2D/3D结合、中国奇谭的晕染。蓝金厚涂悬崖参考提供大面积暗色、破碎金色受光、方向性笔触和小型船/建筑的尺度对比。外部参考不替代母图。",
      "en": "Reference roles | Hyper Light Breaker for simplified shapes and terrain workflow; 3D Chinese painting for depth and negative space; Illine for terrain organization; Tears of the Kingdom for relief and sparse floating land; Octopath Traveler for 2D/3D integration; Yao-Chinese Folktales for ink washes. Blue-gold cliff paintings inform broad shadow masses, broken golden light, directional brushwork and tiny scale cues. None overrides the original composition."
    },
    {
      "zh-cn": "Unity 阶段｜放大并拉远三域仍出现摆件感；蓝岸切片、黄狭长板、红背景墙与规则棉花云破坏尺度。把视觉连续理解成几何相连又变成整坨灰地形，失去独立空间。放弃继续修补，从零转入 Blender，保留 Unity 交互和代码。",
      "en": "Unity phase | Scaling and distancing regions still produced miniature-like props, thin blue cliffs, a narrow yellow slab, a red backdrop and regular cotton-like clouds. Interpreting visual continuity as a continuous land mesh also failed. Start again in Blender while retaining Unity interactions and code."
    },
    {
      "zh-cn": "10月30日阶段0–1｜建立可编辑源、六组FBX、共同原点与参考相机。26个网格、28872三角，最大包围盒误差0.000427246m；测试重新导出2→2.5m校准体，核对Unity资产引用。坐标映射(X,Z,Y)，1m单位。隔离评审场景不是正式游戏整合。",
      "en": "October 30, stages 0–1 | Editable source, six FBX groups, shared origin and reference cameras. 26 meshes, 28,872 triangles, maximum bounding-box error 0.000427246 m; re-export a 2-to-2.5 m calibration shape to verify Unity asset references. Map axes (X,Z,Y), one-metre units. An isolated review scene is not production integration."
    },
    {
      "zh-cn": "v003–005｜v003输出14张真实16:9图，取消中央统一水面，仍有厚前墙、长坡和水平云带。v004探索物理/深度压缩变体；v005补岸臂承托裸露水片、标注实际高度，却将黄域做成巨型倾斜板，空间构图遭驳回。精确高程不自动产生宏大感。",
      "en": "v003–005 | v003 provided 14 native 16:9 renders and removed the shared central water sheet, but retained heavy frontal walls, long slopes and horizontal cloud bands. v004 explored physical and depth-compressed variants. v005 supported an exposed water edge and measured elevations, yet its tilted yellow slab failed composition review. Exact elevations do not create scale by themselves."
    },
    {
      "zh-cn": "v006–007｜粗布局获相对认可；在原网格直接塑形，区域水平约增12–20%，拉开纵深，不放大地标。黄高原、红山脊、蓝岛链各自有体积。建筑未来要参与地形剪影，但本阶段只为选关拉近预留结构。",
      "en": "v006–007 | Provisional approval for the blockout; sculpt the existing meshes, expand region footprints by about 12–20% and increase depth without enlarging landmarks. Yellow plateau, red ridges and blue islands gained volume. Buildings should eventually shape silhouettes; this pass only reserved space for regional selection."
    },
    {
      "zh-cn": "v008｜保七个蓝域主要岛岸，真实石桥拱孔；黄谷、四组风车与三浮体；红断桥和城堡群占位。营地514活动点、11功能锚、5坡湖几何保持，三片低密度简雾可关闭。用户认可整体进步，仍指出灯塔与后陆割裂，转入蓝域专项。",
      "en": "v008 | Preserve seven principal blue landforms and add a real arch opening; refine yellow valleys, four windmills and three floating forms; place red broken bridges and castle masses. Preserve 514 camp points, 11 anchors and five path/lake elements; three optional low-density fog proxies. The developer acknowledged progress but identified the lighthouse–hinterland disconnection, initiating the blue study."
    },
    {
      "zh-cn": "形成方法｜大、中、小结构先后建立，岩壁要有真实厚度且平面切削有组织；地标不是最后随意摆放的小道具。后期再做顶部浓向下淡的染色、空气透视和云海，避免用材质遮盖结构。后续正式地图已由V066替代。",
      "en": "Method | Establish large, medium and small structures in sequence, with real cliff volume and organized planar cuts. Landmarks contribute to the silhouette instead of becoming props. Later add top-to-bottom wash, atmospheric perspective and clouds without masking structural issues. V066 subsequently replaced this early map."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "历史来源",
        "en": "Historical sources"
      },
      "detail": {
        "zh-cn": "阶段交付文档、v003/005视觉观察、v006交接与v007/008比较报告、保存源及原生渲染交叉核对。本次未重新运行模型或Unity。",
        "en": "Cross-checked stage delivery documents, v003/v005 art observations, v006 handoff, v007/v008 comparison reports, saved scenes and native renders. No new model or Unity run was performed."
      }
    },
    {
      "title": {
        "zh-cn": "技术与美术分离",
        "en": "Technical and visual status"
      },
      "detail": {
        "zh-cn": "校准测试与个别版本的结构检查为历史证据。不能把它们提升为整张地图的正式视觉或运行验收。",
        "en": "Calibration and individual geometry checks are historical evidence, not final visual or runtime approval of the entire map."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "早期聊天有截断，部分原始参考编号、Unity中间版本及视频未完整恢复；开发起始日按现存10月25日文档估计。",
      "en": "Early chat history is incomplete; some reference indices, intermediate Unity revisions and videos could not be recovered. The starting date is estimated from the October 25 document."
    },
    {
      "zh-cn": "本篇不新公开第三方绘画或生成的概念图；图片均为留存的实际模型/评审场景。",
      "en": "No new third-party paintings or generated concepts are published here; images are retained model or review-scene captures."
    },
    {
      "zh-cn": "全部早期方案已非正式资产；不能借补录恢复旧逻辑或冻结过时参数。",
      "en": "These early models are no longer production assets; the archive cannot restore old logic or freeze obsolete parameters."
    }
  ],
  "nextStep": {
    "zh-cn": "历史衔接：阅读蓝域河湖与双瀑专项以及HD-2D取景档案；后续建模以实际正式基底与最新授权为准。",
    "en": "Historical continuation: see the blue river-and-lake study and HD-2D framing archive; future work follows the actual production baseline and current authorization."
  },
  "comparison": [
    {
      "file": "archive-origin-stage01-unity.webp",
      "title": {
        "zh-cn": "阶段0–1 Unity 隔离评审",
        "en": "Stage 0–1 Unity review"
      },
      "caption": {
        "zh-cn": "10月30日保存的Unity隔离评审图，非正式场景实机验收。",
        "en": "October 30 isolated Unity review capture, not production runtime acceptance."
      },
      "width": 1440,
      "height": 810
    },
    {
      "file": "archive-origin-v005.webp",
      "title": {
        "zh-cn": "v005 · 被驳回的布局",
        "en": "v005 · rejected layout"
      },
      "caption": {
        "zh-cn": "真实保存灰/淡彩评审，位置与高差仍不成立。",
        "en": "Actual retained review; spatial arrangement and elevation remained unsatisfactory."
      },
      "width": 1440,
      "height": 810
    },
    {
      "file": "archive-origin-v006.webp",
      "title": {
        "zh-cn": "v006 · 粗布局",
        "en": "v006 · blockout"
      },
      "caption": {
        "zh-cn": "开始形成独立有体积的三域，阶段性认可继续调整。",
        "en": "Independent volumetric regions begin to emerge; provisional continuation only."
      },
      "width": 1440,
      "height": 810
    }
  ],
  "gallery": [
    {
      "file": "archive-origin-v008.webp",
      "title": {
        "zh-cn": "v008 · 无云主视",
        "en": "v008 · cloud-free overview"
      },
      "caption": {
        "zh-cn": "10月31日真实Blender主镜头，历史阶段结果。",
        "en": "Native Blender overview from October 31, a historical stage."
      },
      "width": 1440,
      "height": 810
    },
    {
      "file": "archive-origin-v007.webp",
      "title": {
        "zh-cn": "v007 · 彩色布局",
        "en": "v007 · color layout"
      },
      "caption": {
        "zh-cn": "大尺度与独立体块研究，非最终美术。",
        "en": "Scale and independent massing study, not final art."
      },
      "width": 1440,
      "height": 810
    },
    {
      "file": "archive-origin-v008-top.webp",
      "title": {
        "zh-cn": "v008 · 整体俯视",
        "en": "v008 · world top view"
      },
      "caption": {
        "zh-cn": "实际三域占地与错位，非概念地图。",
        "en": "Actual footprints and staggered placement, not a concept map."
      },
      "width": 1440,
      "height": 810
    }
  ],
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-10-25T00:00:00+08:00",
    "developmentEnd": "2026-10-31T13:30:00+08:00",
    "archivedAt": "2026-12-03T15:50:00+08:00",
    "relatedIds": [
      "worldmap-v019-bluestudy-retrospective",
      "worldmap-v007-focus-retrospective",
      "v019"
    ]
  }
},
{
  "technicalStatus": "pending",
  "artStatus": "revision-needed",
  "id": "worldmap-v019-bluestudy-retrospective",
  "date": "2026-11-06T07:56:00+08:00",
  "title": {
    "zh-cn": "蓝域河湖与双瀑：从小岛拼装到大陆级高差的失败与纠偏",
    "en": "Blue region river, lake and twin waterfalls: failures and corrections at continental scale"
  },
  "summary": {
    "zh-cn": "补录v009–v019及被否决的v020候选：地貌高度、水系拓扑、桥塔承托和湖盆前伸方向反复修正。真实模型技术通过并不代表母图关系正确。",
    "en": "Archive v009–v019 and the rejected v020 candidate: repeated revisions to landform levels, water connectivity, bridge support and the direction of lake projection. Passing geometry tests did not establish visual fidelity."
  },
  "changes": [
    {
      "zh-cn": "v009（10月31日）｜保七岛岸，后陆向塔山伸出宽根海岬，复用四个桥体改接主陆与灯塔岛，保27台旧相机并增3台评审相机。问题从区域间距转为蓝域内部组织。",
      "en": "v009 (October 31) | Keep seven landforms, extend a wide-rooted headland toward the lighthouse, reuse four bridge pieces to span the mainland and lighthouse island; preserve 27 cameras and add three review cameras. The problem shifts from regional spacing to internal geography."
    },
    {
      "zh-cn": "v010（11月3日）｜三级水位−245/−280/−320m，用旧崖台承接两段落水，100个闭体、18×49承托样本、30台相机。用户指出将大陆级上下高差误做成串联小水池。",
      "en": "v010 (November 3) | Three water levels −245/−280/−320 m with two drops through a reused terrace; 100 solids, 18×49 support samples and 30 cameras. The developer rejected this misinterpretation of continental relief as small serial pools."
    },
    {
      "zh-cn": "v011–012（11月3日）｜改为上层水陆与低海两级，−225/−320m；v011水面约1.12km²且大部画外、右臂遮黄。v012收右臂、左置湖约0.74km²，黄前崖露出，但仍像外挂围边湖盆。",
      "en": "v011–012 (November 3) | Two levels, −225/−320 m. v011's roughly 1.12 km² lake mostly lay outside the frame and its right arm blocked yellow. v012 retracts that arm and shifts the 0.74 km² lake left, exposing yellow's cliff, but still reads as an attached basin."
    },
    {
      "zh-cn": "v013–014（11月4日）｜上下两大片水陆重整，下层岸线也修形；旧桥面仅高湖24–30m、拱底约8m，故v014补天然岩岸、低鞍瀑口并整体抬升桥塔及承托。技术结构通过，后方仍被错误处理为大湖。",
      "en": "v013–014 (November 4) | Reorganize upper and lower land and water, including the lower shore. The bridge deck was just 24–30 m above the lake and the arch underside about 8 m; v014 restores rocky banks, a low spillway and elevated supported bridge/lighthouse assemblies. Geometry passed, but the hinterland was still an oversized lake."
    },
    {
      "zh-cn": "v015–016（11月4日）｜后湖床恢复为山与陆地，左侧局部湖约45018m²；海0、湖+95、塔基+181.1、桥面+184.8m。用户否决变丑的前景。v016恢复v014前岸与塔岩，保v015后陆和局部床，10个旧顶点用于瀑下湿柱，深水底盖重新三角化。",
      "en": "v015–016 (November 4) | Restore dry hinterland, local left lake about 45,018 m²; sea 0, lake +95, lighthouse footing +181.1 and deck +184.8 m. The developer rejected the degraded foreground. v016 restores v014 banks and lighthouse rock while retaining v015's hinterland and bed, lowers ten original vertices at the spillway and retriangulates the submerged cap."
    },
    {
      "zh-cn": "v017（11月5日）｜局部降低Back 371、Far_West 43个原顶点，保持平面位置与拓扑；湖33440→62120m²，固定320×180首击水面样本78→171。早期草稿因相机远裁剪遗漏而误显桥头悬空，弃用。面积增加未消除主视遮挡。",
      "en": "v017 (November 5) | Lower 371 Back and 43 Far_West vertices, retaining XY and topology; lake 33,440→62,120 m², fixed 320×180 first-hit water samples 78→171. A draft with a missing far clip incorrectly showed an unsupported bridge and was discarded. Increased area did not resolve overview occlusion."
    },
    {
      "zh-cn": "v018（11月5日）｜恢复右侧连通水湾及右瀑，左前原瀑保持；上湖统一−225m，低海−320m。三个近侧岩体高湖11/12/12m，塔岩高87.5m。局部焊接与自折修整后保存真实双瀑。",
      "en": "v018 (November 5) | Restore a connected right bay and waterfall while retaining the front-left cascade. Common upper water −225 m, sea −320 m. Three nearby rocks rise 11/12/12 m above the lake, the lighthouse hill 87.5 m. Local welding and folded-geometry repair preserve both real falls."
    },
    {
      "zh-cn": "v019（11月5日）｜前湖局部扩大、恢复低岩岸与前瀑，右湾、右瀑和后陆保留，54台相机不动，9张真实渲染。首次公开该轮报告。但用户指出左前湖仍位置错误、前下方多余平板、左侧缺陆、塔山遭压缩。",
      "en": "v019 (November 5) | Locally expand the front lake, restore low banks and the front fall, retain right bay, right fall and hinterland; all 54 cameras unchanged, nine native renders. First public report of this round. Feedback still identified wrong lake placement, an extraneous lower slab, missing left bank and a compressed lighthouse hill."
    },
    {
      "zh-cn": "失败候选与真正方向（11月6日）｜后续一版把前缘切掉、湖向大陆内部挖，明确驳回。用户强调：桥的垂线为方向参照；塔山左侧先是河道，向靠镜头方向越过塔山，外伸近半圆湖盆，左岸有足够陆地；前缘主瀑与塔山右瀑都保留。不能让湖盆侵占大山体。",
      "en": "Rejected candidate and corrected intent (November 6) | A later candidate cut away the front edge and dug into the hinterland; explicitly rejected. Use the perpendicular to the bridge as the directional reference: a river passes left of the intact lighthouse hill, then extends beyond it toward the camera into an approximately semicircular projecting basin. Preserve the left bank and both front and right waterfalls. The basin must not consume the hill."
    },
    {
      "zh-cn": "方法纠偏｜先读取固定相机的实际方向，在正交俯视标出前后与保护区、桥垂线、河道和外伸湖轮廓，再修改真实几何。辅助示意曾重复犯错，不作为模型证据。11月12日另存正式v020是后续独立成果（不是本次失败候选），既有公开v022记录其29032床探针等检查。",
      "en": "Workflow correction | Read the fixed camera direction and mark front/back, protected masses, bridge perpendicular, river and projecting outline in orthographic plan before editing geometry. Illustrative sketches repeatedly made the same mistake and are not model evidence. The separately saved v020 on November 12 is a later result, not this rejected candidate; existing public v022 documents its 29,032 bed probes and other checks."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "真实历史模型",
        "en": "Actual historical models"
      },
      "detail": {
        "zh-cn": "逐版核查比较报告与保存源记录，图片为同机位原生渲染或已发表对照；不把当前补录当作新的几何测试。",
        "en": "Checked per-version reports and saved-source records. Images are native fixed-camera renders or previously published comparisons, not fresh geometry tests."
      }
    },
    {
      "title": {
        "zh-cn": "水网技术边界",
        "en": "Water-network limitations"
      },
      "detail": {
        "zh-cn": "历史几何检查关注闭体、法线、自交、水床、岸边、瀑口、桥塔承托及相机保护。无水流模拟；水位仅为模型参数，不是对母图测绘。",
        "en": "Historical audits cover closed solids, normals, intersections, beds, banks, spillways, bridge support and camera protection. No fluid simulation; levels are model parameters, not measurements of the concept."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "已明确否决的v020候选未作为正式保存源；未确定其可公开真实渲染文件，因此不把生成示意或其他版本假充证据。",
      "en": "The rejected v020 candidate was not the final saved source. Its publishable native render was not identified, so no generated diagram or other version is presented as evidence of it."
    },
    {
      "zh-cn": "早期模型已被后续V066正式资产替代，当前具体水系与参数须按现行文件核实。",
      "en": "V066 superseded these early models; current water geometry and parameters require verification against the current assets."
    }
  ],
  "nextStep": {
    "zh-cn": "历史衔接：对照已公开的v019及后续正式v020（网站v022），再阅读后期研究。优先保持灯塔山与双瀑完整、准确识别前伸湖盆，不重新采用已否决候选。",
    "en": "Historical continuation: compare published v019 and the later saved v020 (website v022), followed by later studies. Preserve the lighthouse hill and both falls and identify the projecting basin correctly; do not revive rejected candidates."
  },
  "comparison": [
    {
      "file": "archive-blue-v010.webp",
      "title": {
        "zh-cn": "v010 · 三级小水系",
        "en": "v010 · three-level water trial"
      },
      "caption": {
        "zh-cn": "历史真实水系近景；大陆级高差理解错误。",
        "en": "Actual historical water close-up; continental relief was misinterpreted."
      },
      "width": 1440,
      "height": 810
    },
    {
      "file": "archive-blue-v011.webp",
      "title": {
        "zh-cn": "v011 · 巨大上湖",
        "en": "v011 · oversized upper lake"
      },
      "caption": {
        "zh-cn": "历史真实俯视，水面过大。",
        "en": "Actual historical top view, oversized water footprint."
      },
      "width": 1440,
      "height": 810
    },
    {
      "file": "archive-blue-v014.webp",
      "title": {
        "zh-cn": "v014 · 原前景",
        "en": "v014 · earlier foreground"
      },
      "caption": {
        "zh-cn": "真实主视，后陆水面化未解决。",
        "en": "Actual overview before the hinterland correction."
      },
      "width": 1440,
      "height": 810
    },
    {
      "file": "archive-blue-v015.webp",
      "title": {
        "zh-cn": "v015 · 后陆恢复",
        "en": "v015 · restored hinterland"
      },
      "caption": {
        "zh-cn": "真实主视，前景形体退步。",
        "en": "Actual overview; foreground shape regressed."
      },
      "width": 1440,
      "height": 810
    },
    {
      "file": "archive-blue-v016.webp",
      "title": {
        "zh-cn": "v016 · 局部回退",
        "en": "v016 · local rollback"
      },
      "caption": {
        "zh-cn": "真实主视，恢复较好的前岸形体。",
        "en": "Actual overview restoring earlier bank geometry."
      },
      "width": 1440,
      "height": 810
    }
  ],
  "gallery": [
    {
      "file": "archive-blue-v019-close.webp",
      "title": {
        "zh-cn": "v019 · 桥塔与左湖",
        "en": "v019 · bridge, hill and lake"
      },
      "caption": {
        "zh-cn": "历史保存模型近景，仍有前后位置问题。",
        "en": "Retained historical model close-up; depth placement remained wrong."
      },
      "width": 1440,
      "height": 810
    },
    {
      "file": "archive-blue-v018-top.webp",
      "title": {
        "zh-cn": "v018 · 左右水域",
        "en": "v018 · left/right water"
      },
      "caption": {
        "zh-cn": "真实俯视，检查双瀑对应的水路。",
        "en": "Actual plan view to inspect both water routes."
      },
      "width": 1440,
      "height": 810
    },
    {
      "file": "archive-blue-v019-top.webp",
      "title": {
        "zh-cn": "v019 · 俯视水陆",
        "en": "v019 · top view"
      },
      "caption": {
        "zh-cn": "真实俯视，用于核对河湖、山体和外缘；非最终形态。",
        "en": "Native top view of river, lake, hill and perimeter; not final geometry."
      },
      "width": 1440,
      "height": 810
    }
  ],
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-10-31T00:00:00+08:00",
    "developmentEnd": "2026-11-06T07:56:00+08:00",
    "archivedAt": "2026-12-03T15:50:00+08:00",
    "relatedIds": [
      "worldmap-v008-origins",
      "worldmap-v007-focus-retrospective",
      "v019",
      "v022"
    ]
  }
},
{
  "technicalStatus": "pending",
  "artStatus": "revision-needed",
  "id": "worldmap-v007-focus-retrospective",
  "date": "2026-11-06T00:30:00+08:00",
  "title": {
    "zh-cn": "HD-2D 眺望与区域聚焦：从超宽母图到实际16:9",
    "en": "HD-2D vista and region focus: translating a panoramic reference to 16:9"
  },
  "summary": {
    "zh-cn": "独立归档营地近景、悬崖眺望、区域拉近和节点预览的历史设计，以及 Blender 与 Unity 镜头校准和真实多视角验收边界。非2D关卡摄像机专题。",
    "en": "A separate archive of camp framing, lookout, regional focus and node previews, along with Blender–Unity calibration and the limits of multi-view review. Not the 2D level-camera track."
  },
  "changes": [
    {
      "zh-cn": "体验路径｜营地固定2.5D视角，2D纸片角色/NPC正面随相机，左右朝向即可。走向左前尖角后镜头拉远，选择区域再拉近并展示节点与地图预览。与NPC对话拉近；下坡时转向崖壁，通向下层湖畔。该阶段已有镜头和选关功能，建模适配而非重写。",
      "en": "Experience | Fixed 2.5D camp view, camera-facing 2D characters/NPCs with left/right orientation. Approach the left-forward lookout, pull back, then push toward a selected region and reveal nodes/previews. Dialogue zooms in; descending turns toward the cliff and lower lake. These camera and selection functions predated the modeling pass."
    },
    {
      "zh-cn": "构图｜超宽母图不等于真实16:9。主角右下，营地尖角指向三域；蓝近低、黄远中、红右高。通过实际空间重新组织横纵占幅，不简单裁切或不断扩大FOV。场景远景须足够大，选区近景仍看得出三维结构。",
      "en": "Framing | The panoramic reference is not the actual 16:9 view. Lower-right avatar and lookout point toward near-low blue, central-distant yellow and tall red. Recompose in space instead of cropping or repeatedly widening the FOV. Distant terrain must retain coherent geometry when the regional camera approaches."
    },
    {
      "zh-cn": "阶段0–1｜单位1m，Unity→Blender坐标(X,Z,Y)，用方向向量重建相机。正式代码机位历史夹具位置(-12,25,-43.2)、目标(-22,-12,284.8)、垂直FOV50°。通过隔离校准，不等于正式运行态。",
      "en": "Stages 0–1 | One-metre units, Unity-to-Blender mapping (X,Z,Y), reconstruct the camera using direction vectors. Historical code-reference fixture: position (-12,25,-43.2), target (-22,-12,284.8), vertical FOV 50°. Isolated calibration, not production runtime approval."
    },
    {
      "zh-cn": "v007–008｜v007新主视16:9、垂直50°、裁剪0.1–4000m；1.54m角色画高9.42%→6.87%为取景变化。v008维持冻结机位，分域评审机位采用18°俯角、50°FOV及1.12余量；18个PLAN仅预留。对照新模型旧机位不等同旧模型。",
      "en": "v007–008 | New v007 overview: 16:9, vertical 50°, clip 0.1–4000 m. The 1.54 m avatar's frame height changes from 9.42% to 6.87% through framing alone. v008 retains the frozen overview; review focus cameras use an 18° pitch, 50° FOV and 1.12 framing margin. The 18 PLAN markers are reservations only. A new scene using an old camera is not an old scene."
    },
    {
      "zh-cn": "后续微调建议｜用户提出右下尖角面积略小、主镜头增加约3–5°俯视，以便读出地形落差；明确待蓝域结构验收后才试。v014–019保主机位，不能把建议写成实施参数。",
      "en": "Later proposal | The developer suggested a slightly smaller lower-right promontory and roughly 3–5° more downward pitch for relief readability, deferred until blue geometry review. v014–019 preserve the overview; the proposed values are not implemented parameters."
    },
    {
      "zh-cn": "验收方法｜原生16:9有/无云、灰模、分域近景、俯侧后视及营地路线；同模型、同机位对照注明状态，不能用生成图或概念板代替。四段约10秒镜头运动曾作为交付要求，静帧不能代替运行中的遮挡检查。",
      "en": "Review | Native 16:9 cloud/no-cloud views, gray models, focus views, orthographic views and camp route. Identify model and camera states; generated concepts cannot replace native evidence. Four roughly ten-second camera sequences were requested; still images cannot verify moving occlusion."
    },
    {
      "zh-cn": "后续关系｜11月30日V066实际接入后重新适配三域镜头与节点，早期机位和计划槽不再是当前权威。该后续记录的专项测试不能回溯当成本篇实现。",
      "en": "Later context | V066 production integration on November 30 required revised focus cameras and nodes. Early camera fixtures and planning slots are no longer authoritative. Later targeted tests are not retroactively attributed to this archive."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "证据范围",
        "en": "Evidence scope"
      },
      "detail": {
        "zh-cn": "核对Stage01、v007/v008的实际相机记录及历史图。v017被截裁的近景草稿弃用，正式对照保持完整投影参数。",
        "en": "Checked actual Stage01, v007/v008 camera records and historical views. The clipped v017 draft was discarded; final comparisons retain the full projection parameters."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "原四段视频及最早对话的全部机位细节未恢复；本篇未重跑Unity，也不将Blender评审相机标记为游戏运行态。",
      "en": "The original four videos and all early camera details could not be recovered. No Unity rerun; Blender review cameras are not labelled runtime cameras."
    }
  ],
  "nextStep": {
    "zh-cn": "以后仍需以实际16:9眺望和分域运行镜头验证地形；当前镜头实现以正式工程为准。",
    "en": "Continue validating terrain through actual 16:9 overview and regional runtime cameras; production code remains authoritative."
  },
  "comparison": [
    {
      "file": "archive-focus-v007-old.webp",
      "title": {
        "zh-cn": "v007 · 沿用v006机位",
        "en": "v007 · former v006 camera"
      },
      "caption": {
        "zh-cn": "同一v007模型换用旧机位，不是v006模型。",
        "en": "Same v007 model using the former v006 camera, not the v006 model."
      },
      "width": 1440,
      "height": 810
    },
    {
      "file": "archive-origin-v007.webp",
      "title": {
        "zh-cn": "v007 · 新主机位",
        "en": "v007 · new overview"
      },
      "caption": {
        "zh-cn": "同模型新机位实际Blender渲染。",
        "en": "Actual Blender render of the same model with the new camera."
      },
      "width": 1440,
      "height": 810
    }
  ],
  "gallery": [
    {
      "file": "archive-origin-v008.webp",
      "title": {
        "zh-cn": "v008 · 固定16:9",
        "en": "v008 · fixed 16:9"
      },
      "caption": {
        "zh-cn": "历史主镜头，无云，非运行态。",
        "en": "Historical cloud-free overview, not runtime."
      },
      "width": 1440,
      "height": 810
    },
    {
      "file": "archive-focus-camp.webp",
      "title": {
        "zh-cn": "阶段0–1 · 营地",
        "en": "Stage 0–1 · camp"
      },
      "caption": {
        "zh-cn": "历史Unity隔离评审视角。",
        "en": "Historical Unity isolated review view."
      },
      "width": 1440,
      "height": 810
    },
    {
      "file": "archive-focus-path.webp",
      "title": {
        "zh-cn": "阶段0–1 · 下坡与湖",
        "en": "Stage 0–1 · path and lake"
      },
      "caption": {
        "zh-cn": "历史Unity隔离评审视角，非正式流程测试。",
        "en": "Historical Unity isolated review view, not a production flow test."
      },
      "width": 1440,
      "height": 810
    }
  ],
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-10-25T00:00:00+08:00",
    "developmentEnd": "2026-11-06T00:30:00+08:00",
    "archivedAt": "2026-12-03T15:50:00+08:00",
    "relatedIds": [
      "worldmap-v008-origins",
      "worldmap-v019-bluestudy-retrospective",
      "v019"
    ]
  }
}
];

// Title-theme research has no recoverable audio or runtime imagery. Keep it a textual archive.
psykeidosDevlogs.push({
  id: "gameplay-title-theme-20261127",
  date: "2026-11-27T21:50:00+08:00",
  archive: { type: "retrospective", developmentStart: "2026-11-27T09:51:00+08:00", developmentEnd: "2026-11-27T21:50:00+08:00", archivedAt: "2026-12-03T15:47:00+08:00", relatedIds: ["v072-adventure-design"] },
  designOnly: true,
  title: text("标题主题曲探索：情绪母题、从容前奏与听觉留白", "Title theme studies: emotional identity, patient introduction and sonic space"),
  summary: text("历史补录｜围绕打开游戏立即播放的主题曲，探索八条英文 Suno 提示词；从现代古典、实验电子逐步收敛至低密度、克制动态、延后旋律进入。末次候选尚未验收或接入 Unity。", "Retrospective archive | Eight English Suno prompts explored music that starts as the game opens, moving from contemporary classical and experimental electronics toward sparse arrangement, restrained dynamics and delayed melodic entrance. The last proposal remains unapproved and unintegrated."),
  technicalStatus: "pending",
  artStatus: "pending",
  changes: [
    text("背景｜从 48 小时 Emotion Mask 原型走向三域、营地与 HD-2D 世界，音乐需要形成独立的情感身份。提议参考 GRIS 的色彩与音乐共生、Ori 的贯穿母题与地域联系、Journey 的旅程与空间感。初步设想三情绪共享母题，而地域和玩家情绪保持独立；这些是讨论方向，不是冻结规范。暂不展开三域、白房子、关卡及最终章节曲目。", "Premise | As the 48-hour Emotion Mask prototype grew into a three-region HD-2D world with camps, music needed its own emotional identity. Proposed references: GRIS for colour and musical space, Ori for recurring motifs and regional identity, Journey for travel and spatial atmosphere. A common motif across three emotions was proposed while keeping regional identity distinct from player emotion. These are ideas, not frozen standards; regional, white-room, level and finale tracks were deferred."),
    text("参考｜用户指定 Suno 和英文提示词，认为 The Flashbulb 的 Precipice 感觉非常对。原对话关联现代古典、原声与实验电子，但无法直接试听，90 BPM、D 小调等第三方描述没有实测，不作为创作约束；不使用参考作品作采样或复刻素材。", "Reference | The user chose Suno and English prompts and pointed to The Flashbulb's Precipice. The conversation associated it with contemporary classical, acoustic and experimental electronic music without direct listening. Third-party descriptions such as 90 BPM and D minor were not measured and are not compositional constraints; the reference is not a sampling or replication source."),
    text("A · 三路初试｜A1 Before the Colors：柔钢琴、室内弦乐、模拟纹理和低调母题，约 90 BPM；A2：颗粒纹理、碎片旋律、微打击乐与复节奏；A3：世界初见、从无色到温暖的空间层次。建议 Instrumental 开、Weirdness 40%、Style Influence 80%，排除人声、史诗交响、EDM drop 与重鼓。用户认为生成感觉不对，明确需要打开游戏直接播放的主题曲，可能渐入、主旋律突出且不复杂。", "A · Three initial paths | A1 Before the Colors used soft piano, chamber strings, analogue textures and an understated motif at roughly 90 BPM; A2 explored granular textures, fragmented motifs, micro-percussion and polyrhythm; A3 emphasized the first world view and a colourless-to-warm soundscape. Suggested settings: Instrumental, Weirdness 40%, Style Influence 80%; exclude vocals, epic orchestration, EDM drops and heavy drums. The user found the results unsuitable and clarified the target: a title theme playing as the game opens, possibly fading in, with a clear melody and little complexity."),
    text("B · 标题曲修订（两条）｜一条要求数秒内出现主旋律，另一条偏纯粹新古典、柔和弦乐。建议 Weirdness 30%、Style Influence 85%；示意 0–5 秒渐入、5–25 秒母题、25–60 秒丰满、60 秒后延续。用户指出进入太快，撤回快速陈述母题的方案。开始播放与开始陈述主旋律是两个独立问题。", "B · Title revision (two prompts) | One requested a main melody within seconds; the other favoured purer neoclassical writing and soft strings. Suggested Weirdness 30%, Style Influence 85%. Conceptual stages: 0–5 seconds fade-in, 5–25 motif, 25–60 richer arrangement, continuation after 60. The user rejected the rushed entrance. Starting playback and introducing the melody are separate decisions."),
    text("C · 从容前奏｜持续音、简洁重复伴奏和逐步变化的和声先建立氛围，再让母题浮现。示意改为 0–15 秒氛围、15–30 秒和声、30–50 秒旋律、50–90 秒展开；不固定最终秒数，也不是实测曲线。解除钢琴必须主奏的限制。用户要求扣题，说明音乐结构还未解决作品身份。", "C · Patient introduction | Sustained tones, simple repeating accompaniment and evolving harmony establish atmosphere before the motif emerges. Illustrative stages: 0–15 seconds atmosphere, 15–30 harmony, 30–50 melody, 50–90 development. These are not measured or approved durations. Piano was no longer mandatory as lead. The user then asked for closer thematic relevance."),
    text("D · 扣住情绪与内在世界｜以无色世界逐渐苏醒为线索，平静、好奇、忧郁与内在张力共存，主题曲作为三色共同源头；不机械拼接三情绪。用户反馈生成的都太吵。电子音色、节奏、张力及配器层叠可能诱导密集输出；这是提示词诊断，不是音频实测。", "D · Emotion and the inner world | A colourless world slowly awakening into emotion became the thematic thread, balancing tranquility, wonder, melancholy and inner tension. The title theme could be a common source rather than a mechanical sequence of three emotions. The user reported that all generated music was too noisy. Electronic textures, rhythm, tension and layering may have encouraged dense results; this is a prompt-based diagnosis, not measured audio."),
    text("E · 低密度候选｜安静的器乐标题曲，极简现代古典、柔和室内乐、轻钢琴及持续弦乐；稀疏前奏保留音符之间的空间，从容引出简洁可记忆的主旋律。柔和动态、轻微和声变化、无戏剧性增量。建议 Weirdness 20%、Style Influence 85%、Instrumental 开；排除鼓、打击乐、电子节拍、重低音、节奏脉冲、密集配器、戏剧渐强、电影高潮、激烈弦乐、明亮合成器、过密琶音、史诗音乐、人声和合唱。未获得用户试听认可。", "E · Sparse candidate | Quiet instrumental video game title theme, minimalist contemporary classical, soft chamber music, delicate piano and gentle sustained strings. Begin with a sparse, unhurried instrumental introduction, allowing plenty of silence and breathing room between notes. Slowly introduce a simple, distinctive and memorable main melody. Soft dynamics throughout, subtle harmonic changes, minimal instrumentation, intimate and spacious. A quiet sense of wonder, emotional ambiguity and inner discovery. Gentle, restrained, ethereal and quietly moving. Maintain a consistently peaceful atmosphere without dramatic buildup or increasing intensity. Suggested Weirdness 20%, Style Influence 85%, Instrumental on. Exclude drums, percussion, electronic beats, heavy bass, rhythmic pulses, dense orchestration, dramatic crescendos, cinematic climax, aggressive strings, bright synths, arpeggio overload, epic music, vocals, choir. Not approved through listening."),
    text("工程基线｜既有 MusicManager 持有三情绪和结局 AudioClip，默认切换 1 秒、音量 0.7；单音源先半时长淡出、换曲播放、再半时长淡入；结局有独立状态保护及快速淡入。既有 Music Mixer 和音量设置与本次作曲探索分离。该机制不是同步多轨变奏；本次未改源码、资源、菜单。后续开场至营地的连续音乐须结合世界构建设计另行验证。", "Engineering baseline | The existing MusicManager holds three emotion clips and an ending clip, with a default one-second transition and 0.7 volume. One source fades out over half the duration, changes clip and fades in over the other half. Ending playback has separate state protection and a faster fade. The existing Music Mixer and volume controls are distinct from composition. This is not synchronized stems; the study changed no code, assets or menu. Opening-to-camp continuity requires separate validation against later world-entry design.")
  ],
  checks: [
    { title: text("反馈与时间核对", "Feedback and chronology"), detail: text("11 月 27 日 09:51 开始，21:50 有明确标题曲反馈；其后数轮按会话顺序记录，准确末轮时刻未知。时间线使用最后已知时间标记，五阶段八条提示词是整理编号而非实际曲目 ID。", "The conversation began at 09:51 on 27 November with timestamped title-theme feedback at 21:50. Later messages are archived in order; their exact times are unknown. The timeline uses the last known timestamp, and five stages and eight prompts are archival labels, not actual track IDs.") },
    { title: text("只读工程核对", "Read-only source review"), detail: text("核对既有 MusicManager、Audio Mixer 与历史设置文档，未找到本次探索对应的接入证据；没有执行本轮运行测试或响度测量。", "Reviewed existing MusicManager, Audio Mixer and historical settings documentation. No integration evidence for this study was identified; no runtime test or loudness measurement was performed.") }
  ],
  limitations: [
    text("没有可追溯生成音频、曲目 ID、种子、实际参数截图、响度数据、实机试听或授权证据；不制造截图，不使用地图图像充当音乐验收。参考曲未直接试听分析。", "No attributable generated audio, track IDs, seeds, actual parameter captures, loudness data, runtime listening or licensing evidence is available. No screenshots are fabricated and map imagery is not substituted for musical evidence. The reference was not directly analysed by listening."),
    text("A/B 已因用途和旋律进入速度被修订；C/D 为过渡构想，E 未验收。后续曲目选择、配器与音乐规范当前状态待核实；本档案不替代现行设计或解除冻结。", "A/B were revised after feedback on purpose and melodic entrance; C/D were intermediate concepts and E remains unapproved. Later track selection, instrumentation and current music standards are unverified. This archive neither replaces current design nor lifts freezes.")
  ],
  nextStep: text("未来保存真实生成参数、曲目及许可证明，试听参考与候选；分别验证开场播放、前奏、旋律辨识度、留白、动态与循环接缝。曲目获认可后再考虑 Unity 音量淡入、跨场景过渡与情绪变奏。", "Preserve actual generation settings, tracks and licensing evidence, and listen to reference and candidates. Evaluate immediate playback, introduction, melodic identity, space, dynamics and looping separately. Only after track approval consider Unity fades, cross-scene transitions and emotional variations."),
  comparison: [],
  gallery: []
});

// August 2026 level-background art research: concepts only, not runtime captures.
psykeidosDevlogs.push({
  id: "modeling-look-emotion-background-20260826",
  date: "2026-08-26T23:18:00+08:00",
  archive: { type: "retrospective", developmentStart: "2026-08-26T23:18:00+08:00", developmentEnd: "2026-08-26T23:18:00+08:00", archivedAt: "2026-12-03" },
  designOnly: true,
  title: text("三情绪关卡背景探索：废墟、繁盛与静谧空境", "Three emotional level backdrops: ruins, abundance and tranquil space"),
  summary: text("历史补录｜八月以红色废墟为前提，探索黄色梦境与蓝色镜水空境。记录空间语法、参考资料检索、庆典方向修订及生成图误作网图交付的教训；未形成验收资产。", "Retrospective | August research began with red ruins and explored yellow dreamscapes and blue mirror-water spaces. It records spatial vocabulary, reference research, a revision of the festival concept and the lesson of delivering generated concepts instead of web references. No art assets were approved."),
  technicalStatus: "pending",
  artStatus: "pending",
  changes: [
    text("起点｜用户明确红色背景为废墟，并询问黄、蓝设计。目标是用空间状态而非仅色相区分情绪。红态建议倾斜墙体、断柱、断桥、悬空碎片与尘埃，以断裂、斜线、爆裂和坠落组织轮廓及运动。红废墟是历史需求，其余为设计候选。", "Premise | The user established red ruins and asked how yellow and blue might look. The aim was to distinguish emotions through spatial states rather than hue alone. Red suggestions included tilted walls, broken columns and bridges, floating debris and dust, organized through fracture, diagonals, outward impacts and falling motion. Red ruins were the historical requirement; other details were proposals."),
    text("初轮黄态｜繁盛庆典或童话乐园：上升、膨胀、绽放，旗帜、风车、植物、星状装饰及漂浮元素构成生长趋势，与红色坠落相反。蓝态建议镜水庭院或静谧空境：水平线、稳定方形、倒影、细长建筑、悬停石块和缓慢漂移，避免将平静直接等同寒冷。普通草地和冰雪仅被助手视为较弱备选，非用户否决。", "Initial yellow and blue | An abundant festival or fairy-tale garden suggested rising, expanding and blossoming forms: flags, windmills, plants, star-shaped decorations and floating objects opposed red's falling motion. Blue suggested a mirror-water courtyard or tranquil void: horizons, stable squares, reflections, slender buildings, suspended stones and slow drift. Grasslands and ice were considered weaker alternatives by the assistant, not rejected by the user."),
    text("统一构想｜红圆形冲击、蓝方形稳定、黄五角星扩张是符号语言，不要求建筑采用相同轮廓。同一钟楼在蓝态完整且倒映于水、黄态被花和光包围并向上延伸、红态断裂倾斜；保持地标识别同时改变环境密度、结构和运动。这只是概念，没有完成素材配准、碰撞或场景实现。", "Unifying proposal | Red circular impact, blue square stability and yellow star-shaped expansion are symbols rather than obligatory architectural silhouettes. One clock tower could remain intact with a reflection in blue, extend upward amid flowers and light in yellow, and fracture in red. This preserves landmark recognition while changing density, structure and motion. No asset registration, collision or scene implementation was undertaken."),
    text("第二轮｜用户要求网上黄色参考，并进一步允许梦幻感。助手从嘉年华主动调整为金色森林、光之庭园及金色异境，以米白天光、金色树冠、花瓣、漂浮物和空气透视表现轻盈与繁盛，减少儿童化庆典装饰。用户未选定其中任何方案；初轮五图没有可追溯的逐图出处。", "Second round | The user requested online yellow references and welcomed a dreamlike mood. The assistant revised the carnival idea toward golden forests, luminous gardens and surreal golden worlds: cream daylight, golden canopies, petals, floating elements and atmospheric perspective, with fewer childish festival motifs. The user did not choose a final proposal. The first five images lack traceable individual attribution."),
    text("检索索引｜ArtStation 作品入口包括 Golden Forest (lE19Be)、Yellow Forest (aoDb8z)、Golden Forest in UE5 (r9YPd5)、Golden garden (Je2KgD)、Golden Garden (YaXl1K)、Fantasy garden house (1NaxB3)、Yellow Ruins (A9kWEV)、Dreaming In Golden Pink (w6ZzmL) 等。其余索引见内部档案。以作品 ID 可查找来源；部分页面仅返回摘要或登录界面，未逐图核验，不在此转载。Oasis of Gold (zxRLmZ) 来源自述为 AI 环境作品。", "Reference index | ArtStation entries included Golden Forest (lE19Be), Yellow Forest (aoDb8z), Golden Forest in UE5 (r9YPd5), Golden garden (Je2KgD), Golden Garden (YaXl1K), Fantasy garden house (1NaxB3), Yellow Ruins (A9kWEV) and Dreaming In Golden Pink (w6ZzmL). Further entries are preserved internally. Artwork IDs identify the sources; some pages returned only snippets or sign-in screens, so images were not individually verified or republished. Oasis of Gold (zxRLmZ) identifies itself as AI environment work."),
    text("交付纠偏｜用户要求把参考图直接显示在对话区，助手却生成四幅4:3概念图：金色森林路径、鎏金花园、金色浮岛云海、被植被覆盖的神殿遗迹。用户追问是否自行生成，助手确认并承认将生成图代替网络原图的理解偏差。没有后续补搜或美术认可。这四幅仅为历史生成输出，非实机、正式资产或网络原作。", "Delivery correction | When asked to display the web references inline, the assistant instead generated four 4:3 concepts: golden forest path, ornamental garden, floating islands in a golden cloud sea, and a vegetation-covered temple ruin. The user asked whether these were generated; the assistant confirmed the misunderstanding. No subsequent reference delivery or art approval is recorded. These were generated historical outputs, not runtime captures, production assets or original web artworks."),
    text("后续工程核对｜既有官方与工坊三态预制体、BackgroundSwitcher、InfiniteParallaxBackground、CommunityEmotionBackgroundSetRuntime 与 OfficialEmotionBackgroundRuntimeAdapter 承担运行背景及视差；根按0/1/2映射平静/快乐/愤怒。后续文档记录底边 Y=0 校准、独立遮罩令牌、快速波纹代理和乱序释放恢复。十二月情绪波冻结基线确定怒圆、平方、乐五角星；这些是独立后续工程，不是八月概念探索的实现结果。", "Later source audit | Existing official and Workshop backdrop prefabs, BackgroundSwitcher, InfiniteParallaxBackground, CommunityEmotionBackgroundSetRuntime and OfficialEmotionBackgroundRuntimeAdapter provide runtime backdrops and parallax; roots map 0/1/2 to calm/joy/anger. Later records describe Y=0 lower-edge alignment, independent mask tokens, rapid-wave proxies and out-of-order release restoration. December's frozen emotion-wave baseline specifies anger circle, calm square and joy star. These are independent later engineering results, not implementations attributable to this August concept study.")
  ],
  checks: [
    { title: text("时间及历史证据", "Chronology and historical evidence"), detail: text("8月26日23:18是可见首轮时间锚点，后续按消息顺序保存、末轮精确日期未知。四幅概念图曾出现在原会话，未恢复到本地文件；无对应真实运行截图或测试。", "26 August 23:18 is the visible opening timestamp; subsequent stages are preserved in message order and the exact last date is unknown. Four generated concepts appeared in the original conversation but were not recovered locally. No attributable runtime captures or tests exist.") },
    { title: text("只读源码及历史核对", "Read-only source and history review"), detail: text("核对三态背景预制体、滚动脚本、后续历史提交与冻结文档；未发现可将四幅候选与实际游戏资源或本次实现提交关联的证据。补录未改游戏逻辑、资产或参数。", "Reviewed three-state backdrop prefabs, scrolling code, later history and freeze documents. No evidence connects the four candidates to production assets or an implementation commit for this conversation. No gameplay logic, assets or parameters were changed.") }
  ],
  limitations: [
    text("本篇属于关卡场景美术概念，归入既有场景美术专项以保持统一分类；并非3D世界地图模型或情绪切换动效技术版本。末轮日期不确定；黄色、蓝色及红色废墟的当前美术有效性待核实。", "This is level scene-art concept research, placed under the existing scene-look specialty for consistent classification; it is neither a 3D world-map model nor a technical emotion-transition iteration. The exact final date is unknown, and the current validity of yellow, blue and red-ruin art remains unverified."),
    text("历史网络图片无完整转载许可或逐图来源；生成图未获得美术验收且原文件未恢复。保留文字及来源线索，不以其他图片冒充本轮证据，也不使用旧方案覆盖冻结规范。", "Historical web images lack complete reuse permissions and individual attribution; generated concepts were never approved and their files were not recovered. Text and source leads are retained without substituting unrelated imagery or overriding frozen standards.")
  ],
  nextStep: text("获得授权后，先确认真实参考来源及黄、蓝主题，再以现有2D关卡验证远中近层、平铺接缝、视差、亮度对比、底边及快速切换。官方和工坊均需实际截图与运行回归；未验收前保持候选状态。", "If development resumes with authorization, verify reference origins and settle the yellow and blue themes before testing depth layers, tiling seams, parallax, luminance contrast, lower edges and rapid switching in existing 2D levels. Both official and Workshop paths require genuine captures and runtime regressions before approval."),
  comparison: [],
  gallery: []
});

// Historical design discussion, distinct from the implemented/reverted October online-hub trial.
psykeidosDevlogs.push({
  id: "ui-general-paper-glass-language-20261025",
  date: "2026-10-25T12:52:00+08:00",
  archive: {
    type: "retrospective",
    developmentStart: "2026-10-25",
    developmentEnd: "2026-10-25",
    archivedAt: "2026-12-03T18:03:00+08:00",
    relatedIds: ["v041", "paper-ui-20261203"]
  },
  designOnly: true,
  title: text("纸片与玻璃：一次跨页面视觉统一方案的否决与修正", "Paper and glass: rejecting a universal UI makeover"),
  summary: text("历史补录｜通过设置、暂停及在线大厅三张原图，分析手绘纸片与规整玻璃的冲突；一张将大厅全面纸张化的概念拼板遭用户否决，讨论最终转为保留材料分工、共享交互角色与状态规范。", "Retrospective archive | Three reference screenshots exposed the tension between handmade paper and precise glass. A paper-heavy lobby concept was rejected; the discussion shifted toward contextual material roles and shared interaction semantics."),
  technicalStatus: "pending",
  artStatus: "revision-needed",
  changes: [
    text("起点｜用户发现几套界面单独完成度尚可，放在一起却割裂，并精确指出一个是略微不规则的手绘纸张，一个是高度规整的玻璃。首轮讨论将统一形状、颜色、文字层级、动效和材质作为共同方向，却尚未分析原始画面的视觉价值。", "Starting point | The developer saw a disconnect between individually polished screens, pinpointing irregular handmade paper against rigorously shaped glass. Early proposals sought common shape, palette, typography, motion and material rules without yet accounting for what the original compositions gained from contrast."),
    text("三张原图｜设置页面为米白主纸、纸签与浅灰功能分组，背景是鲜明的蓝黄红像素关卡；暂停画面为灰阶场景、红黄蓝挥洒笔刷和斜向纸条菜单；在线大厅则在暗色三域风景上叠放克制的玻璃栏、顶部筛选和左右房间／详情面板。前两者以实体纸和情绪标记组织空间，后者靠透射保留场景景深。", "Three originals | Settings used a warm-white cut sheet, paper labels and grey functional groups against a tri-colour pixel level. Pause used a desaturated world, expressive blue-yellow-red paint and slanted paper-strip commands. Online browsing placed restrained glass columns, filters, room list and detail view over a dark three-region panorama. Paper foregrounds physical layers; transmission keeps landscape depth visible."),
    text("首次提案｜将“背景是画，容器是纸，色彩是情绪，动效是笔触”作为母语；保持严格的布局与点击矩形，而让大厅玻璃外观成为微微不齐的半透明描图纸，增加纸签、手绘状态标记和色彩反馈。该方案讨论了主菜单、设置、暂停与高密度多人功能的不同使用条件，但只停留在设计提议。", "Initial proposal | A framework of painted backgrounds, paper containers, emotional colour and brush-like motion retained aligned hitboxes while imagining translucent tracing-paper lobby panels, irregular edges, labels and marked states. It acknowledged the distinct needs of main menus, settings, pause and dense multiplayer tools, but remained a proposal."),
    text("生成拼板与实际反馈｜助手制作了原大厅／纸质大厅左右对照、主菜单／设置／暂停示意和组件样板。它是生成概念，不是 Unity 截图或可执行稿。米白大面板、胶带、厚纸边和密集笔刷遮挡背景、增加视觉重量。用户明确评价“原来的单看好看很多啊”，构成对这张示意图及整体纸化倾向的否决。", "Generated board and feedback | An AI-generated sheet contrasted original and paperized lobby designs alongside menu, settings, pause and control studies. It was concept artwork, not Unity evidence. Large cream plates, tape, thick edges and dense brush marks obscured the landscape and made the lobby heavy. The developer's direct verdict was that the originals looked much better individually, rejecting this board and the wholesale paper replacement."),
    text("反思与收敛｜原版在线大厅的透射、深色层次和三域风景本身就是审美优势。最终讨论转向两种材质按场景共存：纸片服务主菜单、暂停、设置与叙事；玻璃服务在线／本地／创作和编辑器。共享字体职责、动作主次、hover／focus／selected 语义、情绪色及动效节奏；只能考虑极轻量纸绘提示，而不把所有面板变成白纸。所谓保留“约90%”只是意向描述，不是完成比例。", "Reassessment | The existing lobby's transmitted artwork, dark hierarchy and three-region ambience were strengths worth preserving. The revised direction allowed paper in menus, pause, settings and narrative, and glass in online/local/creator browsers and the editor. Common rules would concern typography roles, actions, hover/focus/selection, emotion colours and motion rhythm, with at most restrained hand-painted accents. Retaining “about 90%” was a qualitative proposal, not an implementation metric."),
    text("关联实际工程｜10月25日在线大厅纸签试版另有代码、真实截图、5/5针对性测试和撤回时4/4回归，最终恢复原透明面板；它不是本次生成概念图的落地。11月29日的 v041 记录了另一轮 UI 跨页面真实实践；11月30日 v062 冻结玻璃基础，12月2日暂停完全冻结。这些后续权威约束高于本次历史想法。", "Related engineering | A separate October 25 lobby paper-accent trial had actual code, captures, 5/5 targeted checks and a 4/4 rollback check, ultimately restoring glass; that work was not an implementation of this generated concept. The November 29 v041 documents later cross-screen work, v062 froze glass on November 30, and pause was fully frozen on December 2. Later authority overrides this historical exploration.")
  ],
  checks: [
    { title: text("资料交叉核对", "Source cross-check"), detail: text("对照工程 Docs/Online_Hub_Paper_Accent_Trial_2026-10-25.md、UI_Visual_Interaction_Contract_2026-09-19.md 和 Glass_UI_Freeze_v062_2026-11-30.md；确认本次对话没有源码、Shader 参数或运行测试。", "Checked the October online paper-accent rollback, UI visual/interaction contract, and v062 glass freeze. This conversation contains no runtime code changes, shader parameters or tests.") },
    { title: text("素材证据状态", "Visual evidence status"), detail: text("三张用户上传原图及生成拼板可在原始对话中追溯；尚未确认它们与工程或公开网站资源的一一对应文件，故本篇不把其他版本的 Unity 截图当作本次对照，也不发布生成概念作为实机效果。", "Three user-supplied images and the generated concept remain traceable in the original chat. No one-to-one correspondence with exported project/web files has been verified, so unrelated Unity captures are not presented as these references and the generated concept is not passed off as runtime art.") }
  ],
  limitations: [
    text("具体逐条消息时间戳缺失；2026-10-25 仅为可见会话时间上下文的近似日期，不能据此精确拆分版本。原附件的可发布文件位置待核实。", "Per-message timestamps are unavailable. October 25 is an approximate date grounded in the conversation-time context, not a verified version-by-version timeline. Publishable paths for the original attachments remain unverified."),
    text("从“整套纸化”转为“材料分工”是讨论修正，不是已部署新组件；用户未验收任何新的折中设计。已撤回的在线纸签试版与本次概念拼板必须分别标示。", "The move from paper-everywhere to contextual materials was a discussion outcome, not a new deployed component. No revised hybrid design was formally accepted. The reverted coded trial and this concept board are distinct artifacts.")
  ],
  nextStep: text("未来如有明确授权，可在保留原大厅背景及布局下，以真实 Unity 同场景截屏测试小范围的纸绘状态提示，并分别检验指针、手柄焦点与选中、明暗背景的可读性；不解除冻结或自动执行改版。", "Only with renewed authorization, compare restrained drawn-state accents on the existing lobby using real Unity same-scene captures, testing pointer, controller focus, selection and contrasting backdrops; do not unfreeze or auto-implement a redesign."),
  comparison: [],
  gallery: []
});

export const devlogAsset = (file: string): string => `/content-assets/projects/psykeidos/${file}`;
export const psykeidosProjectUrl = (lang: SiteLanguage = "zh-cn"): string => `${lang === "en" ? "/en" : ""}/projects/psykeidos/`;
export const psykeidosDevlogUrl = (lang: SiteLanguage = "zh-cn", id = ""): string => `${psykeidosProjectUrl(lang)}devlog/${id ? `${id}/` : ""}`;
export const orderedPsykeidosDevlogs = (): PsykeidosDevlog[] => [...psykeidosDevlogs].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
export const devlogDate = (date: string, lang: SiteLanguage = "zh-cn"): string => new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "zh-CN", { timeZone: "Asia/Shanghai", year: "numeric", month: "long", day: "numeric" }).format(new Date(date));
export const isRegressionArchive = (entry: PsykeidosDevlog): boolean => entry.archive?.type === "retrospective" && /-regression-\d{8}$/.test(entry.id);
export const devlogArtStatus = (entry: PsykeidosDevlog, lang: SiteLanguage): string => isRegressionArchive(entry) ? text("历史回归 · 非美术验收", "Historical regression · not art acceptance")[lang] : entry.designOnly || entry.chapter === "adventure-design" ? text("设计方向 · 待验证", "Design direction · pending validation")[lang] : ({
  pending: text("美术待验收", "Art review pending"),
  accepted: text("美术验收通过", "Art review accepted"),
  "revision-needed": text("需要继续修改", "Revision requested")
}[entry.artStatus][lang]);

// A projection, not a second publication: preserve the original timestamp,
// summary, language and canonical devlog URL in the site's update stream.
export function getPsykeidosDevlogTimelineEntries(lang: SiteLanguage = "zh-cn"): SiteEntry[] {
  return orderedPsykeidosDevlogs().map((entry) => {
    const slug = `psykeidos-${entry.id}`;
    const image = (entry.gallery[0] || entry.comparison[0])?.file || "";
    const date = new Date(entry.date);
    return {
      id: slug, collection: "updates", section: "updates", lang,
      slug, ref: `updates/${slug}`, url: psykeidosDevlogUrl(lang, entry.id),
      isSectionIndex: false, body: "", html: "", toc: [], readingMinutes: 0,
      asset: devlogAsset,
      formattedDate: new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "zh-CN", {
        timeZone: "Asia/Shanghai", year: "numeric", month: "short", day: "numeric",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).format(date),
      data: {
        title: `Psykeidos ${entry.id} · ${entry.archive ? (lang === "en" ? "Retrospective · " : "历史补录 · ") : ""}${entry.title[lang]}`,
        date, description: entry.summary[lang], image, kind: "project",
        status: "in-progress", developmentLog: true,
        categories: [], tags: ["Psykeidos"], roleTags: [], statusTags: [], columnIds: [],
        relatedPages: ["projects/psykeidos"]
      }
    };
  });
}

export function getPsykeidosDevlogSearchEntries(lang: SiteLanguage = "zh-cn") {
  return orderedPsykeidosDevlogs().map((entry) => {
    const title = `Psykeidos ${entry.id} · ${entry.archive ? (lang === "en" ? "Retrospective · " : "历史补录 · ") : ""}${entry.title[lang]}`;
    const tags = isRegressionArchive(entry) ? ["Psykeidos", "Unity", lang === "en" ? "Regression testing" : "全量回归", lang === "en" ? "Contract audit" : "标准审计"] : entry.id.startsWith("3c-jump-") ? ["Psykeidos", "Unity", "3C", lang === "en" ? "Jump tuning" : "跳跃调校"] : entry.chapter === "map-recovery" ? ["Psykeidos", "Unity", lang === "en" ? "Map UI" : "地图 UI", lang === "en" ? "Engineering recovery" : "工程回收"] : entry.chapter === "paper-ui" ? ["Psykeidos", "Unity", "UI", lang === "en" ? "Paper UI" : "纸片 UI"] : entry.chapter === "victory-resonance" ? ["Psykeidos", "Unity", "VFX", lang === "en" ? "Victory resonance" : "通关共振"] : entry.chapter === "dash-motion" ? ["Psykeidos", "Unity", "3C", "VFX", lang === "en" ? "Dash motion" : "冲刺动效"] : entry.chapter === "adventure-design" ? ["Psykeidos", lang === "en" ? "Game design" : "游戏设计", lang === "en" ? "Exploration and challenges" : "探索与挑战"] : entry.chapter === "emotion-wave" ? ["Psykeidos", "Unity", "VFX", lang === "en" ? "Emotion transition" : "情绪切换", lang === "en" ? "Development log" : "开发日志"] : entry.id.startsWith("ui-") ? ["Psykeidos", "Unity", "UI", lang === "en" ? "UI design" : "UI 设计"] : entry.id.startsWith("gameplay-") ? ["Psykeidos", lang === "en" ? "Game design" : "游戏设计", lang === "en" ? "Project flow" : "项目流程"] : ["Psykeidos", "Blender", lang === "en" ? "Development log" : "开发日志", lang === "en" ? "World map" : "世界地图"];
    return {
      title,
      description: entry.summary[lang],
      url: psykeidosDevlogUrl(lang, entry.id),
      section: "projects",
      tags,
      date: entry.date,
      search: [title, entry.summary[lang], ...tags, ...entry.changes.map((item) => item[lang]), ...entry.limitations.map((item) => item[lang])].join(" ").toLowerCase()
    };
  });
}

// Historical full regression archive — gameplay-regression-20261203
psykeidosDevlogs.push({
  "id": "gameplay-regression-20261203",
  "date": "2026-12-03T11:21:27+08:00",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-12-03T10:00:00+08:00",
    "developmentEnd": "2026-12-03T11:21:27+08:00",
    "archivedAt": "2026-12-03T17:51:00+08:00",
    "relatedIds": [
      "modeling-overview-regression-20261203",
      "hd-2d-world-focus-regression-20261203",
      "emotion-vfx-transition-regression-20261203",
      "emotion-vfx-victory-regression-20261203",
      "3c-dash-regression-20261203",
      "camera-general-regression-20261203",
      "ui-general-regression-20261203",
      "dialogue-regression-20261203",
      "v072-adventure-design"
    ]
  },
  "title": {
    "zh-cn": "全量回归：从测试通过率到可追溯的现行标准",
    "en": "Full regression: from pass counts to traceable current contracts"
  },
  "summary": {
    "zh-cn": "12 月 3 日跨系统全量测试及标准审计。原始 1,227 项、39 项失败、1 项显式跳过；区分旧断言、真实缺陷、环境问题及覆盖缺口，保留纯手柄验证边界。",
    "en": "A cross-system regression and contract audit on 3 December: 1,227 discovered cases, 39 failures and one explicit skip. Separates stale assertions, defects, harness issues and coverage gaps while preserving the limits of gamepad verification."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "起因｜用户要求全量测试，包括纯手柄输入。开发工作树有并行改动；以当时实际 Unity 2022.3.62f3c1 工作树为基线，无过滤先跑 EditMode，再跑 PlayMode。只读核对冻结索引与最新设计，未重建场景、未修改代码或断言。",
      "en": "Premise | The developer requested full regression including controller-only input. The active Unity 2022.3.62f3c1 working tree contained concurrent changes. Run all EditMode then PlayMode tests without filters; read current freeze and design contracts without rebuilding scenes or changing code or assertions."
    },
    {
      "zh-cn": "原始结果｜EditMode 846 项全部完成，2 项失败（77 秒，进度接口没有保留完整通过/跳过明细）；PlayMode 381 项：343 通过、37 失败、1 显式跳过（1051.87 秒）。失败共 39，不能把 37 项当作 37 个产品缺陷。跳过项是会重新生成官方预览资产的 CaptureOfficialScenes。",
      "en": "Raw results | EditMode completed all 846 discovered cases with two reported failures in 77 seconds; the full pass/skip breakdown was not retained. PlayMode: 381 cases, 343 passed, 37 failed, one explicit skip (1051.87 seconds). The 39 failures do not imply 39 product defects. The explicit capture test regenerates official preview assets."
    },
    {
      "zh-cn": "过程｜摄像机双画幅连续轨迹用例长期占用一个进度位，曾被误判疑似卡住；日志仍逐路线输出，最终通过。PlayMode 中前段玩法、摄像机与输入总体稳定，后段集中出现对话输入上下文、世界地图与旧几何断言。失败任务接口只列有限明细，经只读反射读取完整 TestRunResult，保存原始 381 项 JSON。",
      "en": "Process | A dual-aspect camera trajectory case occupied one progress slot long enough to trigger a suspected-stall flag; the trace log continued and the case passed. Early gameplay, camera and input cases were largely stable. Later failures clustered in dialogue context, world navigation and legacy geometry. The failed-job API capped details, so read-only reflection recovered the full TestRunResult and the original 381-case JSON."
    },
    {
      "zh-cn": "明确反馈｜用户确认最新结算时长 3.775 秒正确，要求先完整跑完，再核对最近几期修改；通过项也可能仍检验旧标准。保留 2.86 秒断言的原始失败，不通过降低阈值伪造绿色门禁。采用五类审计：过期标准、真实回归候选、环境/夹具问题、覆盖不足、尚未定稿的设计。",
      "en": "Developer feedback | The new 3.775-second victory duration is correct. Finish the unmodified suite first, then compare recent changes, including passing cases that still assert old contracts. Preserve the original 2.86-second failure rather than lowering thresholds to manufacture a green gate. Five categories distinguish obsolete expectations, regression candidates, harness/environment problems, coverage gaps and unfinalized design."
    },
    {
      "zh-cn": "系统数据｜2D 摄像机 50/50、角色物理 38/38、地图 17/17、基础手柄 3/3、输入流程 15/15、战术输入 7/7、本地多人 9/9、关卡持久化 16/16、创作与社区叙事 14/14。基础对话 5/17，世界地图 33/57，菜单设置 106/107（唯一失败是波纹截图）。其他分组见各专项与原始记录。",
      "en": "System results | 2D camera 50/50, player physics 38/38, gameplay map 17/17, basic gamepad 3/3, input flow 15/15, tactical input 7/7, local multiplayer 9/9, persistence 16/16, creator and community narrative 14/14. Dialogue foundation 5/17, world map 33/57, menus/settings 106/107 (wave screenshot failure). Companion records distinguish the other groups."
    },
    {
      "zh-cn": "隔离复测｜四项重跑：世界镜头跟随通过；V066 节点可见性失败（投影坐标 -0.1634）；手柄、键盘对话选择均出现 InputActionReference 初始化异常。4 项独立复测不并入原始 1227 项分母；没有据此修复运行逻辑。",
      "en": "Isolation | Four targeted cases were rerun: world-camera follow passed; V066 node visibility failed at normalized projection -0.1634; both controller and keyboard dialogue choice cases encountered an InputActionReference initialization exception. The four reruns are separate from the 1,227-case denominator. No production fix was made."
    },
    {
      "zh-cn": "工程意义｜原 10 月 23 日基线有 814 项，当前规模增至 1227；数量变化反映系统扩张，不等同质量提升。未来应按实际业务、现行实现、冻结标准、正常输入路径和视觉证据共同判定。即使单个套件通过，也不代表 Steam、真实双端、所有语言或所有设备验收。",
      "en": "Engineering significance | The October 23 baseline had 814 discovered cases; this run had 1,227. Growth reflects expansion, not proof of quality. Future gates should combine current behaviour, implementation, freeze rules, genuine input routes and visual evidence. Passing a suite does not establish Steam, real peer-to-peer, all-locale or all-device readiness."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "原始结果与复测",
        "en": "Original run and isolation"
      },
      "detail": {
        "zh-cn": "两套无过滤运行结束；原始失败及复测保留。未重跑为补录日期新成果。",
        "en": "Both unfiltered runs finished; original failures and targeted reruns are retained. This archive is not a new test run."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "纯手柄端到端并未完成。虚拟 Gamepad 事件与直接设置焦点/调用组件混合存在；Windows 识别到 Xbox 控制器不等于人工实体操作或最终包测试。",
      "en": "Controller-only end-to-end validation remained unfinished. Virtual Gamepad events coexist with direct focus selection and component calls; Windows device recognition is not a physical-device or shipping-build test."
    },
    {
      "zh-cn": "历史工作树含未提交改动，无法仅靠提交哈希重建当时所有字节。会话约 10:00 起，实际执行 10:59:53 至 11:21:27（UTC+8）；随后只读审计准确结束时刻未记录。完整原始 EditMode 明细未恢复，PlayMode 有原始 JSON。补录 17:51，不改变当时的失败结论。",
      "en": "The historical working tree contained uncommitted work, so a commit alone cannot recreate every byte. Conversation began around 10:00; recorded test jobs ran 10:59:53–11:21:27 (UTC+8). Exact end of the subsequent read-only audit is unknown. Full EditMode detail was unavailable; the PlayMode JSON survives. Archived at 17:51, without changing the original failing verdict."
    }
  ],
  "nextStep": {
    "zh-cn": "先审定过期标准，再隔离重测真实问题；建立标题→存档→世界→关卡→菜单→返回的无键鼠端到端测试及真实设备验收。发布门禁保持未通过。",
    "en": "Review stale contracts first, isolate real problems, then add controller-only title→save→world→level→menus→return testing and real-device validation. The release gate remains failed."
  },
  "comparison": [],
  "gallery": []
});

// Historical full regression archive — modeling-overview-regression-20261203
psykeidosDevlogs.push({
  "id": "modeling-overview-regression-20261203",
  "date": "2026-12-03T11:21:27+08:00",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-12-03T10:00:00+08:00",
    "developmentEnd": "2026-12-03T11:21:27+08:00",
    "archivedAt": "2026-12-03T17:51:00+08:00",
    "relatedIds": [
      "gameplay-regression-20261203",
      "worldmap-v066-unity"
    ]
  },
  "title": {
    "zh-cn": "V066 地貌回归：从旧程序地形断言迁移到真实承托面",
    "en": "V066 terrain regression: from procedural assertions to authored support surfaces"
  },
  "summary": {
    "zh-cn": "正式 V066 地图更换后，旧地貌对象、统一海平面和固定深度尺度仍出现在回归中；本轮辨认过期判据及一个误通过的历史测试。",
    "en": "After the V066 integration, regression still asserted legacy object paths, a common sea level and fixed depth scales. This review identifies obsolete criteria and a passing legacy case that does not validate the authored terrain."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "背景｜11 月 30 日采用 v066 染色原版：102 个可见网格、六组承托面、18 个节点；保留营地与已有流程，适配实际 MeshCollider 和章节节点配置。此前程序地貌被替换，旧几何标准不能自动继承。",
      "en": "Context | The Nov 30 integration adopted the colored V066 source: 102 visible meshes, six support-surface groups and 18 nodes. Camp and flow were retained while actual MeshColliders and chapter node data were aligned. The replaced procedural terrain cannot remain the default geometric contract."
    },
    {
      "zh-cn": "对象依赖｜旧 ThreeDimensionalEmotionRegions / ContinuousMainland、CalmCoast/LanternRoof、JoyHighlands/MillRoof、CloudPalaceRoof、WorldCampWindmill 已不适合直接查找。现有 AuthoredEmotionRegions_V066、WorldVistaLayout 和 Surface_ 承托面才是新地图验证入口。旧风车转动与地标可读性意图保留，具体旧层级断言需要改写。",
      "en": "Object dependencies | ThreeDimensionalEmotionRegions / ContinuousMainland, old roof paths and WorldCampWindmill are no longer valid direct lookup targets. AuthoredEmotionRegions_V066, WorldVistaLayout and Surface_ support meshes are the new test basis. Landmark readability and windmill-motion intent may survive; old hierarchy assumptions require rewriting."
    },
    {
      "zh-cn": "量化冲突｜浮空节点离承托面原预期 0.5±0.05m，实测 1.5m；安装器与现行专项文档给出 1.5±0.15m。旧海平面阈值 -48.5，节点实际 -134.07；蓝红深度差原限 50、实际 664.996。这些旧绝对坐标与统一水面不再适用。",
      "en": "Measured conflicts | A floating node was expected 0.5±0.05m above its surface but measured 1.5m; the installer and V066 record specify 1.5±0.15m. Old sea-level threshold -48.5 met an actual -134.07; old blue/red depth separation <50 met 664.996. Those absolute coordinates and common water plane are not current contracts."
    },
    {
      "zh-cn": "假绿色｜CampPromontoryOverlooksOpenWaterAndRoutesStayOnDryLand 通过，却仍用旧 VistaLocalHeight/VistaHeight、旧统一海平面及固定每域六节点测试路线。它不能证明正式 V066 网格连接正确。应动态读取区域节点数量、surface ID、RouteGroup、实际射线与节点投影；保留营地断崖等仍有效意图。",
      "en": "False green | CampPromontoryOverlooksOpenWaterAndRoutesStayOnDryLand passed while still using legacy height functions, common sea level and six nodes per region. It does not prove authored mesh connectivity. Validate dynamic node counts, surface IDs, RouteGroup, real raycasts and projections, preserving meaningful cliff/camp checks."
    },
    {
      "zh-cn": "取舍｜不为通过旧测试重建原大陆、补造旧雾气物体或强行改回 0.5m。旧几何视觉设计记录留档，后续未确认地貌方案不能覆盖现行 V066。地图模型的验证与 HD-2D 节点可见性和交互失败分开。",
      "en": "Decision | Do not rebuild old mainland, recreate fog objects or restore 0.5m merely to pass outdated tests. Preserve old visual research; unapproved terrain studies cannot override V066. Geometry verification is separate from HD-2D node visibility and interaction failures."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "证据",
        "en": "Evidence"
      },
      "detail": {
        "zh-cn": "原始世界地图组 33/57；具体旧路径空引用、数值失败和通过的旧测试均从源码与原始结果核对。无新的模型修改。",
        "en": "World map suite 33/57. Old-path null references, numeric failures and the passing legacy case were checked against source and original results. No new model edits."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "该记录只审计旧标准，不确认所有 V066 节点或地标当前可见。旧 LakeMist 数量断言也需以真实场景美术职责替代，而不是把光照测试整体删除。",
      "en": "This audit does not confirm all V066 nodes or landmarks are visible. Replace the obsolete LakeMist count with actual scene-art intent without discarding lighting validation."
    }
  ],
  "nextStep": {
    "zh-cn": "将旧几何测试拆为新版承托面、相对构图、路径连续与真实网格检查，保留旧模型专属测试为历史或独立候选。",
    "en": "Split legacy geometry checks into authored support, relative composition, route continuity and mesh checks; keep obsolete model tests as historical or isolated candidates."
  },
  "comparison": [],
  "gallery": []
});

// Historical full regression archive — hd-2d-world-focus-regression-20261203
psykeidosDevlogs.push({
  "id": "hd-2d-world-focus-regression-20261203",
  "date": "2026-12-03T11:21:27+08:00",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-12-03T10:00:00+08:00",
    "developmentEnd": "2026-12-03T11:21:27+08:00",
    "archivedAt": "2026-12-03T17:51:00+08:00",
    "relatedIds": [
      "gameplay-regression-20261203",
      "worldmap-v066-focus07",
      "worldmap-v066-unity",
      "modeling-overview-regression-20261203"
    ]
  },
  "title": {
    "zh-cn": "HD-2D 眺望与分域聚焦：节点越界和输入隔离复测",
    "en": "HD-2D outlook and regional focus: off-screen nodes and input isolation"
  },
  "summary": {
    "zh-cn": "全量世界地图组 33/57。复测证实一次镜头跟随失败可恢复，但 V066 节点投影仍出现越界；保留真实运行截图而非宣称镜头修复。",
    "en": "The world-map suite passed 33 of 57. Isolation recovered one camera-follow failure, but V066 node projection remained out of bounds. Genuine runtime captures preserve the state before any repair."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "原始失败｜多项 TryEnterLocation(\"lookout\") 返回 false，涉及眺望、分域漂移、预览、取消飞行与设备切换；NPC 对话入口也有相似失败。CanRoam 要求未加载、未暂停、有活动世界、CharacterMenu 输入上下文及镜头稳定，故需区分状态污染、站位和实际交互回归。",
      "en": "Raw failures | Several TryEnterLocation(\"lookout\") calls returned false, affecting outlook, drift, preview, flight cancel and device switching; NPC entry showed a similar symptom. CanRoam requires no loading or pause, active world, CharacterMenu context and settled camera. Separate state leakage, positioning and actual interaction regressions."
    },
    {
      "zh-cn": "复测｜CameraFollowsAndInspectionFreezesMovementUntilCancelled 最初相机 X=-6 未越过 -5，隔离运行通过。原失败不能单独证明镜头逻辑退化。V066 支持所有节点的测试再次失败，实际归一化视口坐标 -0.163402617、要求 0.02–0.98；失败发生在新版布局实际节点与相机投影检查。",
      "en": "Isolation | CameraFollowsAndInspectionFreezesMovementUntilCancelled initially measured X=-6 rather than >-5; it passed in isolation. The original alone does not establish a camera regression. The V066 node navigation case failed again: normalized viewport coordinate -0.163402617 outside the required 0.02–0.98 range, at actual layout-node camera projection."
    },
    {
      "zh-cn": "工程边界｜WorldMapController 负责营地、交互及状态；WorldVistaLayout 持有 V066 节点、RegionOffset、聚焦机位；WorldExpeditionPanel 负责节点浏览与卡片；不要将大地图专属镜头纳入 2D 摄像机系统。选中节点前后相机旋转精确 Quaternion 比较差约 0.00001，应审查浮点容差与视觉稳定性，而不是接受任意镜头移动。",
      "en": "Engineering boundary | WorldMapController owns camp interaction and state; WorldVistaLayout holds nodes, RegionOffset and framing; WorldExpeditionPanel owns node browsing and cards. This belongs to HD-2D, not the side-view camera system. A camera-rotation equality check differed by roughly 0.00001; review numeric tolerance while retaining the actual no-motion requirement."
    },
    {
      "zh-cn": "真实证据｜隔离复测的总览、区域 0 与区域 1 截图在 11:21:13–11:21:19 留档；测试中断后无该轮红域完成截图，不能据此确认三域全部节点可见。模型旧断言另归 3D 建模专题。",
      "en": "Actual evidence | Overview, region 0 and region 1 captures were saved at 11:21:13–11:21:19 during the isolated run. No completed region 2 capture from this run survives; the images do not certify all three regions. Legacy geometry belongs to the modeling companion."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "隔离复测结论",
        "en": "Isolated rerun"
      },
      "detail": {
        "zh-cn": "世界镜头跟随通过；节点可见性失败。保持实际屏幕范围约束，具体失败节点/轴未由该条断言文本确认。",
        "en": "World follow passed; node visibility failed. Retain viewport bounds; the assertion text alone does not identify the exact node or axis."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "未修复机位、节点、交互或摄像机代码；不能由截图判断完整输入路径。拍摄是失败前的实机留档，不是美术验收。",
      "en": "No camera, node or interaction fix was made. Screenshots are genuine pre-failure evidence, not visual acceptance or a complete input-path proof."
    }
  ],
  "nextStep": {
    "zh-cn": "独立记录失败节点、轴、画幅、实际机位与 RegionOffset，先定位相机构图/节点承托问题，再重测全域、返回与输入设备切换。",
    "en": "Record failing node, axis, aspect, camera pose and RegionOffset; isolate framing versus placement before rerunning all regions, Back and device switching."
  },
  "comparison": [],
  "gallery": [
    {
      "file": "retro-regression-20261203-world-overview.png",
      "title": {
        "zh-cn": "V066 眺望总览",
        "en": "V066 outlook overview"
      },
      "caption": {
        "zh-cn": "12 月 3 日 11:21:13，隔离复测实际 Unity 截图；非修复后验收。",
        "en": "3 Dec 11:21:13, actual Unity isolated rerun capture, not post-fix acceptance."
      },
      "width": 2076,
      "height": 1168
    },
    {
      "file": "retro-regression-20261203-world-region-0.png",
      "title": {
        "zh-cn": "区域 0",
        "en": "Region 0"
      },
      "caption": {
        "zh-cn": "11:21:15，实际分域聚焦测试；失败前留档。",
        "en": "11:21:15, actual regional-focus test, pre-failure capture."
      },
      "width": 2076,
      "height": 1168
    },
    {
      "file": "retro-regression-20261203-world-region-1.png",
      "title": {
        "zh-cn": "区域 1",
        "en": "Region 1"
      },
      "caption": {
        "zh-cn": "11:21:19，实际分域聚焦测试；不代表本轮所有节点通过。",
        "en": "11:21:19, actual regional-focus test; not proof that every node passed."
      },
      "width": 2076,
      "height": 1168
    }
  ]
});

// Historical full regression archive — emotion-vfx-transition-regression-20261203
psykeidosDevlogs.push({
  "id": "emotion-vfx-transition-regression-20261203",
  "date": "2026-12-03T11:21:27+08:00",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-12-03T10:00:00+08:00",
    "developmentEnd": "2026-12-03T11:21:27+08:00",
    "archivedAt": "2026-12-03T17:51:00+08:00",
    "relatedIds": [
      "gameplay-regression-20261203",
      "emotion-wave-v001"
    ]
  },
  "title": {
    "zh-cn": "三情绪波纹回归：冻结造型、减弱动效与截图时序",
    "en": "Emotion-wave regression: frozen shapes, reduced motion and capture timing"
  },
  "summary": {
    "zh-cn": "12 月 2 日冻结波纹后的全量回归：减弱动效、快速交接与曲面折射相关用例通过；一项官方关卡逐阶段截图因采集时机失败。",
    "en": "Full regression after the Dec 2 wave freeze: reduced motion, fast handoff and curved refraction cases passed; one official-level staged capture failed at screenshot acquisition."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "现行契约｜69feb90、cd15f86；怒圆、平方、乐五角星，从角色内部出生；主次实体波、背景提交后的辅助波传播、曲面双瓣折射与 0.12s 恢复余波保留。快乐旋转 60°，平静 15°，愤怒不旋转；减弱动效保留三形与光学，仅抑制镜头、慢动作及相关粒子。",
      "en": "Current contract | 69feb90 and cd15f86: anger circle, calm square, joy star born inside the character; primary/secondary waves, auxiliary propagation after background commit, curved two-lobe refraction and 0.12s recovery. Joy rotates 60°, calm 15°, anger remains unrotated. Reduced motion keeps shapes and optics while suppressing camera, slow-motion and related particles."
    },
    {
      "zh-cn": "通过项｜NormalMotionKeepsFeedbackAndHalfSineSlowdown、ReducedMotionRetainsShapedGlassWavesAndRevealsCalmTilemap、QuickSwitchKeepsTwoIndependentRadialReveals、AuxiliaryWaveExitsEveryViewportEdgeAfterHandoff、RefractionTracksOffCenterWorldWaveAndRestoresPixels、局部余晖和波峰轮廓均未报告失败。",
      "en": "Passing coverage | Normal motion/half-sine slowdown, reduced-motion shaped glass, independent rapid-switch reveals, auxiliary exit beyond viewport edges, off-center refraction/pixel restoration, local afterglow and crest profiles passed."
    },
    {
      "zh-cn": "失败｜EmotionTransition_VisualBirthAndWaveStagesInOfficialLevel 在 MenuAndSettingsPlayModeTests:4149 调用 CaptureScreenshotAsTexture 报未到 end-of-frame；源码已经 yield WaitForEndOfFrame，因此须查 GameView 渲染/采集时机，不能仅补一个等待或屏蔽异常。测试未完成其余采样，不能宣布冻结动效完整验收。",
      "en": "Failure | EmotionTransition_VisualBirthAndWaveStagesInOfficialLevel called CaptureScreenshotAsTexture at MenuAndSettingsPlayModeTests:4149 and reported an end-of-frame error. The source already yields WaitForEndOfFrame: investigate GameView rendering/capture timing rather than blindly add a delay or suppress errors. Later samples were not executed."
    },
    {
      "zh-cn": "另一个判据｜视差克隆继承相位测试比较了含禁用瓦片的对象池总量，7 对 6。InfiniteParallaxBackground 的 EnsureTileCount 只扩容、UpdateLayers 禁用多余对象；池容量不等于活跃相位。应比较活动瓦片实际坐标、连续覆盖及滚动相位，仍需运行复测。",
      "en": "Another criterion | Parallax phase inheritance compared pooled tile counts including inactive tiles, 7 versus 6. InfiniteParallaxBackground grows its pool and disables surplus tiles; capacity is not active phase. Compare active positions, coverage and phase, then rerun."
    },
    {
      "zh-cn": "截图｜CrestProfiles 的真实 Unity 隔离测试在 11:10:17 输出三态轮廓；它们不是失败的官方场景截图，也不是新的用户美术确认。",
      "en": "Captures | Real Unity isolated crest-profile captures were produced at 11:10:17. They are not the failed official-level screenshots or new user art approval."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "实际回归",
        "en": "Actual regression"
      },
      "detail": {
        "zh-cn": "相关波纹功能测试通过，官方关卡截图用例失败，视差相位 EditMode 断言失败。冻结标准保持原样。",
        "en": "Wave functional cases passed; official-level capture and parallax phase EditMode assertion failed. Frozen contract remains intact."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "未对截图采集、视差池或 Shader 实施修复；三情绪全部实机逐帧与多设备最终验收仍未完成。",
      "en": "No capture, parallax-pool or shader fix was implemented; complete real-level frame sampling and device acceptance remain open."
    }
  ],
  "nextStep": {
    "zh-cn": "在稳定渲染条件下重跑采集，保留所有冻结形态、时序与光学断言；用活动瓦片验证视差相位。",
    "en": "Rerun capture under stable rendering; preserve all frozen shape, timing and optical assertions, and validate active parallax tiles."
  },
  "comparison": [],
  "gallery": [
    {
      "file": "retro-regression-20261203-wave-angry.png",
      "title": {
        "zh-cn": "怒 · 波峰",
        "en": "Anger crest"
      },
      "caption": {
        "zh-cn": "11:10:17，隔离轮廓采样，55% 相位；非官方关卡采集失败帧。",
        "en": "11:10:17, isolated crest sample at 55% phase; not the failed official-level frame."
      },
      "width": 768,
      "height": 768
    },
    {
      "file": "retro-regression-20261203-wave-calm.png",
      "title": {
        "zh-cn": "平 · 波峰",
        "en": "Calm crest"
      },
      "caption": {
        "zh-cn": "同批次真实 Unity 隔离采样，非最终美术验收。",
        "en": "Same-run genuine isolated Unity sample, not final art acceptance."
      },
      "width": 768,
      "height": 768
    },
    {
      "file": "retro-regression-20261203-wave-joy.png",
      "title": {
        "zh-cn": "乐 · 波峰",
        "en": "Joy crest"
      },
      "caption": {
        "zh-cn": "同批次真实 Unity 隔离采样，非最终美术验收。",
        "en": "Same-run genuine isolated Unity sample, not final art acceptance."
      },
      "width": 768,
      "height": 768
    }
  ]
});

// Historical full regression archive — emotion-vfx-victory-regression-20261203
psykeidosDevlogs.push({
  "id": "emotion-vfx-victory-regression-20261203",
  "date": "2026-12-03T11:21:27+08:00",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-12-03T10:00:00+08:00",
    "developmentEnd": "2026-12-03T11:21:27+08:00",
    "archivedAt": "2026-12-03T17:51:00+08:00",
    "relatedIds": [
      "gameplay-regression-20261203",
      "v074-victory-resonance",
      "v075-victory-color-peeling",
      "v112-victory-tail-extension"
    ]
  },
  "title": {
    "zh-cn": "通关共振回归：3.775 秒取代 2.86 秒旧断言",
    "en": "Victory resonance regression: replacing the obsolete 2.86-second expectation"
  },
  "summary": {
    "zh-cn": "用户明确确认 3.775 秒为现行通关演出时长；保留旧断言失败，核对三情绪共振时间轴与七项新版 PlayMode 证据。",
    "en": "The developer explicitly confirmed 3.775 seconds as the current victory duration. Preserve the obsolete assertion failure and review the three-emotion timeline against seven passing PlayMode cases."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "起因｜全量 EditMode 发现 VictorySequence_CompletionCharacterSpinsRisesAndRestoresOriginalRenderer 期望 2.86、实际 3.775。用户确认 3.775 正确，并要求先完成测试，再审计最近几期修改。不能把已认可的时长回退到旧值。",
      "en": "Premise | EditMode found VictorySequence_CompletionCharacterSpinsRisesAndRestoresOriginalRenderer expecting 2.86 but measuring 3.775. The developer confirmed the new value and requested completion before auditing recent changes. Do not revert the approved duration."
    },
    {
      "zh-cn": "历史关系｜ecc976b 实现三情绪共振、镜头反馈；f9a1dad 精修玻璃残留和颜色逐层抽离。12 月 3 日专项文档给出 1.18s 前奏、结果回调约 3.555s、总时长约 3.775s。三形收束、逐层抽离和错峰释放的逻辑替代旧直接快乐揭示；纸片结算布局独立，不因角色快乐状态改主题。",
      "en": "History | ecc976b introduced three-emotion resonance and camera feedback; f9a1dad refined glass persistence and sequential color extraction. The Dec 3 design record specifies a 1.18s prelude, result callback near 3.555s and total near 3.775s. Convergence, color withdrawal and staggered release replace the old direct joy reveal. Result-paper layout remains a separate UI concern."
    },
    {
      "zh-cn": "源码检查｜ReleasePolishEditModeTests:1357 的旧总时长断言在后续角色恢复检查前失败；LevelCompleteSequenceController.Duration 由分阶段时长构成。旧测试角色旋转、升起、原 Renderer 恢复的意图仍应保留，不能仅更新总时长就宣布所有后续检查通过。VictoryResonancePresentation、VictoryResonanceFeature 与 VictoryResonance.shader 承担具体演出和光学。",
      "en": "Source review | ReleasePolishEditModeTests:1357 fails at total duration before later renderer-restoration checks. LevelCompleteSequenceController.Duration is assembled from stage durations. Preserve the old rotation/rise/restoration intent; changing a single constant does not certify later assertions. VictoryResonancePresentation, VictoryResonanceFeature and VictoryResonance.shader provide presentation and optics."
    },
    {
      "zh-cn": "七项 PlayMode｜ClosesPauseAndSignalsTimelineAfterPreparation、ResonanceFocusCapturesLiveWorldAndRestores、FullFrameSplitUsesSharedTriangleOffsets、ConvergesIntoActorAndReleasesWithGlass、SamplesActualWithdrawalAndReleaseMotion、WithdrawalKeepsStartingEmotionInnermost、PlaysCharacterPreludeBeforeHappyRevealAndResult 全通过。",
      "en": "Seven PlayMode cases | Preparation and timeline signal, live-world focus/restoration, triangle offsets, convergence and glass release, actual withdrawal/release samples, starting emotion innermost, and character prelude before joy/result all passed."
    },
    {
      "zh-cn": "实机样本｜11:12:31–32 留档的 Victory-0.25、1.27、2.45、3.72 是测试指定时间点，不是连续录像；当时残色及整段演出未最终美术冻结，后来余波延长等修改属其他专项。",
      "en": "Runtime samples | Victory-0.25, 1.27, 2.45 and 3.72 were captured at test-defined time points at 11:12:31–32, not continuous footage. Residual color and the sequence were not finally art-frozen at the time; later tail extension belongs to a separate record."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "判定",
        "en": "Verdict"
      },
      "detail": {
        "zh-cn": "原始 EditMode 失败保留；3.775 秒确认有效，七项新版 PlayMode 通过。归档未更新任何断言。",
        "en": "Original EditMode failure retained; 3.775 seconds confirmed, seven new PlayMode cases passed. No assertion was changed during this archive."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "图像为历史测试采样，非后续余波延长版本的当前验收；不能从旧测试失败推断其余 Renderer 检查通过。",
      "en": "Images are historical test samples, not acceptance of later tail-extension work; the old failing assertion prevents conclusions about later renderer checks."
    }
  ],
  "nextStep": {
    "zh-cn": "在获得测试维护授权后，按最新确认时间轴改断言，独立重跑剩余角色和材质恢复、结果回调、输入锁定；保持结算 UI 与演出职责分离。",
    "en": "With test-maintenance authorization, revise expectations against the confirmed current timeline, rerun character/material restoration, result callback and input lock; preserve UI/VFX separation."
  },
  "comparison": [],
  "gallery": [
    {
      "file": "retro-regression-20261203-victory-025.png",
      "title": {
        "zh-cn": "0.25s 采样",
        "en": "0.25s sample"
      },
      "caption": {
        "zh-cn": "11:12:31，本轮实际 Unity 时间点采样，历史演出状态。",
        "en": "11:12:31, actual Unity timeline sample from this run, historical sequence."
      },
      "width": 2076,
      "height": 1168
    },
    {
      "file": "retro-regression-20261203-victory-127.png",
      "title": {
        "zh-cn": "1.27s 采样",
        "en": "1.27s sample"
      },
      "caption": {
        "zh-cn": "11:12:31，非等间隔视频帧。",
        "en": "11:12:31, not an evenly sampled video frame."
      },
      "width": 2076,
      "height": 1168
    },
    {
      "file": "retro-regression-20261203-victory-245.png",
      "title": {
        "zh-cn": "2.45s 采样",
        "en": "2.45s sample"
      },
      "caption": {
        "zh-cn": "11:12:31，本轮通关共振实际测试。",
        "en": "11:12:31, actual victory regression sample."
      },
      "width": 2076,
      "height": 1168
    },
    {
      "file": "retro-regression-20261203-victory-372.png",
      "title": {
        "zh-cn": "3.72s 采样",
        "en": "3.72s sample"
      },
      "caption": {
        "zh-cn": "11:12:32，历史尾段；不代表后续余波改版。",
        "en": "11:12:32, historical tail; not the later extension."
      },
      "width": 2076,
      "height": 1168
    }
  ]
});

// Historical full regression archive — 3c-dash-regression-20261203
psykeidosDevlogs.push({
  "id": "3c-dash-regression-20261203",
  "date": "2026-12-03T11:21:27+08:00",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-12-03T10:00:00+08:00",
    "developmentEnd": "2026-12-03T11:21:27+08:00",
    "archivedAt": "2026-12-03T17:51:00+08:00",
    "relatedIds": [
      "gameplay-regression-20261203",
      "v073-dash-v7"
    ]
  },
  "title": {
    "zh-cn": "V7 冲刺与 3C 回归：通过的物理测试与正常输入缺口",
    "en": "V7 dash and 3C regression: passing physics tests and normal-input gaps"
  },
  "summary": {
    "zh-cn": "38 项角色物理、1 项跳跃调参、V7 光学和拖尾测试通过；旧 ForceDash 仍走匀速路径，不能替代实际输入驱动的手感验收。",
    "en": "All 38 player-physics cases, one jump-tuning case and V7 optics/trail cases passed. Legacy ForceDash still uses its constant-speed path and cannot substitute for normal input-driven game-feel validation."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "版本基线｜8ff4362 是 V7 接入：短顿与压缩，释放即高速，主冲刺后制动；约 55ms 预备与约 190ms 主冲原型、八残影四环、两影一环、双向衰减、起点波与镜头反馈。已阶段认可手感，未正式冻结全部三态与设备。ForceDash 保留旧时长与匀速路径。",
      "en": "Version baseline | 8ff4362 integrated V7: brief anticipation/compression, high-speed release and braking; roughly 55ms anticipation and 190ms prototype travel, eight afterimages/four rings, two images per ring, bidirectional attenuation, origin wave and camera feedback. Feel was provisionally accepted; full emotion/device acceptance was not frozen. ForceDash retains the old duration and constant-speed path."
    },
    {
      "zh-cn": "实际通过｜PlayerPhysicsPlayModeTests 38/38，GameplayJumpTuning 1/1；高速薄墙防穿、愤怒破墙、非愤怒不破、近障碍保护、禁用清理、Tilemap 路径、短顿与起点固定等用例均通过。Dash_OriginGlassRefractsOnlyAtTheFixedOriginForAllThreeShapes 与 Dash_KeepsOriginalAfterImagesAndUsesEmotionShapeTrailInsteadOfParticles 通过。",
      "en": "Actual passes | PlayerPhysicsPlayModeTests 38/38 and GameplayJumpTuning 1/1. High-speed thin-wall checks, anger-only breakage, nearest-obstacle protection, disable cleanup, Tilemap path, startup pause and fixed origin passed, along with the three-shape origin optics and emotion-shape trail tests."
    },
    {
      "zh-cn": "过期与缺口区别｜多个旧物理用例直接 Invoke ForceDash，仍适合验证脚本强制移动及碰撞，但不能证明正常 B/冲刺键走 V7 速度曲线。PlayerDash_PlayerStartupHoldsOriginThenMovesAndClearsBurst 已覆盖部分新路径；仍应补全三态实际输入、持续按住、情绪切换/跳跃组合、碰撞中断与减少动态。",
      "en": "Stale versus missing | Several old physics cases invoke ForceDash directly. They remain useful for forced movement and collision, not for proving the normal B/dash action follows the V7 velocity profile. PlayerDash_PlayerStartupHoldsOriginThenMovesAndClearsBurst covers part of the new path; add actual input for all three emotions, holds, switch/jump combinations, interruption and reduced motion."
    },
    {
      "zh-cn": "文件与测试职责｜PlayerDash、PlayerJump0、DashEmotionVisual、DashCameraFeedback、PlayerAfterimageEmitter、DashEmotionOptics.shader，及 PlayerPhysicsPlayModeTests、MenuAndSettingsPlayModeTests。测试没有修改位移、跳跃数值或角色美术；用户此前认为跳跃高、飘，属后续专项，不提前写成断言。",
      "en": "Implementation and tests | PlayerDash, PlayerJump0, DashEmotionVisual, DashCameraFeedback, PlayerAfterimageEmitter, DashEmotionOptics.shader, PlayerPhysicsPlayModeTests and MenuAndSettingsPlayModeTests. This regression altered no movement, jump values or character art; prior feedback that jumps were high and floaty belongs to later tuning, not a new assertion here."
    },
    {
      "zh-cn": "证据｜11:09:41–42 实际隔离网格输出，目录历史名 V2 但本轮运行的是当时 V7 现行代码；图证仅用于局部光学变化，不证明全部位移曲线或实体手感。",
      "en": "Evidence | Actual isolated grid output at 11:09:41–42. The reused directory is historically named V2, but the run used the then-current V7 code. These images establish local optics, not full displacement curves or physical-device feel."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "实测结论",
        "en": "Observed result"
      },
      "detail": {
        "zh-cn": "38/38 角色物理，1/1 跳跃调参，新增 V7 光学及拖尾通过；纯手柄通关没有完成。",
        "en": "38/38 player physics, 1/1 jump tuning, new V7 optics and trails passed; controller-only completion was not verified."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "尚无全情绪真实输入速度轨迹、真实手柄或发布包验收；不是新跳跃调参成果。",
      "en": "No complete per-emotion normal-input trajectories, physical controller or release-build validation; this is not a new jump-tuning implementation."
    }
  ],
  "nextStep": {
    "zh-cn": "补充真实输入事件驱动的三态 V7 回归，同时保留 ForceDash 旧合同；在用户确认跳跃目标后另行记录长短跳、顶点与下落测试。",
    "en": "Add normal input-driven V7 cases for all three emotions while keeping ForceDash contracts; record short/long jump, apex and descent tests only after tuning targets are confirmed."
  },
  "comparison": [],
  "gallery": [
    {
      "file": "retro-regression-20261203-dash-grid.png",
      "title": {
        "zh-cn": "隔离网格基准",
        "en": "Isolated grid baseline"
      },
      "caption": {
        "zh-cn": "11:09:41，实际 Unity 测试基准图。",
        "en": "11:09:41, actual Unity test baseline."
      },
      "width": 960,
      "height": 540
    },
    {
      "file": "retro-regression-20261203-dash-anger.png",
      "title": {
        "zh-cn": "愤怒起点光学",
        "en": "Anger origin optics"
      },
      "caption": {
        "zh-cn": "11:09:41，V7 隔离网格实际采样。",
        "en": "11:09:41, V7 isolated grid sample."
      },
      "width": 960,
      "height": 540
    },
    {
      "file": "retro-regression-20261203-dash-calm.png",
      "title": {
        "zh-cn": "平静起点光学",
        "en": "Calm origin optics"
      },
      "caption": {
        "zh-cn": "11:09:42，V7 隔离网格实际采样。",
        "en": "11:09:42, V7 isolated grid sample."
      },
      "width": 960,
      "height": 540
    },
    {
      "file": "retro-regression-20261203-dash-joy.png",
      "title": {
        "zh-cn": "快乐起点光学",
        "en": "Joy origin optics"
      },
      "caption": {
        "zh-cn": "11:09:42，V7 隔离网格实际采样。",
        "en": "11:09:42, V7 isolated grid sample."
      },
      "width": 960,
      "height": 540
    }
  ]
});

// Historical full regression archive — camera-general-regression-20261203
psykeidosDevlogs.push({
  "id": "camera-general-regression-20261203",
  "date": "2026-12-03T11:21:27+08:00",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-12-03T10:00:00+08:00",
    "developmentEnd": "2026-12-03T11:21:27+08:00",
    "archivedAt": "2026-12-03T17:51:00+08:00",
    "relatedIds": [
      "gameplay-regression-20261203",
      "camera-transitions-gris-20261125"
    ]
  },
  "title": {
    "zh-cn": "2D 摄像机全量回归：50 项与双画幅连续轨迹",
    "en": "2D camera full regression: 50 cases and dual-aspect continuity"
  },
  "summary": {
    "zh-cn": "11 月 28 日几何驱动镜头基线的 50 项 PlayMode 全部通过，其中一项 131.3 秒真实渲染轨迹覆盖 16:9 和 4:3；明确区别世界地图镜头。",
    "en": "All 50 PlayMode cases for the Nov 28 geometry-driven side-view camera baseline passed, including a 131.3-second rendered trajectory case at 16:9 and 4:3. This excludes world-map cameras."
  },
  "technicalStatus": "passed",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "对象｜24c8aa1、ba4e1b1、1ae2ca2 的横版地平线、单向镜头墙、Camera Zone、构图连续性与直接跟随。世界眺望/分域机位属于 HD-2D，不能把本组通过扩展为世界镜头通过。",
      "en": "Scope | Side-view horizons, one-way camera walls, Camera Zones, continuous framing and direct follow in 24c8aa1, ba4e1b1 and 1ae2ca2. Outlook and regional framing belong to HD-2D; this pass does not validate world-map cameras."
    },
    {
      "zh-cn": "长测试｜Continuity_RenderedBarrierAndZoneTrajectories 在真实 Cinemachine Brain 与输出相机上，以 60fps 目标遍历 16:9、4:3。路线包括 tower、drop、parallel_free/control、late_overlap/control、horizontal_reverse、corridor_enter/exit、zone_interrupt、triple、corner、retreat、cross_zone；每个画幅14条。实际耗时 131.3037961 秒。",
      "en": "Long case | Continuity_RenderedBarrierAndZoneTrajectories traversed 16:9 and 4:3 at a target 60fps using actual Cinemachine Brain/output cameras. Fourteen routes per aspect covered tower, drop, free/control parallel motion, late overlap/control, horizontal reversal, corridor entry/exit, interrupted zone, triple junction, corner, retreat and cross-zone. Actual case duration 131.3037961s."
    },
    {
      "zh-cn": "过程纠偏｜进度停在 25/381，工具曾提示 suspected stuck；将 Unity 切回前台并查 Editor.log 后确认仍输出 AUDIT 帧数，最终通过。不是死锁修复，没有中断或缩短长测试。",
      "en": "Process correction | Progress paused at 25/381 and the bridge suspected a stall. Bringing Unity forward and reading Editor.log showed ongoing AUDIT frame counts; the case eventually passed. No deadlock fix or truncation was made."
    },
    {
      "zh-cn": "其余覆盖｜普通跟随、地平线、墙端点预览、窄区域构图、Zone 固定/偏移、跨墙/跨区域、玩家可见性、移动平台 RiderSensor 和镜头观察释放。Crossing_DynamicFitMeasuresExitAndSettlement 输出 4/8/30 单位速度下的入/出区数据；全部 50 项通过。关卡边界另 3/3，地图 17/17。",
      "en": "Other coverage | Ordinary follow, horizon, barrier endpoints, narrow framing, fixed/offset zones, crossings, player visibility, moving-platform RiderSensor and look-release. Crossing_DynamicFitMeasuresExitAndSettlement recorded entry/exit data at speeds 4/8/30; all 50 cases passed. Level boundaries separately passed 3/3 and gameplay map 17/17."
    },
    {
      "zh-cn": "维护｜GameplayCameraPlayModeTests、Gameplay_Camera_Developer_Guide、脚本指引与冻结索引；不改当前几何基线。日志中的 RiderSensor 引用警告和 HazardAir OnValidate 警告需要另查，自动修复提示不能当作所有场景无问题。",
      "en": "Maintenance | GameplayCameraPlayModeTests, Gameplay Camera Developer Guide, script guide and freeze registry. Keep the geometric baseline unchanged. RiderSensor reference and HazardAir OnValidate warnings merit separate investigation; passing camera tests do not establish all scenes warning-free."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "实际结果",
        "en": "Actual result"
      },
      "detail": {
        "zh-cn": "50/50，双画幅真实输出轨迹测试通过；非人工全关卡镜头验收。",
        "en": "50/50 including actual rendered trajectories at two aspects; not a manual all-level camera acceptance."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "未保存该次轨迹专用图片（保留 JSON 中实际 AUDIT 帧数及动态拟合测量）。不借世界地图或早期教程图冒充本次截图。",
      "en": "No dedicated trajectory images for this run were recovered; actual AUDIT frame counts and fit metrics remain in JSON. Do not substitute world-map or old guide imagery."
    }
  ],
  "nextStep": {
    "zh-cn": "保持现行几何测试，后续针对实际关卡和正常玩家输入增加跨区域实机轨迹与视觉检查；不修改冻结镜头规则。",
    "en": "Preserve current geometry tests and add actual-level trajectories using normal player input and visual checks; do not change protected camera rules."
  },
  "comparison": [],
  "gallery": []
});

// Historical full regression archive — ui-general-regression-20261203
psykeidosDevlogs.push({
  "id": "ui-general-regression-20261203",
  "date": "2026-12-03T11:21:27+08:00",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-12-03T10:00:00+08:00",
    "developmentEnd": "2026-12-03T11:21:27+08:00",
    "archivedAt": "2026-12-03T17:51:00+08:00",
    "relatedIds": [
      "gameplay-regression-20261203",
      "paper-ui-20261203",
      "v072-map-and-recovery"
    ]
  },
  "title": {
    "zh-cn": "UI 与手柄回归：逐层 Back、暂停契约与纯手柄测试边界",
    "en": "UI and controller regression: layered Back, pause contracts and controller-only limits"
  },
  "summary": {
    "zh-cn": "菜单与设置 106/107，基础 Gamepad 3/3、输入流程 15/15；营地暂停旧三项断言应更新为四项。当前仍缺完整无键鼠流程及真实设备验收。",
    "en": "Menus/settings 106/107, basic gamepad 3/3 and input flow 15/15. An obsolete three-action camp pause assertion should reflect four current actions. Complete controller-only flow and physical-device acceptance remain open."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "背景｜PAUSE 12 月 2 日完全冻结，GLASS v062 与纸片职责保持。设置、弹窗、地图、创作及多人需要验证焦点、逐层 Back、遮挡、重绑与设备切换，不能用新美术覆盖已有交互。",
      "en": "Context | PAUSE was fully frozen on Dec 2, GLASS v062 and paper roles retained. Settings, modals, maps, creator and multiplayer require focus, layered Back, occlusion, rebinding and device-switch checks; art changes must not overwrite existing interactions."
    },
    {
      "zh-cn": "旧断言冲突｜CampPromptFollowsTheNpcAndReturnsAfterDialogueOrPause 先等待四个按钮可见，却随后断言 Resume/Settings/Return 三项。实际四项多出 ExitToDesktop；OfficialPauseReturnsToCampAndOnlyCampOffersTitleAndDesktop 通过并证实营地可退出桌面、官方关内返回营地而不提供桌面快捷入口。应改旧测试的选项集合，不动冻结暂停。",
      "en": "Stale assertion | CampPromptFollowsTheNpcAndReturnsAfterDialogueOrPause waits for four visible buttons then asserts only Resume/Settings/Return. Actual fourth action is ExitToDesktop. OfficialPauseReturnsToCampAndOnlyCampOffersTitleAndDesktop passed and confirms desktop exit in camp, not as a shortcut in official levels. Update the old expectation, not the frozen pause UI."
    },
    {
      "zh-cn": "近期 UI｜纸片 B 组章节蓝 #2475ED、黄 #FFD000、红 #FA4D56，蓝红白字、黄深字；ExpeditionChapterPaperUsesClearChapterPalette 通过。该配色是当时接入试验，蓝色仍待进一步评审。玻璃冻结保护光学与既有页面，不强制所有局部色值相同。大小地图 17/17，视觉小地图、真实分屏和最终配色验收仍需区分。",
      "en": "Recent UI | Trial chapter palette B: blue #2475ED, yellow #FFD000, red #FA4D56; blue/red white text and yellow dark text. ExpeditionChapterPaperUsesClearChapterPalette passed. Blue remained under review and the palette was provisional. Glass freezes optics and existing pages, not identical tint everywhere. Gameplay map 17/17; distinguish visual minimap, split-screen and final palette acceptance."
    },
    {
      "zh-cn": "输入证据｜GamepadRelease 3/3、InputFlowRegression 15/15、TacticalInput 7/7、LocalMultiplayer 9/9、MultiplayerThreeState 4/4、MapBrowserVisual 3/3。覆盖 A/B、LB/RB、X/Y、摇杆、轮盘、地图取消不泄漏为冲刺、焦点恢复、筛选返回、虚拟键盘、两个手柄席位及断连弹窗。部分测试先用 Select、反射或鼠标/键盘建立前置状态，因此不构成全程只用手柄。",
      "en": "Input evidence | GamepadRelease 3/3, InputFlowRegression 15/15, TacticalInput 7/7, LocalMultiplayer 9/9, MultiplayerThreeState 4/4, MapBrowserVisual 3/3. Coverage includes A/B, LB/RB, X/Y, sticks, wheel, map cancel without dash leakage, focus recovery, filter Back, on-screen keyboard, two seats and disconnect modal. Some use Select, reflection or keyboard/mouse for setup and are not controller-only end-to-end."
    },
    {
      "zh-cn": "实际范围｜Xbox Wireless Controller 被 Windows 识别，不能代替实体按键、摇杆或震动测试。必须从标题焦点开始，经存档、世界、3C、地图、暂停、设置（下拉/重绑）、对话、创作、多人与结算，以原生输入事件走完整路径并校验焦点、按键穿透、返回及断连重连。",
      "en": "Actual scope | Windows recognized Xbox Wireless Controller; that is not physical button, stick or rumble verification. Exercise title focus, slots, world, 3C, map, pause, settings including dropdown/rebind, dialogue, creator, multiplayer and results through native input events, checking focus, leakage, Back and reconnect."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "实际结果",
        "en": "Actual result"
      },
      "detail": {
        "zh-cn": "菜单设置 106/107（唯一失败为情绪波截图）；菜单排版 3/3、UI 遮挡 3/3。营地四项暂停断言冲突属于 WorldMap 组，不重复计入菜单失败。",
        "en": "Menus/settings 106/107 (the sole failure is a wave screenshot); menu typography 3/3 and UI occlusion 3/3. The camp pause conflict belongs to WorldMap and is not counted again."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "没有完成纯手柄端到端或物理设备实测。没有本轮可明确关联的独立 UI 截图；使用原始测试结果和既有专项记录，不混用历史截图。",
      "en": "No controller-only end-to-end or physical-device test was completed. No uniquely attributable UI screenshot was recovered for this run; use original results and related records rather than substitute historical images."
    }
  ],
  "nextStep": {
    "zh-cn": "保持冻结交互和光学，更新明确过期断言，新增无键鼠/无直接 Select 或组件调用的端到端用例，并另行验证真实 Xbox/DS5。",
    "en": "Keep frozen interaction and optics, revise confirmed stale tests, add end-to-end cases without mouse/keyboard or direct Select/component calls, then verify real Xbox/DS5 devices."
  },
  "comparison": [],
  "gallery": []
});

// Historical full regression archive — dialogue-regression-20261203
psykeidosDevlogs.push({
  "id": "dialogue-regression-20261203",
  "date": "2026-12-03T11:21:27+08:00",
  "archive": {
    "type": "retrospective",
    "developmentStart": "2026-12-03T10:00:00+08:00",
    "developmentEnd": "2026-12-03T11:21:27+08:00",
    "archivedAt": "2026-12-03T17:51:00+08:00",
    "relatedIds": [
      "gameplay-regression-20261203",
      "dialogue-layout-20261120",
      "hd-2d-world-focus-regression-20261203"
    ]
  },
  "title": {
    "zh-cn": "对话输入回归：虚拟设备断开污染与 EventSystem 初始化异常",
    "en": "Dialogue input regression: virtual-device disconnect leakage and EventSystem initialization"
  },
  "summary": {
    "zh-cn": "基础对话组 5/17，12 项 SetUp 被 ControllerDisconnected 阻塞；隔离键盘与手柄选择测试暴露 InputActionReference 初始化异常，需区分夹具与运行时路径。",
    "en": "Dialogue foundation passed 5/17; 12 setups were blocked by ControllerDisconnected. Isolated keyboard and gamepad choice tests exposed an InputActionReference initialization exception; separate fixture and runtime paths."
  },
  "technicalStatus": "pending",
  "artStatus": "pending",
  "changes": [
    {
      "zh-cn": "原始结果｜TextDialogueFoundationPlayModeTests 17 项，5 通过、12 失败；12 项均在 SetUp:43 期待 Gameplay、实际 ControllerDisconnected 时终止，不能据此认为 12 个对白机制均损坏。条件对话 4/4，社区叙事 9/9。",
      "en": "Original result | TextDialogueFoundationPlayModeTests: 5/17 passed, 12 failed; all twelve stopped in SetUp:43 expecting Gameplay but seeing ControllerDisconnected. That does not establish twelve broken dialogue mechanisms. Conditional dialogue 4/4 and community narrative 9/9 passed."
    },
    {
      "zh-cn": "链路核对｜GamepadChoiceConfirmsOnlyOnReleaseAndCanBeCancelledByNavigation 创建虚拟设备，finally 移除；GameInputService 在活动设备断开时发 ControllerDisconnected 事件。ControllerDisconnectPauseHost 依条件延迟打开弹窗并持有时间暂停与输入上下文句柄，重连后仍需确认继续。对话夹具仅释放时间，未明确释放断连模态或恢复输入上下文。污染是强线索，不是已经定位到唯一根因。",
      "en": "Chain review | The gamepad choice case creates a virtual device and removes it in finally. GameInputService emits ControllerDisconnected for the active device; ControllerDisconnectPauseHost conditionally opens a delayed modal holding time and input handles, with explicit continue even after reconnection. The fixture releases time but does not explicitly clear the modal/context. This is a strong leakage hypothesis, not a proven unique cause."
    },
    {
      "zh-cn": "独立复测｜GamepadChoiceConfirmsOnlyOnReleaseAndCanBeCancelledByNavigation 与 KeyboardChoiceConfirmsOnlyOnReleaseAndCanBeCancelledByNavigation 均失败，异常：UI/Cancel action 必须属于 InputActionAsset 才能创建 InputActionReference。堆栈经过 InputSystemUIInputModule.AssignDefaultActions/OnEnable、DialoguePlaybackRunner.Begin:224 创建 EventSystem，再进入 DialoguePlayback.Start。",
      "en": "Isolation | Both gamepad and keyboard choice cases failed: the UI/Cancel action must belong to an InputActionAsset to create an InputActionReference. Stack passes InputSystemUIInputModule.AssignDefaultActions/OnEnable, DialoguePlaybackRunner.Begin:224 EventSystem creation and DialoguePlayback.Start."
    },
    {
      "zh-cn": "设计意图｜对话选择仍应按住显示反馈、移动焦点取消原按压、松键才执行，Back 与更高层模态优先。不能为让测试变绿删除输入上下文约束、把错误设为预期或改成按下立即确认。该异常是否出现在正式场景已有 EventSystem 的流程仍待实机确认。",
      "en": "Design intent | Hold displays feedback, moving focus cancels the press, release commits; Back and higher-priority modals retain ownership. Do not weaken input contexts, mark exceptions expected or switch to immediate press-confirm merely to pass tests. Whether the exception affects production scenes with an existing EventSystem remains unverified."
    },
    {
      "zh-cn": "后续隔离｜测试夹具应清除其创建的虚拟设备、输入句柄与模态，保留断开弹窗自身的业务测试；单测无 EventSystem 与有 EventSystem 两条路径，核对 ActionAsset 归属、恢复 Gameplay、时间恢复、双设备及连续对话。",
      "en": "Next isolation | Fixtures should release virtual devices, input handles and modals they create while preserving the disconnect modal's own behaviour tests. Exercise both with/without an EventSystem, verify action-asset ownership, Gameplay/time restoration, dual devices and successive conversations."
    }
  ],
  "checks": [
    {
      "title": {
        "zh-cn": "复测与归因",
        "en": "Rerun and attribution"
      },
      "detail": {
        "zh-cn": "两项隔离输入测试复现另一初始化异常。原始 12 项 SetUp 失败与初始化异常分别记录；本轮未修复对话或全局输入代码。",
        "en": "Two isolated input cases reproduced another initialization exception. Preserve the 12 original setup failures separately from the initialization exception; no dialogue or global input fix was made."
      }
    }
  ],
  "limitations": [
    {
      "zh-cn": "没有独立恢复的对话实机图；完整故障堆栈、测试名称保留内部。真实发布包及正常场景是否复现待核实。",
      "en": "No attributable dialogue capture was recovered; full stack traces and names are retained internally. Reproduction in production scenes and shipping builds remains to be checked."
    }
  ],
  "nextStep": {
    "zh-cn": "先独立建立可复现的测试夹具，定位 EventSystem 初始化与断连泄漏；保留松键确认、暂停和输入所有权规则，然后再重跑完整对话与世界地图组。",
    "en": "First isolate a reproducible fixture and identify EventSystem initialization and disconnect leakage; preserve release-confirm, pause and input ownership, then rerun dialogue and world-map groups."
  },
  "comparison": [],
  "gallery": []
});

// Historical development-process evidence; the two images visualize original November 15 audit data,
// reconstructed on the archival date, and are NOT Unity screenshots or contemporary acceptance evidence.
psykeidosDevlogs.push({
  id: "gameplay-workspace-audit-cleanup-20261115",
  date: "2026-11-15T21:06:56+08:00",
  archive: {
    type: "retrospective",
    developmentStart: "2026-11-15",
    developmentEnd: "2026-11-15T21:06:56+08:00",
    archivedAt: "2026-12-03"
  },
  title: text(
    "从磁盘占用猜测到可验证的安全清理：研发工作区七轮审计",
    "From disk-space guesses to verifiable cleanup: seven rounds of workspace auditing"
  ),
  summary: text(
    "历史补录｜11 月 15 日，围绕长期游戏研发的缓存、历史工作树与实机验证资料，从零散的容量调查转为完整磁盘元数据清单、定向 SHA-256 对比和 Git 保护式清理；两批清理实测增加约 30.66 GiB 空闲空间。本篇为工程流程史，不是新增玩法或 Unity 实机验收。",
    "Retrospective | On November 15, an investigation into build caches, old worktrees and visual QA history evolved from fragmented size checks into a full accessible-file metadata inventory, targeted SHA-256 comparisons and Git-protected cache cleanup. Two executed batches increased measured free space by approximately 30.66 GiB. This is production-process history, not new gameplay or Unity runtime acceptance."
  ),
  technicalStatus: "passed",
  artStatus: "pending",
  changes: [
    text(
      "起因与范围｜随着独立开发、测试自动化、网站开发、旧游戏版本和 Blender 建模并行，电脑保存了大量导入缓存、历史截图、临时编译结果和独立代码工作树。最初任务是定位导致空间下降的对象，识别可以安全重建的缓存，同时保护唯一源码、QA 截图与最终交付。它不涉及角色操作、场景内容或游戏规则修改。",
      "Motivation and scope | Independent game development, test automation, website work, earlier game builds and Blender modelling left build caches, historical captures, temporary outputs and isolated worktrees on the same machine. The goal was to recover space without losing unique source code, visual QA evidence or deliverables. This task did not change character controls, scenes or gameplay rules."
    ),
    text(
      "第一轮容量普查｜使用文件及目录元数据建立多层索引：约 13.4 万目录条目、582 个超过 128 MiB 的大文件和 809 个疑似过程目录；形成 49 条人工核对候选以及 HTML、Word 报告。最初 C 盘空余约 7.7 GiB、D 盘约 29.35 GiB。该方法只能指示体积，不能确认同尺寸文件相同、名称带“临时”就可删除，更不能宣称逐一读过所有文件内容。",
      "First-pass size inventory | Directory and file metadata produced an index of roughly 134,000 folders, 582 files larger than 128 MiB and 809 candidate process directories, distilled into 49 review items and HTML/Word reports. Initial free space was about 7.7 GiB on the system drive and 29.35 GiB on the data drive. Names and sizes alone cannot demonstrate duplicate content, deletion safety or an exhaustive byte-level review."
    ),
    text(
      "关键纠错：主项目 Logs 并非纯文本｜当时约 22.708 GiB、57,540 个文件的历史日志目录里，约 11.692 GiB 是 PNG、8.006 GiB 是 Unity 资源数据、1.932 GiB 是场景，真正的文本日志约 0.523 GiB。39 套历史 Assets 快照又占约 7.827 GiB。整棵删除 Logs 的快捷方案因此被否决：它可能包含可追溯的场景恢复点和唯一的实机测试截图。",
      "Key correction: Logs were not plain text | The main project's historical Logs folder held about 22.708 GiB across 57,540 files: roughly 11.692 GiB of PNG captures, 8.006 GiB of Unity assets, 1.932 GiB of scenes and only 0.523 GiB of text logs. Thirty-nine historical asset snapshots accounted for about 7.827 GiB. Wholesale removal was rejected because the directory also represented recoverable scene states and potentially unique runtime QA evidence."
    ),
    text(
      "第二轮源文件与 Git 核对｜旧网站检出和代理工作目录进行了逐文件大小、哈希、差异及 Git 祖先检查。某个旧个人站检出存在 567 份完全相同源码、153 份不同内容，另一旧开发日志检出有 606 份相同、158 份不同；旧研究项目、构建脚本与异常工作目录还具有独有源文件。历史 Git Bundle 属于可恢复资料。完全相同的运行时 DLL 也不能从完整游戏交付包中随意抽删。",
      "Second-pass source and Git checks | Old website checkouts and agent workspaces were compared by file content, revisions and Git ancestry. One older site checkout contained 567 identical source files and 153 differing ones; another devlog checkout contained 606 identical and 158 differing files. Research copies, build scripts and anomalous workspaces still contained unique code. Git bundles remained recovery evidence. Identical runtime libraries inside different complete game builds were not treated as individually disposable."
    ),
    text(
      "第三轮查漏｜在历史下载包中匹配 24 对压缩与已解压目录，其中 17 对的全部成员 CRC32 一致；四对大包合计约 3.922 GiB 潜在重复，但仅可择一保留。旧 Codex runtime 含多套不同版本，当前运行中的程序与其活动路径不能删除。文档 QA 和摄影 PDF 的逐文件 SHA-256 又证明，很多叫临时输出的文件并没有足够大或足够多的真实重复。Windows、WSL、驱动、照片、申请文件与会话历史归保护范畴。",
      "Third-pass omissions | Twenty-four archive/extraction pairs were compared, 17 with fully matching member CRC32 values. Four large pairs represented about 3.922 GiB of potential duplicate storage, but only one side could ever be removed. Old Codex runtimes held genuinely different versions, while the active runtime was in use. Hashing document QA and photography PDF outputs found far fewer exact duplicates than their temporary names suggested. Windows, WSL, drivers, original photographs, applications and session history remained protected."
    ),
    text(
      "用户否决碎片化执行｜在前三轮不断补漏后，开发者明确要求单轮做得更全面、深入，不要每发一句就只检查一点。这不是要求跳过验证，而是要求把扫描、Git 风险、内容哈希、保护列表和统一交付合在同一轮。第四轮随即转成项目级审核，不再只靠目录关键词抽样。",
      "Developer feedback changed the process | After repeated discoveries, the developer explicitly rejected a fragmented pattern in which each prompt triggered only a tiny additional check. The required improvement was a complete batch covering inventory, Git risks, hashes, protected data and a consolidated deliverable—not less validation. The fourth pass therefore became project-oriented rather than a succession of name-based guesses."
    ),
    text(
      "第四轮统一调查｜额外检查约 572,936 个项目文件、47,973 个目录；将 67 个项目或工作区、123 条人工决策和 511 个过程目录候选关联到统一表，并核对 34 个 Git 位置。对主项目日志与现有 Assets 的 5,584 个同尺寸候选计算 SHA-256：1,219 个日志内部相同内容组，若每组保留一份，理论重复约 9.762 GiB；约 4.869 GiB 还与正式 Assets 内容相同。两组重复范围重叠，不可求和。",
      "Fourth-pass consolidated audit | An additional 572,936 project files and 47,973 directories were surveyed, with 67 projects/workspaces, 123 reviewed decisions, 511 process-directory candidates and 34 Git locations tied to one master register. SHA-256 comparison across 5,584 equal-size Logs and live Assets candidates found 1,219 identical-content groups inside Logs, representing about 9.762 GiB of logical extra copies if one remains per group. About 4.869 GiB also matched current Assets; these categories overlap and must not be summed."
    ),
    text(
      "跨项目哈希的误用边界｜另外 3,544 个大文件同尺寸候选形成 760 个完全相同内容组，约 25.851 GiB 的逻辑冗余；13 份安装器临时目录里也发现两组相同清单，约 1.739 GiB 的重复。数字可能包含 Unity 缓存、完整发行包内相同 DLL，也与其它分类重叠。因此明确区分“字节一致”“可再生”“有权删除”和“真的释放空间”，避免把这些 GiB 全部叠加。",
      "Limits of cross-project hashing | Another 3,544 large equal-size candidates yielded 760 exact-content groups, about 25.851 GiB of logical redundancy. Thirteen installer extraction directories included two sets of identical contents, around 1.739 GiB in repeat copies. These figures overlap regenerable caches and complete deliverable packages, sometimes just shared game libraries. Byte identity, regenerability, deletion authority and actually freed disk blocks are distinct claims and cannot be added together."
    ),
    text(
      "第五轮纠正“全盘”的含义｜开发者进一步要求除 E 盘外真正遍历全部磁盘。新 Python 扫描器不按项目筛选，逐个记录 C、D 两盘所有可访问普通文件的路径、大小、修改时间与属性；不跟随重解析点，避免循环与越盘。实际记录 3,308,662 个文件、615,330 个目录，另保留 112 个拒绝访问位置与 256 个重解析点。重新读取所有压缩 CSV 并核对逐盘数量与字节数，结果通过。它是完整可访问文件的元数据普查，并不是 330 万文件逐个计算 SHA-256。",
      "The fifth pass redefined 'full disk' | The developer requested every accessible file on both disks, explicitly excluding a third drive. The new Python scanner recorded metadata for 3,308,662 ordinary files across 615,330 directories, while separately recording 112 access-denied locations and 256 reparse points that were not followed. All compressed CSV rows were read back and per-volume counts and bytes verified. This was comprehensive accessible-file metadata enumeration, not a SHA-256 hash of all 3.3 million file contents."
    ),
    text(
      "清理之前的范围协议｜只有在说明哪些缓存可重建、哪些文件仍应保护之后，用户才确认可以开始。C 盘实际 npm 默认缓存并不在 C 盘，因此专门确认 uv 当前缓存路径和 C 盘的旧 npm 目录。Unity Editor 当时没有运行，但 Unity Hub 仍在运行；共享 Unity 缓存因此暂缓，绝不按旧工具清单直接删除当前使用目录。",
      "Execution boundaries before deletion | Cleanup began only after the developer reviewed the regenerable-cache and protection categories. The active npm cache was actually configured on the data drive, so the system drive's stale npm cache needed an explicit path. Unity Editor was absent, but Unity Hub was still running, so shared Unity caches were deferred. Old inventory recommendations were never used as an unrestricted deletion script."
    ),
    text(
      "第一批 C 盘实际清理｜uv 官方清理报告删除 668,053 个缓存文件，名义约 8.9 GiB；旧 npm 缓存由官方命令清空。三条 Codex/Unity 工作树只删除各自 Library，保留 worktree 根、Assets、Packages、ProjectSettings 及所有未提交修改。清理前后它们的 tracked/untracked 项分别保持 100/100、30/2、49/25，Git HEAD 均一致。C 盘实际空闲由 7.3677 增至 21.8463 GiB，净增 14.4786 GiB。",
      "Executed system-drive cleanup | The uv command reported 668,053 cache files removed, nominally 8.9 GiB; the stale npm cache was cleared by its official command. Three Codex/Unity worktrees lost only their Library subfolders, preserving roots, Assets, Packages, ProjectSettings and all uncommitted changes. Tracked/untracked counts stayed 100/100, 30/2 and 49/25; all Git HEAD values matched. Measured free space rose from 7.3677 to 21.8463 GiB, a net gain of 14.4786 GiB."
    ),
    text(
      "第二批 D 盘 Unity 缓存｜四个旧 Unity 项目的 Library 经源目录和重解析点检查后删除，项目源码不动。第三个工程的根目录不是 Git 仓库，最初脚本却假设一定有 Git，因此检查报错并阻止了删除；修正为检查其嵌套脚本仓库后才继续。四套 Library 完成时 D 盘空闲由约 28.84 增至 40.64 GiB，说明安全检查失败应先停再修，不应跳过错误继续删。",
      "Executed data-drive Unity cleanup | Four historical Unity Library directories were removed after checking source folders and reparse points. The third project's root was not a Git repository; a guard script initially assumed otherwise and correctly stopped before deletion. Inspection then protected an embedded script repository, allowing the remaining caches to be removed safely. Free space reached roughly 40.64 GiB after the four Libraries. A failed precondition must stop deletion until the assumption is corrected."
    ),
    text(
      "第二批 D 盘 npm 清理与失败修正｜npm 官方缓存清理额外释放约 2.94 GiB，但没有删除旧 _npx 临时安装依赖。进程过滤条件最初误判有人使用缓存，被逐一核对真实 Node 命令行后纠正；第一次内联 Python 链接检查因引号解析错误而停止。改用独立 Python 检查约 135,119 个目录/文件条目，无重解析点，再清理十个旧 npx 安装目录，约增加 1.44 GiB 空闲。D 盘最终空闲 28.8406 → 45.0262 GiB，净增 16.1856 GiB。",
      "Executed npm cleanup and corrected failures | Official npm cache clearing released about 2.94 GiB but left old npx temporary installations. An overly broad process filter initially triggered a false safety stop; direct Node command-line inspection resolved it. The first inline Python junction checker failed due to Windows quoting, so a separate script verified about 135,119 filesystem entries with no reparse points before removing ten old npx installations, yielding roughly 1.44 GiB more. Data-drive free space ultimately increased from 28.8406 to 45.0262 GiB, a net 16.1856 GiB."
    ),
    text(
      "验收与后续关系｜两批实际空闲增量约 30.6642 GiB。四个旧 Unity 项目的源目录文件数、累计字节和最新修改时间与清理前一致，三个关联 Git 仓库的 HEAD 和修改状态也一致。此处的源目录统计比逐文件哈希更弱，且没有运行游戏 PlayMode，不能叫全游戏通过回归。12 月 2 日的工作树回收另有可恢复压缩快照与候选源码迁移；这些后续资料比 11 月 15 日的历史工作树清单更新，不能将旧状态当今日权威。",
      "Acceptance and later context | The two measured free-space gains total approximately 30.6642 GiB. Source-folder file counts, total sizes and latest write times remained unchanged in four older Unity projects, and HEAD and status data were unchanged for three associated Git repositories. These checks are weaker than hashing all source files; no gameplay PlayMode regression was run. A separate December 2 recovery archived historical worktrees and selected code candidates, superseding the November snapshot for current migration status."
    )
  ],
  checks: [
    {
      title: text("全盘文件清单完整性", "Full-file inventory integrity"),
      detail: text(
        "当日 C 盘 1,926,949 个文件、D 盘 1,381,713 个文件；覆盖 615,330 个目录。压缩文件清单、目录清单、递归大小清单重新解压并逐行计数，逐盘总字节匹配；访问受限 112 处复试仍拒绝。每项为文件元数据，不是内容全哈希。",
        "1,926,949 files on the system drive and 1,381,713 on the data drive, across 615,330 directories. Compressed file, directory and subtree-size inventories were fully reread and reconciled against per-volume byte totals. All 112 denied paths remained denied on retry. This verifies enumeration, not universal content hashes."
      )
    },
    {
      title: text("定向文件内容与软件副本核验", "Targeted content and software-copy verification"),
      detail: text(
        "主项目日志同尺寸候选 5,584 个文件、1,219 组相同哈希；跨项目大文件 3,544 个候选、760 组相同哈希；13 套安装器解包目录按文件清单哈希验证，12 份网站 Git Bundle 校验通过。所有重复容量为逻辑重叠量。",
        "5,584 equal-size candidates around the main Logs and Assets yielded 1,219 matching-hash groups. Another 3,544 cross-project large-file candidates yielded 760 exact groups. Thirteen installer extraction folders were manifest-hashed and twelve Git bundles verified. All logical duplicate volumes may overlap."
      )
    },
    {
      title: text("C 盘已执行操作与 Git 保护", "Executed system-drive operations and Git protection"),
      detail: text(
        "官方 uv/npm 缓存命令成功；三份工作树 Library 已移除而源目录、HEAD、已跟踪和未跟踪清单逐项不变。实际磁盘空闲增加 14.4786 GiB；不能将并行操作期间的单步差作为单项目精确回收值。",
        "Official uv/npm cache commands succeeded; three worktree Libraries were removed while source folders, HEAD and tracked/untracked lists remained identical. Actual free space gained 14.4786 GiB; concurrent operations prevent exact per-item attribution."
      )
    },
    {
      title: text("D 盘已执行操作与 Git 保护", "Executed data-drive operations and Git protection"),
      detail: text(
        "四个旧 Unity Library、npm _cacache 和旧 npx 依赖清理成功；四个项目源目录统计不变，三个相关 Git 仓库状态对照一致。D 盘实测增加 16.1856 GiB；未对主工程、游戏构建或实机 QA 做删除。",
        "Four historical Unity Libraries, npm cached packages and old npx installs were removed; source-tree metadata remained unchanged, and three related Git repositories matched their baseline status. Measured data-drive gain was 16.1856 GiB. The active project, complete game builds and visual QA history were not deleted."
      )
    },
    {
      title: text("历史文件证据与当前有效性", "Source provenance and current relevance"),
      detail: text(
        "完整证据仍在本机历史审计文件夹：分轮报告、逐文件 CSV、扫描器代码、错误清单、SHA-256、CRC32 和两批操作 JSON。本次对其中 40 份关键文件重新计算哈希并在游戏内部 Docs 建索引；12 月 2 日恢复文档作为后续阶段对照。未执行 Unity 实机测试。",
        "Original reports, per-file inventories, scanner source, denied-path lists, SHA-256/CRC32 comparisons and both cleanup acceptance JSONs remain in the local archive. Forty key evidence files were rehashed into a private Docs manifest on December 3. A separate December 2 recovery document provides later context. No Unity runtime test was performed for this archive."
      )
    }
  ],
  limitations: [
    text(
      "这一段聊天的确切发起时刻、早期逐轮完整原文及部分中间命令操作未全部留存；可核实研发窗口为 2026 年 11 月 15 日凌晨至 21:07。文章日期按最后一次可核实操作标记，12 月 3 日只是补录日期，不能倒填新开发成果。",
      "The exact conversation opening time, all early per-message exchanges and some transient command attempts are not fully preserved. Verifiable work spans the early hours through approximately 21:07 on November 15. The article date reflects the final evidenced operation; December 3 is the retrospective archive date, not a new development event."
    ),
    text(
      "两幅配图是 12 月 3 日根据保留的历史 JSON 重新绘制的数据可视化，不是 11 月 15 日电脑截图，更不是 Unity 游戏截图；本次对话没有可归属的新关卡画面、Shader、场景或玩法实现。",
      "Both figures are December 3 visualizations reconstructed from retained November JSON records, not original November desktop captures or Unity gameplay screenshots. The conversation produced no attributable level imagery, shaders, scenes or gameplay features."
    ),
    text(
      "扫描访问限制等边界不得抹掉：正式统计为 112 处拒绝访问及 256 个不跟随的重解析点。并非所有 330 万文件内容哈希通过，前四轮的逻辑重复数也不得与已释放空间相加。",
      "The scan had 112 access-denied paths and 256 untraversed reparse points. The 3.3 million listed files were not all content-hashed. Logical duplicate estimates from earlier passes cannot be added to actual freed space."
    ),
    text(
      "当前工程与网站持续有并行开发，11 月 15 日的缓存/QA/工作树状态不是 12 月 3 日的实时状态。后续工作树恢复进度及当前删除安全性均须单独复核；本次历史补录没有修改任何游戏运行逻辑，亦不授予新的清理权限。",
      "The game and website continued evolving after November 15, so the old cache, QA and worktree inventory is not a live December status report. Later worktree recovery and any new deletion decision require fresh checks. This retrospective changed no runtime game logic and grants no further cleanup permission."
    )
  ],
  nextStep: text(
    "若以后再次明确授权清理，应先按当前版本重新核对主项目 Logs 的场景快照、最新 QA 图片和完全相同哈希组，备份关键恢复版本，再执行可追溯的精确清理；同步检查旧工作树的后续回收状态。每次保留 Git、源码、磁盘空闲值的清理前后证据。",
    "If a future cleanup is explicitly authorized, reassess the main project's historical Logs against current scene snapshots, recent QA captures and exact hash groups, preserve recoverable milestones, and only then remove traceable redundant files. Recheck later worktree recovery separately and retain before/after Git, source and free-space evidence for each operation."
  ),
  comparison: [],
  gallery: [
    image(
      "archive-workspace-audit-coverage-20261115.png",
      "全盘扫描覆盖与限制：补录时按当日数据重绘",
      "File-inventory coverage and limitations: retrospective chart",
      "基于 2026-11-15 全盘元数据清单和拒绝访问登记，在 2026-12-03 重新制图；不是原始桌面截图，也不是 Unity 实机图。仅代表 C、D 可访问文件元数据。",
      "Redrawn on December 3 from the November 15 full-file metadata inventory and denied-path records. Not an original desktop capture or a Unity runtime screenshot; covers only accessible files on the two scanned drives.",
      1600, 900
    ),
    image(
      "archive-workspace-cleanup-20261115.png",
      "C/D 两批缓存清理的实际空闲容量：历史记录复盘图",
      "Measured free-space changes for both cleanup batches",
      "按当日验收 JSON 制图：系统盘 7.3677→21.8463 GiB，数据盘 28.8406→45.0262 GiB。2026-12-03 补录制作，非当时截屏；空闲容量不等于各缓存的逻辑字节和。",
      "Based on original acceptance JSON: system drive 7.3677→21.8463 GiB and data drive 28.8406→45.0262 GiB. Visualized on December 3 rather than captured at the time; observed free-space changes are not the sum of logical cache sizes.",
      1600, 900
    )
  ]
});

// Retrospective archive — 2026-12-03 title-screen pixel-button design discussion.
psykeidosDevlogs.push({
  id: "ui-general-title-pixel-buttons-20261203",
  date: "2026-12-03",
  archive: {
    type: "retrospective",
    developmentStart: "2026-12-03",
    developmentEnd: "2026-12-03",
    archivedAt: "2026-12-03T18:11:00+08:00",
    relatedIds: ["ui-general-paper-glass-language-20261025", "v041"]
  },
  designOnly: true,
  title: text("主界面像素按钮：从占位矩形到独立铭牌", "Title-screen pixel buttons: from placeholder bars to independent plaques"),
  summary: text(
    "历史补录｜以现有蓝黄红像素主界面为起点，问题集中在中央四个按钮的对比度、厚度、选中态和字体。首轮概念中的按钮内面具与统一背板被明确否决，最终收敛为独立米白像素铭牌、深蓝粗边、硬投影、金黄选中态与左侧箭头；本轮只形成设计方向和 Codex 实现提示词，没有 Unity 实装或运行验收。",
    "Retrospective | Starting from the existing blue-yellow-red pixel title screen, the review focused on the four central buttons: contrast, physical depth, selection state and typography. Mask icons inside the buttons and a shared backing panel were explicitly rejected. The direction converged on independent warm-cream pixel plaques, dark navy borders, hard shadows, a gold selected state and a left-side arrow. This conversation produced design guidance and a Codex implementation brief, not a Unity implementation or runtime acceptance."
  ),
  technicalStatus: "pending",
  artStatus: "pending",
  changes: [
    text(
      "起点｜用户认为主界面“有点单调”，但问题主要指按钮 UI 和按钮字；背景、Logo、角色、左右平台和三色构图没有被要求重做。现有浅橙按钮落在大面积黄色中心区，明度接近；标准矩形缺少与像素平台相呼应的厚度，选中态主要靠弱描边，长英文文字也偏细偏灰。",
      "Starting point | The developer called the title screen somewhat plain, specifically pointing to button UI and labels rather than the background, logo, characters or tri-colour composition. Pale orange bars sat close in value to the large yellow center; generic rectangles lacked the physical weight of the pixel platform art, selection relied on a weak outline, and long English labels read thin and grey."
    ),
    text(
      "首轮方案｜四个命令改成彼此独立的像素铭牌：暖米白 / 奶油底、深海军蓝粗边、细浅色内高光、右下硬边投影、切角或阶梯角，选中项变成金黄并配左侧像素箭头。首轮概念还加入按钮内面具和统一浅色 Panel，这两项随后成为主要否决点。",
      "First proposal | Treat the four commands as independent pixel plaques: warm cream faces, a thick dark-navy outline, a thin inner highlight, a hard lower-right shadow and clipped or stepped corners; selection turns gold with a pixel arrow on the left. The first concept also inserted mask icons inside each button and a shared pale panel, which became the main rejected elements."
    ),
    text(
      "用户反馈与收敛｜用户明确评价“边框和箭头倒还可以”，但按钮内再放面具“太丑”，背后的 Panel 也不要。于是交互辨识改由轮廓、厚度、箭头、颜色和位移承担；面具不再被强行重复进每个控件，四个按钮直接悬浮在黄色区域中。",
      "Developer feedback and convergence | The border and arrow were accepted as useful, while masks inside the controls were called unattractive and the shared panel was removed. Interaction identity therefore shifted to silhouette, depth, arrow, colour and motion rather than repeating the game's mask motif inside every control. The four buttons remain visually independent over the yellow field."
    ),
    text(
      "实现提示词｜给 Codex 的后续说明把候选参数写到可执行粒度：约3–4px深蓝外边、1–2px内高光、4–6px硬影；选中向右约4–6px，箭头只做极小幅移动；文字增大约10%–15%；切换约0.08–0.12s，按压位移约1–2px；Point Filter、整数像素和九宫格边角保护。它们是首版参数候选，不是已冻结数值。",
      "Implementation brief | The Codex brief made the proposal concrete enough to prototype: roughly 3–4 px navy outline, 1–2 px inner highlight and 4–6 px hard shadow; selected shift around 4–6 px, tiny arrow motion, typography about 10–15% larger, switching around 0.08–0.12 s and a 1–2 px press displacement. It also called for point filtering, integer-pixel placement and protected nine-slice corners. These are prototype values, not frozen runtime constants."
    ),
    text(
      "历史关系｜10月24日的实白纸卡方案有真实代码与测试，本轮发生得更晚但没有修改 Unity。因而新反馈可以作为后续外观实现时的更晚设计意图，却不能把旧文档改写成“已经被代码替换”。本轮也没有授权修改按钮功能、Back 语义、设置展开、退出确认或手柄焦点。",
      "Historical relationship | The October 24 solid-paper title menu has actual implementation and test evidence. This discussion is later but made no Unity changes. Its visual preference should guide a later implementation, yet it cannot rewrite the older record as already replaced. Button actions, Back semantics, settings expansion, exit confirmation and gamepad focus were outside the authorized scope."
    ),
    text(
      "素材边界｜原对话包含一张用户上传实机图和两张生成概念图。第一张生成稿保留了被否决的面具和背板；第二张更接近收敛方向。生成图均不作为实机证据。没有找到与原始上传一一对应、版本可确认的公开文件，因此网站不借其他 StartMenu 截图冒充本轮成果。",
      "Evidence boundary | The chat contains one developer-supplied runtime image and two generated concept images. The first generated board includes the rejected masks and backing panel; the second more closely reflects the revised direction. Neither generated image is runtime evidence. No public file was verified as the exact original upload, so unrelated StartMenu captures are not substituted here."
    )
  ],
  checks: [
    {
      title: text("工程核对", "Engineering cross-check"),
      detail: text(
        "对照现有主菜单纸卡文档与 UI 维护契约；当前共享工作树确有 StartMenu 并行修改，但本对话没有对应源码 diff、场景保存、构建或测试，故技术状态保持待核实。",
        "Cross-checked the existing title-menu paper-card records and UI maintenance contract. The shared workspace currently contains concurrent StartMenu changes, but this conversation produced no attributable source diff, scene save, build or test, so engineering status remains pending."
      )
    },
    {
      title: text("审美结论", "Art conclusion"),
      detail: text(
        "明确保留边框和左侧箭头；明确删除按钮内面具与按钮组背板。其余颜色、像素尺寸和动画数值必须在真实 Unity 画面中再验收。",
        "Keep the border and left-side arrow; remove mask icons inside buttons and the group backing panel. Remaining colours, pixel dimensions and animation values require validation in actual Unity output."
      )
    }
  ],
  limitations: [
    text(
      "逐条消息的精确分钟未保留，只能确定讨论发生于2026年12月3日；本轮没有可绑定的提交哈希、测试 XML、Shader 或 Prefab 版本。",
      "Per-message minute timestamps were not retained; the discussion can only be placed on December 3, 2026. There is no attributable commit, test XML, shader or prefab version for this exchange."
    ),
    text(
      "原始实机附件尚未定位到可公开工程路径，生成概念图按规则不发布为实机证据；当前实现状态必须以后续独立工程记录为准。",
      "The original runtime attachment has not been mapped to a publishable project path, and generated concepts are not published as runtime evidence. Current implementation status must be established by a later engineering record."
    )
  ],
  nextStep: text(
    "若后续正式落地，以现有 StartMenu 交互契约为边界实现无面具、无背板的独立像素铭牌，并用真实 16:9 / 720p 截图检查默认、键盘/手柄焦点、按压、设置返回和退出确认；参数以实机调校结果为准。",
    "If implemented, preserve existing StartMenu interaction contracts while prototyping independent pixel plaques with no internal masks and no shared panel. Validate default, keyboard/gamepad focus, press, settings return and exit confirmation in real 16:9/720p captures; tune numeric values from runtime output."
  ),
  comparison: [],
  gallery: []
});

// Retrospective archive — 2026-12-03 Steam Playtest store review and naming discussion.
psykeidosDevlogs.push({
  id: "gameplay-steam-playtest-20261203",
  date: "2026-12-03",
  archive: {
    type: "retrospective",
    developmentStart: "2026-12-03",
    developmentEnd: "2026-12-03",
    archivedAt: "2026-12-03T18:11:00+08:00"
  },
  title: text("Steam Playtest：商店送审、后缀语义与日韩命名边界", "Steam Playtest: store review, suffix semantics and JP/KR naming boundaries"),
  summary: text(
    "历史补录｜先区分 Steam Playtest、Demo 与 Beta Branch，再为已准备送审的 Playtest 商店页整理英文审核留言。一次把对象误写成 Demo 的草稿被用户纠正；命名讨论最终倾向中文使用正式中文名 + Playtest，日/韩/英保留 Emotion Mask Playtest，以避免在尚无日韩官方游戏名时临时创造音译品牌。没有证据表明 Playtest 页面已通过 Valve 审核。",
    "Retrospective | The discussion first separated Steam Playtest, Demo and beta branches, then prepared an English review note for a Playtest store page ready to enter review. An initial draft incorrectly called it a Demo and was corrected. Naming guidance ultimately favored the official Chinese title plus Playtest for Chinese locales and Emotion Mask Playtest for Japanese, Korean and English, avoiding ad-hoc localized brand names where none exist. There is no evidence in this chat that Valve approved the Playtest page."
  ),
  technicalStatus: "pending",
  artStatus: "pending",
  changes: [
    text(
      "概念边界｜Playtest 的目的被定义为受控或开放的玩家测试与反馈收集；Demo 更偏公开试玩和商店转化；Beta Branch 是同一 App 下的构建分支。三者不能在商店文案、测试流程或归档里混写。",
      "Concept boundary | Playtest was framed as controlled or open player testing and feedback collection; a Demo is primarily a public trial and store-conversion surface; a beta branch is a build branch under the same app. These roles should not be conflated in store copy, test workflows or archives."
    ),
    text(
      "送审语境｜用户说明正式版商店页面已经通过审核，并展示 Playtest 商店页“标为就绪待审”的 Steamworks 界面。页面提示审核通常需要2–3天，但本对话没有点击提交后的回读、客服工单或通过邮件，因此只能记录“准备送审”，不能写成“审核完成”。",
      "Review context | The developer stated that the full game's store page had already passed review and showed the Playtest page's “mark as ready for review” Steamworks dialog. The UI mentioned a typical 2–3 day review, but the conversation includes no post-submit confirmation, support ticket or approval mail, so the archive records readiness for review rather than completed approval."
    ),
    text(
      "文案纠错｜第一版英文留言误称 Demo，用户明确纠正为 Playtest。修正版说明正式版商店页已通过，本次提交是 Emotion Mask Playtest 商店页，并提到此前 Small Capsule 中产品名称被遮挡的问题已处理。该文字是给 Valve 的留言草稿，不是 Valve 回执。",
      "Copy correction | The first English note mistakenly called the product a Demo; the developer explicitly corrected it to Playtest. The revised note says the full store page has passed review, this submission is for Emotion Mask Playtest, and the earlier Small Capsule title-obscuring issue has been addressed. It is a note prepared for Valve, not a Valve response."
    ),
    text(
      "名称第一轮｜最初曾建议把日语和韩语的 Playtest 也本地化为片假名 / 韩文音译，同时简繁中文使用“情绪面具 / 情緒面具 Playtest”。用户随后追问后缀是否需要统一，说明产品本身目前只有中文和英文正式名称，这使“是否临时创造日韩品牌名”成为真正的问题。",
      "First naming pass | The first proposal localized Playtest into Japanese and Korean phonetic forms while using the Chinese title plus Playtest for simplified/traditional Chinese. The developer then asked whether the suffix should be unified and clarified that the game itself currently has only official Chinese and English names, shifting the real issue to whether new JP/KR brand spellings should be invented."
    ),
    text(
      "品牌收敛｜最终建议是简体“情绪面具 Playtest”、繁体“情緒面具 Playtest”，日/韩/英均为“Emotion Mask Playtest”。理由不是禁止本地化，而是在没有正式日韩产品名时保留既有英文品牌，避免 Playtest 子应用先行制造一个看似官方的新商标写法，同时保持 Playtest 与 Steam 功能身份直接对应。",
      "Brand convergence | The final recommendation was 情绪面具 Playtest, 情緒面具 Playtest, and Emotion Mask Playtest for Japanese, Korean and English. This was not an anti-localization rule: it preserves the established English brand while no official JP/KR title exists, avoiding a test sub-app inventing a new-looking trademark and keeping the Playtest suffix directly tied to Steam's feature identity."
    ),
    text(
      "工程关系｜本轮没有 AppID / Depot / Build ID、SteamPipe 上传、Steam Input 配置、Cloud、Workshop 或 Unity 构建操作。现有 Steam 发布与回滚文档继续作为工程门禁权威；本篇只补 Store / Playtest 身份、审核留言与命名决策，不解除任何发布阻塞。",
      "Engineering relationship | This exchange made no AppID/depot/build-ID, SteamPipe, Steam Input, Cloud, Workshop or Unity-build changes. The existing Steam release/rollback document remains authoritative for engineering gates; this record only covers Store/Playtest identity, review copy and naming, and clears no release blocker."
    )
  ],
  checks: [
    {
      title: text("事实分层", "State separation"),
      detail: text(
        "正式版商店页已通过审核是用户明确提供的事实；Playtest 页面处于准备送审界面可由截图支持；Playtest 是否已提交或通过、五语言名称是否最终保存均没有后台回读。",
        "The full store page having passed review is a developer-provided fact. The screenshot supports a Playtest page ready for review. Actual submission/approval and the final saved five-locale names were not read back from Steamworks."
      )
    },
    {
      title: text("公开边界", "Publication boundary"),
      detail: text(
        "Steamworks 后台截图仅用于内部核对，不作为游戏实机图发布；网站不公开账号、工单、凭据、绝对路径或任何 Steam Guard 信息。",
        "Steamworks backend screenshots are used only for internal verification, not presented as gameplay imagery. No account identifiers, tickets, credentials, absolute paths or Steam Guard information are published."
      )
    }
  ],
  limitations: [
    text(
      "本对话没有 Playtest AppID、Depot、Build ID、审核工单或 Valve 通过邮件；不能由“标为就绪待审”界面反推审核已经完成。",
      "The conversation contains no Playtest AppID, depot, build ID, review ticket or Valve approval email. A ready-for-review dialog does not establish completed review."
    ),
    text(
      "简繁日韩英名称是讨论后的推荐值，未看到全部语言保存后的后台截图；若后续品牌正式确定日文或韩文名称，应由新的商店本地化记录更新。",
      "The five-locale names are the recommended values reached in discussion; no final saved-locale screenshot was shown. A future official Japanese or Korean brand name should be documented in a new store-localization record."
    )
  ],
  nextStep: text(
    "从 Steamworks 回读 Playtest 的实际送审 / 通过状态和最终本地化名称；若审核通过，单独记录日期与后台状态。继续以现有 Steam 发布门禁文档验证构建、Input、Cloud、Workshop 与分支，不把商店页审核等同于可发行构建。",
    "Read back the Playtest's actual submission/approval state and final localized names from Steamworks. If approved, record the approval date separately. Continue using the existing Steam release gates for builds, Input, Cloud, Workshop and branches; store-page review is not equivalent to a releasable build."
  ),
  comparison: [],
  gallery: []
});
// Historical action-first keyboard settings archive — ui-general-keyboard-settings-20260921
psykeidosDevlogs.push({
  id: "ui-general-keyboard-settings-20260921",
  date: "2026-09-21T13:20:27+08:00",
  archive: {
    type: "retrospective",
    developmentStart: "2026-09-21T10:30:35+08:00",
    developmentEnd: "2026-09-21T13:20:27+08:00",
    archivedAt: "2026-12-03T18:25:59+08:00",
    relatedIds: ["paper-ui-20260920-settings", "paper-ui-20260922", "paper-ui-20261203", "ui-general-settings-consistency-20261203"]
  },
  title: text("从底层 Binding 列表到动作式键位页：主键、备用键与纸面分组", "From raw bindings to action-first controls: primary, backup and paper-grouped keyboard settings"),
  summary: text("历史补录｜9月21日的键鼠设置重构把‘每个底层绑定一行’改为‘动作优先’的三段列表，并明确‘主键 / 备用键（玩家二）’而非对称玩家一/玩家二。真实运行截图记录了深灰大底、关闭贴纸误删、圆角分组、荧光笔错位与音频滑杆回归等失败，再逐步收口为纸面分区。", "Retrospective | On Sep 21 the keyboard page moved from one row per low-level binding to an action-first three-section list, with explicit Primary / Backup (Player Two) semantics rather than symmetrical Player One / Player Two columns. Real runtime captures preserve the dark monolithic backdrop, missing close sticker, rounded groups, misplaced marker strokes and audio-slider regressions before the paper layout was refined."),
  technicalStatus: "pending",
  artStatus: "revision-needed",
  changes: [
    text("信息结构｜旧页直接遍历 RebindableBindingInfo，一条底层 binding 对应一条 RebindRowView。新页先显示移动、跳跃、冲刺、交互、镜头观察、角色菜单、地图、切换面具、面具轮盘、轮盘选择、返回/暂停等玩家语义，再在右侧提供可直接点击的键帽。KeyboardActionBindingsView 负责聚合展示，原有 GameInputService 重绑、冲突与持久化逻辑继续复用。", "Information structure | The old page enumerated RebindableBindingInfo and rendered one RebindRowView per low-level binding. The redesign starts from player-facing actions—movement, jump, dash, interact, camera look, character menu, map, mask switch, mask wheel, wheel selection and back/pause—then exposes directly clickable keycaps. KeyboardActionBindingsView aggregates presentation while the existing GameInputService retains rebinding, conflict detection and persistence."),
    text("列语义｜用户否决‘玩家一 / 玩家二’对称命名，固定为‘动作 | 主键 | 备用键（玩家二）’。备用键在单人游戏中同样有效；同键盘本地双人时玩家二使用备用集合。旧系统多套 Alternate 不再在 UI 中扩成第三套备用列，特殊多键只在同一语义组内部表示。", "Column semantics | The developer rejected symmetrical Player One / Player Two labels. The contract became Action | Primary | Backup (Player Two). Backup bindings remain valid in solo play; local player two can use the backup set on a shared keyboard. Multiple low-level Alternate bindings no longer become a third user-facing column; special multi-key cases are grouped within one semantic set."),
    text("方向键语义｜当前2D横版主要以 A/D 水平移动，W/S 同时承担上下观察；未来3D场景仍需 W/S 作为纵向移动，因此上下移动与上下观察允许共享。水平观察 Q/E 与水平移动 A/D 则分离。用户还指出未来可能存在向上/向下冲刺，因此不能因当前2D用途删除纵向方向输入。", "Directional semantics | Current 2D play primarily moves horizontally with A/D while W/S also serve vertical look. Future 3D scenes still need W/S for longitudinal movement, so vertical movement and vertical look may share defaults. Horizontal look Q/E remains separate from A/D movement. The developer also kept vertical-direction semantics because future upward/downward dashes remain possible."),
    text("输入层级｜System 与 Gameplay 不应同时解释同一输入。Esc 是返回/暂停菜单语义并保持固定，不提供重绑；Enter/Space 是 UI 确认；WASD 与方向键承担系统导航。同一物理键可在互斥 Input Context 中有不同含义，不能只因键名重复就判定跨层冲突。", "Input layers | System and Gameplay should not interpret the same context simultaneously. Esc is a fixed back/pause-menu semantic rather than a rebindable action; Enter/Space confirm UI, and WASD/arrows navigate menus. One physical key may have different meanings in mutually exclusive Input Contexts, so duplicate key names alone are not cross-context conflicts."),
    text("三段页面｜页面按游戏操作 / 情绪能力 / 系统操作分组。移动与镜头观察使用方向键簇；WheelPrevious/WheelNext 视觉上合并为轮盘左右选择；普通空槽直接显示＋未绑定，紧凑方向槽后续缩为＋。返回/暂停是固定语义行，不出现重绑按钮。", "Three sections | The page is divided into Gameplay, Emotion Abilities and System Controls. Movement and camera look use directional clusters; WheelPrevious/WheelNext are visually combined as left/right wheel selection; ordinary empty slots read + Assign while compact directional slots were later shortened to +. Back/pause remains a fixed semantic row with no rebinding control."),
    text("第一轮失败｜真实运行版已经完成动作式布局，但整块内容底色过暗，而且偶发打开后内容未显示。用户要求直接参考画面设置的浅灰底，不重新发明一套灰；一个大背景又被拆成按小标题分隔的三个区域，并加入现有荧光笔 Reveal。", "First failure | The first runtime version already used action-first rows, but the content field was far too dark and could occasionally appear empty after opening. The developer asked to reuse the Display page's pale-grey paper instead of inventing another grey. The monolithic background was then split into three subtitle-led regions using the existing marker Reveal language."),
    text("圆角与笔刷修正｜初版分区通过 EnsurePanel + SoftUiSurface 变成圆角卡片，被指出应与画面设置一样使用直角纸面。后续改为 sprite=null / Image.Type.Simple 并关闭 SoftUiSurface；Scroll、Viewport、Content 与三段 Section 锁到同一 1352 设计宽度。标题和笔刷曾因锚点坐标系不同而错位，最终统一左上锚点并按本地化文字宽度重算。", "Corners and marker alignment | Early sections inherited EnsurePanel + SoftUiSurface and became rounded cards, contrary to the straight paper fields on the Display page. They were changed to sprite=null / Image.Type.Simple with SoftUiSurface disabled; Scroll, Viewport, Content and all sections share a 1352 design width. Marker strokes had also drifted because title and brush objects used different anchor spaces; both were aligned to the upper-left system and recalculated from localized text width."),
    text("关闭入口回归｜一次页面重构误删了整个设置页既有的右上贴纸 X。用户明确指出它是设置系统退出入口，必须恢复。该问题说明键盘页实现只能改页面内部，不应顺带改变外层 Settings 导航与退出契约。", "Close-control regression | One page rebuild accidentally removed the Settings sheet's established top-right sticker X. The developer explicitly required it restored as the existing exit route. The incident reinforced a scope boundary: keyboard-page work must not silently rewrite outer Settings navigation or close semantics."),
    text("音频连带回归｜通用页面 Reveal 把 Slider 当普通 Selectable 做 X 轴 0.12→1 缩放，轨道首帧只剩约十二分之一；IntegratedFancyButton 还可能把错误缩放记成原始状态。修正为 Slider 根始终 scale=1，并禁用整体 transform 缩放。恢复全长后又发现轨道侵入文字列，最终按 200px 标签、0.27→0.82 滑杆、120px 百分比三列明确留缝。", "Audio regression | A generic page Reveal treated Slider as an ordinary Selectable and animated X scale from 0.12→1, leaving the track at roughly one-eighth width on entry; IntegratedFancyButton could then remember the bad transform. The fix keeps the slider root at scale=1 and disables whole-transform scaling. Once full length returned, the track overlapped text, so the row was locked to a 200 px label column, .27→.82 slider span and 120 px value column."),
    text("视觉收口｜纵向参考线和横向分隔线继续降低存在感；每段最后一行取消底线避免双边框；紧凑空键帽只显示＋；三个小标题及第一行间距向画面页的纸面节奏靠拢。目标是共享层级与交互语言，而不是把六个设置页强行套进同一模板。", "Polish | Vertical guides and row dividers were reduced, each section's final divider was removed to avoid double borders, compact empty keycaps became a single +, and subtitle/first-row spacing moved toward the Display page's paper rhythm. The goal was shared hierarchy and interaction language, not one rigid layout template for all six pages.")
  ],
  checks: [
    { title: text("真实历史截图链", "Real historical capture sequence"), detail: text("公开图均来自 2026-09-21 Unity 运行截图：10:31 动作式首轮、12:50 关闭贴纸恢复、13:03 分段底板、13:20 音频滑杆阶段。它们是历史过程证据，不是 12 月当前视觉验收。", "Every published image is a genuine Unity runtime capture from Sep 21, 2026: 10:31 action-first first pass, 12:50 restored close sticker, 13:03 segmented fields and 13:20 audio-slider stage. They document the historical process rather than December's current visual acceptance.") },
    { title: text("Git 时间锚点", "Git timing anchors"), detail: text("f37465d（09-21 00:58）是本轮前置 Settings/UI 基线；ddfe038（09-22 15:51）次日整合 KeyboardActionBindingsView、SettingsPanelController、SettingsPanel.prefab 与相关测试。精确聊天开工分钟不可恢复。", "f37465d (Sep 21 00:58) is the preceding Settings/UI baseline; ddfe038 (Sep 22 15:51) integrated KeyboardActionBindingsView, SettingsPanelController, SettingsPanel.prefab and related tests the following day. The exact first chat minute is unrecoverable.") }
  ],
  limitations: [
    text("可见原始对话前段已被上下文截断；10:30 是第一张可验证实机图的时间，不应冒充精确开工时刻。部分中间反馈、参数和当日完整测试日志没有独立留存。", "The earliest conversation is truncated. 10:30 is the first verifiable runtime-capture time and must not be presented as an exact start time. Some intermediate feedback, parameters and the complete same-day test log were not preserved independently."),
    text("9月21日页面仍在持续精修，技术与视觉并非每个截图阶段都获验收。9月22日及12月的后续记录覆盖了标题、音频、纸片配色和架构一致性，因此这里的截图不能作为现行美术规范。", "The Sep 21 page was still under active refinement; not every captured state received technical or visual acceptance. Sep 22 and December records supersede parts of the heading, audio, paper colour and architecture, so these images are not the current art specification.")
  ],
  nextStep: text("维护动作式键位页时继续以主键 / 备用键（玩家二）、单人备用可用、System/Gameplay Context 分离和现行 GameInputService 为准；架构与回归的后续修正见 12 月 3 日设置一致性审计。", "Future maintenance should preserve Primary / Backup (Player Two), backup bindings in solo play, System/Gameplay Context separation and the current GameInputService. See the Dec 3 Settings consistency audit for later architecture and regression fixes."),
  comparison: [
    image("settings-action-first-20260921-runtime.png", "10:31 · 动作式键位首轮", "10:31 · action-first first pass", "历史真实运行图：动作优先结构已经成立，但大面积深灰底和层级仍需重做。", "Historical runtime capture: the action-first structure exists, while the large dark field and hierarchy still need revision.", 967, 544),
    image("settings-action-first-20260921-segmented.png", "13:03 · 分段灰底", "13:03 · segmented paper fields", "历史真实运行图：改用三段纸面区域；后续仍继续修直角、宽度与标题笔刷。", "Historical runtime capture: three paper regions are present; straight edges, width and title markers were still refined afterwards.", 967, 544)
  ],
  gallery: [
    image("settings-action-first-20260921-close-restored.png", "12:50 · 关闭贴纸恢复", "12:50 · close sticker restored", "历史真实运行图：键盘页重构误删的设置页右上退出贴纸已经恢复。", "Historical runtime capture: the top-right Settings close sticker, accidentally removed during the keyboard rebuild, has been restored.", 967, 544),
    image("settings-action-first-20260921-audio.png", "13:20 · 音频滑杆修正阶段", "13:20 · audio-slider correction stage", "历史真实运行图：滑杆已恢复长轨道；该阶段仍属于页面联动排错，不代表当前最终音频页。", "Historical runtime capture: long slider tracks are restored. This remains a cross-page debugging stage rather than the current final audio page.", 384, 216)
  ]
});
// Settings architecture and consistency audit — ui-general-settings-consistency-20261203
psykeidosDevlogs.push({
  id: "ui-general-settings-consistency-20261203",
  date: "2026-12-03T18:07:00+08:00",
  archive: {
    type: "retrospective",
    developmentStart: "2026-12-03",
    developmentEnd: "2026-12-03T18:07:00+08:00",
    archivedAt: "2026-12-03T18:25:59+08:00",
    relatedIds: ["ui-general-keyboard-settings-20260921", "paper-ui-20261203", "ui-general-regression-20261203"]
  },
  title: text("设置系统一致性审计：从多份真相、Modal 泄漏到无副作用导航", "Settings consistency audit: from multiple truths and a modal leak to side-effect-free navigation"),
  summary: text("历史补录｜12月3日对设置系统进行全链路审计，重点不是重新设计美术，而是清理 Runtime / Prefab / Generator / Validator / Tests 的规格漂移、热重载脆弱点和输入上下文泄漏。审计实锤了 001 冷启动误持有 Modal Context 的真实 bug，并把键盘/控制器导航收为 Explicit；专项回归最终覆盖到 16/16。", "Retrospective | On Dec 3 the Settings stack was audited end-to-end. The goal was not another art redesign but removal of Runtime / Prefab / Generator / Validator / Test drift, domain-reload fragility and input-context leakage. The audit proved a real cold-start Modal Context bug in scene 001, moved keyboard/controller focus to explicit navigation, and expanded targeted regression coverage to 16/16."),
  technicalStatus: "passed",
  artStatus: "pending",
  changes: [
    text("耦合根因｜SettingsPanelController 一度超过 7300 行，同时承担生命周期、六页视觉生成、Reveal、重绑、冲突、显示确认、Modal/Back 和导航。RefreshAll 还会重新调用通用纸片样式，再由各页专用逻辑覆盖，最终效果依赖‘谁最后写’。本轮把结构初始化和状态刷新分开，RefreshAll 不再每次扫描全页重写视觉。", "Coupling root | SettingsPanelController had grown beyond 7,300 lines, owning lifecycle, six-page presentation, reveals, rebinding, conflicts, display confirmation, modal/back and navigation. RefreshAll also reapplied generic paper styling before page-specific overrides, making final state depend on write order. Initialization and state refresh were separated so routine refreshes no longer rewrite the entire presentation."),
    text("旧链解耦｜新键盘页仍被隐藏的 BindingRowTemplate 绑住：模板缺失就直接 return，尽管新 UI 已完全由 KeyboardActionBindingsView 生成。审计移除这条致命依赖与死的 bindingRows / 旧导航；Validator 也改为只在仍使用 RebindRowView 的控制器编辑页检查模板。键盘‘恢复默认’只重置 Keyboard，不再连手柄一起清。", "Legacy-chain removal | The new keyboard page still depended on a hidden BindingRowTemplate: missing it caused an early return even though KeyboardActionBindingsView generated the real UI. The fatal dependency, dead bindingRows path and obsolete keyboard navigation were removed; Validator now checks RebindRowView only where controller editing still uses it. Restore Defaults resets Keyboard only rather than also erasing gamepad customization."),
    text("热重载稳定性｜关键 GetComponent ?? AddComponent 改为 Unity-safe GetOrAdd；运行时生成 Section 不再 DestroyImmediate；ControllerBinding_* 遗留行会先退休再安全重建；OnDisable/Hide 访问输入单例前检查 HasInstance。Reveal 的 Restart 也统一由 SelectTab 驱动，避免 OnEnable 与切页同帧归零两次。", "Domain-reload stability | Key GetComponent ?? AddComponent patterns were replaced by a Unity-safe GetOrAdd helper. Runtime sections no longer use DestroyImmediate; stale ControllerBinding_* rows are retired before safe rebuilds; OnDisable/Hide guard the input singleton. Reveal restarts are owned by SelectTab instead of being zeroed independently by both OnEnable and page selection."),
    text("真实 Modal 泄漏｜最重要的实机发现是：001 干净启动、未打开设置时 CurrentContext 竟为 Modal，contexts count=1。原因是曾以 panelRoot.activeSelf 猜测‘设置正在打开’；初始化短暂 active 触发 PushContext 后面板虽隐藏，Context 却残留。改用显式 runtimeWasOpen 后冷启动反射为 settingsOpen=false、runtimeWasOpen=false、CurrentContext=Gameplay、count=0。", "Real modal leak | The most important runtime finding: scene 001 could cold-start with CurrentContext=Modal and one context even though Settings had never been opened. The code had inferred an open Settings state from panelRoot.activeSelf; a transient active initialization state pushed Modal and later hid the panel without removing that context. An explicit runtimeWasOpen flag fixed it; cold-start reflection then read settingsOpen=false, runtimeWasOpen=false, CurrentContext=Gameplay and count=0."),
    text("可见与可交互分离｜IsOpen 过去只代表面板已 active，Pause→Settings 展开中就可能提前变 true。审计新增 IsPanelVisible 处理 Back/动画，IsOpen 只在 preparation 与 content CanvasGroup 均达到 alpha、interactable、blocksRaycasts 后成立，外部逻辑不再把‘已经看见’误当成‘已经能输入’。", "Visible versus interactive | IsOpen previously tracked an active panel and could become true during the Pause→Settings morph before content was actually interactive. IsPanelVisible now serves back/motion lifecycle, while IsOpen requires both preparation and content CanvasGroups to reach visible, interactable, raycast-blocking state. External logic no longer equates visible with ready for input."),
    text("无副作用 Modal｜六个主页面及 Controller 二级编辑页的 active/interactable 控件被逐页扫描，Automatic Navigation 最终全部为0。Keyboard 根据 RectTransform 方向计算 Explicit 邻居，最上层 Up 回到 Keyboard tab；两个滚动条设 Navigation.None。最终由 SettingsPanelVisual 全屏透明根 Image 吞鼠标、Explicit Navigation 封闭手柄焦点、Modal Context 隔离 Gameplay，Settings 不再改写底层菜单的 interactable 或 Navigation。", "Side-effect-free modal | Runtime scans across all six main pages plus controller rebinding reduced active/interactable Automatic Navigation to zero. Keyboard controls use RectTransform-based directional neighbours with topmost Up returning to the Keyboard tab; both scrollbars use Navigation.None. The final modal uses the full-screen transparent SettingsPanelVisual Image for pointer blocking, explicit focus for controllers and Modal Context for gameplay input, without mutating underlying menu interactable or navigation state."),
    text("四份真相收口｜Audio Slider 曾在 Prefab 保留 .22→.82，Runtime 改成 .27→.82，Generator 与 Validator 又各有旧值；Visual 页显式布局已经接管，Validator 还要求旧 VerticalLayoutGroup padding。审计统一 Slider 标签200px、轨道 .27→.82、百分比120px、根 scale=1、禁用整体 Fancy transform 缩放，并让 Prefab/Generator/Validator 同步；Visual legacy layout 改为必须 disabled。", "Four sources of truth | Audio sliders simultaneously had .22→.82 in Prefab, .27→.82 at runtime and different generator/validator expectations; Visual had explicit geometry while Validator still enforced legacy VerticalLayoutGroup padding. The audit unified 200 px labels, .27→.82 track span, 120 px values, root scale=1 and no whole-slider Fancy transform scaling across Prefab/Generator/Validator, while requiring the legacy Visual layout to stay disabled."),
    text("输入规范追平｜Validator 与测试仍把 MaskWheel 默认当成 S / LeftCtrl，并要求 CameraLook 独立 Z/X 上下看。现行设计同步为 LeftCtrl / RightCtrl 轮盘、S 只承担 Down 方向、上下镜头复用 Move 的 W/S；这与 9 月用户明确的 2D/3D 方向语义保持一致。", "Input contract alignment | Validator and tests still expected MaskWheel on S / LeftCtrl and separate CameraLook Z/X vertical controls. Current expectations now use LeftCtrl / RightCtrl for the wheel, reserve S for Down, and reuse Move W/S for vertical camera look, matching the developer's 2D/3D direction semantics established in September."),
    text("本地化单一来源｜AccessibilityHeading 曾一边绑定不存在的 key、一边由 Runtime 手写四语；恢复默认也同时有 LocalizedTextBinding 与手写字符串。补齐 settings.visual.accessibility，并把恢复默认统一为四语词条。显示设置确认/倒计时和重绑冲突说明也补齐中英日韩，语言变化时可刷新当前可见弹窗。", "Single localization source | AccessibilityHeading had both a missing localization key and runtime-written strings; Restore Defaults also had a LocalizedTextBinding competing with manual text. settings.visual.accessibility was added and Restore Defaults unified under one four-locale entry. Display confirmation/countdown and rebind-conflict copy were also expanded to zh/en/ja/ko and can refresh while visible."),
    text("测试本身也被审计｜namespaced SettingsPaperTabInteraction 用字符串 GetComponent 会假失败；MaskWheel 测试无条件 AddDevice<Keyboard> 会把 LeftCtrl 写进 action 未监听的第二块键盘。两者都修成真实组件/真实 action control 解析。测试由‘检查页面’升级为同时验证测试夹具自身不会制造错误结论。", "Tests were audited too | String-based GetComponent falsely missed namespaced SettingsPaperTabInteraction, while a MaskWheel test always added a new Keyboard and could send LeftCtrl to a device the action did not resolve. Both were changed to real component/action-control discovery. The suite now verifies not only the page but that its fixtures do not manufacture false failures.")
  ],
  checks: [
    { title: text("设置专项回归逐层扩展", "Progressive Settings regression"), detail: text("实际序列包括 4/4 核心、10/11 定位失败、MaskWheel 1/1 修复、11/11、12/12、13/13、扩展到 Reduced Motion / Pause→Settings→Rebind→ESC / SavedMute 的 16/16，以及最终无底层导航改写结构下再次 13/13。", "The actual sequence progressed through 4/4 core, a diagnostic 10/11, MaskWheel 1/1 after fixing the root issue, then 11/11, 12/12, 13/13, an expanded 16/16 including Reduced Motion / Pause→Settings→Rebind→ESC / SavedMute, and a final 13/13 after removing underlying-navigation mutation.") },
    { title: text("Feature Validator 与运行态", "Feature Validator and runtime"), detail: text("首轮 Settings/Input 有5条旧规格失败（MaskWheel、CameraLook、Visual layout）；更新后该范围归零。001 冷启动真实反射确认 Gameplay、contextCount=0。完整项目 Validator 仍存在 StartGameHub、关卡边界、Visual QA Driver 等其他模块既有问题，本轮未越界处理。", "The first Settings/Input validator pass exposed five stale expectations around MaskWheel, CameraLook and Visual layout; that scope reached zero failures after correction. A real 001 cold-start probe confirmed Gameplay with contextCount=0. The complete project validator still reports unrelated StartGameHub, level-boundary and Visual QA Driver issues, intentionally outside this audit.") },
    { title: text("运行态导航扫描", "Runtime navigation scan"), detail: text("active/interactable 控件 Automatic=0：Audio 4、Visual 8、Language 4、Keyboard 46、Controller Overview 3、About 1、Controller Rebind 25。该结果用于证明 Settings 可以不再修改底层菜单 Navigation。", "Automatic=0 for all active/interactable controls: Audio 4, Visual 8, Language 4, Keyboard 46, Controller Overview 3, About 1 and Controller Rebind 25. This evidence supports removing Settings-side mutation of underlying menu navigation.") }
  ],
  limitations: [
    text("SettingsPanelController 虽已清理死链和顺序耦合，仍是大型单体；本轮没有继续做物理拆文件，以免在已经稳定的 Prefab 序列化与 Back/Modal 路径上引入新的迁移风险。", "SettingsPanelController remains a large monolith despite dead-path and ordering cleanup. Physical file/module splitting was deliberately deferred to avoid introducing new serialization and Back/Modal migration risk after stabilizing behaviour."),
    text("没有完成真实 Xbox / DualSense 端到端重绑、断连和震动验收，也没有发行级覆盖所有分辨率、DPI 与图形 API。Display Preview / 冲突弹窗已补四语逻辑，但尚无专门的四语言弹窗自动化用例。", "No physical Xbox/DualSense end-to-end rebinding, disconnect or rumble acceptance was completed, nor release-grade coverage across all resolutions, DPI and graphics APIs. Display Preview and conflict copy now support four locales, but there is no dedicated four-locale modal automation yet."),
    text("脚本热重载期间偶发 Unity Localization GameViewLanguageMenu / EditorStyles.popup NullReference；堆栈属于编辑器 Localization 工具栏初始化，不经过 Settings 业务路径。它被记录为编辑器噪音，不当作本轮业务通过项。", "Script reloads occasionally produced a Unity Localization GameViewLanguageMenu / EditorStyles.popup NullReference. The stack belongs to editor-toolbar initialization rather than Settings business logic, so it is documented as editor noise rather than claimed as a product pass.")
  ],
  nextStep: text("若继续结构拆分，优先按 Audio、Display Preview、Keyboard、Controller、Modal 生命周期拆 presenter/coordinator，并保持现有 Prefab 引用、Explicit Navigation、Back/Modal Context 与专项回归全绿；不要在架构重构中重新设计已认可页面。", "If structural decomposition continues, split Audio, Display Preview, Keyboard, Controller and Modal lifecycle presenters/coordinators while preserving Prefab references, explicit navigation, Back/Modal Context and the passing targeted suite. Do not redesign accepted pages as a side effect of architecture work."),
  comparison: [],
  gallery: [
    image("paper-ui-20261203-settings-v02-keyboard.webp", "12月纸片键盘页上下文", "December paper keyboard context", "真实运行图，用于说明审计发生时的现行纸片页面；它不是每一项架构修复的逐条视觉证明。", "Real runtime context for the paper Settings page at audit time; it is not a per-fix visual proof of every architectural change.", 894, 503),
    image("paper-ui-20261203-audio.webp", "12月音频页上下文", "December audio context", "真实运行图，展示审计所保护的纸片视觉体系；技术验收以测试、反射与 Validator 结果为主。", "Real runtime capture showing the paper visual system preserved by the audit; technical acceptance comes from tests, runtime probes and validator results.", 894, 503)
  ]
});
