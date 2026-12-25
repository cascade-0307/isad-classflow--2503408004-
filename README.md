# ClassFlow 期末上机考试交付仓库（isad-classflow）

> **D1–D4 在哪里？** 在 [`docs/`](docs/) 文件夹里，不在根目录：
> - D1 规划与可行性 → [`docs/01-规划与可行性.md`](docs/01-规划与可行性.md)
> - D2 需求分析 → [`docs/02-需求分析.md`](docs/02-需求分析.md)（用例图 [`docs/02-用例图.png`](docs/02-用例图.png) / [`docs/02-用例图.puml`](docs/02-用例图.puml)）
> - D3 总体设计 → [`docs/03-总体设计.md`](docs/03-总体设计.md)
> - D4 详细设计 → [`docs/04-详细设计.md`](docs/04-详细设计.md)
>
> 根目录的 `05-实施成果/`、`06-测试报告.md`、`07-部署交付.md`、`08-AI交互过程证明.md` 即 D5–D8。**D1–D8 全部在这一个仓库里**，文件夹只是整洁分类，未缺少任何交付物。
>
> 本仓库已汇集 D1–D8 全部交付物（`docs/01`–`04`、`05-实施成果/`、`06-测试报告.md`、`07-部署交付.md`、`08-AI交互过程证明.md` + `08-AI交互过程证明/` 两份原始对话导出与逐条索引）。现场演示步骤见 `DEMO.md`；D8 定稿与一次人工归档已做本地 commit，远程到账以 `git ls-remote origin refs/heads/main` 核验为准。

## 一、目录结构

```text
classflow-final/                     ← 建议整体作为 GitHub 仓库根（isad-classflow-<学号>）
├── docs/                            课程文档：D1–D4 最新版（自 WorkBuddy 工作目录复制）
│   ├── 01-规划与可行性.md             D1
│   ├── 02-需求分析.md                 D2
│   ├── 02-用例图.png / .puml          D2 用例图
│   ├── 03-总体设计.md                 D3
│   └── 04-详细设计.md                 D4（含最新修订：四类证据、14 字段、场次目录、审计表未来扩展）
├── html教材/index.html               本地运行入口（加载 app.js → classflow-cloud.js → classflow.js）
├── index.html                        根入口跳转页
├── classflow.js                      ★ 本期唯一修改的业务文件（A1 + A4）
├── classflow-cloud.js                未修改（八个云端方法、poll 与基线一致）
├── app.js / style.css                未修改
├── 选课名单.json                     空模板（无真实学生数据）
├── vendor/                           xlsx.full.min.js、workbuddy-cloud-sdk.global.js（本地依赖，原样保留）
├── 05-实施成果/                      D5 交付物（README、src、test-data、test-results、archive-example）
├── 06-测试报告.md                    D6 测试报告
├── 07-部署交付.md                    D7 部署交付（现场演示记录由本人按 §1.6 如实填写）
├── 08-AI交互过程证明.md              D8 主文档（工具/模型、索引、分工、理由、核验）
├── 08-AI交互过程证明/                D8 附件：01-workbuddy/、02-deepseek-harness/、索引.md
├── DEMO.md                          课堂现场演示手册
├── CHANGELOG.md                     版本与改动记录
└── .gitignore
```

## 二、本地运行（只在本地，不连线上数据库、不调用上传）

```powershell
cd classflow-final
python -m http.server 8765 --bind 127.0.0.1
# 浏览器打开 http://127.0.0.1:8765/html教材/index.html （用 localhost/127.0.0.1，不要 file://）
# 首次打开前在 DevTools Console 执行 localStorage.clear() 后刷新，避免残留身份触发云端轮询
```

