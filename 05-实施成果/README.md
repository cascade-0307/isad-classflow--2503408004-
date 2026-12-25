# ClassFlow 阶段五实施成果（A1 + A4）

- **版本 / 日期**：v1.1 / 2026-12-18
- **设计依据**：`04-详细设计.md`（最新版，术语表、IF-N01 / IF-N02 / IF-N03、§5.4 正确率口径、§2.5 归档目录命名）；D1–D3 只作范围与编号基线。
- **运行副本**：`classflow-test/`（本目录的上级），本地静态服务器运行；**不做线上部署、不 push、不写线上数据库**。

## 一、实施范围

| 项 | 内容 | 对应编号 |
| --- | --- | --- |
| A1 名单导入健壮性 | 全量重复学号检测与预览高亮、8–12 位学号格式与原始行号、专业缺省「未填写」、成功 / 跳过汇总 | FR-01–FR-04、FR-11、IF-N01、M12 / M13 |
| A4 答题统计增强 | 各选项答卷记录数与占比、正确率、无答卷空状态、假名化 CSV 导出、500 条上限提示 | FR-05–FR-09、IF-N02 / IF-N03、M42 / M43 / M44 |

**明确不做**：A2 云端互动可靠性改造、A3 教师身份改造、PPT / 数字教材嵌入、自动同步、自动写 GitHub、新增云端方法、改云端表结构、改 `cf_classroom` / `cf_archive_audit`、`IF-N04` 弹幕导出、服务端校验、幂等键、自动重试。`classflow-cloud.js` 的八个云端方法与 `poll()` **一行未改**。

## 二、修改文件与实现位置

| 文件 | 状态 | 说明 |
| --- | --- | --- |
| `classflow.js` | **修改** | 1471 行（v1.0 基线 1143 行），sha256 `6bc31b0b975d9e82df002146b06e1a2810e13f67a71d8f6b0f6975a730f9a244`（2026-12-19 复核修订后）；含 4 处边界修正：原始物理行号、选项缺失不兜底、空值/答案键范围校验、空昵称拒绝导出 |
| `classflow-cloud.js` | 未修改 | sha256 `68edbeefc5922a5e4b85a35e21ffab6f4a859c8cbac72f73162bfe9288607d20` |
| `app.js` / `style.css` / `index.html` / `html教材/index.html` / `选课名单.json` / `vendor/` | 未修改 | 脚本加载顺序不变、无新增依赖 |

**2026-12-19 复核修订（4 处代码边界，仅改 `classflow.js`）**

| 边界 | 修订内容 | 对应测试 |
| --- | --- | --- |
| A1 原始物理行号 | `parseRosterText()` 不再丢弃物理行信息：保存每条数据对应的原始物理行号到 `parsed.rowLines`（纯空白物理行被跳过但不位移行号）；`rowIndexOf()` 优先取 `rowLines[i]` | `validate-roster-test.js` 新增 6 项（如重复报第 6 行、非法报第 7 行） |
| A4 选项缺失不兜底 | `showStats()` 的统计准备抽为 `statsModel(list, q, answerIndex)`：`parseOptions(q.options)` 为空 / 解析失败时置 `noOptions`，显示「无法取得题目选项数据，暂不能计算统计」，不再默认四选项 | `validate-stats-test.js` 新增 5 项 |
| A4 空值 choice / 答案键范围 | 新增 `intIndex()`：先排除 `null / undefined / "" / 空白 / 布尔`，再判整数与范围；答案键须为 `0 ≤ answerIndex < 选项数` 的整数，否则按无答案键不计算正确率 | 新增 11 项 |
| CSV 空昵称 | `exportAnswersCsv()` 把空 / 空白 `display_name`、空 `created_at`、空 `choice` 都作为必要字段缺失 → 抛错终止导出；不再把多个空昵称映射到同一假名化标识 | 新增 5 项（负例均 PASS，消息含「已终止导出」） |

**A1 实现位置（均在 `classflow.js`）**

