# CHANGELOG

## v1.1 — 2026-12-18

**提交语义**：`feat(classflow): implement roster validation and answer statistics`（本地 commit，不 push、不碰课程线上分支）

### 改动文件

| 文件 | 状态 | 说明 |
| --- | --- | --- |
| `classflow.js` | 修改 | 1143 → 1417 行（内容 +332 / -58）；sha256 `6ec9d853a2bdecf246aba354531582935f6fa3606eb09fade0708d37a49fe946`；副本见 `05-实施成果/src/classflow.js`（哈希一致） |
| `classflow-cloud.js` | **未修改** | sha256 `68edbeefc5922a5e4b85a35e21ffab6f4a859c8cbac72f73162bfe9288607d20`（八个云端方法与 `poll()` 均未改） |
| `app.js` / `style.css` / `index.html` / `html教材/index.html` / `选课名单.json` / `vendor/` | 未修改 | 脚本加载顺序不变、无新增依赖 |
| `05-实施成果/**` | 新增 | 交付物（README、src 副本、test-data、test-results、archive-example） |
| `CHANGELOG.md` | 新增 | 本文件 |

### A1 名单导入健壮性（FR-01–FR-04、FR-11）

- 新增 `validateRoster(parsed, mapping, opts) → {list, issues, summary}`（IF-N01）：对 `parsed.rows` **全量**校验，`issues[]` 含 `rowIndex`（原始行号）、`type`、`reason`；`summary` 含 `added` / `skipped` / `byType`。第三参 `opts={mode, existing}` 为实现 D3 M13「append 模式下现有名单也算重复」的最小调整，前两参与返回值职责不变。
- `renderPreview()` 按 `issues[].rowIndex` 高亮（跳过类红底、专业补全黄底），新增行号列、行号偏移说明（`下标 + 2` 含表头 / `+ 1` 无表头）、汇总反馈区；下拉框与导入模式变更时重新校验；预览仍只渲染前 8 行，切片外异常在反馈区列出。
- `confirmImport()` 复用同一校验结果：重复学号**跳过、不写入、不覆盖**，空行计入 `skipped`；`showImportSuccess()` 每次（含零异常）显示「成功 N 行 / 跳过 M 行」并列出主要原因、数量与逐条行号。
- 三类边界严格区分：只对原始学号判 `/^\d{8,12}$/`；空学号有姓名时生成占位编号 `—N` 且豁免格式校验；学号与姓名均空判「空行」；专业为空填「未填写」并标注「系统补全」，已有专业不覆盖。
- **改动原因与 D4 依据**：v1.0 的 `renderPreview()` 只切前 8 行且无异常标记，`confirmImport()` 用 `seen` 静默跳过重复；对应 D4 §4.4「导入预览弹窗」、§6.1 异常矩阵、D3 M12↔M13 与 IF-N01 契约。

### A4 答题统计增强（FR-05–FR-09）

- 新增 IF-N03 教师端本地答案键缓存 `saveAnswerKey()` / `getAnswerKey()`（`localStorage`，刷新可读，未缓存返回 `null`），在 `wireFoot()` 的 `livePublish` 调用点留存答案键；**不扩展 `fetchQuestions()` 字段、不改云端方法**。
- 新增 IF-N02 导出链 `csvCell()` / `randomHex8()` / `buildAnonMap()` / `exportAnswersCsv()` / `exportCurrentAnswersCsv()`：RFC 4180 转义、UTF-8 BOM + CRLF、本次导出范围内按 `display_name` 随机假名化、字段顺序 `题目 ID, 选项, 是否正确, 假名化标识, 提交时间`、1 表头 + N 数据行；字段缺失 / 标识为空 / 不支持 Blob 时终止导出并提示。
- `refreshTeacherList()` 缓存 IF-C05 题目（含 `options`）供 `showStats()` 判定有效答卷记录数；`showStats()` 按 D4 §5.4 重写：分母为**有效答卷记录数**（`0 ≤ choice < parseOptions(q.options).length`）、越界单独提示「异常选项记录 N 条」、占比与正确率保留两位小数四舍五入、无答案键显示「缺少正确答案数据」不计算正确率、零答卷显示空状态、返回恰好 500 条提示「当前统计结果可能不完整」并说明 `fetchAnswers()` 上限 500 条（不做分页、不声称解决）。
- 统计口径如实为**答卷记录数**，不声称已实现学生去重；假名化标识不用于身份认证 / 人数去重 / 跨课堂关联。
- **改动原因与 D4 依据**：v1.0 `showStats()` 用整数百分比、按「人」计且硬编码 4 选项；对应 D4 §5.4 正确率公式与口径、§2.5 字段规范、§4.4「答题统计弹窗」、D3 IF-N02 / IF-N03 契约。

### 文档冲突处理

