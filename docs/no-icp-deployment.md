# 主站部署与旧部署记录

现行部署指引，2026-12-05 核实架构，2026-12-14 更新发布验收标准。主站使用 Astro 静态构建，继续采用 Cloudflare + EdgeOne 组合；GitHub Pages 是最低发布交付基线，EdgeOne 主站是后续同步目标。历史记录保留在文末；现行配置以本节和仓库工作流为准。

## 当前部署架构

| 职责 | 服务 / 地址 |
| --- | --- |
| 主站 HTML、非迁移静态资源 | EdgeOne Pages：`https://leftjun.com` |
| 完整镜像 / 最低发布交付基线 | GitHub Pages：`https://left-jun.github.io` |
| Psykeidos 公开图片、视频、响应式变体 | Cloudflare R2：`https://assets.leftjun.com/projects/psykeidos/` |
| DNS | Cloudflare Free；主站及旧子站保持原托管目标、DNS only；R2 自定义域名使用托管代理记录 |
| 源码与源媒体 | GitHub `Left-Jun/Left-Jun.github.io` 的 `main`；本地 `apps/site/public/content-assets/projects/psykeidos/` |

新增公开媒体原则上优先使用 Cloudflare R2 独立分发，不随 HTML 重复部署。当前已迁移的是 Psykeidos 媒体子树；其他项目、字体、图标和站点仍使用原有部署方式，扩展 R2 范围时单独核对授权、路径及构建映射，不视为已经迁移。域名注册仍在腾讯云；保留 DNSPod 旧记录备份，日常发布无需修改 DNS、切换 NS 或登录控制台。

## 当前构建配置

在仓库根目录执行：

- Node.js：`24.18.0`（`.nvmrc` 与 EdgeOne 构建环境保持一致；依赖要求至少 Node `22.22.0`）。
- 安装依赖：`npm ci`。
- 本地构建：`npm run build:site`；生产裁剪：`node scripts/prune-r2-media.mjs`，随后 `npm run check:links`。
- 输出目录：`apps/site/dist`。
- Astro 站点地址：`https://leftjun.com`。

旧文档中的 Hugo 构建命令、`public` 输出目录、Hugo 环境变量及子模块安装命令已不适用于当前站点。

## 发布入口

向 GitHub 的 `main` 正常推送后，非纯媒体提交触发 `.github/workflows/astro-pages.yml`：测试、依赖审计、内容与媒体校验、Astro 检查、R2 凭据验证及变更媒体上传、构建、产物裁剪和链接检查，然后部署 GitHub Pages。EdgeOne 独立监听 main，不能假定它会等待 GitHub 上传完成。手动触发 Pages 工作流前，须先确认所引用媒体已在 R2（必要时先执行媒体同步工作流）。

仓库同时保留 `vercel.json`，使用 Astro、`npm ci`、`npm run build:site` 和 `apps/site/dist`。这些是仓库配置，不代表已核实 Vercel 当前仍在自动部署。

`edgeone.json` 定义主站构建命令 `npm run build:site && node scripts/prune-r2-media.mjs && npm run check:links && node scripts/dedupe-edgeone-static.mjs`、输出目录 `apps/site/dist` 和 www 重定向。加速区域仍以控制台实际设置为准。

正常推送前先检查工作树与远端；若原工作区存在无关脏文件或分支分歧，从最新 origin/main 建立隔离 worktree，明确选择提交文件，不强推、不整树覆盖、不丢弃已有改动。

### 分级交付与额度限制（2026-12-14）