| 位置 | 作用 |
| --- | --- |
| `rowIndexOf(parsed, i)`（新增） | 原始行号换算：`下标 + (hasHeader ? 2 : 1)`；解析函数会过滤纯空白物理行，故按解析后数据行序列换算 |
| `validateRoster(parsed, mapping, opts)`（新增，IF-N01） | 全量校验 `parsed.rows`，返回 `{list, issues, summary}`；`issues[]` 含 `rowIndex` / `type` / `reason`；`summary` 含 `added` / `skipped` / `byType`。第三参 `opts={mode, existing}` 为实现 D3 M13「append 模式下现有名单也算重复」的最小调整，前两参与返回值职责不变 |
| `readMapping()` / `readImportMode()`（新增） | 预览与确认导入共用同一套列映射与模式 |
| `importSummaryHtml()` / `outsideIssues()`（新增） | 汇总与「预览切片外异常」列表，预览区和完成弹窗共用 |
| `renderPreview()` | 预览模块负责按 `issues[].rowIndex` 高亮（红=跳过类、黄=系统补全），新增行号列、行号偏移说明、汇总反馈区；下拉框 / 导入模式变更时重新校验；预览仍只渲染前 8 行，异常检测覆盖全量 |
| `confirmImport()` | 复用同一校验结果；重复记录跳过、不写入、不覆盖；空行计入 `skipped` |
| `showImportSuccess()` | 完成弹窗必显「成功 N 行 / 跳过 M 行」，列出主要原因与数量、逐条跳过行号 |

**三类边界**：只对**原始学号**判 `/^\d{8,12}$/`；空学号有姓名时生成占位编号 `—N` 并豁免格式校验；学号与姓名均空判「空行」。专业缺省属正常处理，计入 `issues[]` 供标注，但**不计入 `skipped`**。

**A4 实现位置（均在 `classflow.js`）**

| 位置 | 作用 |
| --- | --- |
| `ANSWER_KEY_STORE` / `readAnswerKeyMap()` / `saveAnswerKey()` / `getAnswerKey()`（IF-N03） | 教师端本地答案键缓存「题目 ID → answer_index」，`localStorage` 持久化、刷新可读；未缓存返回 `null` |
| `wireFoot()` 的 `livePublish` 分支 | IF-C04 的 `.select()` 不返回 `answer_index`，故在发布成功的调用点按 IF-N03 本地留存答案键；学生端 `fetchQuestions()` 字段不变 |
| `wireFoot()` 新增 `exportCsv` 分支 / `exportCurrentAnswersCsv()` | 导出按钮与下载流程，失败给明确提示 |
| `refreshTeacherList()` | 缓存 IF-C05 题目（含 `options`，不含答案列）供 `showStats()` 判定有效答卷记录数 |
| `csvCell()` / `randomHex8()` / `buildAnonMap()` / `exportAnswersCsv()`（IF-N02） | RFC 4180 转义、本次导出范围内按 `display_name` 生成随机假名化标识、生成 **UTF-8 BOM + CRLF** 的 `Blob` |
| `two()` | 四舍五入保留两位小数，占比与正确率共用 |
| `showStats()` | 按 D4 §5.4 重写：分母为**有效答卷记录数**（`0 ≤ choice < parseOptions(q.options).length`）、越界单独提示、无答案键不计算正确率、零答卷空状态、500 条上限提示、明细列表保留 |

## 三、运行与验证方法

```bash
# 在 classflow-test/ 下
python -m http.server 8765 --bind 127.0.0.1        # 不要用 file://
# 浏览器打开 http://127.0.0.1:8765/html教材/index.html（首次打开前清空该源 localStorage）

node --check classflow.js
node --check classflow-cloud.js
node 05-实施成果/test-data/validate-roster-test.js    # A1 逻辑验证：检查总数 28（含 6 项物理行号边界），PASS 输出 27 行
node 05-实施成果/test-data/validate-stats-test.js    # A4 逻辑验证：检查总数 59（含边界 21 项），PASS 输出 58 行
# 真实浏览器（Chrome --headless=new --remote-debugging-port=9222）：
node 05-实施成果/test-data/cdp-verify.js              # 50 项，输出 4 张真实截图
```

**测试专用 bootstrap**：`test-data/mock-bootstrap.js` 由 CDP 在页面加载前注入，锁定 `window.ClassFlowCloud` 为本地 mock、阻断一切非同源 fetch、不比对教师口令、不加载 SDK；`test-data/answers-mock.json` 描述按题目分组的虚构答卷，500 条场景由 bootstrap 按文件内规则生成。**业务源码 `classflow.js` 内不含任何 mock 或测试数据**。CF 悬浮条 → 名单 / 互动 即可操作；A4 统计位于教师端「已发布题目 → 答题统计」，导出按钮在统计弹窗底部。

## 四、交付物结构

