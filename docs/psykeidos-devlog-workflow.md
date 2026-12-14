# Psykeidos 开发日志

Psykeidos 是独立项目，承继 Emotion Mask 的情绪切换与 2.5D 角色探索。Emotion Mask 的原项目页继续保留，两页相互说明继承关系。当前日志记录 Blender 世界地图的真实迭代，不代表已经完成游戏整合。

## 内容入口

- 项目介绍：`apps/site/src/content/projects/psykeidos/index.md` 和 `index.en.md`。
- 每轮报告：`apps/site/src/data/psykeidos-devlogs.ts`，使用稳定且唯一的版本 ID。
- 日志列表：`/projects/psykeidos/devlog/`，英文入口在 `/en/` 下。
- 单轮记录：`/projects/psykeidos/devlog/<version>/`。
- 公开媒体源文件：`apps/site/public/content-assets/projects/psykeidos/`；正式线上分发：`https://assets.leftjun.com/projects/psykeidos/`（Cloudflare R2）。
- 现行发布权威：[主站部署指引](no-icp-deployment.md)（2026-12-14 分级验收）；采用 Cloudflare + EdgeOne，GitHub Pages 是最低发布交付基线，R2 独立分发公共媒体，EdgeOne 主站尽量同步。旧 Hugo 和所有媒体随网站打包的流程均为历史。

## 研发主题与专项（2026-12-07）

日志首页以九大主题为主入口，保留近期更新和按时间浏览的全部记录；旧文章地址、日期及验收状态不变。中英文主题页使用同一分类表 `apps/site/src/data/psykeidos-devlog-topics.ts`，每篇记录只归入一个主主题及至多一个专项。主题 URL 为 `/projects/psykeidos/devlog/topics/<topic>/`，专项使用页内锚点。

| 主题 ID | 主题 | 专项 ID |
| --- | --- | --- |
| modeling | 3D 建模迭代 | overview, blue, yellow, landmarks, look |
| rendering | 渲染与光照迭代 | 2d-lighting |
| hd-2d | HD-2D 世界地图表现与演出迭代 | world-focus, cinematics, general |
| emotion-vfx | 关卡情绪切换及结算演出动效迭代 | transition, victory |
| 3c | 3C 系统手感及表现迭代 | dash, jump, general |
| camera | 2D 摄像机系统迭代 | horizon, walls, zones, transitions, general |
| ui | UI 逻辑及审美迭代 | paper, glass, branding, general |
| gameplay | 玩法及流程架构迭代 | — |
| dialogue | 对话与文字系统迭代 | — |

新增记录优先沿用既有 ID / chapter 规则，或使用 `<topic>-<specialty>-<identifier>`（无专项则 `<topic>-<identifier>`）。如采用其他 ID，更新分类函数及测试；未经分类的记录仍保留在全部记录和待归类入口。涉及多个领域的记录按主要设计对象归类，例如结算演出归情绪动效，结算纸片布局归 UI，冲刺反馈归 3C。摄像机系统专项仅指独立研发的 2D 横版关卡摄像机系统，包括地平线、摄像机墙、Camera Zone、跟随与过渡。大地图眺望机位、分域聚焦、视角切换、镜头演出与场景过渡统一归独立 HD-2D 主题；地貌、建筑、模型结构与场景美术仍归建模。新增专项按实际研发范围增设，不为填满目录虚构内容。

## 每轮发布

### 跨专栏索引（2026-12-14）

游戏研发主题仍为单一主分类，另以日志的可选 `columns` 字段声明跨栏目归属。栏目定义与双语 URL 位于 `psykeidos-devlogs.ts` 的 `devlogColumns` / `devlogColumnUrl`；栏目列表复用同一条记录及原 `psykeidosDevlogUrl`，不新建正文路由、不重复媒体、日期或验收状态。目前 `limenauts`（品牌建设，`/limenauts/` 与 `/en/limenauts/`）仅收录明确属于创作者品牌的 Motion 10 原日志，仍归游戏 UI / branding 主专项。作品目录及关联游戏日志目录提供入口，原详情显示同时收录及关联专栏。后续依据实际归属添加栏目 ID，不将全部游戏 UI 或 Steam 美术自动归为创作者品牌。栏目独立浏览不改变游戏九大主题计数。

