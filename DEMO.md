# ClassFlow 课堂现场演示手册（DEMO）

> 用途：上课/现场验证时按这一页照做。所有文件路径以 **项目根目录** 为基准：
> `C:\Users\gsn\Documents\deepseek-harness\default-workspace\classflow-final`
> 演示全程只用虚构数据（`测试甲/乙…`、`p-` 假名化标识）；**不要点「云 上传」**，不要连真实云端数据库。
> 详细证据见 `06-测试报告.md`，流程设计见 `07-部署交付.md`，设计依据见 `docs/04-详细设计.md`。

---

## 一、链接清单

| 用途 | 地址 |
|---|---|
| **本地演示（推荐用来演 A1/A4）** | `http://127.0.0.1:8765/html教材/index.html`（需先起本地服务器，见 §二） |
| GitHub 仓库（Issue 要填的完整仓库链接） | `https://github.com/cascade-0307/isad-classflow--2503408004-` |
| GitHub Pages 在线站点（只用来展示「已上线」，可打开首页） | `https://cascade-0307.github.io/isad-classflow--2503408004-/` |
| Pages 设置 / 部署状态 | 仓库页面 → `Settings → Pages`；右栏 `Deployments → github-pages` |
| 仓库里的文档 | `docs/01-规划与可行性.md` … `docs/04-详细设计.md`、根目录 `06-测试报告.md`、`07-部署交付.md`、`08-AI交互过程证明.md` |

---

## 二、演示前准备（3 步，一次做完）

### ① 启动本地服务器（新开 PowerShell，窗口别关）
```powershell
cd "C:\Users\gsn\Documents\deepseek-harness\default-workspace\classflow-final"
python -m http.server 8765 --bind 127.0.0.1
```
看到 `Serving HTTP on 127.0.0.1 port 8765` 即成功。

### ② 打开页面、清空旧状态
1. Chrome 地址栏打开：`http://127.0.0.1:8765/html教材/index.html`
2. 页面右下角出现「**CF ClassFlow**」小条。
3. 按 `F12` → 顶部点 **Console** → 输入这行并回车：
   ```
   localStorage.clear()
   ```
4. 按 `F5` 刷新页面 → 再按 `F12` 关掉控制台。

### ③ 手边要用的两份文件（在 `05-实施成果\test-data\` 文件夹，完整路径如下）
- 名单：`C:\Users\gsn\Documents\deepseek-harness\default-workspace\classflow-final\05-实施成果\test-data\roster-mock.csv`
- mock：`C:\Users\gsn\Documents\deepseek-harness\default-workspace\classflow-final\05-实施成果\test-data\mock-bootstrap.js`

> 用记事本打开它们的命令（在 PowerShell 里执行）：
> ```powershell
> notepad "C:\Users\gsn\Documents\deepseek-harness\default-workspace\classflow-final\05-实施成果\test-data\roster-mock.csv"
> notepad "C:\Users\gsn\Documents\deepseek-harness\default-workspace\classflow-final\05-实施成果\test-data\mock-bootstrap.js"
> ```
> 也可以在资源管理器地址栏粘贴 `05-实施成果\test-data` 的完整路径进文件夹后右键 → 打开方式 → 记事本。

---

## 三、A1 名单导入演示（约 2 分钟）

1. 打开 `roster-mock.csv`（记事本）→ `Ctrl+A`、`Ctrl+C` 复制全文。
2. 页面点右下角「CF ClassFlow」→ 点「**名 名单**」。
3. 在大文本框 `Ctrl+V` 粘贴 → 点「**解析并预览**」。
4. 对着屏幕念：
   - 第 5 行 `测试丁` 红底「**重复学号**」；
   - 第 6 行（7 位）、第 7 行（13 位）、第 8 行（含字母 O）红底「**非法学号**」并带原始行号；
   - 第 4 行 `测试丙` 专业为空 → 黄底「**系统补全**」（填「未填写」）；
   - 反馈区「**成功 5 行 / 跳过 6 行**」＋原因「重复学号 2、非法学号 3、空行 1」；
   - 下方「**切片外异常**」列出第 10、11 行（预览只显示前 8 行，校验是全量）；
   - 「预览表只显示前 8 行，异常在反馈区列全，不是丢了。」
5. 点「**确认导入**」→ 弹窗「✓ 成功 5 行 / 跳过 6 行」＋逐条跳过行号与原因。
6. 点「**查看全班名单**」→ 5 人：`测试甲` 只有 1 条、`测试丙` 专业「未填写」。
7. 点右上角 × 关闭。

**不要粘贴的内容**：不要点「上传到线上仓库」。只能粘贴虚构名单。

---

## 四、A4 答题统计演示（约 4 分钟）

1. 打开 `mock-bootstrap.js`（记事本）→ `Ctrl+A`、`Ctrl+C` 复制全文。
2. 浏览器按 **F12** → Console → `Ctrl+V` 粘贴后回车（若提示「不要粘贴」→ 先在 Console 输入 `allow pasting` 回车，再粘贴）。
3. 在 Console 依次输入下面两条，每条回车：
   ```
   window.__CF_MOCK
   window.__CF_MOCK.enterAsTeacher()
   ```
   第一行应打印一个对象（含 `blocked: []`、`answers`、`questions`）；第二行返回 `{role:'teacher', ...}`。