```
05-实施成果/
├── README.md                         本文件
├── src/classflow.js                  与运行文件哈希一致的副本
├── test-data/
│   ├── roster-mock.csv               虚构名单（11 数据行，构成见验证记录）
│   ├── answers-mock.json             虚构答卷场景（normal/empty/noAnswerKey/limit500/csvEscape）
│   ├── mock-bootstrap.js              测试专用浏览器注入脚本
│   ├── validate-roster-test.js        A1 Node 逻辑验证
│   ├── validate-stats-test.js         A4 Node 逻辑验证
│   └── cdp-verify.js                  真实浏览器 CDP 验证
├── test-results/
│   ├── 验证记录.md                    逐项预期 / 实际、环境、未验证原因
│   ├── A1-名单导入预览.png            真实浏览器截图
│   ├── A1-导入完成汇总.png            真实浏览器截图
│   ├── A4-答题统计.png                真实浏览器截图
│   └── A4-CSV导出.png                真实浏览器截图（导出操作 + toast）
└── archive-example/
    └── isad-2026-12-18-01/          按 D4 §2.5 目录规范，全部虚构且已假名化
        ├── manifest.json             元数据（假名化完成标记 true，文件清单不含 danmaku.csv）
        ├── roster.json                假名化样例
        ├── attendance.json            假名化样例
        └── answers.csv                浏览器真实导出的原始字节（BOM+CRLF，1 表头 + 11 数据行）
```

## 五、文档冲突及处理（§1.4）

| # | 冲突 / 差异 | 影响 | 处理依据 |
| --- | --- | --- | --- |
| 1 | D3 §5.3 IF-N02 表头第 4 列为「匿名标识」；D4 §2.5 字段规范表与术语说明为「假名化标识」 | CSV 表头字符串 | 指令「设计依据以最新版 `04-详细设计.md` 为准」「IF-N02 字段与 D4 §2.5 一致」→ 采用**「假名化标识」**；D3 文档不修改，仅记录 |
| 2 | D2 NFR-04 写「正确答卷记录数 / 总答卷记录数」；D4 §5.4 明确为「÷ 有效答卷记录数」且越界不计入分母 | 正确率数值 | 指令 3.2.2「严格按 D4 §5.4」→ 采用**有效答卷记录数**；占比按同一组分母 |
| 3 | D4 §2.5 归档目录树与 `manifest.json` 示例「文件清单」含 `danmaku.csv`（D4 自标「设计新增·待实现」IF-N04） | 归档样例文件清单 | 指令 1.3 明确不做 IF-N04、8.3 要求样例不含 `danmaku.csv` → 样例清单只列三个文件；属**范围收敛**，不改 D4 |
| 4 | D3 IF-N01 签名为 `(parsed, mapping)`，D3 M12↔M13 又要求 append 模式与现有名单比对 | 接口签名 | 允许最小调整：增可选第三参 `opts={mode, existing}`，前两参与 `{list, issues, summary}` 职责不变，原因记录于此 |
| 5 | D2 TC-08 未覆盖 `answerIndex === null` 时「是否正确 = 未知」（D4 §6.2 遗留项） | 测试覆盖 | 本轮已实现并由 CDP 实测；**D6 需补 TC-08 检查点**，不在本轮改 D2 |

## 六、未实现 / 未验证事项

**尚未实现的 D4 设计**：`cf_classroom` / `cf_archive_audit` 两张新增表与 DDL、列级 REVOKE / RLS、服务端身份校验与一次性课堂码、幂等键与自动重试、A2 连续失败降级 / 可见性补拉、`IF-N04` 弹幕导出与 `danmaku.csv`、自动写 GitHub / 自动同步。

**尚未验证**：
1. **NFR-09 后端列级权限仍为「尚未验证」**：本轮不连接线上数据库、不查控制台权限规则，无法核实公开凭据直查 `answer_index` 是否返回 42501；D6 TC-14 无核验条件时如实填「尚未验证」。
2. **无头 Chrome 下载未落盘**：`answers.csv` 未生成物理下载文件，导出内容以浏览器真实 `Blob` 原始字节核验并写入 `archive-example/`；2026-12-25 已在有头浏览器人工补拍 `test-results/A4-下载栏.jpg` 与 `A4-CSV内容视图.png`，原「待人工补拍」事项关闭。
3. 真实云端八个方法、`poll()` 两路 2 秒轮询与 500 条真实截断均未在生产数据上验证（本轮全部走本地 mock，符合安全边界）。
4. 假名化映射表存放与跨次导出一致性、IF-N03 缓存清理时机未定稿（映射表不落盘、不进仓库，跨次导出不保证一致）。
5. IF-N03 缓存为**教师端本地方案**，不是后端权限隔离；不把前端隐藏 / `localStorage` / 界面角色判断表述为可靠后端鉴权。