1. D3 IF-N02 表头第 4 列「匿名标识」 vs D4 §2.5「假名化标识」→ 依指令「以最新版 D4 为准」采用**假名化标识**，不改 D3，仅记录。
2. D2 NFR-04「÷ 总答卷记录数」 vs D4 §5.4「÷ 有效答卷记录数」→ 依指令「严格按 D4 §5.4」采用有效口径，越界不计入分母。
3. D4 §2.5 归档示例含 `danmaku.csv`（D4 自标待实现 IF-N04）→ 指令明确不做，样例清单只列三个文件，属范围收敛。
4. D3 IF-N01 签名与 append 模式比对需求 → 增可选第三参，职责不变。
5. D2 TC-08 未覆盖「是否正确=未知」→ 本轮已实现并实测，D6 补检查点，不改 D2。

### 验证命令与输出

```
node --check classflow.js                              → 退出码 0（OK）
node --check classflow-cloud.js                       → 退出码 0（OK）
node 05-实施成果/test-data/validate-roster-test.js    → 退出码 0，22/22 PASS
node 05-实施成果/test-data/validate-stats-test.js     → 退出码 0，38/38 PASS
node 05-实施成果/test-data/cdp-verify.js               → 退出码 0，50/50 PASS（真实 Chrome）
```

源码风格：`const/let` 0、箭头函数 0、模板串 0、`console.log` 0；未新增依赖；五类原有功能回归 5/5 通过。

### 浏览器实测结果

Chrome 159 无头 + CDP，本地静态服务器 `127.0.0.1:8765`，首次打开前清空该源 `localStorage`；云端全部走本地 mock，外部资源 0 个、外部 fetch 0 次。

- A1：11 行虚构名单 → 预览高亮与原始行号、成功 5 / 跳过 6、主要原因（重复 2 / 非法 3 / 空行 1）、切片外异常（行 10、11）、实际写入 5 行、专业「未填写」、重复不覆盖。
- A4：题目 #101 → A4/B2/C2/D2、40.00/20.00/20.00/20.00%、正确率 40.00%（4/10）、异常选项记录 1 条；零答卷空状态；无答案键提示且 CSV「是否正确」=「未知」；500 条上限提示；RFC 4180 转义；导出 Blob 真实字节（536 bytes，BOM `EF BB BF`，1 表头 + 11 数据行，无昵称/学号/姓名/`cf_answers.id`）。
- 截图 4 张：`05-实施成果/test-results/A1-名单导入预览.png`、`A1-导入完成汇总.png`、`A4-答题统计.png`、`A4-CSV导出.png`（真实浏览器画面）。

### 过程化课堂数据如何以文本形式纳入仓库（任务 C）

按 D1 1.4、D4 §2.5 的**人工归档四步**：导出（导出即假名化）→ 人工核验 → 人工放入目录 → 人工语义化 commit。网页端**没有**自动写仓库链路，F6 只是下载文件。

| 要素 | 规范 |
| --- | --- |
| 路径 | 学生自建仓库 `data/classroom/<课堂标识>-<日期>-<场次序号>/`，如 `data/classroom/isad-2026-12-18-01/`（本次样例见 `05-实施成果/archive-example/isad-2026-12-18-01/`） |
| 格式 | 名单 / 考勤为 UTF-8 JSON（可 diff）；答卷明细为 UTF-8 CSV（`\ufeff` BOM + CRLF，一行一条答卷记录，非汇总表）；`manifest.json` 为纯元数据建议项 |
| 字段 | `answers.csv`：`题目 ID, 选项, 是否正确, 假名化标识, 提交时间`；`roster.json`：`序号, 假名化标识, 专业, 状态, 备注`；`attendance.json`：`课堂标识, 假名化标识, 状态, 备注, 更新时间`；`manifest.json`：`课堂标识, 日期, 场次序号, 文件清单, 各文件行数, 字段口径版本, 假名化完成标记, 生成时间, 来源版本` |
| 提交频率 | 每次课堂结束后人工归档一次，一次课堂一次语义化 commit（建议 `data(classroom): 归档 <课堂标识>-<日期>-<场次序号> 课堂过程数据`），不做实时 / 自动提交 |
| 隐私 | 导出时即假名化；禁止写入仓库：答案键 / `explanation` / 教师端答案键缓存 / 假名化标识映射表 / 真实学号姓名清单 / PAT 与密钥字面值；`danmaku.csv` 因 IF-N04 未实现，本期不归档 |

### 未实现 / 未验证事项

