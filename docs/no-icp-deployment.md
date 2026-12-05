# 主站部署与旧部署记录

本文按 2026-11-06 仓库配置整理。主站使用 Astro 静态构建，发布目标为 https://leftjun.com。

## 当前构建配置

在仓库根目录执行：

- Node.js：`24.18.0`（`.nvmrc` 与 EdgeOne 构建环境保持一致；依赖要求至少 Node `22.22.0`）。
- 安装依赖：`npm ci`。
- 构建：`npm run build:site`。
- 输出目录：`apps/site/dist`。
- Astro 站点地址：`https://leftjun.com`。

旧文档中的 Hugo 构建命令、`public` 输出目录、Hugo 环境变量及子模块安装命令已不适用于当前站点。

## 发布入口

向 GitHub 的 `main` 正常推送后，现有 `.github/workflows/astro-pages.yml` 会运行测试、依赖审计、内容与媒体校验、Astro 检查、构建和链接检查，并部署到 GitHub Pages。也可手动触发该工作流。

仓库同时保留 `vercel.json`，使用 Astro、`npm ci`、`npm run build:site` 和 `apps/site/dist`。这些是仓库配置，不代表已核实 Vercel 当前仍在自动部署。

`edgeone.json` 目前只定义 www 到主域名的重定向，没有记录平台控制台中的构建设置、加速区域或域名绑定。若继续使用 EdgeOne，构建参数应与上面的 Astro 配置保持一致。

发布后应实际检查 `leftjun.com` 上的目标页面与资源。GitHub Actions 成功或备用域名可访问，不能单独证明主域名已经同步。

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
2. **媒体与代码同时更新**：正常运行 Astro 部署工作流；通过 `git diff` 找出本次新增/修改的媒体文件，先上传 R2，再完成构建与 Pages 发布。
3. **手动全量同步**：在 GitHub Actions 中运行 `Upload Psykeidos media to R2`，必须选择 `main` 分支。该操作只补齐对象，不会自动删除 R2 中的历史对象。
4. **普通代码或内容更新**：继续走原有 Astro 全站构建与部署流程；若没有媒体变更，不会执行 R2 上传命令。

GitHub 仓库的 Actions Repository Secrets `R2_ACCESS_KEY_ID` 和 `R2_SECRET_ACCESS_KEY` 已配置。当前使用的 User API Token 为 `leftjun-assets-uploader-20261204`，仅授予 `leftjun-assets` bucket 的 `Object Read & Write` 权限，有效期至 2027-12-04；旧 Token `leftjun-assets-uploader` 已在两个 Secret 更新后撤销。凭据只保存在 GitHub Secrets，不得提交到仓库或写入公开日志。以后轮换 Token 时需同步更新这两个 Secret。

首次迁移于 2026-12-04 完成，R2 前缀下共核验 1,876 个对象、约 590.42 MiB。生产构建验证过 908 个不同远程资源 URL，均返回 HTTP 200；排除 Psykeidos 本地媒体后的 605 页构建成功，部署产物不再包含该目录。

## 2026-11-06 自动部署修复

Git 自动部署开关和 main 分支关联正常，但 EdgeOne 实际使用 Node 22.21.1，低于 Astro 7.4.1 要求的 22.22.0，导致构建失败。已将平台 Node 版本调整为 24.18.0，并同步 .nvmrc、根包及锁文件的版本要求、GitHub Actions。今后升级 Astro 时需同时核对平台运行时版本。