4. 按 `F12` 关掉控制台 → 点「CF ClassFlow」→ 点「**互 互动**」→ 直接进「课堂互动 · 教师端」（下方 5 道题 #101–#105）。
5. 点 **#101** 的「**答题统计**」，对照念：
   - 「题目 #101 · 共 11 份作答（答卷记录数，非学生人数）· 有效 10 份」；
   - 红字「**异常选项记录 1 条**（choice 越界，不计入占比与正确率的分母）」；
   - **A 4 条（40.00%）、B 2 条（20.00%）、C 2 条（20.00%）、D 2 条（20.00%）**；
   - 「**正确率 40.00% · 正确答卷记录 4 / 有效答卷记录 10 · 答案键 A**」；
   - 「同一昵称『测试甲』连提 2 次 = 2 条记录，不去重、不冒充学生人数。」
6. 点「**导出 answers.csv**」→ 浏览器下载 → 用 Excel 打开：
   - 表头：`题目 ID, 选项, 是否正确, 假名化标识, 提交时间`；
   - 1 行表头 + 11 行数据；
   - 假名化标识是 `p-` 开头的随机串，同昵称同串；
   - **没有**「测试甲」等昵称、学号、姓名；
   - 越界行选项显示 `7`、是否正确「否」。
7. 点「**返回教师端**」回到题目列表，依次点：
   - **#102** → 「共 0 份作答 · 有效 0 份」＋「本题暂无有效作答记录，暂不显示占比与正确率」，没有 `0.00%`、没有 `NaN`；
   - **#103** → 「**缺少正确答案数据**：本地无该题答案键，不计算正确率、不显示 0%」，没有「正确率 x%」；
   - **#104** → 黄色提示「**当前统计结果可能不完整** · 原因：fetchAnswers() 上限 500 条，超出部分被静默截断；本期不做分页、不声称已解决」；A/B/C/D 各 125 条（25.00%），正确率 25.00%。
8. 每次看完点「返回教师端」，最后点 × 关闭。

> **刷新页面后 mock 会失效**：要重新粘贴一次 `mock-bootstrap.js` 并执行 `enterAsTeacher()`。

---

## 五、演示证据与文档（约 1 分钟，口头）

| 展示内容 | 文件 / 位置 |
|---|---|
| 16 条测试用例、执行记录、3 个缺陷、7 条回归 | `06-测试报告.md` |
| 部署、人工归档四步、回滚、监控、时间日志 | `07-部署交付.md` |
| 实施说明与 A1/A4 实现位置 | `05-实施成果/README.md`、`CHANGELOG.md` |
| 真实截图（6 张）| `05-实施成果/test-results/` 下 `A1-名单导入预览.png`、`A1-导入完成汇总.png`、`A4-答题统计.png`、`A4-CSV导出.png`（D5 CDP 产出），以及 12-25 人工补拍的 `A4-下载栏.jpg`、`A4-CSV内容视图.png` |
| 设计依据 | `docs/04-详细设计.md` §2.5 / §4.2 / §5.4 / §6.1；D2 `docs/02-需求分析.md` FR-01–09 |
| 仓库提交记录 | `https://github.com/cascade-0307/isad-classflow--2503408004-/commits/main` |
| AI 交互过程证明（D8，含两份原始对话导出与逐条索引） | `08-AI交互过程证明.md`、`08-AI交互过程证明/` |

**开场一句话**：「ClassFlow v1.0 是演示原型，本期只做 A1 名单导入健壮性 + A4 答题统计增强两个增量；没改云端的 `classflow-cloud.js`（哈希一致）、没加服务端；测试用本地 mock，不碰线上数据。」

---

## 六、常用命令（排错 / 复核时用）

```powershell
# 进入项目
cd "C:\Users\gsn\Documents\deepseek-harness\default-workspace\classflow-final"

# 语法与逻辑测试
node --check classflow.js
node --check classflow-cloud.js
node 05-实施成果/test-data/validate-roster-test.js
node 05-实施成果/test-data/validate-stats-test.js

# 查看与远程是否一致（本地 HEAD 要等于 GitHub main）
git log --oneline -4
git rev-parse HEAD
git ls-remote origin refs/heads/main
```

---

## 七、最容易卡住的地方

| 现象 | 处理 |
|---|---|
| 找不到 `roster-mock.csv` | 资源管理器地址栏粘贴 `C:\Users\gsn\Documents\deepseek-harness\default-workspace\classflow-final\05-实施成果\test-data` 回车；看不到扩展名时「查看 → 显示 → 文件扩展名」 |
| 双击 `.csv` 打开成别的程序 | 右键 →「打开方式」→ 记事本 |
| 页面打不开（404 / 无法连接） | 本地服务器窗口没开或被关了；回 §二① 重新启动 |
| Console 粘贴不进去 | 先输入 `allow pasting` 回车，再粘贴 |
| 点「互 互动」出现的是「进入课堂」表单而不是教师端 | `mock-bootstrap.js` 没注入成功；重做 §四 的 1–3；确认 `window.__CF_MOCK` 能打印出对象 |
| 刷新后统计没了 / 变成要口令 | 刷新使 mock 失效：重新粘贴 `mock-bootstrap.js` → `enterAsTeacher()` → 再点「互 互动」 |
| 看到了 `0.00%` 或 `NaN` | 一定不是正常演示路径；记录现象并说明是异常，不要继续 |
| 章节链接 404 | 最小部署只带首页 `html教材/index.html`，属预期；说明即可 |

**禁止**：点「上传」、开真实云端、把 PAT / 口令写进任何地方、在演示中使用真实学生数据。