- **未实现**：`cf_classroom` / `cf_archive_audit` 两张 D4 新增表与 DDL、列级 REVOKE / RLS、服务端身份校验与一次性课堂码、幂等键与自动重试、A2 降级提示 / 可见性补拉、`IF-N04` 弹幕导出与 `danmaku.csv`、自动写 GitHub / 自动同步。
- **未验证**：NFR-09 后端列级权限仍为「**尚未验证**」（未连线上数据库 / 无控制台权限证据）；无头 Chrome 未生成物理下载文件（已用真实 Blob 原始字节核验；下载栏 / CSV 内容视图截图已于 2026-12-25 人工补拍至 `05-实施成果/test-results/`）；真实云端八方法 / 两路 2 秒轮询 / 真实 500 条截断均走本地 mock；假名化映射表跨次一致性与答案键缓存清理时机未定稿；IF-N03 缓存不是后端权限隔离。

---

## v1.2 — 2026-12-24（文档定稿，无业务代码改动）

### 改动文件

`08-AI交互过程证明.md`、`08-AI交互过程证明/索引.md`、新增 `08-AI交互过程证明/01-workbuddy/workbuddy-原始对话-用户提问与回复.md` 与 `02-deepseek-harness/dsh-原始对话-用户提问与回复.md`、新增 `DEMO.md`；`README.md`、`07-部署交付.md`、本文件（`CHANGELOG.md`）同步状态口径。业务源码 `classflow.js`、`classflow-cloud.js` **未改**。

### 改动原因与依据

- 依考试任务书 1.4 D8 五项要求，把 D8 骨架补成可逐条复核的证明文件：工具 / 模型与时间、提问原文与回复要点、人机分工、采纳 / 修改 / 弃用理由、生成内容核验记录。
- 两份附件为**本机真实会话导出**（WorkBuddy 24 提问 / 53 回复；DeepSeek Harness 63 提问 / 66 回复），仅脱敏本机用户目录与教师口令字面值，未改动提问与回复用词、未事后补造对话；`索引.md` 逐条映射编号与时间。
- 同步修正 README / D7 中「D8 仍为骨架、附件待补录、模型名待填、未配置远端、未推送」等与仓库实况不符的表述；远程 `main` 已到 `7893590`（含网页端 `ecd8ab8`、`7893590` 两次 D7 修改）。

### 验证命令与输出

- `git diff --check`、敏感字面值检索（`ghp_` / `github_pat_` / 教师口令 / `Bearer` 真实值命中 0）。
- 两份附件与 `索引.md` 编号覆盖核对：WorkBuddy `[001]`–`[024]` 24/24、DeepSeek Harness `[001]`–`[063]` 63/63，差集为空；主文档引用编号未越界，表格列数与代码块闭合无异常。
- `git fetch origin` 更新 `origin/main` 至 `7893590`，随后合并该分叉；`07-部署交付.md` 双方均修改过，本地版已包含远程全部实质改动，以本地版解决冲突。

### 未实现 / 未验证事项（延续 v1.1）

NFR-09 后端列级权限仍「尚未验证」；人工归档 commit 演示、课堂现场演示与 D7 §1.6 记录、课程仓库 Issue 提交均**尚未发生**（本段为 2026-12-24 当时状态，后续进展见 v1.3）；本轮文档定稿的 `git push` 待学生本人确认执行；D8 主文档头部的学号-姓名待本人填写。

---

## v1.3 — 2026-12-25（交付状态收口，无业务代码改动）

### 改动文件

`07-部署交付.md`、`08-AI交互过程证明.md`、`README.md`、本文件（`CHANGELOG.md`）同步现场演示完成后的状态口径。此前 `67ea1ec` 已补入 `05-实施成果/test-results/A4-下载栏.jpg`、`A4-CSV内容视图.png` 两张人工补拍截图及对应文档更新；业务源码 `classflow.js`、`classflow-cloud.js` **未改**。

### 改动原因与依据

- 课堂现场演示已于 2026-12-25 完成；修正 D7 §1.5 / §1.6 / §三 / §四 / §六、D8 头部与 §八、README 中「待 push」「学号-姓名待填」「以上尚未进行」「远程 `main` 已到 `7893590`」等与仓库实况不符的表述。
- D7 §1.6 七项现场记录仍由本人按实际情形填写，不由 AI 代填或预填；D8 §八第 6 项须在课程仓库 Issue 提交后方可勾选。
- §三 监控记录表标题改为「人工巡检，已发生项如实填写」，新增 2026-12-25 推送到账核验行；历史行的「待 push」标注为当时状态，不改写历史记录。

### 验证命令与输出

- 远程 `main` 已到 `f3ea448`；`git ls-remote origin refs/heads/main` 与 `git rev-parse HEAD` 一致，`git status -sb` 工作区干净。
- 人工归档 commit `f19f744` 使用虚构样例数据；真实课堂数据未采集，相关巡检指标记为 N/A。

### 未实现 / 未验证事项（延续 v1.1 / v1.2）

NFR-09 后端列级权限仍「尚未验证」；D7 §1.6 现场记录的本人填写与课程仓库 Issue 提交待完成。