1. 最低发布交付：本轮内容正常提交至 GitHub main，GitHub Pages 构建及部署成功；实际检查 `https://left-jun.github.io` 的本轮页面、双语内容、导航与引用资源正确且对应本轮版本。新增或修改的 R2 媒体须确认真实内容可用，不能仅凭 CI 成功或首页 HTTP 200 判定完成。
2. 主站同步：最低交付通过后，再检查 EdgeOne 自动部署结果与 `https://leftjun.com` 对应页面。主站与镜像独立验收，不以镜像成功冒充主站更新。
3. EdgeOne 因月度构建/部署额度耗尽时，保留上一个正常生产版本，将本轮记为“最低发布交付完成（GitHub Pages / R2），EdgeOne 主站待同步（额度限制）”。不阻塞开发日志交付和后续研发，不反复触发构建，不擅自充值、升级套餐或修改 DNS。根据用户提供的信息，当前额度通常每月 23 日刷新；实际周期和剩余额度以控制台为准，额度恢复后集中同步最新版本。
4. 若主站失败原因并非已确认的额度限制，记录真实原因或“尚未确认”，区分代码、构建、平台、缓存问题。镜像或必要媒体未通过则最低交付未完成。反馈中提供已核验的镜像详情 URL，并分别记录提交 SHA、R2 结果、镜像结果和主站结果。

## 从旧分支保留的 EdgeOne 记录

2026-05-21 的旧分支 `agent-task/ifotay6k67yr` 曾在部署文档中记录：当时已启用“不含中国大陆，全球加速”。这是历史记录，本次没有登录控制台核实当前状态。

该分支有用的说明是：加速区域在 EdgeOne Pages 控制台设置，不需要通过修改网站代码来切换。以后检查或迁移部署时，应在控制台核对实际区域、域名绑定及构建设置，不能仅凭这份历史文档判断配置已经生效。

旧分支还保留了将来调整区域时核对备案状态、按需更新页脚备案信息的维护提示。具体切换条件以届时平台要求为准；本文不作为当前备案规则说明。

以上说明已提取到主分支文档，旧任务分支无需继续保留。

## 2026-12-04 Psykeidos 媒体迁移至 Cloudflare R2

Emotion Mask / Psykeidos 的开发日志图片、视频和响应式图片变体改由 Cloudflare R2 提供，主站 HTML 仍由 EdgeOne Pages 部署，GitHub Pages 保留为镜像。

- R2 bucket：`leftjun-assets`。
- 对象前缀：`projects/psykeidos/`。
- 公共资源前缀：`https://assets.leftjun.com/projects/psykeidos/`。
- 本地开发继续使用 `apps/site/public/content-assets/projects/psykeidos/`；生产构建将开发日志资源、响应式图片 `srcset`、poster 和 Markdown 图片 fallback 指向 R2。
- 源素材仍保留在 Git 仓库中，供本地预览、内容/媒体校验及后续增量上传使用；GitHub Pages 与 EdgeOne Pages 构建后统一执行 `scripts/prune-r2-media.mjs`，仅从生成产物中移除已迁移目录，并检查是否残留本地 Psykeidos 引用。EdgeOne 在此后执行链接检查与原有静态文件去重。

### 上传与部署规则

1. **仅更新 Psykeidos 媒体文件**：`.github/workflows/astro-pages.yml` 通过 `paths-ignore` 跳过 GitHub Pages 整站构建；`.github/workflows/upload-psykeidos-media.yml` 只将变更文件增量上传到 R2。EdgeOne 的独立 Git 自动部署开关不受 GitHub Actions 路径过滤控制，向 main 推送仍可能触发轻量构建。若要完全绕过两套构建，须先直接上传 R2，或另行配置 EdgeOne 部署钩子。
2. **媒体与代码同时更新**：为避免 EdgeOne 独立部署抢跑，优先分两次发布：先提交源媒体（含响应式变体），确认媒体上传工作流成功及正式 R2 URL 可访问，再提交引用该媒体的日志或代码。若同一次推送，GitHub Pages 会先上传再构建，但 EdgeOne 可能提前发布页面；必须核对上传与主站两端均成功。
3. **手动全量同步**：在 GitHub Actions 中运行 `Upload Psykeidos media to R2`，必须选择 `main` 分支。使用 `aws s3 sync`，按工具的大小/时间等判断同步，不是逐对象内容哈希校验，也不自动删除 R2 历史对象。失败重试后重新检查缺失地址。
4. **普通代码或内容更新**：继续走原有 Astro 全站构建与部署流程；若没有媒体变更，不上传对象，但 push 触发的 GitHub Pages 工作流仍验证 R2 凭据。