- 右下角「CF ClassFlow」悬浮条：**名单**（A1 导入、考勤）、**互动**（答题统计、发布题目）、**弹幕**（本机弹幕）、**练习**、**上传**（v1.0 原功能，**测试时不要点击**，会指向课程仓库生产分支）。
- A1 测试数据：`05-实施成果/test-data/roster-mock.csv`（11 行虚构名单：正常/重复/7 位/13 位/含字母/空专业/空行）。
- A4 统计：需要本地 mock 注入，见 `05-实施成果/README.md` 与 `test-data/mock-bootstrap.js`、`test-data/cdp-verify.js`；业务源码不含 mock。

## 三、自动化验证（在 classflow-final 根目录执行）

```powershell
node --check classflow.js
node --check classflow-cloud.js
node 05-实施成果/test-data/validate-roster-test.js    # A1 逻辑验证
node 05-实施成果/test-data/validate-stats-test.js    # A4 逻辑验证
# 真实 Chrome 验证（需 8765 服务器 + 带 --remote-debugging-port=9222 的无头 Chrome）：
node 05-实施成果/test-data/cdp-verify.js
```

## 四、安全边界（必须遵守）

- 全程使用虚构名单与本地 mock 答卷；不读取、不输出、不提交 PAT / 密钥 / 教师口令。
- 不调用 GitHub 上传、不向课程线上分支写入、不连接或写入线上生产数据库、不改云端表结构。
- NFR-09 后端列级权限结论保持「尚未验证」；前端隐藏与本地答案键缓存不构成后端权限隔离。

## 五、尚未完成 / 后续要补充

- D8 AI 交互过程证明已补齐：`08-AI交互过程证明.md` + `08-AI交互过程证明/01-workbuddy/`、`02-deepseek-harness/` 两份原始对话导出（24 + 63 条提问）+ `索引.md` 逐条索引；**学生本人填 `学生：` 行的学号-姓名**，并把本轮文档定稿 push 到学生仓库。
- D7 §1.6 的课堂现场演示记录为空白模板，待课堂现场完成后如实填写；一次人工归档 commit 已于 2026-12-25 完成（`f19f744`，`data/classroom/isad-2026-12-18-01/`，虚构样例数据）。
- D8 已覆盖 Week 14–16 的关键 AI 交互（工具/模型与时间、提问原文与回复要点、人机分工、采纳修改弃用理由、核验记录）；原始记录为真实会话导出，未事后补造，课堂演示后如有新交互再按时间顺序追加编号。
- 现场演示与验证通过后，才在课程仓库新建 Issue 提交完整仓库 https 链接、D8 路径与现场验证情况（标题 `[期末上机] <学号>-<姓名>`）。
- `05-实施成果/README.md` 的「未实现 / 未验证事项」列出的内容：NFR-09 权限「尚未验证」、真实云端交互仅走 mock；无头 Chrome 未落盘的下载栏 / CSV 内容视图截图已于 2026-12-25 人工补拍（`A4-下载栏.jpg`、`A4-CSV内容视图.png`）。

## 六、Git 与 GitHub 提交建议

- 本目录已 `git init` 并在本地分支 `main` 提交；**已配置 `origin`（学生自建仓库）并推送过**，远程 `main` 曾到 `7893590`，2026-12-24 已 fetch 并合并该分叉（`4da0626`）。本轮新增 `f19f744`（人工归档）、D8 格式重排与文档状态收口；2026-12-25 推送后远程 `main` 已到 `f3ea448`，与本机 `HEAD` 一致、工作区干净。
- 首次推送示例（本仓库已配置，无需重复执行）：
  `git remote add origin https://github.com/<你的用户名>/isad-classflow-<学号>.git`
  `git push -u origin main`
- 提交前可再次检索敏感信息：`git grep -n -I -E "ghp_|github_pat_|Bearer " -- .` （应无匹配），并确认无真实名单 / 账号 / 口令。
- **不要**把 `.workbuddy/`、临时备份、`vendor` 之外的大文件或真实学生数据加入仓库；本仓库未包含课程原仓库的 `images/`、`media/`、`2026作业空间/` 等无关内容。