1. 先保存独立模型版本，完成本轮修改与必要技术检查，再从同一保存模型输出实际多视图。保留相机与版本记录；概念参考必须单独标明。
2. 为本轮新增一条双语记录：具体修改、真实检查、未解决问题、下一步建议及图片说明。技术检查和美术验收分别填写；只有明确验收后才更新美术状态。
3. 用真实渲染制作网页图片，保留画幅与比例。不要公开私人邮件、邮箱地址、绝对磁盘路径、内部交接、凭据或未经要求发布的模型源文件。
4. 执行媒体优化、`npm test`、`npm run validate:content`、`npm run validate:media`、`npm run check:site`、`npm run build:site`、`node scripts/prune-r2-media.mjs` 和 `npm run check:links`。检查中文和英文页面，以及桌面和手机布局。裁剪仅作用于生成的 dist，保留本地源媒体。
5. 每轮完成后正常发布到 GitHub `main`。先核对 `git status --short --branch` 与最新 origin/main；工作区脏或落后时使用独立 worktree，不覆盖并行修改。若有新媒体，优先先提交纯媒体源文件和其变体，确认 `Upload Psykeidos media to R2` 成功、正式资源地址返回正确内容，再推送引用媒体的日志数据及 manifest；若同批推送，GitHub Pages 先上传再构建，EdgeOne 不等待该工作流，须额外核对时序。无需新增长期分支。纯媒体推送跳过 GitHub Pages 构建，但 EdgeOne 仍可能触发；不新增内容时无需重新部署页面。需要补齐时从 main 手动运行媒体同步工作流。
6. 最低发布交付为 **https://left-jun.github.io**（GitHub Pages）：实际核对镜像项目页、该轮双语日志、导航及 `assets.leftjun.com` 的真实图片/视频；视频另验证 Range 请求 206。镜像正确更新且媒体可用后，最低交付即完成。随后独立检查 **https://leftjun.com**（EdgeOne Pages）主站同步结果，分别记录提交 SHA、两套部署与媒体上传结果。若主站因已确认的额度限制不能部署，标记“最低发布交付完成，主站待同步（额度限制）”，不阻塞本轮交付，不反复构建或擅自购买套餐；通常每月 23 日额度刷新（以控制台为准），恢复后集中同步最新版本。其他故障据实记录，不能将镜像成功冒充主站成功。
7. 在已有授权的验收邮件流程中，最低交付通过即可发送一次简短完成通知，附已核验的本轮 GitHub Pages 固定网址；主站亦已更新则附主站网址，未更新则明确待同步及原因，不附成果包。先记录版本与部署标识防止重复发送；发送结果不明时检查已发送记录，不直接重发。主站后续同步不自动重复发送整轮通知。
8. 有效反馈须对应当前成果版本。先登记新增反馈，再保存现状并按既有授权修改；冲突或越界要求由项目负责人确认。无新反馈时不重复通知。

## 曲线与节奏配图门禁（2026-12-10）

所有涉及权重、缓动、速度、加速度、距离阈值、镜头运动、动作手感、VFX 或音画节奏与时序调整的开发日志，必须同时附上对应的曲线、几何示意或阶段时间轴；需要解释交互、折返、中断、多个通道同步或前后效果时，增加对应的演示示意图。每轮以实际修改对象为准，不以无关旧截图代替。

- 优先按现行源码参数、公式、关键帧及实测数据绘制，明确坐标轴、单位、阈值、阶段边界、图例与版本；动态参数注明归一化或取样条件。前后对照只使用已核实的旧、新规则。
- 区分公式推导曲线、设计示意、实测轨迹和真实运行截图。未实测的时序不得伪造秒数、帧率、速度或宣称已验收；可使用明确标记的定性示意。
- 使用可复核的几何、线条、SVG/程序绘图，不使用生成式 AI 图片冒充曲线或运行证据；导出适合网页与手机阅读的图像，双语图题、图注与单位齐全。媒体按下述 R2 规则发布。
- 提交前核对实际图像文件、日志引用及现行 gallery/comparison 测试，执行完整发布检查。曲线和节奏日志缺图时不得当作完整记录发布，不修改测试来绕过配图要求。历史补录缺失证据的例外不用于新日志；后续补齐历史专项时按同一要求提供可核实示意。

## 媒体发布约定（2026-12-05）

使用稳定的相对文件名与 `devlogAsset()`，响应式图片统一由 manifest 和媒体组件解析；生产地址映射由网站代码负责，不在新日志硬编码 R2 地址。新录制、新渲染和对照版本使用不同文件名，避免同名缓存；不删除历史媒体或公开私人/未授权素材。源文件、优化后的 WebP/AVIF 与 MP4 均须纳入上传清单，必要时核对大小、内容和视频类型。现有 R2 Token 只限目标桶，凭据由 GitHub Secrets 管理，不写入 Unity/Blender 工程、文档、公开日志或聊天。两站的部署产物均排除已迁移的 Psykeidos 目录，其他站点不受本约定影响。

## v019 首次公开记录

本轮网页图片来自保存的 v019 Blender 模型渲染。对照图将历史真实渲染或原始构图参考与当前模型明确区分。左前湖在总览中仍偏左、机械岸壁与占位瀑布等问题公开保留，美术状态为待验收。不会把结构检查通过写成用户已经接受。


## 历史开发记录补录 / Retrospective Development Archive

复用 PsykeidosDevlog 的可选 archive 对象：type 为 retrospective；developmentStart / developmentEnd 为可核实的研发起止（UTC+8，范围不精确时在正文说明依据）；archivedAt 为补录时间；relatedIds 和 supersededBy 为可选的稳定日志 ID。主 date 仍为实际研发日期（范围型专项取实际截止），不是补录日期。现有 ID 和分类规则不变，主题和专项由统一分类函数得出。列表与正文显示历史补录及补录时间；正文另外显示研发范围，时间线以 date 排序，标题标识历史补录。相关记录链接采用现有双语 URL 规则，不覆盖旧美术验收、冻结规范或运行状态。优先补缺、复用真实历史图及关联总章，不重复发布素材；不可将未验收候选称作正式资产。

### 零研发内容对话

若对话在归档指令前没有任何可核实的研发讨论、实现、素材、测试或验收，不为满足数量而生成公开日志、虚构研发日期或强行归入九大主题。应在游戏仓库建立带证据基线的空记录核查文档，并在网站仓库的归档审计记录中登记；公开时间线保持不变。后续若取得与该对话唯一对应的完整原始记录，再按正常补录流程创建稳定文章并交叉引用原核查记录。