### 媒体命名、缓存和安全

- 本地相对路径由 `devlogAsset()`、`getResponsiveMedia()` 等统一解析；不要在日志中手写新的 R2 对象 URL 或直接修改生成的 dist。源码与线上对象的相对文件名须一致，包括大小写。
- 同一媒体的新版本使用新文件名（版本号/日期/内容标识），避免同名覆盖遇到 CDN 或浏览器旧缓存。现有上传 Cache-Control 为 `public, max-age=86400, s-maxage=604800`；如确需覆盖同名，核对边缘缓存与实际内容，不仅检查 HTTP 状态码。
- 公共桶只允许公开读取已获发布授权的媒体；不可上传 Unity/Blender 原工程、私人素材、凭据或未获授权候选。旧对象不随 Git 删除自动清理；清理需单独审计历史引用。
- CORS 已允许 `https://leftjun.com`、`https://www.leftjun.com` 的 GET/HEAD 与 Range；正常图片和视频播放使用正式域名，不将临时 r2.dev 地址作为生产依赖。不要为解决上传问题扩大 Token 到全账户权限。

### 发布验收与回退

1. 检查提交 SHA、GitHub Actions 的 build/deploy 与 R2 上传结果；若为 EdgeOne，核对生产部署指向同一 SHA。
2. 先请求 GitHub Pages 镜像的中英文目标页面、图片与视频，核对本轮内容、R2 URL、HTTP 200、媒体类型及视频 Range 206；再独立检查实际主域名。必要时使用不重复的查询参数区分旧缓存；同名媒体还需核对内容。
3. 构建前执行 `npm test`、`npm run validate:content`、`npm run validate:media`、`npm run check:site`；构建后执行产物裁剪及 `npm run check:links`。裁剪发现旧路径时先修引用，不绕过检查。
4. 若媒体上传失败，先恢复上传或重新同步，再验收；若主站发布失败，保留上一个生产版本，已确认额度限制则按分级交付规则延期，实际代码故障则通过正常提交修复或使用平台已知成功的版本回退。不得清空 R2、删除源素材、强推 main 或为掩盖部署失败修改 DNS。回退到迁移前版本时必须同时恢复其原媒体打包方式。

GitHub 仓库的 Actions Repository Secrets `R2_ACCESS_KEY_ID` 和 `R2_SECRET_ACCESS_KEY` 已配置。当前使用的 User API Token 为 `leftjun-assets-uploader-20261204`，仅授予 `leftjun-assets` bucket 的 `Object Read & Write` 权限，有效期至 2027-12-04；旧 Token `leftjun-assets-uploader` 已在两个 Secret 更新后撤销。凭据只保存在 GitHub Secrets，不得提交到仓库或写入公开日志。以后轮换 Token 时需同步更新这两个 Secret。

首次迁移于 2026-12-04 至 12-05 完成，R2 前缀下共核验 1,876 个对象、约 590.42 MiB；初次构建逐一验证 908 个不同远程 URL 返回 HTTP 200。正式发布提交 `23c6e4b`：156 项单元测试通过、607 页、954 个本地链接目标；生成产物引用 1,096 个不同 R2 地址（已核对源文件存在），裁剪 1,869 个文件、584.60 MiB，最终产物约 243.53 MiB。GitHub Actions `47498739782` 与 EdgeOne `dpbuqe6j97zg` 均成功，EdgeOne 已用于生产；2026-12-05 主域名及镜像日志首页均 HTTP 200 且无旧媒体路径。以上为本次验收快照，不是未来构建的固定数量。

## 2026-11-06 自动部署修复

Git 自动部署开关和 main 分支关联正常，但 EdgeOne 实际使用 Node 22.21.1，低于 Astro 7.4.1 要求的 22.22.0，导致构建失败。已将平台 Node 版本调整为 24.18.0，并同步 .nvmrc、根包及锁文件的版本要求、GitHub Actions。今后升级 Astro 时需同时核对平台运行时版本。
