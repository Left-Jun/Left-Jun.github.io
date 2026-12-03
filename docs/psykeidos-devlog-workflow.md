# Psykeidos 开发日志

Psykeidos 是独立项目，承继 Emotion Mask 的情绪切换与 2.5D 角色探索。Emotion Mask 的原项目页继续保留，两页相互说明继承关系。当前日志记录 Blender 世界地图的真实迭代，不代表已经完成游戏整合。

## 内容入口

- 项目介绍：`apps/site/src/content/projects/psykeidos/index.md` 和 `index.en.md`。
- 每轮报告：`apps/site/src/data/psykeidos-devlogs.ts`，使用稳定且唯一的版本 ID。
- 日志列表：`/projects/psykeidos/devlog/`，英文入口在 `/en/` 下。
- 单轮记录：`/projects/psykeidos/devlog/<version>/`。
- 公开图片：`apps/site/public/content-assets/projects/psykeidos/`。

## 研发主题与专项（2026-12-03）

日志首页以八大主题为主入口，保留近期更新和按时间浏览的全部记录；旧文章地址、日期及验收状态不变。中英文主题页使用同一分类表 `apps/site/src/data/psykeidos-devlog-topics.ts`，每篇记录只归入一个主主题及至多一个专项。主题 URL 为 `/projects/psykeidos/devlog/topics/<topic>/`，专项使用页内锚点。

| 主题 ID | 主题 | 专项 ID |
| --- | --- | --- |
| modeling | 3D 建模迭代 | overview, blue, yellow, landmarks, look |
| hd-2d | HD-2D 世界地图表现与演出迭代 | world-focus, cinematics, general |
| emotion-vfx | 关卡情绪切换及结算演出动效迭代 | transition, victory |
| 3c | 3C 系统手感及表现迭代 | dash, jump, general |
| camera | 2D 摄像机系统迭代 | horizon, walls, zones, transitions, general |
| ui | UI 逻辑及审美迭代 | paper, glass, branding, general |
| gameplay | 玩法及流程架构迭代 | — |
| dialogue | 对话与文字系统迭代 | — |

新增记录优先沿用既有 ID / chapter 规则，或使用 `<topic>-<specialty>-<identifier>`（无专项则 `<topic>-<identifier>`）。如采用其他 ID，更新分类函数及测试；未经分类的记录仍保留在全部记录和待归类入口。涉及多个领域的记录按主要设计对象归类，例如结算演出归情绪动效，结算纸片布局归 UI，冲刺反馈归 3C。摄像机系统专项仅指独立研发的 2D 横版关卡摄像机系统，包括地平线、摄像机墙、Camera Zone、跟随与过渡。大地图眺望机位、分域聚焦、视角切换、镜头演出与场景过渡统一归独立 HD-2D 主题；地貌、建筑、模型结构与场景美术仍归建模。新增专项按实际研发范围增设，不为填满目录虚构内容。

## 每轮发布

1. 先保存独立模型版本，完成本轮修改与必要技术检查，再从同一保存模型输出实际多视图。保留相机与版本记录；概念参考必须单独标明。
2. 为本轮新增一条双语记录：具体修改、真实检查、未解决问题、下一步建议及图片说明。技术检查和美术验收分别填写；只有明确验收后才更新美术状态。
3. 用真实渲染制作网页图片，保留画幅与比例。不要公开私人邮件、邮箱地址、绝对磁盘路径、内部交接、凭据或未经要求发布的模型源文件。
4. 执行媒体优化、内容检查、测试、类型检查、构建及链接检查。检查中文和英文页面，以及桌面和手机布局。
5. 每轮完成后直接提交并正常推送到 GitHub 的 `main`，沿用主站已有的 Git 自动部署。不为每轮报告另建长期分支。已有工作分支须先核对内容已进入 `main`，不能把分支存在本身当作尚未发布的证据。
6. 发布目标为 **https://leftjun.com**。等待自动部署后，实际核对主域名的项目页、该轮日志和真实图片已更新。GitHub Actions 成功或 `github.io` 可访问均不能替代主站验收；主站未同步时记录为发布未完成，先检查本次正常推送及自动部署结果，不直接要求登录控制台。
7. 主站确认更新后，在既有验收邮件线程发送一次简短完成通知和该轮 `leftjun.com` 固定网址，不附成果包。先记录版本与部署标识防止重复发送；发送结果不明时检查已发送记录，不直接重发。
8. 有效反馈须对应当前成果版本。先登记新增反馈，再保存现状并按既有授权修改；冲突或越界要求由项目负责人确认。无新反馈时不重复通知。

## v019 首次公开记录

本轮网页图片来自保存的 v019 Blender 模型渲染。对照图将历史真实渲染或原始构图参考与当前模型明确区分。左前湖在总览中仍偏左、机械岸壁与占位瀑布等问题公开保留，美术状态为待验收。不会把结构检查通过写成用户已经接受。


## 历史开发记录补录 / Retrospective Development Archive

复用 PsykeidosDevlog 的可选 archive 对象：type 为 retrospective；developmentStart / developmentEnd 为可核实的研发起止（UTC+8，范围不精确时在正文说明依据）；archivedAt 为补录时间；relatedIds 和 supersededBy 为可选的稳定日志 ID。主 date 仍为实际研发日期（范围型专项取实际截止），不是补录日期。现有 ID 和分类规则不变，主题和专项由统一分类函数得出。列表与正文显示历史补录及补录时间；正文另外显示研发范围，时间线以 date 排序，标题标识历史补录。相关记录链接采用现有双语 URL 规则，不覆盖旧美术验收、冻结规范或运行状态。优先补缺、复用真实历史图及关联总章，不重复发布素材；不可将未验收候选称作正式资产。

### 零研发内容对话

若对话在归档指令前没有任何可核实的研发讨论、实现、素材、测试或验收，不为满足数量而生成公开日志、虚构研发日期或强行归入八大主题。应在游戏仓库建立带证据基线的空记录核查文档，并在网站仓库的归档审计记录中登记；公开时间线保持不变。后续若取得与该对话唯一对应的完整原始记录，再按正常补录流程创建稳定文章并交叉引用原核查记录。
