# WorkBuddy 会话原始导出（项目：ClassFlow 期末上机）

- 来源：本机 WorkBuddy 会话记录（sessionId `531657a5-4275-4557-9046-7f2266b433cc`，项目目录 `2026-12-11-18-54-54`）
- 说明：按原始记录逐条转写 **用户提问** 与 **AI 最终文字回复**（`type=message` 的 user / assistant）；工具调用、推理过程与系统提示未纳入本文件。
- 时间：东八区（Asia/Shanghai），来自原始 timestamp 字段。**未改动用词**；仅对原始记录中内嵌的本机用户目录做了路径脱敏。


### [001] 用户 · 2026-12-11 18:55:09

```text
拆解本次考试的内容，依据流程概括出需要完成的任务并列出要点 @"C:\\Users\\gsn\\Downloads\\期末上机考试设计.md"
```

#### 助手回复 · 2026-12-11 18:56:05

这份考试的本质可以一句话概括：**以 ClassFlow v1.0 模糊原型为起点，自主选题做 2 项可运行的优化，同时按信息系统全生命周期走完 7 个阶段、交出 8 份交付物，最后现场演示 + GitHub Issue 提交**。总分 100，加分最高 +10 但封顶 100。

## 一、按流程拆解：三周七阶段要做的任务

**Week 14｜问题定义与分析（40 分，交 D1–D3）**

| 阶段 | 要点（含硬性数量指标） |
|---|---|
| 一 规划与可行性 10 | ≥3 个真实痛点，每个写「现象—影响—证据（文件/函数/操作路径）」；2–3 个目标用 MoSCoW 划分并写 ≥1 项「本期不做」及理由；技术/经济/操作/法律隐私四维各 ≥1 条有依据结论；3 项风险含概率/影响/应对 + 里程碑表 |
| 二 需求分析 15 | 用例图 ≥8 用例、3 类参与者、标 include/extend；6 条用户故事各带 2–3 条可测试验收标准；FR-01…≥10 条（含来源痛点、优先级、对应用例、标注四个重点方向归属）；≥5 条**可度量**非功能需求；追踪矩阵 ≥6 条 Must 需求的「需求→设计→实现→测试用例」四列映射 |
| 三 总体设计 15 | 架构图含浏览器/静态站/云端库/GitHub 仓库/本地存储五部分 + 数据流 + 信任边界；五子系统模块结构图及各自输入输出；三个「为什么」（轮询 vs WebSocket、解析库内置 vs CDN、云端与仓库并存）均写收益/代价；8 个云端方法 + GitHub 上传接口的签名/参数/返回/错误四要素 |

**Week 15｜设计与实施（40 分，交 D4、D5）**

- **阶段四 详细设计 15**：ER 图 + ≥1 张新增表完整 DDL + 课堂数据入仓的文件结构与字段规范（并说明答案列列级权限如何保持）；两张时序图（弹幕归档、发题→作答→统计→入库/入仓）须体现同步、去重、重试、归档；线框稿 + 状态图覆盖 3 种异常态；替换明文口令 `[已脱敏：教师口令字面值]` 的可落地方案（威胁模型 + 残余风险）+ ≥1 项公平机制及判定依据。
- **阶段五 实施 25**：**任务 A 从 A1–A5 任选 2 项（每项 8 分）**——A1 名单导入健壮性、A2 云端互动可靠性、A3 教师身份改进、A4 答题统计增强、A5 自拟（数据入仓/PPT 嵌入/教材嵌入/随机点名等）；每项都要实测截图或运行输出。**B 5 分**：网页端需 `node --check classflow.js` 与 `node --check classflow-cloud.js` 通过，且不破坏 v1.0 五类原功能。**C 4 分**：≥1 次语义化 commit + CHANGELOG 四要素 + 课堂数据入仓路径/格式/字段/频率说明。

**Week 16｜测试与交付（20 分，交 D6–D8）**

- **阶段六 测试 12**：≥12 条用例覆盖正常/边界/异常/安全/兼容五类；≥6 条填实际结果与通过状态并附证据；≥2 个真实缺陷报告；≥5 条 v1.0 回归检查项。
- **阶段七 交付 8**：交付流程（含数据入仓规范、sharecode 传递、Issue 提交方式、**现场演示验证记录**：时间/地点/验证人/功能清单/运行结果/提问答复）；回滚方案；≥4 项监控指标及告警阈值；个人时间日志；D8 完整 AI 交互归档并逐条索引附件。

## 二、三条贯穿全程的主线（最容易漏分的地方）

1. **选题呼应**：四个重点方向（数据入仓 / 公平与智能 / 嵌入 PPT / 嵌入数字教材）建议至少覆盖 2 项，并在需求、设计、实施、测试中前后呼应；选题与示例不同，须在 `02-需求分析.md` 写「本题选题 → 评分点」对应说明。
2. **AI 声明与 D8**：允许用生成式 AI，但须**随项目推进同步留存**（事后补造按学术不端处理）。D8 必含五要素：工具/模型与时间、提问原文与回复要点（原始导出或逐条截图，不能只写摘要）、人机分工表、采纳/修改/弃用理由、核验记录。不得把名单/学号输入公共 AI，不得把未核验输出直接当成果。
3. **提交链路**：自建仓库 `isad-classflow-<学号>`（向判卷人开放）→ 语义清晰 Git commit → **课堂现场演示验证（当场运行、展示 commit 记录与 AI 记录、陈述设计思路与人机流程）** → 在课程指定仓库新建 Issue，标题 `[期末上机] <学号>-<姓名>`，正文含完整 https 仓库链接、D8 在仓库中的路径、演示验证情况。不接受截图/压缩包代替链接。

## 三、红线与加减分

- **一票否决（成绩 0 分）**：AI 使用未如实声明或伪造/补造记录；攻击篡改他人目录或线上生产数据；泄露 PAT/云端密钥（即使测试用）；抄袭或雷同 >60%。另：考试期间**禁止对线上云端生产数据写入/删除**，云端验证须用本地 mock 或教师发放的测试课堂号。
- **常见扣分**：文档与实现不一致每处 −3；缺 D1–D8 任一每项 −5；图无文字说明每处 −1；图文仅有图片无说明的评分点按 50% 计；D8 残缺 −3；未走 Issue 或链接不全 −5 视为未提交；未现场演示即提交不予接收。
- **加分（上限 +10）**：第 3 项改进 +3、四类数据完整入仓 +3、PPT 或教材嵌入 +3、公平/智能机制 +3、自动化测试脚本 +3、无障碍/移动端优化 +2。

## 四、建议的落地顺序

先定选题（选 2 个重点方向 + 2 项 A 类改进，尽量与 A5 加分点重合）→ 在 D2 里把追踪矩阵编号一次性定好（后续设计、实现、测试用例都沿用这套编号，避免"编号断链"扣分）→ D3/D4 画图时同步准备截图证据 → Week 15 边写代码边记 D8 原始对话和 CHANGELOG → Week 16 用编号回填测试报告 → 现场演示后再发 Issue。

关键点在于：**这份题考的不是把原型做成完美产品，而是"有依据、有证据、有边界"的增量优化 + 全生命周期文档闭环**，几乎所有评分点都要求「实测证据」或「可度量判据」，纯文字描述拿不到满分。

### [002] 用户 · 2026-12-11 18:58:50

```text
选题怎么定，给几个重点方向组合方案
```

#### 助手回复 · 2026-12-11 18:59:34

选题的核心不是"挑最炫的方向"，而是**让 4 个重点方向、A 类实施任务、加分项和七阶段文档指向同一条主线**——文档描述与成果实现不一致每处扣 3 分，主线一分散就会到处扣分。

先给五条判断标准，再给组合方案。

#### 助手回复 · 2026-12-11 18:59:46

## 一、定选题的五条原则

1. **让 A 任务和方向落在同一条主线**：A1–A4 是保底 16 分，A5 自拟正好承载方向 1/3/4。若 A 任务选一套、方向写另一套，需求、设计、实施、测试就会"两张皮"，前后不呼应要扣分。
2. **先问"能不能实测出证据"**：每项改进都要截图或运行输出；方向 3/4 必须在 PPT / 教材页面真实跑通。拿不到证据的方向不要选。
3. **覆盖 ≥2 个方向即可**，并在 `02-需求分析.md` 写「本题选题 → 评分点」对应说明，与示例选题不同的按同等复杂度折算。
4. **数据边界优先**：云端验证一律用本地 mock 或教师发放的测试课堂号，学号脱敏，PAT/密钥绝不能进仓库（一票否决）。
5. **加分不必贪多**：上限 +10 且总分封顶 100，拿满 3–4 项加分就够；三周各 90 分钟，"一项做深 + 一项做稳"优于四处铺开。

## 二、三个组合方案的落地要点

**方案 A｜方向 1 + 方向 2：课堂数据仓 + 公平考核增强（推荐）**

- 主线：名单 → 弹幕 → 题目 → 答卷/统计，全部以 JSON/CSV 文本入仓，配可复现随机点名与防重复作答。
- A1 管住数据入口（重复学号、非法学号、专业缺省、成功/跳过汇总），A4 管住结果出口（各选项人数占比、正确率、CSV 导出、空状态），A5 做入仓脚本 + 公平机制，正好构成第 3 项改进。
- 加分覆盖：四类数据完整入仓 +3、公平/智能机制 +3、第 3 项改进 +3、自动化测试脚本 +3（入仓脚本天然可脚本化），轻松触顶。
- 必留证据：仓库数据样例文件与字段口径、提交频率与冲突处理说明、脱敏处理说明、随机种子复现输出、`node --check` 结果、commit 记录。
- 优势：纯网页端 + 本地 mock，不碰生产数据、无 Office/教材环境依赖，D1 痛点到 D6 回归测试能一路串起来。

**方案 B｜方向 2 + 方向 4：数字教材内嵌随堂测 + 学情提示**

- 主线：在 `html教材/` 章节页做"读到哪、练到哪"，组件给出即时正确率与学情提示。
- A4 做统计与正确率分析（对应智能性），A2 保证页内互动同步可靠（去重、失败降级、可见时补拉），A5 做嵌入组件。
- 加分覆盖：教材嵌入 +3、公平/智能机制 +3、自动化测试脚本 +3；顺手做 375px 下点击区 ≥40px 还能拿无障碍 +2。
- 必须写清：与现有 `app.js` / `classflow.js` 的兼容关系（注入顺序、全局命名、不破坏 v1.0 五类功能）、嵌入位置、通信方式、实测截图。
- 坑：教材页已有脚本，注入易冲突，回归测试要额外留一条"教材原页面功能不受影响"。

**方案 C｜方向 2 + 方向 3：PPT 互动加载项 + 课堂码**

- 主线：翻页触发发题、弹幕上墙、扫码进课堂；一次性课堂码正好替换明文口令 `[已脱敏：教师口令字面值]`。
- A3 做身份改进（无明文比对、凭据不出现在源码/控制台、UI 说明安全边界），A5 做加载项，可再加 A2 保同步。
- 加分覆盖：PPT 嵌入 +3、公平/智能 +3、第 3 项改进 +3。
- 坑最大：Office/WPS 加载项 manifest、环境配置与调试很吃时间；非网页端成果必须在目标环境实测并附截图，缺实测证据 A5 直接扣 4 分。只建议有插件开发经验的人选。

**不建议**方向 1 与方向 3/4 直接组合：数据规范 + 嵌入前端两条工作量叠加，90 分钟的节奏下容易两边都做不深。

## 三、决策建议与一段可直接用的说明模板

拿不准就选 **A**；想让现场演示更出彩且熟悉前端选 **B**；只有熟悉 Office 加载项才选 **C**。定下后在 `02-需求分析.md` 补一段类似这样的对应说明：

> 本题选题为「课堂数据仓 + 公平考核增强」，覆盖重点方向 1、2。对应评分点：4.2 功能需求方向标注与追踪矩阵、4.4 数据设计的入仓文件结构与字段规范、4.4 安全与公平性、4.5 的 A1 / A4 / A5、4.6 加分项「过程化课堂数据完整入仓」「公平性或智能性机制」「自动化测试脚本」「第 3 项改进」。与 2.5 节示例选题不同之处为【…】，按同等复杂度折算为【…】；需求编号 FR-xx → 设计章节 → 实现模块 → 测试用例 TC-xx 沿用同一套编号。

最后提醒：选题一旦定了，**Week 14 就把 FR 编号、设计章节号、TC 用例号一次性定好**，后面所有文档沿用，避免追踪矩阵"编号断链"每处扣 0.25。

### [003] 用户 · 2026-12-11 19:34:31

```text
@long-text:"/* =======..." <long_text_quote>/* ===========================================================
   ClassFlow · 《信息系统分析与设计》课堂悬浮条
   功能：名单导入 / 考勤状态标记 / 选课名单.json 生成 · 弹幕 · 练习入口
   依赖：无（原生 JS）；样式见 style.css 末尾 ClassFlow 段
   =========================================================== */
(function(){
  "use strict";

  var STORE_KEY  = "isad_classflow_roster_v1";
  var SESSION_KEY = "isad_classflow_prompted_v1";
  var ROSTER_URL = "../%E9%80%89%E8%AF%BE%E5%90%8D%E5%8D%95.json";
  var REPO_FILE = "选课名单.json";
  var XLSX_LIB = "../vendor/xlsx.full.min.js";
  var DB_NAME = "isad-classflow";
  var GH_API = "https://api.github.com/repos/DSDH-Python/ISAD";
  var GH_BRANCH = "main";
  var GH_TOKEN_KEY = "isad_classflow_github_token_v1";
  var STATUS = ["正常", "请假", "缺勤", "迟到", "早退", "其他"];
  var STATUS_CODE = {"正常":"normal", "请假":"leave", "缺勤":"absent", "迟到":"late", "早退":"early", "其他":"other"};
  var SEEDS = [
    "欢迎来到《信息系统分析与设计》课堂",
    "ClassFlow 弹幕已开启，请文明发言",
    "有疑问可以课后在课程仓库提 Issue",
    "第 1—9 章实验共用同一项目主线",
    "记得保存学习进度与练习证据"
  ];

  var state = {
    roster: {课程:"信息系统分析与设计", 更新时间:"", 学生:[]},
    modal: null,
    lastFocus: null,
    toastTimer: null,
    danmakuOn: false,
    danmakuTimer: null,
    rosterView: {filter:"全部", keyword:""},
    xlsxPromise: null,
    githubToken: "",
    live: {dmStop:null, qStop:null, lastDm:0, lastQ:0, currentQ:0, dmList:[]}
  };

  function cloud(){ return window.ClassFlowCloud || null; }

  /* ---------------- 通用工具 ---------------- */
  function esc(v){
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function trim(v){ return String(v == null ? "" : v).trim(); }
  function byId(id){ return document.getElementById(id); }
  function baseHref(){
    try { return decodeURIComponent(location.pathname).indexOf("html教材") > -1 ? "" : "../html教材/"; }
    catch(e){ return ""; }
  }
  function isHomepage(){
    return /index\.html$/.test(location.pathname) && decodeURIComponentSafe(location.pathname).indexOf("html教材") > -1;
  }
  function decodeURIComponentSafe(s){
    try { return decodeURIComponent(s); } catch(e){ return s; }
  }
  function toast(msg, type){
    var t = byId("cfToast");
    if(!t){
      t = document.createElement("div");
      t.id = "cfToast";
      t.className = "cf-toast";
      t.setAttribute("role", "status");
      t.setAttribute("aria-live", "polite");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.className = "cf-toast show" + (type ? " " + type : "");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function(){ t.className = "cf-toast"; }, 3200);
  }

  /* ---------------- 名单解析 ---------------- */
  function detectDelimiter(line){
    var s = String(line || "");
    var tabs = (s.match(/\t/g) || []).length;
    var commas = (s.match(/,/g) || []).length;
    var cn = (s.match(/，/g) || []).length;
    var semi = (s.match(/;/g) || []).length;
    var best = null, max = 0;
    if(tabs > max){ best = "\t"; max = tabs; }
    if(commas > max){ best = ","; max = commas; }
    if(cn > max){ best = "，"; max = cn; }
    if(semi > max){ best = ";"; max = semi; }
    return best;
  }
  function parseCsvLine(line){
    var out = [], cur = "", quoted = false;
    for(var i = 0; i < line.length; i++){
      var c = line.charAt(i);
      if(c === '"'){
        if(quoted && line.charAt(i + 1) === '"'){ cur += '"'; i++; }
        else quoted = !quoted;
      }else if(c === "," && !quoted){
        out.push(cur.trim()); cur = "";
      }else cur += c;
    }
    out.push(cur.trim());
    return out;
  }
  function splitLine(line, delim){
    if(delim === null) return line.trim().split(/\s{2,}/).map(trim);
    if(delim === ",") return parseCsvLine(line);
    return line.split(delim).map(trim);
  }
  function pick(o, keys){
    for(var i = 0; i < keys.length; i++){
      var v = o[keys[i]];
      if(v !== undefined && v !== null && v !== "") return v;
    }
    return "";
  }
  function normalizeData(data){
    var arr = Array.isArray(data) ? data : ((data && (data.学生 || data.students || data.data)) || []);
    if(!Array.isArray(arr)) return [];
    return arr.map(function(o){
      return {
        序号: pick(o, ["序号", "no", "NO", "index", "order"]),
        学号: pick(o, ["学号", "studentId", "student_id", "sid", "id", "ID"]),
        姓名: pick(o, ["姓名", "name", "Name"]),
        专业: pick(o, ["专业", "major", "Major", "院系"]),
        状态: pick(o, ["状态", "status", "statusText"]),
        备注: pick(o, ["备注", "note", "remark"])
      };
    });
  }
  function parseRosterText(text){
    var t = String(text || "").trim();
    if(!t) return {header:[], rows:[], hasHeader:false};
    if(t.charAt(0) === "[" || t.charAt(0) === "{"){
      var data;
      try { data = JSON.parse(t); }
      catch(e){ throw new Error("JSON 解析失败：" + e.message); }
      var arr = normalizeData(data);
      if(!arr.length) throw new Error("JSON 中没有读到学生记录");
      var keys = ["序号", "学号", "姓名", "专业", "状态", "备注"];
      return {
        header: keys,
        rows: arr.map(function(s){ return keys.map(function(k){ return s[k] || ""; }); }),
        hasHeader: true,
        json: true
      };
    }
    var lines = t.split(/\r?\n/).filter(function(l){ return l.trim(); });
    var delim = detectDelimiter(lines[0]);
    var matrix = lines.map(function(l){ return splitLine(l, delim); });
    var width = 0;
    matrix.forEach(function(r){ if(r.length > width) width = r.length; });
    if(width > 12) width = 12;
    matrix.forEach(function(r){ while(r.length < width) r.push(""); });
    var hasHeader = matrix[0].some(function(c){
      return /学号|姓名|专业|序号|student|name|major|^id$|^no\.?$/i.test(trim(c));
    });
    var header = hasHeader ? matrix[0].slice(0, width) : [];
    if(!hasHeader){ for(var i = 0; i < width; i++) header.push("第" + (i + 1) + "列"); }
    var rows = hasHeader ? matrix.slice(1) : matrix;
    return {header:header, rows:rows, hasHeader:hasHeader, delimiter:delim};
  }
  function guessMapping(parsed){
    var g = {};
    var patterns = {
      学号: /学号|student\s*id|^id$|^sno$|^no\./i,
      姓名: /姓名|名字|^name$/i,
      专业: /专业|major|院系/i,
      状态: /状态|考勤|status/i,
      备注: /备注|说明|note|remark/i,
      序号: /序号|^no\.?$|编号|index|序/i
    };
    ["学号", "姓名", "专业", "状态", "备注", "序号"].forEach(function(k){
      for(var i = 0; i < parsed.header.length; i++){
        if(g[k] === undefined && patterns[k].test(trim(parsed.header[i]))) g[k] = i;
      }
    });
    if(!parsed.hasHeader){
      if(parsed.header.length >= 4){ g.序号 = 0; g.学号 = 1; g.姓名 = 2; g.专业 = 3; }
      else if(parsed.header.length === 3){ g.学号 = 0; g.姓名 = 1; g.专业 = 2; }
      else if(parsed.header.length === 2){ g.学号 = 0; g.姓名 = 1; }
    }
    return g;
  }

  /* ---------------- 存取与 JSON ---------------- */
  function loadLocal(){
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var data = raw ? JSON.parse(raw) : null;
      return data && Array.isArray(data.学生) ? data : null;
    } catch(e){ return null; }
  }
  function saveLocal(){
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state.roster));
      return true;
    } catch(e){
      toast("本机存储不可用，状态可能无法保留", "warn");
      return false;
    }
  }
  function hasRoster(){ return state.roster.学生.length > 0; }
  function rosterJson(){
    return JSON.stringify({
      课程: state.roster.课程 || "信息系统分析与设计",
      更新时间: state.roster.更新时间 || "",
      学生: state.roster.学生.map(function(s){
        return {
          序号: Number(s.序号) || 0,
          学号: String(s.学号 || ""),
          姓名: String(s.姓名 || ""),
          专业: String(s.专业 || ""),
          状态: STATUS.indexOf(s.状态) > -1 ? s.状态 : "正常",
          备注: String(s.备注 || "")
        };
      })
    }, null, 2);
  }
  function downloadJson(text){
    try {
      var blob = new Blob([text], {type:"application/json;charset=utf-8"});
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "选课名单.json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function(){ URL.revokeObjectURL(url); }, 1500);
      return true;
    } catch(e){ return false; }
  }
  /* ---- 导出到仓库：绑定目录后可一键写入 ---- */
  function openDb(){
    return new Promise(function(resolve, reject){
      if(!window.indexedDB){ reject(new Error("浏览器不支持目录记忆")); return; }
      var req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function(){ req.result.createObjectStore("settings"); };
      req.onsuccess = function(){ resolve(req.result); };
      req.onerror = function(){ reject(req.error || new Error("数据库打开失败")); };
    });
  }
  function getRepoHandle(){
    return openDb().then(function(db){
      return new Promise(function(resolve, reject){
        var req = db.transaction("settings", "readonly").objectStore("settings").get("repoDir");
        req.onsuccess = function(){ resolve(req.result || null); };
        req.onerror = function(){ reject(req.error); };
      });
    }).catch(function(){ return null; });
  }
  function setRepoHandle(handle){
    return openDb().then(function(db){
      return new Promise(function(resolve, reject){
        var tx = db.transaction("settings", "readwrite");
        tx.objectStore("settings").put(handle, "repoDir");
        tx.oncomplete = function(){ resolve(true); };
        tx.onerror = function(){ reject(tx.error); };
      });
    }).catch(function(){ return false; });
  }
  function canWrite(handle){
    if(!handle || !handle.queryPermission) return Promise.resolve(false);
    return handle.queryPermission({mode:"readwrite"}).then(function(p){ return p === "granted"; }).catch(function(){ return false; });
  }
  function askWrite(handle){
    if(!handle || !handle.requestPermission) return Promise.resolve(false);
    return handle.requestPermission({mode:"readwrite"}).then(function(p){ return p === "granted"; }).catch(function(){ return false; });
  }
  function writeToDir(handle, text){
    return handle.getFileHandle(REPO_FILE, {create:true})
      .then(function(fh){ return fh.createWritable(); })
      .then(function(w){ return w.write(text).then(function(){ return w.close(); }); });
  }
  function updateRepoState(){
    var el = byId("cfRepoState");
    if(!el) return;
    if(!window.showDirectoryPicker){ el.textContent = "本地目录：当前浏览器不支持直接写入，可使用下载方式。"; return; }
    getRepoHandle().then(function(h){
      if(!h){ el.textContent = "本地目录：尚未绑定，点「写入本地目录」时选择 ISAD 仓库根目录。"; return; }
      canWrite(h).then(function(ok){
        el.textContent = ok ? "本地目录：已绑定，可一键写入 " + REPO_FILE + "。" : "本地目录：已绑定，写入时会请求重新授权。";
      });
    });
  }
  function saveToRepo(forcePick){
    var text = rosterJson();
    if(!hasRoster()){ openImport(); return; }
    if(!window.showDirectoryPicker){
      downloadJson(text);
      toast("当前浏览器不支持直接写入目录，已下载 " + REPO_FILE);
      return;
    }
    getRepoHandle().then(function(handle){
      if(forcePick || !handle) return null;
      return canWrite(handle).then(function(ok){
        if(ok) return handle;
        return askWrite(handle).then(function(ok2){ return ok2 ? handle : null; });
      });
    }).then(function(handle){
      if(handle) return handle;
      return window.showDirectoryPicker({id:"isad-repo", mode:"readwrite"}).then(function(picked){
        return setRepoHandle(picked).then(function(){ return picked; });
      });
    }).then(function(handle){
      if(!handle) return;
      return writeToDir(handle, text).then(function(){
        toast("已写入仓库目录：" + REPO_FILE);
        updateRepoState();
      });
    }).catch(function(e){
      if(e && e.name === "AbortError"){ toast("已取消导出", "warn"); return; }
      downloadJson(text);
      toast("直接写入失败，已改为下载 JSON", "warn");
    });
  }
  function loadXlsxLib(){
    if(window.XLSX) return Promise.resolve(window.XLSX);
    if(state.xlsxPromise) return state.xlsxPromise;
    state.xlsxPromise = new Promise(function(resolve, reject){
      var s = document.createElement("script");
      s.src = XLSX_LIB;
      s.onload = function(){ window.XLSX ? resolve(window.XLSX) : reject(new Error("解析库未就绪")); };
      s.onerror = function(){ state.xlsxPromise = null; reject(new Error("解析库加载失败")); };
      document.head.appendChild(s);
    });
    return state.xlsxPromise;
  }
  function loadFromRepo(silent){
    return fetch(ROSTER_URL + "?t=" + Date.now(), {cache:"no-store"})
      .then(function(r){ if(!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function(data){
        var arr = normalizeData(data);
        if(!arr.length) throw new Error("仓库名单为空");
        state.roster.学生 = arr.map(function(s, i){
          return {
            序号: s.序号 || (i + 1),
            学号: trim(s.学号),
            姓名: trim(s.姓名),
            专业: trim(s.专业),
            状态: STATUS.indexOf(s.状态) > -1 ? s.状态 : "正常",
            备注: trim(s.备注)
          };
        });
        state.roster.更新时间 = (data && data.更新时间) || new Date().toLocaleString("zh-CN");
        saveLocal();
        refreshRosterRows();
        if(!silent) toast("已从仓库载入 " + arr.length + " 人");
        return arr.length;
      })
      .catch(function(e){
        if(!silent) toast("读取仓库名单失败：" + e.message, "warn");
        throw e;
      });
  }

  /* ---------------- 上传到线上仓库（GitHub Contents API） ---------------- */
  function toBase64(str){
    if(window.TextEncoder){
      var bytes = new TextEncoder().encode(str), bin = "";
      for(var i = 0; i < bytes.length; i += 0x8000){
        bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      }
      return btoa(bin);
    }
    return btoa(unescape(encodeURIComponent(str)));
  }
  function ghHeaders(token){
    return {
      "Authorization": "Bearer " + token,
      "Accept": "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json"
    };
  }
  function ghPath(){ return encodeURIComponent(REPO_FILE); }
  function getOnlineSha(token){
    return fetch(GH_API + "/contents/" + ghPath() + "?ref=" + GH_BRANCH, {headers:ghHeaders(token)})
      .then(function(r){
        if(r.status === 200) return r.json().then(function(j){ return j.sha || null; });
        if(r.status === 404) return null;
        if(r.status === 401) throw new Error("令牌无效或已过期");
        if(r.status === 403) throw new Error("没有访问权限或请求过于频繁");
        throw new Error("HTTP " + r.status);
      });
  }
  function putOnline(token, text, sha){
    var payload = {message:"ClassFlow: 更新选课名单", content:toBase64(text), branch:GH_BRANCH};
    if(sha) payload.sha = sha;
    return fetch(GH_API + "/contents/" + ghPath(), {
      method:"PUT", headers:ghHeaders(token), body:JSON.stringify(payload)
    }).then(function(r){
      return r.json().then(function(j){
        var failed = (typeof r.status === "number") ? (r.status >= 400) : !r.ok;
        if(failed) throw new Error(j.message || ("HTTP " + (r.status || "")));
        return j;
      });
    });
  }
  function getToken(){
    if(state.githubToken) return state.githubToken;
    try { return sessionStorage.getItem(GH_TOKEN_KEY) || ""; } catch(e){ return ""; }
  }
  function openUploadModal(){
    var token = getToken();
    var body =
      '<p class="cf-sub">将当前名单直接提交到线上仓库 <code>DSDH-Python/ISAD</code> → <code>' + REPO_FILE + '</code>（<code>' + GH_BRANCH + '</code> 分支）。</p>' +
      '<label class="cf-field"><span>GitHub Personal Access Token</span>' +
        '<input type="password" id="cfToken" autocomplete="off" spellcheck="false" placeholder="ghp_… 或 github_pat_…" value="' + esc(token) + '">' +
      '</label>' +
      '<label class="cf-check"><input type="checkbox" id="cfRememberToken"' + (token ? " checked" : "") + '> 本次会话记住令牌（只存于浏览器会话，不写入本地文件）</label>' +
      '<p class="cf-sub">令牌需对该仓库有 Contents 写权限：经典 token 勾选 <code>repo</code>；fine-grained token 授予该仓库 <code>Contents: write</code>。' +
        '<a href="https://github.com/settings/tokens/new?scopes=repo&description=ISAD%20ClassFlow" target="_blank" rel="noopener noreferrer">创建令牌 →</a></p>' +
      '<p class="cf-sub" id="cfUploadStatus">令牌只用于调用 GitHub API，不会随名单内容上传。</p>';
    var foot =
      '<button type="button" class="cf-btn ghost" data-cf-modal="close">取消</button>' +
      '<button type="button" class="cf-btn" data-cf-modal="doUpload">上传并提交</button>';
    openModal("上传到线上仓库", body, foot);
  }
  function performUpload(){
    var input = byId("cfToken");
    var token = input ? input.value.trim() : "";
    if(!token){ toast("请输入 GitHub 令牌", "warn"); return; }
    state.githubToken = token;
    try {
      if(byId("cfRememberToken").checked) sessionStorage.setItem(GH_TOKEN_KEY, token);
      else sessionStorage.removeItem(GH_TOKEN_KEY);
    } catch(e){}
    var status = byId("cfUploadStatus");
    status.textContent = "正在检查线上文件…";
    var text = rosterJson();
    getOnlineSha(token).then(function(sha){
      status.textContent = "正在提交到 GitHub…";
      return putOnline(token, text, sha);
    }).then(function(res){
      var url = res.html_url || ("https://github.com/DSDH-Python/ISAD/blob/" + GH_BRANCH + "/" + ghPath());
      status.innerHTML = '✓ 已上传并提交 · <a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">查看线上文件 →</a>';
      status.className = "cf-sub cf-ok-inline";
      toast("已上传到线上仓库");
    }).catch(function(e){
      var msg = (e && e.message) || "未知错误";
      if(msg.indexOf("fetch") > -1 || msg.indexOf("Failed") > -1) msg = "网络请求失败，请检查网络后重试";
      status.textContent = "上传失败：" + msg;
      status.className = "cf-sub";
      toast("上传失败：" + msg, "warn");
    });
  }

  /* ---------------- 悬浮条 ---------------- */
  function initDock(){
    if(byId("cfDock")) return;
    var dock = document.createElement("aside");
    dock.id = "cfDock";
    dock.className = "cf-dock";
    dock.setAttribute("aria-label", "ClassFlow 课堂工具");
    dock.innerHTML =
      '<div class="cf-tools" id="cfTools" hidden>' +
        '<button type="button" class="cf-tool" data-cf="roster"><span class="cf-ico">名</span><span>名单</span></button>' +
        '<button type="button" class="cf-tool" data-cf="live"><span class="cf-ico">互</span><span>互动</span></button>' +
        '<button type="button" class="cf-tool" data-cf="danmaku" aria-pressed="false"><span class="cf-ico">弹</span><span>弹幕</span></button>' +
        '<button type="button" class="cf-tool" data-cf="practice"><span class="cf-ico">练</span><span>练习</span></button>' +
        '<button type="button" class="cf-tool" data-cf="export" title="上传到线上仓库（GitHub）"><span class="cf-ico">云</span><span>上传</span></button>' +
      '</div>' +
      '<button type="button" class="cf-toggle" id="cfToggle" aria-expanded="false" aria-controls="cfTools" aria-label="展开 ClassFlow 课堂工具">' +
        '<span class="cf-mark">CF</span><span class="cf-name">ClassFlow</span><span class="cf-arrow" aria-hidden="true">›</span>' +
      '</button>';
    document.body.appendChild(dock);

    byId("cfToggle").addEventListener("click", function(){
      var tools = byId("cfTools");
      var open = tools.hidden;
      tools.hidden = !open;
      dock.classList.toggle("open", open);
      this.setAttribute("aria-expanded", String(open));
      this.setAttribute("aria-label", (open ? "收起" : "展开") + " ClassFlow 课堂工具");
      if(open && !hasRoster() && isHomepage()){
        var prompted = false;
        try { prompted = sessionStorage.getItem(SESSION_KEY) === "1"; } catch(e){}
        if(!prompted){
          try { sessionStorage.setItem(SESSION_KEY, "1"); } catch(e){}
          openImport();
        }
      }
    });

    dock.addEventListener("click", function(e){
      var btn = e.target.closest ? e.target.closest(".cf-tool") : null;
      if(!btn) return;
      var action = btn.getAttribute("data-cf");
      if(action === "roster"){ hasRoster() ? openRoster() : openImport(); }
      else if(action === "live") openLiveEntry();
      else if(action === "danmaku") toggleDanmaku(btn);
      else if(action === "practice") openPractice();
      else if(action === "export") openUploadModal();
    });
  }

  /* ---------------- 弹窗 ---------------- */
  function ensureModal(){
    if(state.modal) return state.modal;
    var m = document.createElement("div");
    m.className = "cf-modal";
    m.id = "cfModal";
    m.hidden = true;
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.setAttribute("aria-labelledby", "cfModalTitle");
    m.innerHTML =
      '<div class="cf-modal-card">' +
        '<header class="cf-modal-head"><h3 class="cf-modal-title" id="cfModalTitle"></h3>' +
        '<button type="button" class="cf-modal-close" data-cf-modal="close" aria-label="关闭弹窗">×</button></header>' +
        '<div class="cf-modal-body"></div><footer class="cf-modal-foot"></footer>' +
      '</div>';
    document.body.appendChild(m);
    state.modal = m;
    m.addEventListener("click", function(e){
      if(e.target === m) closeModal();
    });
    m.querySelector(".cf-modal-close").addEventListener("click", closeModal);
    document.addEventListener("keydown", function(e){
      if(!state.modal || state.modal.hidden) return;
      if(e.key === "Escape"){ closeModal(); return; }
      if(e.key !== "Tab") return;
      var f = state.modal.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]');
      if(!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    });
    return m;
  }
  function wireFoot(){
    var foot = state.modal.querySelector(".cf-modal-foot");
    function handle(e){
      var b = e.target.closest ? e.target.closest("[data-cf-modal]") : null;
      if(!b) return;
      var a = b.getAttribute("data-cf-modal");
      if(a === "close") closeModal();
      else if(a === "liveEnter") enterLive();
      else if(a === "liveSwitch"){ cloud().clearIdentity(); stopLiveSync(); closeModal(); openLiveEntry(); }
      else if(a === "livePublish"){
        var stem = byId("cfQStem"), opts = byId("cfQOpts"), ans = byId("cfQAnswer");
        if(!stem || !stem.value.trim()){ toast("请输入题干", "warn"); return; }
        var list = opts.value.split(/\r?\n/).map(function(x){ return x.trim(); }).filter(Boolean);
        if(list.length < 2){ toast("至少填写两个选项", "warn"); return; }
        cloud().publishQuestion({stem:stem.value, options:list, answer_index:ans.value}).then(function(){
          toast("题目已发布给学生端"); stem.value = ""; opts.value = ""; refreshTeacherList();
        }).catch(function(err){ toast(err.message, "warn"); });
      }
      else if(a === "liveSend") sendLive();
      else if(a === "liveBack") openTeacherPanel(liveIdentity());
      else if(a === "save") openUploadModal();
      else if(a === "doUpload") performUpload();
      else if(a === "localSave") saveToRepo();
      else if(a === "download"){ downloadJson(rosterJson()); toast("已下载 选课名单.json"); }
      else if(a === "roster") openRoster();
      else if(a === "import") openImport();
      else if(a === "reload") loadFromRepo(false).catch(function(){});
      else if(a === "rebind") saveToRepo(true);  /* 本地目录备用路径 */
      else if(a === "send"){
        var input = byId("cfDanmakuText");
        if(input && input.value.trim()){ shoot(input.value.trim()); input.value = ""; input.focus(); }
        else toast("请输入弹幕内容", "warn");
      }
      else if(a === "stop"){
        var dockBtn = document.querySelector('#cfDock [data-cf="danmaku"]');
        closeModal();
        toggleDanmaku(dockBtn);
      }
      else if(a === "clear"){
        if(confirm("确定清空本机名单吗？仓库中的 JSON 文件不会被删除。")){
          state.roster.学生 = [];
          state.roster.更新时间 = "";
          saveLocal();
          closeModal();
          toast("名单已清空");
        }
      }
    }
    foot.onclick = handle;
    var mb = state.modal.querySelector(".cf-modal-body");
    if(mb) mb.addEventListener("click", handle);
  }
  function openModal(title, bodyHtml, footHtml){
    var m = ensureModal();
    state.lastFocus = document.activeElement;
    m.querySelector(".cf-modal-title").textContent = title;
    var oldBody = m.querySelector(".cf-modal-body");
    var freshBody = oldBody.cloneNode(false);
    oldBody.parentNode.replaceChild(freshBody, oldBody);
    freshBody.innerHTML = bodyHtml;
    m.querySelector(".cf-modal-foot").innerHTML = footHtml || "";
    m.hidden = false;
    document.body.classList.add("cf-lock");
    wireFoot();
    var f = m.querySelector(".cf-modal-body button, .cf-modal-body input, .cf-modal-body textarea, .cf-modal-body select");
    if(f) f.focus();
    return m;
  }
  function closeModal(){
    if(!state.modal || state.modal.hidden) return;
    state.modal.hidden = true;
    document.body.classList.remove("cf-lock");
    if(state.lastFocus && typeof state.lastFocus.focus === "function") state.lastFocus.focus();
    state.lastFocus = null;
  }

  /* ---------------- 导入名单 ---------------- */
  function openImport(){
    var body =
      '<p class="cf-sub">支持 Excel 复制粘贴（制表符分隔）、<b>.xls / .xlsx</b> 工作簿、CSV / TSV / TXT / JSON 文件；首行可以是表头。导入后生成 <code>选课名单.json</code>。</p>' +
      '<label class="cf-field"><span>粘贴名单</span><textarea id="cfInput" rows="8" spellcheck="false" placeholder="序号,学号,姓名,专业&#10;1,2503408001,张三,信息资源管理&#10;2,2503408002,李四,图书馆学"></textarea></label>' +
      '<label class="cf-field"><span>或选择文件（.xls / .xlsx / .csv / .tsv / .txt / .json）</span><input type="file" id="cfFile" accept=".xls,.xlsx,.csv,.tsv,.txt,.json,text/csv,application/json,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"></label>' +
      '<p class="cf-sub" id="cfRepoState"></p>' +
      '<div id="cfPreview" class="cf-preview" hidden></div>';
    var foot =
      '<label class="cf-check"><input type="radio" name="cfMode" value="replace" checked> 替换现有名单</label>' +
      '<label class="cf-check"><input type="radio" name="cfMode" value="append"' + (hasRoster() ? "" : " disabled") + '> 追加到现有名单</label>' +
      '<button type="button" class="cf-btn ghost" data-cf-modal="close">取消</button>' +
      '<button type="button" class="cf-btn" id="cfParse">解析并预览</button>';
    var m = openModal("导入选课名单", body, foot);
    updateRepoState();

    byId("cfFile").addEventListener("change", function(e){
      var file = e.target.files && e.target.files[0];
      if(!file) return;
      var name = file.name.toLowerCase();
      var reader = new FileReader();
      if(/\.(xls|xlsx)$/.test(name)){
        reader.onload = function(){
          loadXlsxLib().then(function(XLSX){
            var wb = XLSX.read(new Uint8Array(reader.result), {type:"array"});
            var sheet = wb.SheetNames[0];
            if(!sheet) throw new Error("工作簿中没有工作表");
            var csv = XLSX.utils.sheet_to_csv(wb.Sheets[sheet], {blankrows:false});
            byId("cfInput").value = csv;
            toast("已读取工作表“" + sheet + "”，请点击“解析并预览”");
          }).catch(function(err){
            toast("Excel 读取失败：" + err.message + "；可另存为 CSV 后导入", "warn");
          });
        };
        reader.onerror = function(){ toast("文件读取失败", "warn"); };
        reader.readAsArrayBuffer(file);
        return;
      }
      reader.onload = function(){ byId("cfInput").value = String(reader.result || ""); toast("文件已读入，请点击“解析并预览”"); };
      reader.onerror = function(){ toast("文件读取失败", "warn"); };
      reader.readAsText(file, "UTF-8");
    });
    byId("cfParse").addEventListener("click", function(){
      var text = byId("cfInput").value;
      if(!text.trim()){ toast("请先粘贴名单或选择文件", "warn"); return; }
      var parsed;
      try { parsed = parseRosterText(text); }
      catch(err){ toast(err.message, "warn"); return; }
      if(!parsed.rows.length){ toast("没有读到数据行", "warn"); return; }
      renderPreview(parsed);
    });
  }
  function renderPreview(parsed){
    var box = byId("cfPreview");
    if(!box) return;
    var guess = guessMapping(parsed);
    var keys = ["序号", "学号", "姓名", "专业", "状态", "备注"];
    var selects = parsed.header.map(function(h, i){
      return '<select data-col="' + i + '" aria-label="第' + (i + 1) + '列映射">' +
        '<option value="">不使用</option>' +
        keys.map(function(k){ return '<option value="' + k + '"' + (guess[k] === i ? " selected" : "") + '>' + k + "</option>"; }).join("") +
        "</select>";
    }).join("");
    var head = "<tr>" + selects + "</tr><tr>" + parsed.header.map(function(h){ return "<th>" + esc(h) + "</th>"; }).join("") + "</tr>";
    var body = parsed.rows.slice(0, 8).map(function(row){
      return "<tr>" + row.map(function(c){ return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>";
    }).join("");
    box.innerHTML =
      '<div class="cf-preview-head">识别到 ' + parsed.rows.length + " 行 · 请在第一行下拉框确认列对应关系（下方预览前 8 行）</div>" +
      '<div class="cf-table-scroll"><table class="cf-table cf-preview-table"><thead>' + head + "</thead><tbody>" + body + "</tbody></table></div>" +
      '<button type="button" class="cf-btn" id="cfConfirm">确认导入</button>';
    box.hidden = false;
    byId("cfConfirm").addEventListener("click", function(){ confirmImport(parsed); });
    box.scrollIntoView({behavior:"smooth", block:"nearest"});
  }
  function confirmImport(parsed){
    var mapping = {};
    var sels = byId("cfPreview").querySelectorAll("select[data-col]");
    Array.prototype.forEach.call(sels, function(s){
      if(s.value) mapping[s.value] = parseInt(s.getAttribute("data-col"), 10);
    });
    if(mapping.学号 === undefined && mapping.姓名 === undefined){
      toast("请至少指定“学号”或“姓名”列", "warn"); return;
    }
    var mode = "replace";
    var checked = document.querySelector('input[name="cfMode"]:checked');
    if(checked) mode = checked.value;
    if(mode === "append" && !hasRoster()) mode = "replace";

    var list = mode === "append" ? state.roster.学生.slice() : [];
    var seen = {};
    list.forEach(function(s){ if(s.学号) seen[String(s.学号)] = true; });
    var added = 0;
    parsed.rows.forEach(function(row){
      var sid = mapping.学号 !== undefined ? trim(row[mapping.学号]) : "";
      var name = mapping.姓名 !== undefined ? trim(row[mapping.姓名]) : "";
      if(!sid && !name) return;
      if(sid && seen[sid]) return;
      var rawStatus = mapping.状态 !== undefined ? trim(row[mapping.状态]) : "";
      var major = mapping.专业 !== undefined ? trim(row[mapping.专业]) : "";
      var remark = mapping.备注 !== undefined ? trim(row[mapping.备注]) : "";
      var no = mapping.序号 !== undefined ? trim(row[mapping.序号]) : "";
      list.push({
        序号: no || (list.length + 1),
        学号: sid || ("—" + (list.length + 1)),
        姓名: name || "（未填）",
        专业: major,
        状态: STATUS.indexOf(rawStatus) > -1 ? rawStatus : "正常",
        备注: remark
      });
      if(sid) seen[sid] = true;
      added++;
    });
    if(!added){ toast("没有可导入的有效行，请检查列映射", "warn"); return; }
    list.forEach(function(s, i){ s.序号 = i + 1; });
    state.roster.学生 = list;
    state.roster.更新时间 = new Date().toLocaleString("zh-CN");
    saveLocal();
    var json = rosterJson();
    downloadJson(json);
    showImportSuccess(added, json);
  }
  function showImportSuccess(added, json){
    var m = state.modal;
    m.querySelector(".cf-modal-title").textContent = "导入完成";
    m.querySelector(".cf-modal-body").innerHTML =
      '<div class="cf-ok"><b>✓ 已导入 ' + added + " 条记录</b>" +
      "<p>已生成 <code>选课名单.json</code>，包含序号、学号、姓名、专业（另含状态、备注），并自动下载了一份。</p>" +
      '<p class="cf-sub">点击下方「上传到线上仓库」，用有写权限的 GitHub 令牌即可把 <code>选课名单.json</code> 直接提交到线上仓库；也可写入本地目录或下载后手动提交。</p></div>' +
      '<pre class="cf-json-preview">' + esc(json.slice(0, 1200)) + (json.length > 1200 ? "\n…" : "") + "</pre>";
    m.querySelector(".cf-modal-foot").innerHTML =
      '<button type="button" class="cf-btn" data-cf-modal="save">上传到线上仓库</button>' +
      '<button type="button" class="cf-btn ghost" data-cf-modal="localSave">写入本地目录</button>' +
      '<button type="button" class="cf-btn ghost" data-cf-modal="download">重新下载 JSON</button>' +
      '<button type="button" class="cf-btn ghost" data-cf-modal="roster">查看全班名单</button>' +
      '<button type="button" class="cf-btn ghost" data-cf-modal="close">关闭</button>';
    wireFoot();
  }

  /* ---------------- 全班名单与考勤状态 ---------------- */
  function statsHtml(){
    var c = {全部:state.roster.学生.length};
    STATUS.forEach(function(s){ c[s] = 0; });
    state.roster.学生.forEach(function(s){
      var k = STATUS.indexOf(s.状态) > -1 ? s.状态 : "正常";
      c[k]++;
    });
    var keys = ["全部"].concat(STATUS);
    return '<div class="cf-stats">' + keys.map(function(k){
      return '<span class="cf-stat">' + k + " <b>" + c[k] + "</b></span>";
    }).join("") + "</div>";
  }
  function rowsHtml(){
    var kw = state.rosterView.keyword.toLowerCase();
    var filter = state.rosterView.filter;
    var rows = [];
    state.roster.学生.forEach(function(s, i){
      if(filter !== "全部" && (STATUS.indexOf(s.状态) > -1 ? s.状态 : "正常") !== filter) return;
      var hay = [s.序号, s.学号, s.姓名, s.专业, s.备注].join(" ").toLowerCase();
      if(kw && hay.indexOf(kw) < 0) return;
      rows.push({i:i, s:s});
    });
    if(!rows.length) return '<tr><td colspan="6" class="cf-empty">没有符合条件的学生</td></tr>';
    return rows.map(function(r){
      var s = r.s, st = STATUS.indexOf(s.状态) > -1 ? s.状态 : "正常";
      return "<tr>" +
        "<td>" + esc(s.序号) + "</td>" +
        "<td>" + esc(s.学号) + "</td>" +
        "<td><b>" + esc(s.姓名) + "</b></td>" +
        "<td>" + esc(s.专业) + "</td>" +
        '<td><select class="cf-status cf-s-' + STATUS_CODE[st] + '" data-status="' + r.i + '" aria-label="' + esc(s.姓名) + '的考勤状态">' +
          STATUS.map(function(k){ return '<option value="' + k + '"' + (k === st ? " selected" : "") + ">" + k + "</option>"; }).join("") +
        "</select></td>" +
        '<td><input class="cf-remark" data-remark="' + r.i + '" value="' + esc(s.备注) + '" placeholder="备注" aria-label="' + esc(s.姓名) + '的备注"></td>' +
      "</tr>";
    }).join("");
  }
  function refreshRosterRows(){
    var m = state.modal;
    if(!m || m.hidden) return;
    var body = m.querySelector(".cf-modal-body");
    var tbody = byId("cfRosterRows");
    if(!body || !tbody) return;
    tbody.innerHTML = rowsHtml();
    var stats = byId("cfStats");
    if(stats) stats.innerHTML = statsHtml();
    Array.prototype.forEach.call(body.querySelectorAll(".cf-chip"), function(chip){
      chip.classList.toggle("on", chip.getAttribute("data-filter") === state.rosterView.filter);
    });
  }
  function openRoster(){
    state.rosterView = {filter:"全部", keyword:""};
    var body =
      '<div id="cfStats">' + statsHtml() + "</div>" +
      '<div class="cf-toolbar"><input id="cfSearch" class="cf-search" type="search" placeholder="搜索学号 / 姓名 / 专业" aria-label="搜索名单">' +
      '<div class="cf-chips">' + ["全部"].concat(STATUS).map(function(k){
        return '<button type="button" class="cf-chip' + (k === "全部" ? " on" : "") + '" data-filter="' + k + '">' + k + "</button>";
      }).join("") + "</div></div>" +
      '<div class="cf-table-scroll"><table class="cf-table"><thead><tr>' +
        "<th>序号</th><th>学号</th><th>姓名</th><th>专业</th><th>状态</th><th>备注</th>" +
      "</tr></thead><tbody id=\"cfRosterRows\">" + rowsHtml() + "</tbody></table></div>" +
      '<p class="cf-sub" id="cfRepoState"></p>' +
      '<p class="cf-sub">状态与备注保存在本机浏览器；上传到线上仓库后全班可见。更新时间：' + esc(state.roster.更新时间 || "—") + "</p>";
    var foot =
      '<button type="button" class="cf-btn" data-cf-modal="save">上传到线上仓库</button>' +
      '<button type="button" class="cf-btn ghost" data-cf-modal="localSave">写入本地目录</button>' +
      '<button type="button" class="cf-btn ghost" data-cf-modal="download">下载 JSON</button>' +
      '<button type="button" class="cf-btn ghost" data-cf-modal="rebind">换本地目录</button>' +
      '<button type="button" class="cf-btn ghost" data-cf-modal="reload">从仓库载入</button>' +
      '<button type="button" class="cf-btn ghost" data-cf-modal="import">重新导入</button>' +
      '<button type="button" class="cf-btn danger" data-cf-modal="clear">清空名单</button>';
    var m = openModal("全班名单 · 考勤标记", body, foot);
    updateRepoState();
    var mb = m.querySelector(".cf-modal-body");
    mb.addEventListener("input", function(e){
      if(e.target.id === "cfSearch"){
        state.rosterView.keyword = e.target.value.trim();
        refreshRosterRows();
      }
      if(e.target.matches && e.target.matches("[data-remark]")){
        var i = parseInt(e.target.getAttribute("data-remark"), 10);
        if(state.roster.学生[i]){
          state.roster.学生[i].备注 = e.target.value;
          state.roster.更新时间 = new Date().toLocaleString("zh-CN");
          saveLocal();
        }
      }
    });
    mb.addEventListener("change", function(e){
      if(!e.target.matches || !e.target.matches("[data-status]")) return;
      var i = parseInt(e.target.getAttribute("data-status"), 10);
      var s = state.roster.学生[i];
      if(!s) return;
      s.状态 = e.target.value;
      s.备注 = s.备注 || "";
      state.roster.更新时间 = new Date().toLocaleString("zh-CN");
      saveLocal();
      e.target.className = "cf-status cf-s-" + (STATUS_CODE[s.状态] || "other");
      refreshRosterRows();
      toast(s.姓名 + " 已标记为“" + s.状态 + "”");
    });
    mb.addEventListener("click", function(e){
      var chip = e.target.closest ? e.target.closest("[data-filter]") : null;
      if(!chip) return;
      state.rosterView.filter = chip.getAttribute("data-filter");
      refreshRosterRows();
    });
  }

  /* ---------------- 云端师生互动 ---------------- */
  function hasCloud(){ return !!cloud(); }
  function liveIdentity(){ return hasCloud() ? cloud().getIdentity() : null; }

  function openLiveEntry(){
    if(!hasCloud()){ toast("互动模块未加载", "warn"); return; }
    var id = liveIdentity();
    if(id){ openLivePanel(); return; }
    var body =
      '<p class="cf-sub">输入课堂号与昵称即可进入；同一课堂号内学生弹幕与答题实时汇聚到教师端（约 2 秒同步）。</p>' +
      '<label class="cf-field"><span>身份</span><select id="cfLiveRole">' +
        '<option value="student">学生（发弹幕 / 答题）</option>' +
        '<option value="teacher">教师（发布题目 / 管理弹幕）</option>' +
      '</select></label>' +
      '<label class="cf-field"><span>课堂号</span><input id="cfLiveRoom" type="text" maxlength="24" value="' + esc(cloud().config.defaultRoom) + '" placeholder="ISAD"></label>' +
      '<label class="cf-field"><span>昵称 / 姓名</span><input id="cfLiveName" type="text" maxlength="40" placeholder="例如：张三"></label>' +
      '<div id="cfTeacherGate" hidden><label class="cf-field"><span>教师口令</span><input id="cfTeacherCode" type="password" autocomplete="off" placeholder="教师演示口令"></label>' +
      '<p class="cf-sub">教师口令仅用于本机切换演示角色，不写入云端、不作安全鉴权。</p></div>';
    var foot =
      '<button type="button" class="cf-btn ghost" data-cf-modal="close">取消</button>' +
      '<button type="button" class="cf-btn" data-cf-modal="liveEnter">进入课堂</button>';
    openModal("进入课堂互动", body, foot);
    var role = byId("cfLiveRole");
    role.addEventListener("change", function(){ byId("cfTeacherGate").hidden = role.value !== "teacher"; });
  }
  function enterLive(){
    var role = byId("cfLiveRole").value;
    var room = byId("cfLiveRoom").value.trim();
    var name = byId("cfLiveName").value.trim();
    if(!name){ toast("请输入昵称", "warn"); return; }
    if(role === "teacher" && !cloud().checkTeacherCode(byId("cfTeacherCode").value)){
      toast("教师口令不正确", "warn"); return;
    }
    cloud().setIdentity(role, room, name);
    startLiveSync();
    openLivePanel();
    toast("已进入课堂：" + (room || cloud().config.defaultRoom));
  }
  function stopLiveSync(){
    if(state.live.dmStop){ state.live.dmStop(); state.live.dmStop = null; }
    if(state.live.qStop){ state.live.qStop(); state.live.qStop = null; }
  }
  function startLiveSync(){
    stopLiveSync();
    var id = liveIdentity();
    if(!id || !hasCloud()) return;
    state.live.lastDm = 0;
    state.live.lastQ = 0;
    state.live.dmStop = cloud().poll(function(){
      return cloud().fetchDanmaku(state.live.lastDm).then(function(rows){
        if(!rows.length) return;
        rows.forEach(function(r){
          state.live.lastDm = Math.max(state.live.lastDm, r.id);
          if(r.visible !== false && (id.role === "teacher" || r.nickname !== id.nickname)) shoot(r.content);
        });
        if(id.role === "teacher") refreshTeacherList();
      });
    });
    state.live.qStop = cloud().poll(function(){
      return cloud().fetchQuestions(state.live.lastQ).then(function(rows){
        if(!rows.length) return;
        rows.forEach(function(r){ state.live.lastQ = Math.max(state.live.lastQ, r.id); });
        if(id.role === "student") showIncomingQuestion(rows[rows.length - 1]);
        else refreshTeacherList();
      });
    });
  }
  function refreshTeacherList(){
    var m = state.modal;
    if(!m || m.hidden) return;
    var box = byId("cfLiveDmList");
    if(box){
      cloud().fetchDanmaku(0, 100).then(function(rows){
        box.innerHTML = rows.length ? rows.slice().reverse().map(function(r){
          return '<div class="cf-dm-row"><span class="cf-dm-nick">' + esc(r.nickname) + "</span>" +
            '<span class="cf-dm-text">' + esc(r.content) + "</span>" +
            (r.visible !== false ? '<button type="button" class="cf-dm-hide" data-hide="' + r.id + '">隐藏</button>' : '<span class="cf-dm-hidden">已隐藏</span>') +
            "</div>";
        }).join("") : '<div class="cf-empty">暂无弹幕</div>';
      }).catch(function(){});
    }
    var qbox = byId("cfLiveQuestionList");
    if(qbox){
      cloud().fetchQuestions(0).then(function(rows){
        qbox.innerHTML = rows.length ? rows.slice().reverse().map(function(r){
          var opts = parseOptions(r.options);
          return '<div class="cf-q-row"><b>#' + r.id + " " + esc(r.stem) + "</b>" +
            '<span class="cf-sub">' + opts.map(function(o, i){ return "ABCD"[i] + ". " + esc(o); }).join(" · ") + "</span>" +
            '<button type="button" class="cf-btn ghost" data-stats="' + r.id + '">答题统计</button>' +
            '<button type="button" class="cf-btn ghost" data-withdraw="' + r.id + '">撤回</button></div>';
        }).join("") : '<div class="cf-empty">暂无已发布题目</div>';
      }).catch(function(){});
    }
  }
  function parseOptions(raw){
    if(Array.isArray(raw)) return raw;
    try { var a = JSON.parse(raw || "[]"); return Array.isArray(a) ? a : []; } catch(e){ return []; }
  }
  function openLivePanel(){
    var id = liveIdentity();
    if(!id) return openLiveEntry();
    if(id.role === "teacher") openTeacherPanel(id);
    else openStudentPanel(id);
  }
  function openTeacherPanel(id){
    var body =
      '<div class="cf-live-head"><span class="cf-badge teacher">教师端</span> 课堂 ' + esc(id.room || cloud().config.defaultRoom) + ' · ' + esc(id.nickname) +
      ' <button type="button" class="cf-btn ghost" data-cf-modal="liveSwitch">切换身份</button></div>' +
      '<h4 class="cf-h4">发布随堂题</h4>' +
      '<label class="cf-field"><span>题干</span><textarea id="cfQStem" rows="2" maxlength="500" placeholder="例如：需求分析阶段的核心产出是什么？"></textarea></label>' +
      '<label class="cf-field"><span>选项（每行一个，A/B/C/D）</span><textarea id="cfQOpts" rows="4" placeholder="需求规格说明书&#10;项目计划&#10;测试报告&#10;用户手册"></textarea></label>' +
      '<label class="cf-field"><span>正确答案</span><select id="cfQAnswer"><option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option></select></label>' +
      '<button type="button" class="cf-btn" data-cf-modal="livePublish">发布题目</button>' +
      '<h4 class="cf-h4">弹幕管理</h4><div id="cfLiveDmList" class="cf-live-list"><div class="cf-empty">加载中…</div></div>' +
      '<h4 class="cf-h4">已发布题目</h4><div id="cfLiveQuestionList" class="cf-live-list"><div class="cf-empty">加载中…</div></div>';
    var foot = '<button type="button" class="cf-btn ghost" data-cf-modal="close">关闭</button>';
    openModal("课堂互动 · 教师端", body, foot);
    refreshTeacherList();
    var mb = state.modal.querySelector(".cf-modal-body");
    mb.addEventListener("click", function(e){
      var t = e.target;
      if(t.matches && t.matches("[data-hide]")){
        cloud().hideDanmaku(t.getAttribute("data-hide")).then(function(){ toast("已隐藏该弹幕"); refreshTeacherList(); }).catch(function(err){ toast(err.message, "warn"); });
      }
      if(t.matches && t.matches("[data-withdraw]")){
        cloud().withdrawQuestion(t.getAttribute("data-withdraw")).then(function(){ toast("题目已撤回"); refreshTeacherList(); }).catch(function(err){ toast(err.message, "warn"); });
      }
      if(t.matches && t.matches("[data-stats]")) showStats(t.getAttribute("data-stats"));
    });
  }
  function showStats(qid){
    cloud().fetchAnswers(qid).then(function(rows){
      var counts = [0, 0, 0, 0];
      rows.forEach(function(r){ if(r.choice >= 0 && r.choice < 4) counts[r.choice]++; });
      var total = rows.length;
      var body = '<p class="cf-sub">题目 #' + esc(qid) + " · 共 " + total + " 份作答</p><div class=\"cf-stats\">" +
        ["A", "B", "C", "D"].map(function(k, i){
          return '<span class="cf-stat">' + k + " <b>" + counts[i] + "</b> 人" + (total ? "（" + Math.round(counts[i] * 100 / total) + "%）" : "") + "</span>";
        }).join("") + "</div>" +
        '<div class="cf-live-list">' + rows.slice(-20).map(function(r){
          return '<div class="cf-dm-row"><span class="cf-dm-nick">' + esc(r.display_name) + "</span><span class=\"cf-dm-text\">" + "ABCD"[r.choice] + "</span></div>";
        }).join("") + "</div>";
      openModal("答题统计", body, '<button type="button" class="cf-btn ghost" data-cf-modal="liveBack">返回教师端</button>');
    }).catch(function(err){ toast(err.message, "warn"); });
  }
  function openStudentPanel(id){
    var body =
      '<div class="cf-live-head"><span class="cf-badge">学生端</span> 课堂 ' + esc(id.room || cloud().config.defaultRoom) + ' · ' + esc(id.nickname) +
      ' <button type="button" class="cf-btn ghost" data-cf-modal="liveSwitch">切换身份</button></div>' +
      '<label class="cf-field"><span>发送弹幕到教师端</span><input id="cfLiveDmText" type="text" maxlength="200" placeholder="输入弹幕，回车发送"></label>' +
      '<button type="button" class="cf-btn" data-cf-modal="liveSend">发送弹幕</button>' +
      '<h4 class="cf-h4">当前题目</h4><div id="cfLiveQuestion" class="cf-q-card"><div class="cf-empty">等待教师发布题目…</div></div>' +
      '<p class="cf-sub">弹幕与题目每 2 秒自动同步；无需刷新页面。</p>';
    openModal("课堂互动 · 学生端", body, '<button type="button" class="cf-btn ghost" data-cf-modal="close">关闭</button>');
    var f = byId("cfLiveDmText");
    f.addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); sendLive(); } });
  }
  function sendLive(){
    var f = byId("cfLiveDmText");
    if(!f || !f.value.trim()){ toast("请输入弹幕内容", "warn"); return; }
    var text = f.value.trim();
    cloud().sendDanmaku(text).then(function(){ f.value = ""; shoot(text); f.focus(); }).catch(function(err){ toast(err.message, "warn"); });
  }
  function showIncomingQuestion(q){
    var box = byId("cfLiveQuestion");
    if(!box) return;
    if(state.live.currentQ === q.id) return;
    state.live.currentQ = q.id;
    var opts = parseOptions(q.options);
    box.innerHTML = '<div class="cf-q-stem">#' + q.id + " " + esc(q.stem) + "</div>" +
      opts.map(function(o, i){
        return '<button type="button" class="cf-q-opt" data-answer="' + q.id + ":" + i + '">' + "ABCD"[i] + ". " + esc(o) + "</button>";
      }).join("");
    var mb = state.modal && state.modal.querySelector(".cf-modal-body");
    if(!mb) return;
    mb.onclick = function(e){
      var b = e.target.closest ? e.target.closest("[data-answer]") : null;
      if(!b) return;
      var parts = b.getAttribute("data-answer").split(":");
      cloud().submitAnswer(parts[0], parts[1]).then(function(){
        toast("已提交答案 " + "ABCD"[parseInt(parts[1], 10)]);
        Array.prototype.forEach.call(box.querySelectorAll(".cf-q-opt"), function(x){ x.classList.remove("picked"); });
        b.classList.add("picked");
      }).catch(function(err){ toast(err.message, "warn"); });
    };
  }

  /* ---------------- 弹幕 ---------------- */
  function shoot(text){
    var layer = byId("cfDanmaku");
    if(!layer || layer.hidden || !text) return;
    var item = document.createElement("span");
    item.className = "cf-danmaku-item";
    item.textContent = text;
    item.style.top = (6 + Math.random() * 76) + "%";
    item.style.animationDuration = (10 + Math.random() * 5) + "s";
    layer.appendChild(item);
    item.addEventListener("animationend", function(){ item.remove(); });
  }
  function toggleDanmaku(btn){
    state.danmakuOn = !state.danmakuOn;
    var layer = byId("cfDanmaku");
    if(!layer){
      layer = document.createElement("div");
      layer.id = "cfDanmaku";
      layer.className = "cf-danmaku";
      layer.hidden = true;
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
    }
    layer.hidden = !state.danmakuOn;
    if(btn){
      btn.classList.toggle("on", state.danmakuOn);
      btn.setAttribute("aria-pressed", String(state.danmakuOn));
    }
    if(state.danmakuOn){
      shoot("ClassFlow 弹幕已开启");
      state.danmakuTimer = setInterval(function(){
        shoot(SEEDS[Math.floor(Math.random() * SEEDS.length)]);
      }, 2800);
      openDanmakuInput();
    }else{
      clearInterval(state.danmakuTimer);
      state.danmakuTimer = null;
      layer.innerHTML = "";
      toast("弹幕已关闭");
    }
  }
  function openDanmakuInput(){
    var body =
      '<p class="cf-sub">弹幕仅在本机显示，不上传、不共享。输入内容后点击发送。</p>' +
      '<label class="cf-field"><span>弹幕内容</span><input id="cfDanmakuText" type="text" maxlength="60" placeholder="例如：这道题我选 B，对吗？"></label>';
    var foot =
      '<button type="button" class="cf-btn" data-cf-modal="send">发送弹幕</button>' +
      '<button type="button" class="cf-btn ghost" data-cf-modal="stop">关闭弹幕</button>' +
      '<button type="button" class="cf-btn ghost" data-cf-modal="close">关闭面板</button>';
    openModal("课堂弹幕", body, foot);
    var f = byId("cfDanmakuText");
    f.addEventListener("keydown", function(e){
      if(e.key === "Enter"){
        e.preventDefault();
        if(f.value.trim()){ shoot(f.value.trim()); f.value = ""; f.focus(); }
        else toast("请输入弹幕内容", "warn");
      }
    });
  }

  /* ---------------- 练习入口 ---------------- */
  function openPractice(){
    var titles = [
      "信息系统与智能体概述", "规划与可行性", "需求分析", "总体设计与架构",
      "知识库与提示词", "记忆与多模态", "工作流与多智能体", "低代码与 AI 编程", "实施测试与项目管理"
    ];
    var cards = titles.map(function(t, i){
      var n = i + 1 < 10 ? "0" + (i + 1) : String(i + 1);
      return '<a class="cf-practice-card" href="' + baseHref() + 'ch' + n + '.html"><b>第 ' + n + " 章</b>" + esc(t) + "</a>";
    }).join("");
    var body =
      '<p class="cf-sub">九章练习与实验入口均来自教材现有页面，点击即可打开。</p>' +
      '<div class="cf-practice-grid">' + cards +
        '<a class="cf-practice-card" href="' + baseHref() + 'lab-redesign.html"><b>实验体系</b>抗 AI 代做四机制</a>' +
        '<a class="cf-practice-card" href="' + baseHref() + 'project-packs.html"><b>场景项目包</b>三套贯穿式项目</a>' +
        '<a class="cf-practice-card" href="' + baseHref() + '课程实验环境.html"><b>实验环境</b>平台与工具说明</a>' +
      "</div>";
    openModal("练习入口", body, '<button type="button" class="cf-btn ghost" data-cf-modal="close">关闭</button>');
  }

  /* ---------------- 启动 ---------------- */
  document.addEventListener("DOMContentLoaded", function(){
    var local = loadLocal();
    if(local) state.roster = local;
    else loadFromRepo(true).catch(function(){});
    initDock();
    if(cloud() && cloud().getIdentity()){
      cloud().ready().then(startLiveSync).catch(function(){});
    }
  });

  /* 供自动化检查使用 */
  window.ClassFlow = {
    parseText: parseRosterText,
    guessMapping: guessMapping,
    rosterJson: rosterJson,
    getRoster: function(){ return state.roster; }
  };
})();</long_text_quote>@"<USERPROFILE>/Downloads/classflow-cloud.js" @long-text:"# ClassFlo..." <long_text_quote># ClassFlow 系统优化规划与可行性分析

## 一、现状评估与问题识别

ClassFlow v1.0 是一个面向课堂教学场景的互动系统原型，已经具备名单导入、考勤标记、弹幕互动、教师发布题目、学生答题和教师查看统计等基本功能。但从实际代码和操作流程来看，部分功能仍存在数据校验不足、统计能力有限等问题。本次优化主要围绕名单导入和答题统计两个环节展开。

### 1.1 现有问题清单

| 编号 | 痛点 | 具体表现 | 影响 | 代码证据 |
|---|---|---|---|---|
| P01 | 名单导入缺少完整的数据校验与反馈 | 重复学号会被直接跳过，但没有提示具体行号；未检查学号是否符合8—12位数字格式；专业字段为空时没有默认值 | 可能造成名单数据遗漏或格式不规范，教师难以判断导入失败的原因 | `classflow.js` 中的 `confirmImport()` |
| P02 | 答题统计功能不够完善 | 现有统计能够展示各选项人数和占比，但缺少正确率计算、CSV导出功能；没有作答记录时缺少明确的空状态提示 | 教师难以快速判断学生整体答题情况，也不便于保存和进一步分析答题数据 | `classflow.js` 中的 `showStats()` |
| P03 | 课堂过程数据的留存与管理能力有限 | 名单和考勤状态主要保存在浏览器 `localStorage` 中；更换设备或浏览器后，原有数据无法自动同步 | 不利于课堂数据的持续保存、跨设备使用和后续追溯 | `classflow.js` 中的 `loadLocal()`、`saveLocal()` |

### 1.2 本次优化的重点

本次不对 ClassFlow 进行整体重构，而是选择两个已有功能进行增量优化：

- **名单导入优化：** 提高导入数据的规范性，减少错误数据进入系统的情况。
- **答题统计优化：** 丰富教师端统计信息，增加正确率计算、CSV导出和无答卷状态提示。

P03反映了系统整体的数据管理问题，但涉及本地存储、云端数据库和GitHub仓库之间的数据协同，超出本次两项功能优化的范围，因此暂不作为本期开发任务。

## 二、迭代目标与范围

### 2.1 迭代目标

本次优化设置以下三个目标：

1. **提高名单导入的数据质量。** 对重复学号和非法学号进行识别与提示，为缺失的专业字段提供默认值，并展示清晰的导入结果。
2. **增强教师端答题统计能力。** 展示各选项人数及占比，增加正确率计算和CSV导出功能。
3. **改善异常情况下的交互反馈。** 对重复记录、非法数据和暂无答卷等情况提供明确提示，减少用户操作中的不确定性。

### 2.2 MoSCoW 优先级划分

| 优先级 | 优化内容 | 说明 |
|---|---|---|
| Must（必须实现） | 检测重复学号并高亮；非法学号提示行号；统计各选项人数及占比；计算正确率；支持CSV导出 | 对应本次选择的A1、A4核心要求 |
| Should（应该实现） | 专业为空时自动填入“未填写”；无作答记录时显示空状态；导入汇总显示成功N行、跳过M行 | 完善数据质量和操作反馈 |
| Could（可以实现） | 优化统计结果的可视化展示 | 在核心功能完成后视时间和技术条件决定 |
| Won't（本期不做） | 重构整个课堂数据存储架构，实现名单、考勤、答卷等数据的跨设备自动同步 | 涉及多个模块及云端数据架构调整，超出本期优化范围 |

## 三、可行性分析

### 3.1 技术可行性

本次优化建立在现有ClassFlow网页端代码基础上，主要涉及JavaScript中的数据校验、数组统计、数据格式转换和文件下载等操作。

- 名单导入功能已经具备CSV、XLS、XLSX、JSON等数据解析及列映射流程，可以在现有 `confirmImport()` 和 `renderPreview()` 基础上增加校验逻辑。
- 答题统计功能已经通过 `fetchAnswers()` 获取答卷，并在 `showStats()` 中完成选项人数和占比统计，可以在现有逻辑上扩展正确率计算和CSV导出。
- 两项优化均可优先复用现有代码和本地依赖，不需要重新开发整套系统。

需要注意的是，当前 `fetchQuestions()` 返回的题目信息不包含正确答案字段，而 `publishQuestion()` 虽然保存了 `answer_index`，却没有在查询结果中返回该字段。因此，正确率计算还需要进一步确认教师端获取正确答案的接口及数据库权限，不能直接将正确答案暴露给学生端。

**结论：** 两项优化均有现成的功能入口和代码基础，技术上具有可行性，但正确率功能依赖答案数据的安全获取。

### 3.2 经济可行性

本次优化属于现有系统的增量开发，可以复用已有代码、运行环境和依赖库，不需要采购新的软件或硬件，也不需要额外建设服务器。

开发和测试主要投入个人时间，整体实施成本较低。

**结论：** 项目不需要新增明显的经济投入，具有较好的经济可行性。

### 3.3 操作可行性

本次优化保留原有的名单导入和教师端答题统计操作入口，不改变教师和学生的基本使用流程。

- 名单导入仍采用原有的文件选择、数据预览和确认导入流程，只增加校验结果和提示信息。
- 答题统计仍通过教师端题目列表进入，只增加统计指标、导出入口和空状态提示。

因此，教师不需要重新学习一套操作流程，原有使用习惯可以得到保留。

**结论：** 优化后的功能与现有系统操作方式一致，学习成本较低，具有操作可行性。

### 3.4 法律与隐私可行性

系统名单可能包含学生姓名、学号和专业等个人信息，答题记录也可能与具体学生身份关联。因此，开发和测试过程中应注意个人信息保护。

- 遵循最小必要原则，仅处理实现课堂管理和答题统计所必需的数据。
- 测试时优先使用模拟名单和模拟答卷，不将真实学生名单、学号等敏感信息输入公共AI工具。
- 导出CSV文件时明确数据用途和保存范围，避免未经授权公开或传播。
- 不向学生端开放正确答案等可能影响考核公平性的信息。

**结论：** 本次功能优化不需要额外收集个人信息，但必须控制数据使用范围，做好测试数据脱敏和访问权限管理。

## 四、项目风险与应对措施

| 编号 | 风险描述 | 发生概率 | 影响程度 | 应对措施 |
|---|---|---|---|---|
| R01 | 名单文件格式复杂，字段映射或数据校验出现误判 | 中 | 中 | 使用不同格式、不同字段组合的模拟名单进行测试；保留原始数据，避免校验过程直接破坏名单 |
| R02 | 答题统计所需的正确答案无法安全获取，导致正确率计算失败 | 中 | 高 | 开发前检查题目数据结构和数据库权限；优先设计教师端专用答案获取方式，避免学生端读取正确答案 |
| R03 | 修改现有名单导入或统计逻辑时，影响原有功能 | 中 | 中 | 在原代码基础上进行局部修改；使用模拟数据测试，并检查名单导入、考勤、弹幕、练习等原有功能是否正常 |

## 五、项目里程碑

| 阶段 | 计划时间 | 主要任务 | 阶段成果 |
|---|---|---|---|
| 规划与分析 | Week 14 | 完成现状评估、优化目标、可行性和风险分析；明确功能需求与总体设计 | D1、D2、D3 |
| 设计与实施 | Week 15 | 完成名单导入和答题统计功能的详细设计与代码修改 | D4、D5 |
| 测试与交付 | Week 16 | 使用模拟数据开展功能测试、异常测试和回归测试，整理缺陷与交付文档 | D6、D7、D8 |

## 六、总结

本次ClassFlow优化以现有系统原型为基础，重点解决名单导入数据校验不完善和教师端答题统计能力不足两个问题。通过增加数据校验、统计指标、结果导出和异常提示等功能，改善系统在课堂管理和教学评价场景中的实用性。

本次开发坚持增量优化原则，在控制开发范围和技术复杂度的基础上，优先完成具有明确需求和可验证结果的功能，为后续详细设计、系统实施和测试交付奠定基础。</long_text_quote>
```

#### 助手回复 · 2026-12-11 19:35:22

我把你贴的 `classflow.js` 全文、D1 规划稿和 `classflow-cloud.js` 对上了，按「核对现状 + 为 Week 15 落地排雷」来梳理。先说结论：**D1 本身质量不错，痛点/目标/可行性/风险/里程碑五项都达标；但选题收窄成 A1+A4 后，有几处和考试硬要求、以及代码事实会打架，现在改成本最低。**

## 一、先排一条会一票否决的雷

`classflow.js` 里 `GH_API = https://api.github.com/repos/DSDH-Python/ISAD`、`GH_BRANCH = "main"`，悬浮条「上传」按钮走的 `performUpload()` 就是往**课程线上生产分支**写文件。规则 1.2 第 2、3 条明确禁止直接改生产分支 / 对线上生产数据写入删除。所以：

- 全程**不要点「上传到线上仓库」做验证**，A1 的 `confirmImport()` 会自动 `downloadJson()`，A4 用本地 mock 答卷即可；
- `saveToRepo()` 写本地绑定目录是安全的，但别把 PAT 写进任何提交物；`classflow-cloud.js` 里的 `publishableKey` 是注释标明可随静态站分发的发布型公钥，不属于泄露凭据；明文 `teacherCode` 你没选 A3，保持不动即可。

## 二、D1 核对：达标项与需补项

| 项 | 结论 |
|---|---|
| 痛点 ≥3、现象—影响—证据 | 达标（P01/P02/P03），3.1 技术可行性里对 `answer_index` 的判断**与源码完全一致**，这点很扎实 |
| 目标 2–3 个 + MoSCoW + Won't 及理由 | 达标 |
| 四维可行性各 ≥1 条有依据 | 达标，且写了制约而非空泛结论 |
| 3 项风险含概率/影响/应对 | 达标 |
| 里程碑 | 建议补到**具体日期 + 90 分钟分段**，现在只到周，易被判「不可执行」扣 1 分 |
| 证据精度 | 可补到具体行为，如 `classflow-cloud.js: fetchQuestions()` 第 139 行 select 不含 `answer_index` |

## 三、选题层面的硬冲突：只覆盖了 1 个重点方向

A1 在评分表里属「数据质量」，A4 属「公平与智能」（方向 2）；方向 1 数据入仓被写进 Won't，于是**四个重点方向实际只覆盖 1 项**，而 2.4 建议至少两项，4.2 还要求功能需求标注方向归属。

但真正不能丢分的是这两条**文档型硬要求**：

- 4.5 任务 C：「明确说明过程化课堂数据如何以文本形式纳入仓库管理（路径、格式、字段、提交频率）」；
- 阶段七交付流程：「须写明过程化课堂数据如何进入 GitHub 仓库（文件路径、格式、提交频率、字段口径与隐私处理）」。

**Won't 砍的是"重构架构 + 跨设备自动同步"，不等于砍掉"入仓规范说明"。** 最小修复：把 A4 的 CSV 导出顺势定义成答卷入仓入口，配 `选课名单.json` 已有名单，在 D5-C / D7 里写清路径（如 `classroom-data/answers-YYYYMMDD.csv`）、字段口径、课后一次提交的频率、学号脱敏规则。不加功能、不与 Won't 冲突，却守住 C 和 D7 的必得分，还能朝「四类数据完整入仓 +3」靠近。

## 四、正确率是 A4 的真拦路虎，别走错路

核实结果：`publishQuestion()` 确实写入 `answer_index`（第 126 行），但 `fetchQuestions()` 的 select 只有 `id, room, stem, options, published, created_at`（第 139 行），`publishQuestion()` 的 `.select()` 也没带回答案。

**不能**简单地把 `answer_index` 加进 `fetchQuestions()` —— 学生端 `startLiveSync()` 也调这个方法，会把正确答案推给学生端，直接破坏「学生端答案隔离、列级权限」的公平性设计，和 4.4「公平机制及判定依据」正面冲突。

推荐路线（改动最小、边界最干净）：教师端发布题目成功后，把 `{题目id, answer_index}` 存进 `state.live` 本地缓存并同步写一份本地归档文件，`showStats()` 从这里取答案算正确率；在 D4 安全与公平性设计里写明「为何不扩展 fetchQuestions」，正好支撑威胁模型与残余风险。若想写得更完整，可在 D3 接口清单里按同格式补一个教师端专用方法 `fetchTeacherQuestions()` 并注明需确认列级权限，但落地仍以本地缓存为主。

顺带提醒：A4 的「各选项人数与占比」在现有 `showStats()` 里**已经实现**（`counts` + `Math.round`），别重写；只需补正确率、CSV 导出、空状态三项，`showStats()` 目前在 `total=0` 时不报错但也没有明确空状态。

## 五、A1 的落点与两个易踩的坑

`confirmImport()` 现在用 `seen` **静默跳过**重复学号，`renderPreview()` 只切片前 8 行且无校验列，`parseRosterText()` 无格式校验，`专业` 空值直接留空 —— A1 的四项要求（重复高亮、非法学号行号提示、专业填「未填写」并预览标注、成功 N / 跳过 M 汇总）全部要新增。

两个会导致「误判正常数据每次扣 1」的陷阱：

1. `confirmImport()` 会给无学号的行生成占位 `学号: "—" + (list.length+1)`，这个占位值**必须豁免** 8–12 位纯数字校验，否则正常数据被判非法；
2. `if(!sid && !name) return;` 和 `if(sid && seen[sid]) return;` 两处都要计入 `skipped`，且行号要按 `parsed.rows` 的原始索引算（含表头偏移说明），高亮/汇总不能只覆盖预览的前 8 行。

---

接下来你想让我做哪一步？可以直接**按上述结论修订 D1**（补里程碑、方向归属说明、Won't 措辞），或**起草 D2 需求分析**（含用例图、6 条故事、FR 编号与追踪矩阵骨架，编号一次性定好供后续沿用），或**直接改 `classflow.js` 实现 A1+A4 并给本地 mock 验证脚本**。

### [004] 用户 · 2026-12-11 19:38:58

```text
需要完成第一阶段，阶段一　系统规划与可行性分析（10 分）
任务目标：明确本次优化为什么做、做什么、不做什么。
现状问题清单：从 1.1 节所列问题或实际代码阅读中，识别不少于 3 个真实痛点；每个痛点写清「现象—影响—证据（文件 / 函数 / 操作路径）」。
迭代目标与范围：写出本次优化的 2–3 个目标，采用 MoSCoW 划分 Must / Should / Could / Won't，明确至少 1 项本期不做的内容及理由。
可行性分析：从技术、经济、操作、法律 / 隐私四个维度各写至少 1 条有依据的结论（例如：技术可行——原生 JS 无需新增依赖；法律 / 隐私——名单含学号，须遵循最小必要原则并考虑脱敏）。
风险与里程碑：列出 3 项风险（含概率 / 影响 / 应对措施），给出与自定计划对应的里程碑时间表。
交付物：01-规划与可行性.md
```

#### 助手回复 · 2026-12-11 19:42:20

阶段一已完成，交付文件：`<USERPROFILE>\WorkBuddy\2026-12-11-18-54-54\01-规划与可行性.md`（168 行）。这份是在你原有 D1 草稿基础上修订的，把上一轮核对出的代码事实和评分细则都补进去了。

**按 4.1 四个评分点逐项对齐：**

| 评分点 | 文档中的落实 |
|---|---|
| 痛点识别 3 | P01–P04 共 4 个真实痛点，每个都有「现象 / 影响 / 证据（文件 + 函数 + 行号或操作路径）」；新增 P04 明文教师口令作为 Won't 的佐证 |
| 目标与范围 2 | G1–G3 三个目标各带可检验判据；Must / Should / Could / Won't 齐全，2 项 Won't 均给理由，并明确「不做自动同步 ≠ 不做入仓规范说明」 |
| 四维可行性 3 | 每维都有「依据 → 制约/对策 → 结论」，技术维写入 `fetchQuestions()` 第 139 行不含 `answer_index` 的核对结果与答案安全获取方案 |
| 风险与里程碑 2 | 4 项风险含概率 / 影响 / 应对 + 观测信号；补了 90 分钟分段执行表和三周里程碑总表（具体日期 + 完成判据），解决原稿「里程碑不可执行」的风险 |

**几个关键取舍已固化在文档里：**

- 选题定为 A1 + A4，配「课堂数据文本归档规范」文档级成果，覆盖重点方向 1、2；A3 身份改造、A2 轮询改造、PPT/教材嵌入明确列入不做。
- 正确率不通过给 `fetchQuestions()` 扩 `answer_index` 实现（学生端也调该接口，会泄露答案），改由教师端本地缓存 + 归档取答案，这一条同时支撑阶段四的公平性设计。
- 全文标注了数据边界：不写生产数据、不点界面「上传到线上仓库」、测试用模拟名单与本地 mock，避免一票否决。
- 附了评分点自查表、范围边界 Mermaid 图（前后均有文字说明）和人机分工声明，声明只指向 D8 实际记录，不代你编造交互内容。

**提交前两点提醒：** 里程碑用的是拟定日期（2026-12-14 起），若课堂安排不同需整体顺延，并在阶段七时间日志里写偏差原因；文件目前在工作区，后续复制到 `isad-classflow-<学号>` 仓库根目录即可，D8 的 AI 交互记录要随进度同步留存，别事后补。

要不要接着做 D2 需求分析？我会把 FR 编号、设计章节号和 TC 用例编号一次性定稿，后面 D3–D6 直接沿用。

### [005] 用户 · 2026-12-11 20:06:10

```text
1. 方向1目前是部分覆盖，不能写成已经实现
你现在的表述是：
以文档级成果给出过程化课堂数据的文本归档规范，并借 A4 的 CSV 导出提供答卷归档样例。
这个思路可以成立，但有一个区别：
- CSV 导出：只是把答题统计结果下载到本地。
- GitHub 入仓：还需要把文件放入学生仓库，并通过 Git 提交保存。
所以，CSV 导出本身并不等于完成了数据入仓。
我建议你把方向1的实际范围明确为：
本期采用人工归档方式，不开发自动同步功能。
例如：
1. 教师在系统中导出答题统计 CSV。
2. 对导出文件进行隐私处理。
3. 将文件放入学生仓库指定目录。
4. 通过 Git commit 保存，形成可追溯的版本记录。
可以预先设计一个目录：
data/
└── classroom/
└── demo-2026-12-14/
├── roster.json
├── attendance.json
└── answers.csv
这只是拟定的数据归档规范，不代表现有系统已经具备这些功能。
这样，你就不只是写了一份归档说明，而是有一个能够实际演示的手动归档流程。
任务书明确要求说明数据入仓的路径、格式、字段、提交频率和隐私处理；完整入仓全部名单、弹幕、题目和答卷则属于额外加分项。期末上机考试设计.md
2. A1 的四项要求都应该列为必须实现
这是一个容易影响得分的地方。
你目前把以下功能列在 Should：
- 专业为空时填入「未填写」；
- 无作答时显示空状态；
- 导入汇总显示成功 N 行、跳过 M 行。
其中后两项属于 A4，前一项属于 A1。
但任务书的 A1 满分标准明确包含四项：
1. 重复学号检测；
2. 行号提示；
3. 专业缺省；
4. 成功／跳过汇总。
四项各占2分。也就是说，如果你选择 A1 并希望拿满8分，这四项都必须实现并实测通过。不能因为自己在 D1 中把它放进 Should，就把它当成可有可无的功能。3. P03 的问题描述有两处不够准确
你写道：
名单与考勤状态只存浏览器 localStorage；换设备即丢失。
建议改成：
名单与考勤状态主要保存在浏览器 localStorage 中，缺少跨设备自动同步机制；更换设备或浏览器后，原有数据无法直接访问。
原因是：localStorage 的数据并不是换设备就从原设备消失，而是无法自动同步到新设备。
另外，你写道：
弹幕、题目、答卷留在云端临时表。
建议改成：
弹幕、题目和答卷保存在云端数据库的三张业务表中，但现有系统没有将这些过程数据统一归档到 GitHub 仓库。
任务书只说明了云端数据库的三张表，并没有说它们是临时表。我们应当避免对系统做没有证据支持的判断。
4. A4 正确率的实现方案还需要加一个限制条件
你目前的方案是：
改由教师端发布题目时的本地缓存／归档提供正确答案。
这个方向比直接修改 fetchQuestions() 安全，但还不能直接视为已经解决。
原因是：
- publishQuestion() 会保存正确答案 answer_index。
- fetchQuestions() 不返回这个字段。
- 学生端也会调用 fetchQuestions()。
- 如果直接把正确答案加入学生端查询结果，就可能破坏答案隔离。
因此，建议在 D1 中明确补充：
本期正确率计算首先针对教师端能够取得答案键的题目进行验证。对于没有本地答案记录的历史题目，不计算或显示正确率，并提示缺少正确答案数据。
此外，后续详细设计需要明确本地答案缓存如何按题目 ID 保存、页面刷新后如何读取，以及学生端为什么无法访问它。不能仅仅写一句「本地缓存」就认为安全问题已经解决。
这一点也是你目前方案中最值得在 D2、D3 阶段继续核实的技术问题。
5. 阶段一的时间安排与 Week 14 总体安排不一致
任务书将 Week 14 的阶段一、二、三合并为第一部分，建议总时间90分钟。你现在的5.1安排了阶段一单独90分钟，而5.2又安排整个 Week 14 完成 D1、D2、D3。
实际上我们是每周五课堂上90分钟完成一个部分
这处容易让判卷人觉得时间计划不一致。
其他细节：1. 学号脱敏方式需要修改
你写的是：
保留前4后4位或哈希。
这里有一个问题：如果学号是8位数字，保留前4位和后4位，实际上等于完整暴露学号。
建议改成：
导出和归档时优先使用随机生成的匿名标识替代学号与姓名；确有必要保留关联关系时，单独保存映射信息，并限制访问权限。
对你当前的模拟数据测试而言，直接使用虚构姓名和虚构学号最简单。
2. P04 不要把前端口令问题扩大成已经发生的越权
你写道：
任何可阅读静态站源码的人都能取得教师角色，可发布题目、隐藏弹幕、查看统计。
前半句有代码依据：前端明文口令不能作为安全鉴权。
但后半句是否能够执行，还受到云端数据库权限等因素影响。
建议改成：
教师身份仅通过前端明文口令进行角色切换，无法可靠证明操作者的真实教师身份，也不能作为可靠的权限控制机制，存在非授权操作风险。实际可执行操作仍受到云端数据库权限配置的约束。
这样既指出风险，又没有夸大风险。
3. R01 中的占位学号豁免需要慎重
你写道：
对 confirmImport() 生成的占位学号 —N 显式豁免8–12位校验。
这个处理有一定合理性，但需要区分两种情况：
- 原始名单中的学号不符合格式；
- 系统在缺少学号时自行生成的临时编号。
不能把原始数据中的非法学号也当作系统占位编号放过。
建议在后续详细设计中规定：先检查原始学号，再决定是否生成临时编号；原始非法学号必须给出提示，不能因为后续生成了占位编号就掩盖原始问题。
4. 风险和里程碑已经比较完整，不需要大改
你列出了四项风险，超过任务书要求的三项；也写了概率、影响、应对措施和观测信号。
```

#### 助手回复 · 2026-12-11 20:06:32

你这几点都成立，尤其"CSV 导出 ≠ 数据入仓"和"A1 四项各占 2 分"这两处，是会实打实丢分的表述问题。我按你的意见逐条改，先读回当前文件再整体修订。

#### 助手回复 · 2026-12-11 20:08:00

已按你的意见逐条修订 `01-规划与可行性.md`（208 行）。改动如下：

**1. 方向 1 改为"部分覆盖 + 人工归档"**（新增 1.4 节）
全文不再出现"已完成入仓"类表述。明确四步流程：导出答题统计 CSV → 匿名化 → 放入学生仓库指定目录 → Git commit，并写明"只有第 3、4 步才算真正入仓，CSV 导出本身不等于入仓"。按你给的 `data/classroom/demo-2026-12-14/`（roster.json / attendance.json / answers.csv）设计目录，补齐路径、格式、字段、提交频率、冲突处理、隐私处理六项规范要素，并标注"均为拟定规范，不代表现有系统已具备"；四类数据完整入仓明确归为 4.6 加分项、本期不追求。

**2. A1、A4 各四项全部升为 Must**
MoSCoW 拆成两行 Must，逐项列出 A1 四项（重复检测 / 行号提示 / 专业缺省 / 成功跳过汇总）和 A4 四项（人数占比 / 正确率 / CSV / 空状态），各自注明"4.5 满分标准每项 2 分、缺一扣 2"。Should 只留归档规范与流程演示、样例文件等，并加注"不因优先级划分而降级为可选"。

**3. P03、P04 描述改为有证据的措辞**
P03 现象改为"主要保存在 localStorage，缺少跨设备自动同步机制…无法直接访问"及"保存在云端数据库三张业务表中，但没有统一归档到 GitHub 仓库"，影响栏同步去掉"换设备即丢失"，全文"临时表"零出现。P04 影响改为"无法可靠证明真实教师身份…存在非授权操作风险，实际可执行操作仍受云端数据库权限配置约束"。

**4. 正确率加了限制条件与待核实要求**
3.1 明确"仅对教师端能取得答案键的题目验证，无本地答案记录的历史题目不计算/不显示正确率并提示缺少正确答案数据"；同时写明本地缓存不等于安全问题已解决，D2/D3 须核实按题目 ID 保存、刷新后读取、学生端为何无法访问，D4 再定稿。结论段不再写"已闭环"。2.3 图后说明、G2 判据、R02 应对措施均同步。

**5. 时间安排统一到"每周五课堂 90 分钟完成一个部分"**
5.1 改为 Week 14 第一部分课堂内的分段表：阶段一 0–25 min、阶段二 25–60、阶段三 60–90；5.2 三周里程碑按 12/11、12/18、12/25 三个周五排列，各 90 分钟对应 D1–D3 / D4–D5 / D6–D8，并注明可整体顺延、在时间日志记偏差。经济可行性里的工时口径也同步改为"每周五 90 分钟 × 3"。

**其他细节**：脱敏改为随机匿名标识替代学号与姓名（点明 8 位学号保留前 4 后 4 等于完整暴露），测试用虚构数据；R01 改为"先检查原始学号、再决定是否生成临时编号，原始非法学号必须给行号提示"；范围边界图的末端节点改为"拟定规范与手动流程 / 人工归档 非系统功能"；评分点自查表和结论段同步更新。风险表结构保持原样（4 项、概率/影响/应对/观测信号），只微调 R01、R02 措辞。

一处我补的说明：`demo-2026-12-14` 的日期只是目录命名示例，实际按当次课堂日期命名，避免与周五课堂日期看起来矛盾。下一步可以做 D2，FR / 设计章节 / TC 编号会一次性定稿。

### [006] 用户 · 2026-12-11 20:11:40

```text
下一步完成D2,要求严格参照D1的系统规划，以及考试要求，阶段二　系统需求分析（15 分）
任务目标：把模糊诉求转化为可验证的需求。
用例模型：绘制用例图，含参与者「学生 / 教师 / 系统管理员」，不少于 8 个用例，标注 include / extend 关系（如「发布题目」include「校验教师身份」）。
用户故事：编写 6 条用户故事，格式「作为…我希望…以便…」，每条附 2–3 条可测试的验收标准。
功能需求表：编号 FR-01…FR-10 以上，含需求描述、来源痛点、优先级（Must / Should / Could）、对应用例；须明确标注哪些需求对应第二节的四个重点方向。
非功能需求：不少于 5 条，必须可度量（如：课堂数据提交到仓库的延迟 ≤ 1 分钟；500 行名单解析耗时 ≤ 1 秒；教师凭据不得以明文出现在前端源码；教材嵌入后在 375px 宽度下按钮可点击区域 ≥ 40px）。
需求追踪矩阵：建立「需求 → 设计章节 → 实现模块 → 测试用例编号」四列映射，至少覆盖 6 条 Must 级需求；如选题与示例不同，附选题对应说明。
交付物：02-需求分析.md
```

#### 助手回复 · 2026-12-11 20:13:31

D2 我会严格沿 D1 的边界和编号来做：A1/A4 各四项仍是 Must、方向 1 只写人工归档、方向 3/4 不做、正确率带限制条件，并把 FR / 设计章节 / TC 编号一次性定稿供 D3–D6 沿用。

#### 助手回复 · 2026-12-11 20:14:28

D2 已完成：`<USERPROFILE>\WorkBuddy\2026-12-11-18-54-54\02-需求分析.md`（291 行），并附 D1 便于对照。

**按 4.2 五个评分点对齐：**

| 评分点 | 落实 |
|---|---|
| 用例模型 4 | Mermaid 用例图 + 16 个动宾结构用例（UC-01–UC-16），学生 / 教师 / 系统管理员三类参与者齐全；3 组 `include`（含考试示例「发布随堂题目 include 校验教师身份」）、3 组 `extend`，关系表逐条写明触发条件与正确性理由 |
| 用户故事 3 | US-01–US-06 严格「作为…我希望…以便…」，每条 3 条可测试验收标准，覆盖三类参与者 |
| 功能需求 3 | FR-01–FR-16，六列齐全（编号 / 描述 / 来源痛点 / 优先级 / 对应用例 / 重点方向归属），另附方向归属汇总 |
| 非功能需求 3 | NFR-01–NFR-08 全部含数值或明确判据，并给验证方法 |
| 追踪矩阵 2 | 15 条四列映射（11 条 Must + 4 条 Should），含测试用例编号框架 TC-01–TC-16 与 1.3 选题→评分点折算说明 |

**严格参照 D1 的几处关键约束：**

- A1 四项 = FR-01–FR-04，A4 四项 = FR-05–FR-09，**全部 Must**，与 D1 修订后的 MoSCoW 一致。
- 方向 1 只在 FR-08 / 12 / 13 / 14 标「**部分覆盖，人工方式**」，对应 D1 1.4 的四步归档流程与 `data/classroom/<课堂标识>-<日期>/` 规范；方向 3、4 明确不覆盖，四类数据完整入仓标为额外加分项、本期不追求。
- 正确率保留限制：FR-06 仅限有答案键题目、FR-07 无答案键不显示并提示、FR-15 待 D3/D4 核实；第七节把 D1 3.1 / R02 的「按题目 ID 保存、刷新后读取、学生端不可访问」拆成核实表，不提前宣称解决。
- UC-05「校验教师身份」只描述 v1.0 现有明文口令角色切换并注明本期不改造，避免与 W2 冲突；NFR 也**刻意没有**采用考试示例里「教师凭据不得以明文出现在前端源码」那条，因为它属于不做的 A3，写进去会造成文档与实现不一致。
- 隐私用随机匿名标识 + 虚构测试数据；元信息与里程碑沿用「每周五课堂 90 分钟，Week 14 第一部分 25–60 min 段」。

**编号一次性定稿（后续沿用、不重排）**：UC-01–16 / US-01–06 / FR-01–16 / NFR-01–08 / TC-01–16；设计章节约定为 `03-总体设计.md` §2 架构、§3 模块、§4 选型、§5 接口清单，`04-详细设计.md` §2 数据、§3 时序、§4 界面状态、§5 安全公平。已校验所有 FR、TC 引用无未定义编号；TC 框架已覆盖正常 / 边界 / 异常 / 安全 / 兼容五类，D6 只需补前置条件、步骤、预期与实际结果。

下一步可以做 D3 总体设计，重点是按 §5 接口清单核实八个云端方法与 GitHub 上传接口，并在 §4 说明为何不扩展 `fetchQuestions()` 字段。

### [007] 用户 · 2026-12-11 20:26:36

```text
<div id="termtip"></div>
<script src="../app.js"></script>
<script src="../classflow-cloud.js"></script>
<script src="../classflow.js"></script>
</body>
</html> https://dsdh-ar.github.io/ISAD/html%E6%95%99%E6%9D%90/ch03.html阅读教材，检查用例图是否正确，是否符合规范目前的图严格来说不是标准UML用例图
你使用的是 Mermaid flowchart，通过矩形和圆角节点模拟参与者、用例。
这种图可以表达业务关系，但它并不完全等同于标准UML用例图。主要缺少：
- 系统边界矩形；
- 参与者的标准Actor表示；
- 用例与系统边界的明确归属。
老师的任务明确要求绘制用例图，并且评分标准包含“关系标注正确、命名规范”。建议改用 PlantUML 的 usecase diagram 语法，或者至少在现有图中增加明确的系统边界，并把三个参与者与系统内用例区分开。
必须修改
另外，UC-13「维护仓库归档配置」和UC-14「管理云端数据权限」目前是系统管理员的用例，但它们究竟是ClassFlow系统内的功能，还是系统管理员在GitHub、云数据库控制台中进行的外部管理操作，需要明确。
如果是外部管理操作，不应让读者误以为ClassFlow网页本身提供了这两个管理界面。建议在用例说明中标注为“系统外部管理活动”或明确它们属于系统管理子系统的管理职责。
```

#### 助手回复 · 2026-12-11 20:27:05

你说的两处都是硬伤，尤其 extend 箭头方向我原先也画反了（UML 中 extend 应由扩展用例指向被扩展用例）。我先看下教材第 3 章和本机渲染条件，再改成标准用例图。

#### 助手回复 · 2026-12-11 20:28:20

教材 3.5.1 恰好给了明确画法依据：**「参与者画在边界外，用例用椭圆放在边界内，用例名以动词开头；参与者与用例之间用实线连接，用例之间的 include / extend 用虚线箭头标注」**，教材自己的图 3-5 也是虚线矩形系统边界 + 火柴人 Actor + 椭圆用例的内联 SVG。我按这个规范换成 PlantUML 标准 usecase 图，并同步澄清外部管理活动。

#### 助手回复 · 2026-12-11 20:32:18

两处都已修改，并顺带修正了一个你自己没点出但会影响「关系标注正确」评分的问题。

**1. 换成标准 UML 用例图**
查了教材 `ch03.html` 3.5.1，原文正好给出规范：「参与者画在边界外，用例用椭圆放在边界内，用例名以动词开头；参与者与用例之间用实线连接，用例之间的 include / extend 用虚线箭头标注」，同章还有「边界就是用例图的系统框」；教材图 3-5 也是虚线矩形边界 + 火柴人 Actor + 椭圆用例。据此：

- D2 的 2.2 节改为 **PlantUML usecase diagram 语法**，Mermaid flowchart 已完全移除；
- 新增 `02-用例图.png`（渲染图，已嵌入 2.2，判卷人可直接看）与 `02-用例图.puml`（源文件，可自行渲染复核），D2 内也附了完整 PlantUML 源码；
- 图中有明确的**系统边界矩形**（标注代码依据：章节页加载的 `classflow.js` / `classflow-cloud.js`）、三个标准 Actor 在边界外、16 个椭圆用例（框内 13、外部环境框 3）、实线关联和虚线 include/extend；
- 图配了完整文字说明，避免「仅提供图片」按 50% 计分。

**顺带修正**：原来 Mermaid 草图里 extend 箭头是「主用例 → 扩展用例」，UML 语义应为**扩展用例 → 被扩展用例**。现在 PlantUML 源码写成 `UC03 .> UC01 : <<extend>>` 等，2.4 关系表也改为「UML 虚线箭头（起点 → 终点）」列，逐条标明 include 由主用例指向被包含用例、extend 由扩展用例指向主用例，与源码一一对应。

**2. 澄清 UC-13 / UC-14（以及 UC-09）**
在图中另画了 `系统外部管理环境（GitHub 仓库 / 云数据库控制台）` 矩形，把这三项与主系统边界分开，并明确属于**系统管理子系统的管理职责、系统外部管理活动，不是 ClassFlow 网页功能**：

- UC-13：在学生自建 GitHub 仓库维护 `data/classroom/` 目录规范与字段口径；
- UC-14：在云数据库控制台维护列级 REVOKE / RLS；
- UC-09：跨边界人工流程，**仅第 1 步导出 CSV 由系统内 UC-07 触发**，匿名化 / 放入目录 / Git commit 都在仓库侧人工完成，网页不提供归档界面。

同步更新了 2.1 参与者表（系统管理员不通过网页操作）、2.3 新增「归属边界」列、四节功能需求表注（FR-12/13/14/15 涉及外部用例时不要求网页管理界面）、追踪矩阵 FR-15 行、8 节自查与附录核验声明，并在结论中说明用例图依据教材 3.5.1。

校验结果：D2 现 323 行，Mermaid 出现次数 0；FR-01–16、UC-01–16、TC-01–16 全部无未定义引用，追踪矩阵仍 15 行，编号体系未变，D3–D6 可继续沿用。

### [008] 用户 · 2026-12-11 20:32:28

```text
拆解本次考试的内容，依据流程概括出需要完成的任务并列出要点 @"C:\\Users\\gsn\\Downloads\\期末上机考试设计.md"
```

### [009] 用户 · 2026-12-11 20:32:29

```text
把 2.2 节 PlantUML 源码贴出来我核对一下
```

#### 助手回复 · 2026-12-11 20:32:50

下面是 2.2 节内嵌的完整 PlantUML 源码（与 `02-用例图.puml` 逐行一致，已用程序比对通过，共 53 行）：

```plantuml
@startuml
title ClassFlow 用例图 · 依据教材 3.5.1 画法
left to right direction
skinparam shadowing false
skinparam defaultFontName "Microsoft YaHei, SimHei, Noto Sans CJK SC, sans-serif"

actor "学生" as Student
actor "教师" as Teacher
actor "系统管理员" as Admin

rectangle "ClassFlow 系统边界\n静态站：classflow.js / classflow-cloud.js" as Sys {
  usecase "UC-01 导入选课名单" as UC01
  usecase "UC-02 校验名单数据" as UC02
  usecase "UC-03 查看导入校验反馈" as UC03
  usecase "UC-04 标记考勤状态" as UC04
  usecase "UC-05 校验教师身份" as UC05
  usecase "UC-06 查看答题统计" as UC06
  usecase "UC-07 导出答题统计 CSV" as UC07
  usecase "UC-08 发布随堂题目" as UC08
  usecase "UC-10 查看当前题目" as UC10
  usecase "UC-11 提交答案" as UC11
  usecase "UC-12 发送弹幕" as UC12
  usecase "UC-15 提示缺少正确答案数据" as UC15
  usecase "UC-16 显示空状态提示" as UC16
}

rectangle "系统外部管理环境\nGitHub 仓库 / 云数据库控制台" as Ext {
  usecase "UC-09 归档课堂数据\n人工归档四步流程" as UC09
  usecase "UC-13 维护仓库归档配置\n系统外部管理活动" as UC13
  usecase "UC-14 管理云端数据权限\n系统外部管理活动" as UC14
}

Teacher --> UC01
Teacher --> UC04
Teacher --> UC06
Teacher --> UC07
Teacher --> UC08
Student --> UC10
Student --> UC11
Student --> UC12
Admin --> UC09
Admin --> UC13
Admin --> UC14
Teacher --> UC09

UC01 .> UC02 : <<include>>
UC08 .> UC05 : <<include>>
UC06 .> UC05 : <<include>>
UC03 .> UC01 : <<extend>>
UC15 .> UC06 : <<extend>>
UC16 .> UC06 : <<extend>>

@enduml
```

**核对时几个值得注意的点：**

- 语法用的是 PlantUML 原生 `usecase` / `actor` / `rectangle ... as ... { }`，不是 flowchart 节点模拟；`rectangle` 在 PlantUML 中就是系统边界框。
- `.>` 是虚线箭头（UML 依赖/关系线），`: <<include>>` / `: <<extend>>` 是构造型标注，对应教材 3.5.1「用例之间用虚线箭头标注」。
- `include` 方向：主用例 → 被包含用例；`extend` 方向：扩展用例 → 被扩展用例（已按 UML 语义修正过 Mermaid 草图的反向错误）。
- 框内 13 个 `usecase` + 外部环境框 3 个 = 16 个，与 2.3 用例清单 UC-01–UC-16 一一对应；5 个（UC-02/03/05/15/16）只通过关系线接入、没有参与者实线。
- `Teacher --> UC09`、`Admin --> UC09` 是跨边界的人工归档参与，不表示网页提供归档界面，配合 2.3「归属边界」列阅读。
- 字体那行是给 PlantUML 官方渲染服务出中文用的；本地若用其他渲染器，字体名可按已装字体替换，不影响图形语义。

需要我调整某个关系的方向、用例归属，或者把外部环境框改成显式 `boundary`/`package` 语义，告诉我具体哪一处即可。

### [010] 用户 · 2026-12-12 10:35:10

```text
UC-03：区分普通导入结果和异常详情
修改建议1： 建议把 UC-03 改名为“查看异常行详情”。
为什么： 每次导入都应该显示成功多少行、跳过多少行。这是正常导入结果，不是只有出现异常才发生的事情。只有出现异常时，才需要额外查看具体错误行。
这里涉及 UML 的 extend：
- include：主用例每次执行都需要调用的步骤。
- extend：满足特定条件才发生的额外行为。
怎么核验： 用一份完全正确的名单测试。如果没有任何错误，系统仍然会显示导入结果，那么“导入结果”就不适合整体建模为 extend。问题2 A4：统计的是答卷数，不一定是学生人数
改什么： 将“各选项人数”改为“各选项答卷记录数”或“提交次数”。
应当限制重复提交
现有代码每提交一次，就向数据库增加一条记录，没有阻止重复提交。所以，当前系统能可靠统计的是答卷记录数，不一定是独立学生人数。
怎么核验： 同一个学生连续提交两次，查看数据库是否产生两条记录。如果是，就不能把统计结果称为学生人数。
建议3. 答案键安全：前端隐藏不等于真正安全
改什么： D2 中不要把 localStorage 缓存写成已经解决了答案键隔离问题。应将后端权限验证列为必须核实的安全要求。
为什么：
这里有三个不同概念：
- 前端隐藏：学生看不到教师界面的答案。
- 接口隔离：学生正常调用接口时拿不到答案字段。
- 后端权限控制：学生即使绕过网页界面，也不能直接从数据库读取答案。
前两者不代表第三者成立。
目前的教师口令是在前端进行比较的，不能证明后端知道访问者是不是教师。
怎么核验： 需要检查云数据库的权限规则，确认学生使用公开客户端凭据时，能不能直接查询到 answer_index。
如果无法确认，就只能说“尚未验证”，不能写成“已经实现安全隔离”。
这是最重要的技术风险
建议4. CSV：先确定导出的究竟是什么
改什么： 明确 CSV 是汇总统计表，还是答卷明细表。
为什么： 两种文件的内容不同：
类型	记录什么	行数依据
汇总统计表	每题各选项答卷数、占比、正确率	题目或选项统计条目
答卷明细表	每次提交的题目、选项、时间等	答卷记录数
如果你导出的是汇总表，就不能要求它的行数等于答卷记录数。
另外，真实姓名和学号不能只在上传 GitHub 前才处理，应该在导出时就完成匿名化。
怎么核验： 用 10 条模拟答卷测试导出，打开 CSV，检查字段、记录数量，以及是否包含真实姓名和学号。
建议5. 再次检查追踪矩阵：修正需求和测试编号的对应关系
改什么： 重点修改以下三处：
需求	目前的问题	修改方向
FR-05	对应了名单性能测试 TC-13	只对应名单校验测试 TC-06
FR-14	对应了答案键安全测试 TC-14	改为对应匿名化测试 TC-10
FR-15	没有单独验证刷新后的缓存读取	扩展 TC-07，增加刷新后读取测试
为什么： 追踪矩阵的作用是证明每项需求都有对应的测试。如果测试编号指向了完全不同的功能，就无法证明需求得到验证。
怎么核验： 随便抽一条需求，沿着“需求 → 测试用例”找到测试内容。如果测试实际检查的不是这条需求，就说明映射有误。
```

#### 助手回复 · 2026-12-12 10:41:37

图已按建议重绘。现在批量修订 D2 正文（含内嵌源码、口径、追踪矩阵），并做最小同步到 D1。

#### 助手回复 · 2026-12-12 10:54:08

五条建议全部落实，D2 现 343 行，用例图与 D1 同步改完。逐条对照：

**1｜UC-03 与 include/extend 拆分**
- UC-03 改名「查看异常行详情」，只保留"检出异常时高亮异常行 + 行号提示"，仍 `extend` UC-01。
- **新增 UC-17「显示导入结果汇总」**，由 UC-01 `include`：每次导入（含零异常）必显「成功 N / 跳过 M」。理由写进 2.4 表：把汇总整体建模为 extend，会被"完全正确名单仍显示汇总"的测试证伪；US-01 验收②也补了这条核验。
- 用例 17 个（框内 14 + 外部环境框 3）、4 组 include / 3 组 extend；`02-用例图.puml` 已重渲染 `02-用例图.png`，D2 内嵌源码与 .puml 逐行一致。

**2｜统计口径改为答卷记录数**
全文"各选项人数"清零，统一为**答卷记录数（提交次数）**，依据写明 `submitAnswer()` 每次提交新增一条 `cf_answers`、不阻止重复提交。US-02、US-05、UC-06、UC-11、FR-05、NFR-04、TC-06 同步；TC-06 新增"同一标识连提 2 次按 2 条记录计"核验。
**一处判断**：没有把"限制重复提交"加成本期需求 —— 它超出 D1 的 A4 四项与 W2 边界，写成 Must 会与实施不一致；改为在四节注中标为**本期不做的已知边界**，要求写入 D4 公平性设计。

**3｜答案键三层隔离（本期最重要风险）**
新增第七节三层表：前端隐藏 / 接口隔离（源码已核实 select 不含字段）/ **后端权限控制（尚未验证）**；写明教师口令在前端 `checkTeacherCode()` 比较，不能证明后端知道访问者身份。新增 **NFR-09（必须核实）**：公开客户端凭据直查 `answer_index` 成功 0 次、返回权限错误 100%，无法确认只能写「尚未验证」，核实方式限控制台查 REVOKE/RLS + 本地 mock 只读尝试、不碰生产数据。FR-15、核实表、TC-14、D1 3.1 与 R02 同步；删掉了原表"1.1 已声明列级 REVOKE（读取报 42501）"这种把权限当已验证的表述。

**4｜CSV 定为答卷明细表**
选**答卷明细表**（与 D1 1.4 已定的 `answers.csv` 字段一致）：一行一条答卷记录，字段题目 ID、选项、是否正确、匿名标识、提交时间；数据行数 = 答卷记录数，10 条 mock → 1 表头 + 10 数据行，**不要求等于题目数或学生人数**；汇总统计只留在 `showStats()` 面板。匿名化改为**导出时即完成**，归档前只核验 —— FR-08 / FR-14 / US-03 / US-04 / NFR-05 / NFR-07 / TC-08 及 D1 1.4 四步流程第 1、2 步全部同步。

**5｜追踪矩阵错配修正**
FR-05 → 仅 TC-06（TC-13 关联需求同步去掉 FR-05）；FR-14 → 仅 TC-10；FR-15 → TC-07 + TC-14，其中 **TC-07 扩展出"刷新后答案键缓存读取"检查点**。顺带清理两处：FR-06 去掉 TC-14（正确率不靠安全测试证明），FR-03 的"对应用例"去掉 UC-03（专业缺省属正常处理，不触发异常详情），并在 6.1 后加了逐行复核说明。

**编号变化**：UC 扩至 01–17、NFR 扩至 01–09，**其余编号一律不重排**；矩阵仍 15 行，UC/FR/NFR/TC 定义与引用无未定义编号，表格列数无异常。

下一步做 D3 时，§5 接口清单要顺带落实 NFR-09 的权限核实结论（通过或"尚未验证"），别在总体设计里提前写成"已实现隔离"。

### [011] 用户 · 2026-12-12 10:55:44

```text
怎么打开classflow网页？
```

#### 助手回复 · 2026-12-12 10:58:12

ClassFlow 不是独立网站，它是**挂在数字教材页面上的悬浮条**（右下角「CF / ClassFlow」按钮）。已在预览面板帮你打开教材首页。

## 方式一：直接看线上教材（最快）

- 教材首页：<https://dsdh-ar.github.io/ISAD/html%E6%95%99%E6%9D%90/index.html>
- 根地址 <https://dsdh-ar.github.io/ISAD/> 会自动跳转到上面这个首页
- 任意章节页也有，例如 <https://dsdh-ar.github.io/ISAD/html%E6%95%99%E6%9D%90/ch03.html>

我核实过：教材首页和 ch03 末尾都加载 `../app.js`、`../classflow-cloud.js`、`../classflow.js`，相关资源（app.js、style.css、vendor/xlsx.full.min.js、选课名单.json）均返回 200。点右下角 **CF** 展开后是五个按钮：**名单 / 互动 / 弹幕 / 练习 / 上传**。教材首页首次展开且本机无名单时，会自动弹出「导入选课名单」。

## 方式二：本地起静态服务（Week 15 实测用这个）

双击 `.html` 用 `file://` 打开会让 `fetch("../选课名单.json")` 被浏览器 CORS 拦掉，名单自动载入失败。建议：

```bash
git clone https://github.com/DSDH-Python/ISAD.git
cd ISAD
python -m http.server 8000
```

然后访问 `http://localhost:8000/html%E6%95%99%E6%9D%90/ch03.html`，改完的 `classflow.js` 直接覆盖本地副本即可刷新验证，浏览器控制台还能用 `window.ClassFlow.parseText()` 做批量名单检查。clone 只是只读下载，**不要向课程仓库 push**；你的开发提交放在自建的 `isad-classflow-<学号>` 仓库。

## 三条考试边界提醒

- **别点「上传」按钮**：`performUpload()` 走 GitHub Contents API 写 `DSDH-Python/ISAD` 的 `main` 分支，属于线上生产数据写入红线；验证只用「写入本地目录」或下载 JSON。
- **「互动」按钮要连云端**（`https://isad-classflow.app.workbuddy.host`，2 秒轮询），验证一律用本地 mock 或教师发放的测试课堂号，默认课堂号 `ISAD` 属真实课堂，别往里写数据。
- 教师角色口令是前端明文 `[已脱敏：教师口令字面值]`，只用于切换 UI 角色，不作安全鉴权 —— 这点正好是 D1 的 P04 / D2 的 UC-05 依据，本地演示时可直接观察。

### [012] 用户 · 2026-12-12 11:00:09

```text
阶段三　系统总体设计（15 分）
任务目标：确定系统架构与技术路线。
体系架构图：画出浏览器端、静态站资源、云端数据库、GitHub 仓库 / Contents API、本地存储五部分，标注数据流向与信任边界（何处不可信、何处需鉴权）；若采用非网页端形态，须增加对应端并说明其与既有部分的衔接。
功能模块结构图：将系统拆分为名单管理、考勤标记、云端互动、答题评价、系统管理五个子系统，画出层级结构并说明每个模块的输入 / 输出。
技术选型论证：回答三个为什么——为什么当前用轮询而不是 WebSocket；为什么名单解析库要本地内置而不走 CDN；为什么云端与仓库要并存。每个回答须包含权衡（收益 / 代价）；若改变技术路线，须给出改与不改的对比。
接口清单：列出 classflow-cloud.js 现有 8 个云端方法（sendDanmaku、fetchDanmaku、hideDanmaku、publishQuestion、fetchQuestions、withdrawQuestion、submitAnswer、fetchAnswers）与 GitHub 上传接口，给出签名、参数、返回、错误情形；新增接口按同一格式补充。
交付物：03-总体设计.md
```

#### 助手回复 · 2026-12-12 11:08:16

阶段三我会按 D2 已定稿的章节号编排（§2 架构 / §3 模块 / §4 选型 / §5 接口清单），并落实上一轮承诺的 NFR-09 权限核实结论。先写文档。

#### 助手回复 · 2026-12-12 11:13:29

两张图能正常渲染，但节点文字被 `<br/>` 压成窄竖排、影响阅读。我把标签改短重绘一次。

#### 助手回复 · 2026-12-12 11:18:10

阶段三完成：`<USERPROFILE>\WorkBuddy\2026-12-11-18-54-54\03-总体设计.md`（328 行）。章节号严格按 D2 定稿的 §2 架构 / §3 模块 / §4 选型 / §5 接口清单编排，追踪矩阵可直接对接。

**按 4.3 四个评分点对齐：**

| 评分点 | 落实 |
|---|---|
| 体系架构图 5 | 五部分齐全（浏览器端 / 静态站 / 云端数据库 / GitHub 仓库·Contents API / 本地存储），F1–F9 数据流按源码方向标注，B1–B4 信任边界与鉴权点逐条列表；2.5 明确纯网页端、不新增端并说明三段脚本加载衔接 |
| 模块结构 3 | Mermaid 层级图拆为 S1 名单管理 / S2 考勤标记 / S3 云端互动 / S4 答题评价 / S5 系统管理，3.2 逐子系统、3.3 逐模块共 18 项均给输入 / 输出 |
| 技术选型 4 | 三个「为什么」各有代码事实 + 收益/代价表 + 改与不改对比（4.4 汇总）；结论为**不改变技术路线**：2s 轮询、`vendor` 内置解析库、云端与仓库并存 |
| 接口清单 3 | IF-C01–C08 八个云端方法、IF-G01/G02 GitHub GET sha + PUT content、IF-N01–N03 本期拟新增本地接口，13 个接口全部含签名 / 参数 / 返回 / 错误情形 |

**几处关键结论：**

- 两张 Mermaid 图都用 Kroki 实际渲染验证过（中文正常、结构清晰、无语法错误），每张图前后都配文字说明，避免「仅有图片」按 50% 计分。
- 接口事实来自 `classflow-cloud.js` 全文与线上 `classflow.js` 的 355–450 行：例如 `publishQuestion()` 的 `.select()` **不返回 `answer_index`**、`submitAnswer()` 每次插入一条且不去重、`fetchAnswers()` 上限 500 条，都已写进对应接口行。
- **NFR-09 核实结论为「尚未验证」**（§5.4）：只能读到静态站源码和公开 `publishableKey`，拿不到云数据库控制台的列级 REVOKE/RLS 规则作可核验证据，因此不写「已实现安全隔离」，D4 须按此写残余风险，TC-14 实际结果填「尚未验证」。§4.5 也据此说明不扩展 `fetchQuestions()`、不新增云端方法。
- IF-G01/G02 按 v1.0 现状登记但**本期禁用**（`main` 为生产分支），PAT 只存 sessionStorage；新增接口全部是 `classflow.js` 本地模块，不违反 D1「不改云端方法」与 FR-10 回归约束。
- 校验：13 个接口四要素齐全、16 个表格块列数一致、UC/FR/NFR/TC 引用全部在 D2 已定义范围内，编号未重排。

下一步做 D4 时，重点是把 IF-N03 的答案键缓存结构与刷新读取时机、以及「尚未验证」的威胁模型和残余风险写实。

### [013] 用户 · 2026-12-13 22:25:23

```text
拆解本次考试的内容，依据流程概括出需要完成的任务并列出要点 @"C:\\Users\\gsn\\Downloads\\期末上机考试设计.md"
```

### [014] 用户 · 2026-12-13 22:25:23

```text
https://github.com/DSDH-ar/ISAD/commit/707ee49237a75877d526fcd3496e250575bade25#diff-b78be019f1dc6d57753ea900c3805b114cd53ab7c0db836cc081836df1b99b7a 能否打开该网页读取其中文件，哪些和期末作业相关？
```

#### 助手回复 · 2026-12-13 22:25:39

我先读取这个 commit 的改动文件清单，再和考试要求对照。

#### 助手回复 · 2026-12-13 22:26:20

这个 commit 标题就叫「期末实验」，是 ClassFlow v1.0 原型首次入库的那次提交。我再核对锚点对应的具体文件和几个关键文件内容。

#### 助手回复 · 2026-12-13 22:26:40

锚点 `#diff-b78be019…` 正好是 `style.css` 的改动。我再取回几个关键文件的实际内容。

#### 助手回复 · 2026-12-13 22:27:37

本地那份考试任务书与仓库版本完全一致。我再确认两件容易混淆的事：后续那次「期末闭卷考试」提交，以及两个课程仓库的关系。

#### 助手回复 · 2026-12-13 22:29:48

能打开，这个 commit 已完整读到。它是 **2026-12-07 的 `707ee49`「期末实验」**，22 个文件、+1857/−0，本质就是**期末上机考试任务书 + ClassFlow v1.0 原型首次入库**。你 URL 里那个锚点 `diff-b78be019…` 是文件名的 SHA-256，精确对应 **`style.css`**（新增的 119 行悬浮条样式）。

## 与期末作业直接相关（必读 / 必用）

| 文件 | 改动 | 对应期末作业用途 |
|---|---|---|
| `期末上机考试设计.md` | +316 行 | 任务书本体。**已比对：仓库版与你 `Downloads` 里的那份 sha256 完全一致（1ec7a133…，317 行）**，没有版本差，继续用本地那份即可 |
| `classflow.js` | +1143 行 | A1/A4 的实施对象；D1 痛点证据（`confirmImport()` / `parseRosterText()` / `showStats()`）；D5 `node --check` 目标之一；GitHub 上传接口实现在 355–450 行 |
| `classflow-cloud.js` | +208 行 | D3 §5 八个云端方法的签名/返回/错误；`publishQuestion()` 写 `answer_index` 但 `fetchQuestions()` 的 select 不含它、`submitAnswer()` 不去重、明文 `teacherCode` |
| `README.md` | +12 行 | 官方给出的 v1.0 五类功能口径（名单 / 互动 / 弹幕 / 练习 / 上传），D1 现状评估、D3 边界描述可直接引用 |
| `style.css` | +119 行 | 你锚点指向的文件。A1 校验高亮与汇总、A4 空状态与导出按钮的新增样式落点；D4 线框稿、界面状态、无障碍设计依据 |
| `html教材/ch01–ch09.html`、`index.html`、`project-packs.html`、`pages/appendix.html` | 共 12 个文件，各 +2 行 | 每页末尾追加 `classflow-cloud.js` + `classflow.js` 两行脚本 → 证明三段脚本加载顺序、纯网页端形态与系统边界（D3 §2 架构图依据） |
| `选课名单.json` | +7 行 | 空名单模板（含字段说明，`学生: []`）；D1 1.4 入仓格式与 `loadFromRepo()` 默认载入源 |

## 间接相关（作证据，不必提交）

- `vendor/xlsx.full.min.js`（约 0.88 MB 本地内置）、`vendor/workbuddy-cloud-sdk.global.js`（本地优先、jsDelivr CDN 兜底）：D3 §4.2「为什么名单解析库内置而不走 CDN」的实证。我核对过你 D3 §4.2 的措辞，已准确区分「xlsx 纯本地」与「SDK 有 CDN 兜底」，与源码一致，**不用改**。
- `2026作业空间/1113作业.md`、`1120作业.md`：只是重命名、内容零改动，是前两次作业（国会图书馆网站建模 / SOA 古籍平台），与期末上机考试**无直接关系**；但 1113 的状态图/交互图/类图、1120 的服务划分与权限隔离，可作 D3/D4 建模写法参考。

## 三个容易踩的坑

1. **README 里那句「学生端通过列级权限无法读取答案列」只是文档声明，不是可核验的权限规则证据**。D3 §5.4 的 NFR-09「尚未验证」结论要保住，不能因为 README 这么说就改成「已实现安全隔离」——这正是你之前反复强调的三层隔离问题。
2. **12/11 的后续 commit `46bb58e4`「期末闭卷考试题库及说明」只加了 `课程题库-ISAD与智能体.md`（909 行）**，属闭卷笔试题库，不是上机考试评分依据，别混进来。
3. **仓库改名与 Issue 模板**：`DSDH-Python/ISAD` 已重定向为 `DSDH-ar/ISAD`（API 的 full_name 返回后者，commit 历史完全相同），所以 `classflow.js` 里 `GH_API` 仍指向同一仓库的 `main` 生产分支，「别点上传」红线不变。仓库有 `.github/ISSUE_TEMPLATE/作业提交.md`，但模板要求的标题是「课程日期+姓名+学号」，与任务书 `[期末上机] <学号>-<姓名>` 冲突 —— **以任务书为准**，模板正文的自查清单可以顺手用。

## 建议动作

把 `classflow.js`、`classflow-cloud.js`、`style.css`、`选课名单.json` 作为 **v1.0 基线**复制进自建仓库 `isad-classflow-<学号>`（保留原始副本，改动另成 commit），D5 才有可展示的 diff 和 `node --check` 对象；12 个教材 HTML、vendor 库、题库、旧作业都不必复制，D3 引用路径即可。另外 D1 现状评估若引用 README 的官方口径，补一句来源「commit 707ee49 的 README 新增段」，比只写「从代码看到」更有依据。

已把这次核对结论记进工作区日志 `.workbuddy/memory/2026-12-13.md`（含版本一致性、权限「尚未验证」结论、仓库重定向与 Issue 标题冲突）。

### [015] 用户 · 2026-12-18 17:51:01

```text
请根据以下 5 项审查意见，直接修改 D3《总体设计说明书》，保留原有章节结构、编号体系和已完成内容，不要推翻重写，也不要擅自扩大本期开发范围。
1. **修正架构图数据流**：明确八个云端接口中，只有 `fetchDanmaku()` 和 `fetchQuestions()` 采用 2 秒增量轮询，不要表述为八个接口都定时轮询。
2. **区分存储与文件操作**：将 localStorage、sessionStorage、IndexedDB 等浏览器存储，与浏览器下载目录、用户授权的本地文件夹区分说明。明确 F6 是下载文件，F7 是人工提交 GitHub，不是网页自动写入仓库。
3. **补充 A1 重复学号高亮流程**：明确 M13 将重复学号及原始行号反馈给 M12，由 M12 在导入预览中高亮对应记录，并说明确认导入时如何处理重复记录，确保符合 D2 的 A1 验收要求。
4. **完善 IF-N02 答题统计 CSV 接口**：正确率计算必须取得对应题目的正确答案。明确通过 `getAnswerKey(questionId)` 或其他合理方式获取 `answerIndex`，并补充接口参数、数据来源和处理逻辑。删除未经确认的“Blob 不可用时改用 JSON 下载”方案，除非确实设计并实现该功能。
5. **明确匿名标识规则**：区分答卷记录标识与学生身份标识。若使用随机标识，说明生成粒度及是否支持同一学生跨答卷关联。不得仅凭 `display_name` 判断学生身份，也不得声称已经实现防重复提交。
修改要求：
- 先核对现有代码和 D2 需求，不要凭空假设已有功能。
- 对无法从现有代码确认的内容，标注为“待实现”或“待验证”，不要写成已实现。
- 保持 D2、D3 的需求编号、模块编号和接口编号一致。
- 修改完成后，列出修改位置、修改内容及仍未解决的问题。
- 不要额外增加功能或扩写无关技术说明。
```

#### 助手回复 · 2026-12-18 17:51:11

先核对 D3 现状、D2 已定稿编号和两份源码，再逐条改。

#### 助手回复 · 2026-12-18 17:53:42

核对完成：v1.0 里确实只有 `fetchDanmaku()` / `fetchQuestions()` 被 `poll()` 调度；`renderPreview()` 只显示前 8 行且无高亮，`confirmImport()` 用 `seen` 静默跳过重复、`showStats()` 只有人数占比，没有任何 CSV 导出或答案键缓存。现在按 5 条意见做局部修订。

#### 助手回复 · 2026-12-18 17:54:30

修订完成，现在做一致性校验并重新渲染架构图确认可读。

#### 助手回复 · 2026-12-18 17:55:27

已按 5 项意见完成 D3 局部修订（`03-总体设计.md`，327 → 344 行）。先核对了线上 `classflow.js`（1144 行）、`classflow-cloud.js` 与 D2：v1.0 中确实只有 `fetchDanmaku()`/`fetchQuestions()` 进入 `poll()`；`renderPreview()` 只切前 8 行且无异常标记，`confirmImport()` 第 706 行用 `seen` 静默跳过重复；`showStats()` 无正确率、无 CSV、无答案键缓存。因此相关内容一律标 **待实现**，未改 D1/D2，UC/FR/NFR/TC、F1–F9、B1–B4、S1–S5、IF-C/G/N 编号未重排，也未新增接口或功能。

## 修改位置与内容

| 意见 | 位置 | 修改内容 |
|---|---|---|
| 1 轮询 | §2.2 图 F4 边、§2.3 F4、§4.1、§4.3、§6.2 | 图标签由「八方法 · 2s 轮询」改为「两路 2s 增量轮询 + 六法事件触发」；F4 行明确**仅 IF-C02 / IF-C05** 被 `startLiveSync()` 交给 `poll()` 每 2000 ms 以 `lastDm`/`lastQ` 增量调用，其余六法由用户操作单次触发；补注 `refreshTeacherList()` 在轮询回调内以 `sinceId=0` 附带查询、不是第三路定时器；§4.3 删去「八个方法读写并 2 秒同步」 |
| 2 存储/文件 | §1.1、§2.1 ⑤ 行及表后说明、§2.2 图、§2.3 F3/F6/F7、§2.4 B4 | ⑤ 拆为 **A 类浏览器存储**（localStorage / sessionStorage / IndexedDB）与 **B 类本机文件**（下载目录、`showDirectoryPicker` 授权文件夹），说明后者不属浏览器存储 API、落盘后不受网页控制；架构图新增 `FILES["⑤ 本机文件区"]`，F3 拆两条边、F6→FILES、F7 从 FILES→学生仓库；明确 **F6 只是下载文件、F7 是人工核验后手动 `git commit`**，网页无自动写仓库链路 |
| 3 A1 高亮 | §1.1、§3.3 M12/M13 行及表后新段、§5.3 IF-N01、§6.2 | 新增「M12 ↔ M13 重复学号高亮与确认导入流程」：M13 对 `parsed.rows` 全量校验、按行下标 + 表头偏移换算原始行号，把 `issues[]` **反馈 M12** 在预览中高亮重复/非法行；切片外异常仍列入 `issues[]`，避免只覆盖前 8 行；**确认导入时重复记录跳过、不入名单、不覆盖已有记录，与空行计入 `skipped`**，每次必显「成功 N / 跳过 M」（UC-17），异常详情仅 `issues[]` 非空时展示（UC-03）；占位编号 `—N` 仅原始学号校验通过后生成 |
| 4 IF-N02 | §3.3 M43/M44、§4.5、§5.3 前言 + IF-N02 行、§6.2 | 签名改 `exportAnswersCsv(questionId, answers, answerIndex, anonId)`；`answerIndex` **由 IF-N03 `getAnswerKey(questionId)` 取得**（IF-C04/C05 的 select 均不返回 `answer_index`），逐行 `row.choice === answerIndex` 判「是否正确」，`null` 时填「未知」、不计算不显示正确率并提示（FR-07），仍导出以保证字段完整；补了数据来源与处理逻辑；**删除「Blob 不可用改用 JSON 下载」**，改为终止导出并提示、本期不设替代方案；5.3 前言声明三条接口 v1.0 均不存在、为待实现契约 |
| 5 匿名标识 | §5.3 表后说明块（无新增小节编号）、§6.2 | 三分：**答卷记录标识**＝`cf_answers.id`（内部用、不输出 CSV）；**匿名标识**＝按本次导出内不同 `display_name` 生成一个随机标识，粒度为「一次导出内按昵称文本去重」，可观察同昵称跨答卷多次提交、映射表单独存放（NFR-07）、跨次导出不保证一致；**学生身份标识本期不定义**。明确不得仅凭 `display_name` 判断身份、不据此去重，**未实现也不声称防重复提交**；US-02 的「同一匿名标识连提 2 次」解释为同一昵称文本产生 2 条答卷记录 |

同步更新了 §6.2 三项自查与结论段；架构图已重新渲染验证（中文正常、两个本机节点分离清晰、F3/F6/F7 走向可辨）；接口四要素 13 行齐全、17 个表格块列数一致、UC/FR/NFR/TC 引用均在 D2 已定义范围内。

## 仍未解决的问题

1. **NFR-09 后端列级权限仍为「尚未验证」**（§5.4 未动），D4 威胁模型须按残余风险写、TC-14 实际结果只能填「尚未验证」。
2. **IF-N03 答案键缓存**的持久化结构、刷新后读取时机、学生端为何无法访问，仍待 D4 §5 定稿；D3 只给契约，未宣称安全问题已解决。
3. **预览高亮的 UI 落点**：切片外异常如何在反馈处呈现、是否扩展预览行数，属 D4 线框稿/状态图、D5 实现。
4. **匿名标识映射表**存放位置、随机生成方式、是否需跨次导出持久化，未定（标待实现）。
5. `answerIndex === null` 时「是否正确＝未知」是 D3 新增的契约约定，**D2 的 TC-08 检查点未覆盖该取值**；按要求未擅自改 D2 或扩范围，D4/D5 需保持一致并在 D6 说明。
6. Blob 不可用的降级方案本期不设，若 D5 实测遇到不支持的浏览器需另立需求，不在本期范围。

工作日志已追加至 `.workbuddy/memory/2026-12-18.md`。

### [016] 用户 · 2026-12-18 18:21:39

```text
<conversation_history_summary>
Summary of the conversation between an AI agent and a user.
All tasks described below are already completed.
**DO NOT re-run, re-do or re-execute any of the tasks mentioned!**
Use this summary only for context understanding.

<analysis>
按时间线已核对：先从任务书拆流程与评分点，再定 A1+A4 选题；随后依据用户贴出的 `classflow.js`、`classflow-cloud.js`、D1 草稿完成并多轮修订 D1；再完成 D2 需求分析、标准 PlantUML 用例图与编号体系；之后确认 ClassFlow 网页打开方式、核对 GitHub commit；最后创建并按 5 项审查意见局部修订 D3。用户反馈集中在「不得越界宣称已实现」「标准 UML」「统计/CSV/答案键/权限口径」「追踪矩阵一致性」。我已把关键代码事实、文件、函数签名、接口编号、图表、错误修正与未解决问题纳入下方摘要，且不继续任何任务。
</analysis>

<summary>
## 1. Primary Request and Intent
用户围绕《期末上机考试设计.md》推进 ClassFlow v1.0 增量优化作业：拆解考试要求 → 定选题组合 → 完成 D1 规划与可行性、D2 需求分析、D3 总体设计，并根据用户多轮严格审查意见修订。当前请求是生成上下文总结，明确要求不重跑、不继续执行先前任务。

## 2. Key Technical Concepts
- 考试：三周、每周五课堂 90 分钟；7 阶段、D1–D8；A1/A4 各 4 项满分标准；Issue 标题 `[期末上机] <学号>-<姓名>`；禁止写线上生产数据/生产分支、泄露 PAT/密钥、伪造 AI 记录。
- 选题：A1「名单导入健壮性」+ A4「答题统计增强」；方向 1 仅人工归档、方向 2 公平/智能部分覆盖，方向 3/4 不做；A3、自动同步、PPT/教材嵌入均不做。
- ClassFlow：静态站教材页右下角 `CF` 悬浮条；加载 `../app.js`、`../classflow-cloud.js`、`../classflow.js`；`classflow.js` 为 IIFE，`"use strict"`，原生 JS。
- 关键代码：`STORE_KEY="isad_classflow_roster_v1"`、`SESSION_KEY`、`ROSTER_URL="../%E9%80%89%E8%AF%BE%E5%90%8D%E5%8D%95.json"`、`REPO_FILE="选课名单.json"`、`XLSX_LIB="../vendor/xlsx.full.min.js"`、`DB_NAME="isad-classflow"`、`GH_API="https://api.github.com/repos/DSDH-Python/ISAD"`、`GH_TOKEN_KEY`、`STATUS`/`STATUS_CODE`、`SEEDS`。
- 云方法 8 个：`sendDanmaku`、`fetchDanmaku`、`hideDanmaku`、`publishQuestion`、`fetchQuestions`、`withdrawQuestion`、`submitAnswer`、`fetchAnswers`。仅 `fetchDanmaku()`/`fetchQuestions()` 经 `startLiveSync()`、`poll()` 每 2000 ms 增量轮询；其余六法事件触发。
- 关键边界：`publishQuestion()` 保存 `answer_index`，`fetchQuestions()` select 不含 `answer_index`；学生端也调用 `fetchQuestions()`，不得扩展字段；`submitAnswer()` 每次新增一条、不去重；统计口径为「答卷记录数」而非学生人数；`teacherCode` 为前端口令，不作后端鉴权；NFR-09 后端列级 REVOKE/RLS 结论为「尚未验证」。
- CSV：本期设计为 `answers.csv`「答卷明细表」，字段 `题目 ID, 选项, 是否正确, 匿名标识, 提交时间`；导出即匿名化；F6 是下载文件，F7 是人工核验后 `git commit`，不是网页自动入仓。
- 编号定稿：UC-01–UC-17、US-01–US-06、FR-01–FR-16、NFR-01–NFR-09、TC-01–TC-16；D3 章节 §2 架构 / §3 模块 / §4 选型 / §5 接口；接口 IF-C01–C08、IF-G01/G02、IF-N01–N03；数据 F1–F9；信任边界 B1–B4；模块 S1–S5、M11–M54。

## 3. Files and Code Sections
- `<USERPROFILE>\Downloads\期末上机考试设计.md`：任务书；已比对仓库 commit 版本 sha256 一致。
- `<USERPROFILE>\Downloads\classflow-cloud.js`：8 个云方法、`poll()`、`publishableKey`、`teacherCode`、表 `cf_danmaku/cf_questions/cf_answers`。
- 线上 `https://dsdh-ar.github.io/ISAD/classflow.js`（也存 `/tmp/classflow.js`）：读取 `parseRosterText()`、`renderPreview()`、`confirmImport()`、`showStats()`、`downloadJson()`、`saveToRepo()`、`performUpload()`、`getOnlineSha()`、`putOnline()`、`startLiveSync()`；GitHub 上传接口在 355–450 行。
- 已创建/修订：`<USERPROFILE>\WorkBuddy\2026-12-11-18-54-54\01-规划与可行性.md`（D1，按反馈修订到 208 行左右并后续同步口径）；`02-需求分析.md`（D2，最终 343 行）；`02-用例图.puml`、`02-用例图.png`（标准 PlantUML usecase diagram）；`03-总体设计.md`（D3，最终 344 行）；`.workbuddy/memory/2026-12-11.md`、`2026-12-13.md`、`2026-12-18.md`。
- 关键 PlantUML 语法：`@startuml`、`left to right direction`、`actor "学生/教师/系统管理员"`、`rectangle "ClassFlow 系统边界..." as Sys { usecase ... }`、`rectangle "系统外部管理环境..." as Ext { ... }`、`Teacher --> UC01`、`UC01 .> UC02 : <<include>>`、`UC03 .> UC01 : <<extend>>`、`@enduml`。最终 17 个椭圆用例、4 组 include、3 组 extend；UC-17「显示导入结果汇总」为 include，UC-03「查看异常行详情」为 extend。
- D3 关键签名：`getAnswerKey(questionId) → number 或 null`；修订后 `exportAnswersCsv(questionId, answers, answerIndex, anonId) → Blob`，其中 `answerIndex` 由 `getAnswerKey(questionId)` 取得，`是否正确` 按 `row.choice === answerIndex`，`null` 时填「未知」且不计算正确率。IF-N01 契约输出 `issues[]`、`summary={added,skipped}` 给 M12 高亮与汇总。

## 4. Errors and Fixes
- 初版 Mermaid flowchart 不是标准 UML：改 PlantUML，补系统边界、Actor、椭圆用例；修正 extend 方向为「扩展用例 → 被扩展用例」；UC-13/14/09 标为系统外部管理活动/跨边界人工流程。
- D1 误写「CSV 导出=入仓」「方向 1 已实现」：改为「人工归档四步 + 拟定目录规范，不代表现有系统已具备」。
- A1/A4 满分项曾被放 Should：全部升 Must；A1 四项、A4 四项逐项列出。
- P03「换设备即丢失」「临时表」不准确：改为「缺少跨设备自动同步」「云端数据库三张业务表但未统一归档 GitHub」。
- 正确率方案过度乐观：加「仅对教师端能取得答案键题目验证；无答案键不计算不显示」；前端隐藏≠接口隔离≠后端权限控制；NFR-09 必核实。
- 脱敏「保留前4后4」会泄露 8 位学号：改随机匿名标识、测试用虚构数据。
- 时间计划改为每周五 90 分钟；Week 14 阶段一 0–25、阶段二 25–60、阶段三 60–90。
- D2「各选项人数」改为「各选项答卷记录数」；CSV 定为答卷明细表；匿名化提前到导出时；追踪矩阵修正 FR-05→TC-06、FR-14→TC-10、FR-15→TC-07+TC-14，TC-07 加刷新后缓存读取。
- D3 初版图长标签/`<br/>` 导致竖排难读、表格内 `\|` 干扰：缩短标签、Kroki 渲染验证、替换转义竖线；清理临时 `_m*.mmd/_m*.png`。
- D3 审查后修正：仅两路轮询；区分 A 类浏览器存储与 B 类本机文件；M13→M12 重复学号高亮；IF-N02 补 `answerIndex` 并删「Blob 不可用改 JSON 下载」；匿名标识区分答卷记录标识/导出匿名标识/学生身份标识，不声称防重复提交。

## 5. Problem Solving / 未解决问题
已解决考试文档闭环、编号一致、图表规范、代码事实核验、commit 文件相关性核对。仍未解决：NFR-09 后端权限「尚未验证」；IF-N03 缓存持久化/刷新读取/学生端不可访问待 D4 定稿；预览切片外异常 UI 落点待 D4/D5；匿名映射表存放与跨次导出一致性待实现；`answerIndex===null` 时「是否正确=未知」未被 D2 TC-08 覆盖；Blob 不可用无降级方案。

## 6. All user messages（长代码/长文已压缩）
1. `拆解本次考试的内容，依据流程概括出需要完成的任务并列出要点 @"<USERPROFILE>\Downloads\期末上机考试设计.md"`
2. `选题怎么定，给几个重点方向组合方案`
3. `@long-text:"/* =======..." …[classflow.js 全文、classflow-cloud.js 引用、D1 规划草稿内容截断]…`
4. `需要完成第一阶段，阶段一　系统规划与可行性分析（10 分）…交付物：01-规划与可行性.md`
5. `1. 方向1目前是部分覆盖，不能写成已经实现 … 5. 阶段一的时间安排与 Week 14 总体安排不一致 … 其他细节：1. 学号脱敏方式需要修改 …`
6. `下一步完成D2,要求严格参照D1的系统规划，以及考试要求，阶段二　系统需求分析（15 分）…交付物：02-需求分析.md`
7. `<div id="termtip"></div> … https://dsdh-ar.github.io/ISAD/html%E6%95%99%E6%9D%90/ch03.html 阅读教材，检查用例图是否正确…必须修改…UC-13…UC-14…`
8. `把 2.2 节 PlantUML 源码贴出来我核对一下`
9. `UC-03：区分普通导入结果和异常详情 … 问题2 A4：统计的是答卷数，不一定是学生人数 … 建议3. 答案键安全…建议4. CSV…建议5. 再次检查追踪矩阵…`
10. `怎么打开classflow网页？`
11. `阶段三　系统总体设计（15 分）…交付物：03-总体设计.md`
12. `https://github.com/DSDH-ar/ISAD/commit/707ee...#diff-b78... 能否打开该网页读取其中文件，哪些和期末作业相关？`
13. `请根据以下 5 项审查意见，直接修改 D3《总体设计说明书》…不要额外增加功能或扩写无关技术说明。`
14. 当前请求：`Your task is to write a detailed and structured summary … Step 1: Your summary MUST follow the format below … …[格式与要求文本截断]…`

</summary>

</conversation_history_summary>
```

### [017] 用户 · 2026-12-18 18:21:39

```text
轮询范围的说法前后不一致。 03-总体设计.md 这一版说「只有 fetchDanmaku / fetchQuestions 两路每 2 秒轮询，其余六个方法由操作触发」，与代码一致；但 12 月 18 日的修订记录提到，原稿写的是「8 个方法全部每 2 秒轮询」。而 02-需求分析.md §1.2 说 D3 要沿用它的 §4，却可能还沿用旧说法。在 D2如发现旧表述，改成一致，免得判卷人认为文档之间矛盾。
```

#### 助手回复 · 2026-12-18 18:21:44

我先核对 D2、D3 和 12 月 18 日修订记录里的轮询表述。

#### 助手回复 · 2026-12-18 18:22:34

核对完成：D2 全文没有「8 个方法全部每 2 秒轮询」这句旧表述——旧说法只存在于 D3 原稿，12 月 18 日已修订，修订记录里是对原稿错误的如实描述。不过 D2 的 §1.2 和第七节确实缺少显式口径，容易被判卷人误读。我补上与代码/D3 一致的口径声明并做两处精确化。

#### 助手回复 · 2026-12-18 18:23:16

核查结论：**D2 里其实没有「8 个方法全部每 2 秒轮询」这句旧表述**。这个旧说法只出现在 D3 原稿（架构图边「F4 八方法 · 2s 轮询」、§4.3「八个方法读写并 2 秒同步」），12 月 18 日已修正；修订记录是对原稿错误的如实记载，属于历史事实，不该改。D1 第 15 行「以 `CFG.pollMs = 2000` 轮询同步」只是概括描述，第 177 行「8 个云端方法 + GitHub 上传接口四要素完整」说的是接口清单，也都不矛盾。

不过 D2 确实缺少显式口径，几处模糊表述容易被判卷人读成旧说法，所以做了 3 处最小修订（不新增功能、编号不重排）：

1. **§1.2 章节编号约定表后**新增「技术事实沿用口径」说明块——明确八个云端方法中只有 `fetchDanmaku()` / `fetchQuestions()` 经 `startLiveSync()` → `poll()` 每 2000 ms 增量调用，其余六法由操作事件触发；并点明上表 §5 的「8 个云端方法」是**接口清单登记口径，不是八个都轮询**；`refreshTeacherList()` 属轮询回调内附带查询、非第三路定时器；指向 D3 §2.3 F4、§4.1、§4.3。这直接回应你担心的「§1.2 指定 D3 §4」的口径问题。
2. **US-05 ①**「在轮询周期内」→「在 **2 秒**轮询周期内」。
3. **§7 核实表**「学生端 `startLiveSync()` 也调用 `fetchQuestions()`」后补「两路轮询之一，另一路为 `fetchDanmaku()`；其余六法为事件触发，见 1.2 技术事实沿用口径」。

D2 现为 345 行（原 343 行 + 说明块及空行）；同时把本次核查结论追加到 `.workbuddy/memory/2026-12-18.md`，注明 D1/D3 不需改动的原因。现在 D1、D2、D3 与 `classflow-cloud.js` 的轮询范围口径统一为「两路 2 秒增量轮询 + 六法事件触发」。

### [018] 用户 · 2026-12-18 19:01:01

```text
现在开始准备 ClassFlow 项目的 D4《系统详细设计说明书》（04-详细设计.md）。
请以课程 Week 15 阶段四的考试要求为基本依据，同时结合已有 D2《需求分析说明书》、D3《总体设计说明书》和当前仓库代码，完成详细设计。
### 一、基本原则
1. 先检查已有 D2、D3 和实际代码，确认现有数据表、字段、接口、模块及调用关系，不要凭空假设。
2. 保持 D2、D3、D4 的需求编号、模块编号、接口名称和数据结构一致。
3. 不要重写 D2、D3，也不要擅自扩大本期开发范围。
4. 明确区分：
- 已有实现：能够从当前代码或数据库结构中确认。
- 设计新增：本阶段提出的设计方案。
- 待实现或待验证：目前没有证据证明已经实现的功能。
5. 设计应达到可编码、可实施的粒度，避免只写概念性描述。
6. 不要为了满足考试要求而虚构已有数据库表、云端权限、身份认证或 GitHub 自动归档能力。
### 二、按照考试要求完成四个部分
**1. 数据设计**
- 核对现有三张数据表的结构及其关系，绘制 ER 图。
- 设计至少一张新增表，提供完整 DDL，包括字段、数据类型、主键、外键、索引和约束。
- 说明新增表与原有三表的关系，以及为什么需要新增该表。
- 设计过程化课堂数据写入 GitHub 仓库的目录结构、文件命名规则和字段规范。
- 明确哪些数据允许归档、哪些数据需要匿名化、哪些数据禁止写入仓库。
- 重点说明正确答案列的保护机制：区分数据库列级权限、服务端接口权限和前端展示控制，不要把前端隐藏当作真正的权限隔离。
- 如果现有数据库不支持所提出的权限机制，应明确说明实现前提和待验证事项。
**2. 时序设计**
绘制两张完整时序图：
① 学生发送弹幕 → 教师端接收并显示 → 数据归档。
② 教师发布题目 → 学生端接收 → 学生作答 → 教师端统计 → 结果入库或入仓。
要求：
- 使用 Mermaid 时序图，标明参与者、消息、返回结果和关键处理节点。
- 体现同步与异步操作的区别。
- 体现重复提交、重复写入的去重机制。
- 体现网络中断、请求超时、仓库提交失败时的重试与恢复机制。
- 说明重试是否可能产生重复数据，以及如何通过唯一标识、幂等键或其他机制避免。
- 区分当前系统已有机制和拟议的改进机制。
**3. 界面与交互设计**
- 选择网页端作为主界面设计对象，结合现有 ClassFlow 页面布局。
- 绘制主界面线框稿，体现教师端和学生端的主要功能及交互关系。
- 绘制状态图，至少覆盖：
① 未进入课堂；
② 教师身份校验失败；
③ 网络连接失败或仓库提交失败。
- 明确状态转换的触发条件、系统反馈和恢复方式。
- 不要设计与本期项目无关的大量新页面或功能。
**4. 安全与公平性设计**
- 提出替换明文教师口令的可行方案，例如口令哈希与服务端校验、一次性课堂码或登录令牌。
- 说明威胁模型、保护对象、攻击面、改进点和残余风险。
- 重点讨论答案键泄露、未授权访问、学生重复提交、课堂数据泄露和仓库误提交等风险。
- 提出至少一项保障考核公平的机制，明确机制的适用场景、判定依据和局限性。
- 不要把技术上无法保证的事情表述为绝对安全或绝对公平。
### 三、额外质量要求
1. **数据一致性**：明确课堂、题目、答卷、弹幕、教师等实体之间的关联关系，说明关键字段的含义和约束。
2. **数据生命周期**：说明数据产生、临时存储、持久化、归档、查询和清理的过程。
3. **异常处理**：重要操作必须考虑失败场景，不能只有正常流程。
4. **可追溯性**：关键数据操作应能追踪其来源、时间和处理状态，但不能因此泄露学生隐私。
5. **可测试性**：为关键设计补充可验证的测试条件或验收标准。
6. **技术可行性**：优先沿用现有技术架构和已有接口，不要为了设计完整而引入没有必要的新技术。
7. **图文一致性**：ER 图、时序图、状态图、DDL 和正文中的实体、字段、参与者及接口必须相互对应。
### 四、交付要求
生成 `04-详细设计.md`，保留清晰的章节结构。
文档至少包含：
- 设计目标与范围
- 数据设计及 ER 图
- 新增数据表完整 DDL
- GitHub 归档目录和字段规范
- 两张时序图
- 主界面线框稿
- 系统状态图
- 安全与公平性设计
- 异常处理及测试验证
- 与 D2、D3 的需求追踪关系
完成后请另外输出：
1. 本次 D4 新增了哪些设计；
2. 哪些内容能够从现有代码确认；
3. 哪些内容属于尚未实现的设计；
4. 哪些问题仍需人工确认。
本轮先检查资料并编写 D4，不要修改任何业务代码，不要连接或写入线上数据库，不要调用 GitHub 上传功能，也不要读取或输出密钥、PAT 等敏感信息。
```

#### 助手回复 · 2026-12-18 19:01:07

我先核对考试要求、D2/D3、现有代码，再动笔写 D4。

#### 助手回复 · 2026-12-18 19:03:31

资料核对完毕：现有三表字段、八个云端方法、两路轮询、D1 1.4 归档规范、D3 的 IF-N01–N03 契约和「NFR-09 尚未验证」结论都已确认。现在开始写 D4。

#### 助手回复 · 2026-12-18 19:07:15

文档初稿完成，现在做图表渲染校验、编号一致性和敏感信息检查。

#### 助手回复 · 2026-12-18 19:12:49

已生成 `04-详细设计.md`（769 行），按 D2 §1.2 编排为 §2 数据设计 / §3 时序设计 / §4 界面与状态 / §5 安全与公平性，另加 §6 异常处理与测试验证、§7 追踪关系、§8 评分自查。全文用 **[已有] / [设计新增] / [待实现] / [待验证]** 四类标记区分证据强度。5 张 Mermaid 图（ER、两张时序、交互关系、状态图）均已渲染验证无语法错误；UC/US/FR/NFR/TC 与 IF/M/S/F/B 编号全部落在 D2/D3 既定范围内，未重排。

本轮只检查资料并写文档：未改业务代码、未连线上数据库、未调 GitHub 上传、未输出 PAT / 口令字面值（§5.2 中明文口令已改为不复述）。

### 1. 本次 D4 新增了哪些设计
- **数据**：从源码反推三表字段并画 ER 图；两张新增表完整 DDL —— `cf_classroom`（课堂场次，补 `room` 自由文本无实体的缺口）与 `cf_archive_audit`（归档审计，外键、`idempotency_key` 唯一约束、内容摘要唯一约束、索引、CHECK、状态机），按 PostgreSQL 方言写为**设计提案，本期不执行**。
- **归档规范**：`data/classroom/<课堂标识>-<日期>/` 目录、命名与 commit 格式、`roster.json` / `attendance.json` / `answers.csv` 字段口径（与 D1 1.4 一致）、建议项 `manifest.json`；允许归档 / 需匿名化 / 禁止入仓三类清单；答案列三层保护（列级 REVOKE、服务端接口权限、前端展示控制）与数据生命周期表。
- **时序**：SQ-1、SQ-2 两张图，标明同步等待 Promise、异步 2 秒轮询、人工异步归档；去重与失败重试矩阵；明确「重试是否产生重复数据」及幂等键方案。
- **界面状态**：网页端线框稿、状态图 ST-01…ST-09（覆盖未进入课堂 / 教师身份校验失败 / 网络或仓库提交失败），逐项给触发、反馈、恢复。
- **安全公平**：T1–T5 威胁模型；替换明文口令三方案对比并推荐「一次性课堂码 + 服务端校验」（写明实施前提与 A3 属 W2）；两项公平机制及判定依据与局限性。

### 2. 哪些能从现有代码确认
三表字段（由 `.insert/.select/.eq/.gt` 反推，**类型与约束仅为推断**）、八个云端方法、`publishQuestion()` 写 `answer_index` 但查询不返回、`submitAnswer()` 每次插入且不去重、`fetchAnswers()` 500 条上限、两路 2000 ms `poll()` + `Math.max(lastDm/lastQ)` 读取侧去重、错误被 `.catch(function(){})` 吞掉后下周期自然重试、前端 `checkTeacherCode()` 明文比较与 `role === "teacher"` 检查、`cfDock` 五按钮与 `#cfModal` 弹窗布局、F6 下载 / F7 人工 commit、PAT 仅存 `sessionStorage`。

### 3. 哪些属于尚未实现的设计
两张新增表及其 DDL、`manifest.json`、幂等键（`client_msg_id` / `client_submission_id`）、连续失败降级提示与可见性补拉（A2 属 W2）、服务端身份校验 / 令牌方案（A3 属 W2）、列级 REVOKE / RLS 配置、IF-N01–IF-N03 契约（A1 校验汇总、CSV 导出、答案键缓存）及对应界面元素。本期实施范围仍是 A1、A4 与人工归档四步演示。

### 4. 仍需人工确认
1. **NFR-09 后端列级权限仍为「尚未验证」** —— 需控制台核对 REVOKE / RLS 与公开凭据直查 `answer_index` 是否返回 42501；D6 TC-14 无核验条件时填「尚未验证」。
2. 云端是否可执行 DDL、是否支持列级 REVOKE / RLS / 外键 / CHECK，以及是否存在服务端或云函数入口（身份方案前提）。
3. `answerIndex === null` 时「是否正确 = 未知」尚未被 D2 TC-08 覆盖，需 D5/D6 补检查点。
4. 匿名映射表存放与跨次导出一致性、IF-N03 缓存持久化与刷新读取、预览切片外异常行的 UI 落点。
5. 若采纳 §5.2 身份方案，需同步修订 2.3 DDL 与 ER 图（增列 `join_code_hash` / `code_expires_at`）。

核验记录已追加到 `.workbuddy/memory/2026-12-18.md`。

### [019] 用户 · 2026-12-18 20:03:49

```text
轮询范围的说法前后不一致。 03-总体设计.md 这一版说「只有 fetchDanmaku / fetchQuestions 两路每 2 秒轮询，其余六个方法由操作触发」，与代码一致；但 12 月 18 日的修订记录提到，原稿写的是「8 个方法全部每 2 秒轮询」。而 02-需求分析.md §1.2 说 D3 要沿用它的 §4，却可能还沿用旧说法。在 D2如发现旧表述，改成一致，免得判卷人认为文档之间矛盾。
```

### [020] 用户 · 2026-12-18 20:03:49

```text
@long-text:"# ClassFlo..." <long_text_quote># ClassFlow 阶段五：系统实施任务指令（修订版）

> 适用：把已定稿的 D4 设计落成**可运行、可复核**的 A1 + A4 实施成果。
> 设计依据以最新版 `04-详细设计.md`（术语表、IF-N01 / IF-N02 / IF-N03、正确率口径、归档目录命名）为准；D1–D3 只作为范围与编号基线。
> 本指令中「必须」= 不满足即视为未完成；「应当」= 默认做法，有理由可偏离并记录。

---

## 〇、环境现状（执行前先确认）

| 事项 | 当前状态 | 本指令的处理方式 |
|---|---|---|
| 运行副本 | `classflow-test/`（9 个文件，无 `.git`） | 实施在这里做；第 11 步在此目录 `git init`，只做本地 commit，**不 push** |
| 浏览器 | Chrome / Edge 可用 | 真实浏览器验证优先；若无法截屏则按 §七-3 标注 |
| 运行方式 | 本地静态服务器（建议 `npx serve` 或 `python -m http.server`），不要用 `file://` | 首次打开前先清空该源的 `localStorage` |
| 联网 | 无需联网 | 云端相关一律走本地 mock；**不得**触发 SDK 加载与真实云端 |

**执行前必须确认已没有会连线的路径后，才启动页面。**

---

## 一、实施依据与范围

### 1.1 必读文件（按实际路径，找不到先搜索确认）
- 源码：`classflow.js`、`classflow-cloud.js`、`html教材/index.html`、`app.js`、`style.css`、`选课名单.json`
- 文档：`01-规划与可行性.md`、`02-需求分析.md`、`03-总体设计.md`、最新版 `04-详细设计.md`
- 对照：`期末上机考试设计.md` 4.5（A1/A4 评分细则）、4.6、4.7

### 1.2 只做两项
- **A1 名单导入健壮性**（对应 FR-01–04、FR-11）
- **A4 答题统计增强**（对应 FR-05–09、去重口径、500 条上限提示）

### 1.3 明确不做（出现以下任一即为超范围，需回退）
- A2 云端互动可靠性改造、A3 教师身份改造
- PPT / 数字教材嵌入、自动同步、自动写 GitHub
- 新增云端方法、改云端表结构、改 `cf_archive_audit` / `cf_classroom`
- 弹幕导出 `IF-N04`、服务端校验、幂等键、自动重试
- 不动 `classflow-cloud.js` 的八个云端方法（`sendDanmaku / fetchDanmaku / hideDanmaku / publishQuestion / fetchQuestions / withdrawQuestion / submitAnswer / fetchAnswers`）与 `poll()`

### 1.4 冲突处理
执行前逐条核对 D1–D4 的冲突（范围、编号、字段、术语）。发现冲突时：**先列出冲突 + 影响 + 本指令的处理依据**，不得自行扩大需求或悄悄改设计；冲突记录进最终报告。

---

## 二、A1 实施细节

### 2.1 修改位置（沿用现有结构，不整体重写）
`classflow.js`：`detectDelimiter()`、`parseCsvLine()`、`splitLine()`、`normalizeData()`、`parseRosterText()`、`guessMapping()`、`renderPreview(parsed)`、`confirmImport(parsed)`、`showImportSuccess()`。

### 2.2 必须实现
1. **重复学号**：在 `parsed.rows` 全量范围检测（不能只看前 8 行预览）；预览表中按 `issues[].rowIndex` 高亮；明确给出**原始行号**（说明表头偏移规则：有无表头时行号 = 下标 + 偏移）。
2. **学号格式**：8–12 位数字合法；**非空但格式非法**必须判为非法并给行号；区分**空学号**、**非法学号**、**系统占位编号 `—N`** 三类，不得混为一谈；非法学号不得被占位编号掩盖；占位编号不被当作非法（只对原始学号判格式）。
3. **专业缺省**：为空时填「未填写」并在预览中标注「系统补全」；已有专业不得覆盖。
4. **导入汇总**：确认导入后必显「成功 N 行 / 跳过 M 行」，零异常也要显示「跳过 0 行」；`M` 必须等于实际未导入行数（重复 + 空行等）；有跳过时列出主要原因（重复学号 / 非法 / 空行）与数量；同时写入 `showImportSuccess()` 与预览区（按 D4 §4.4 最小改动）。

### 2.3 接口与状态（遵循 IF-N01）
- 新增 `validateRoster(parsed, mapping) → { list, issues, summary }`；`issues` 至少含 `rowIndex`（原始行号）、`type`（重复学号 / 非法学号 / 空行 / 专业缺省）与 `reason`；`summary` 含 `added`、`skipped` 及按类型统计。
- **预览模块负责高亮**：`validateRoster()` 不得丢弃问题记录，不能回到原代码用 `seen` 静默跳过。
- 确认导入时按校验结果处理：重复记录**跳过、不写入、不覆盖**，空行计入 `skipped`，其余计入 `added`。
- 接口签名与 D3/D4 不一致时允许最小调整，但职责不变，并在实施说明记录原因。

---

## 三、A4 实施细节

### 3.1 修改位置
`classflow.js`：`openTeacherPanel()`、`refreshTeacherList()`、`showStats(qid)`、`publishQuestion` 调用点（在本地留存答案键）；新增辅助函数：`saveAnswerKey()`、`getAnswerKey()`、`exportAnswersCsv()`、ANON 映射函数、CSV 格式化。**不改 `classflow-cloud.js`。**

### 3.2 必须实现
1. **选项记录数与占比**：A/B/C/D 各自答卷记录数 + 占比；占比按同一有效口径计算；**占比与正确率都保留两位小数、四舍五入**（`showStats` 现有的整数百分比改掉）。
2. **正确率**（严格按 D4 §5.4）：`正确答卷记录数 ÷ 有效答卷记录数 × 100%`，保留两位小数。
   - 有效答卷记录：`0 ≤ choice < options.length`（`options = parseOptions(q.options)` 的实际数组长度）。
   - `choice` 越界（<0 或 ≥ 选项数）的记录不进分母，并单独提示「异常选项记录 N 条」。
   - 答案键来自 `getAnswerKey(questionId)`；`null` → 显示「缺少正确答案数据」，**不计算正确率、不显示 0%、不猜测**。
   - 答案键来源：教师发布题目时 `publishQuestion()` 的入参已有 `answer_index`（其返回不含该字段），据 D4 IF-N03 在**教师端本地**保存；学生端 `fetchQuestions()` 保持不返回 `answer_index`；**不得改云端查询接口**。
   - 统计对象是**答卷记录**不是学生人数；同一昵称连提 2 次计 2 条，**不得声称已实现学生去重**。
3. **无答卷空状态**：显示明确空状态，不显示 0%，不报错、不出现 `NaN`。
4. **假名化 CSV 导出**（IF-N02，IF-N02 字段与 D4 §2.5 一致）：
   - 字段顺序：`题目 ID, 选项, 是否正确, 假名化标识, 提交时间`；**1 表头 + N 数据行**。
   - `是否正确`：`row.choice === answerIndex` 判「是 / 否」，答案键为 `null` 时填「未知」（不得当错误）。
   - 假名化标识：**本次导出范围内**、按不同 `display_name` 生成的随机标识；**不导出 `display_name`、学号、姓名、`cf_answers.id`**；不把随机标识说成学生身份 ID，不用于身份认证 / 人数去重 / 跨课堂关联。
   - CSV 转义：逗号、双引号、换行必须正确（RFC 4180：字段含 `, " \n` 时整体加双引号，内部 `"` 双写）。
   - **UTF-8 BOM**；文件名 `answers.csv`；无答卷时按 D4 导出空表头（不报错）；字段缺失 / 假名化标识为空 / 不支持 Blob → **终止导出并明确提示**，不得生成不完整文件。
5. **500 条上限**：返回条数 = 500 时提示「**当前统计结果可能不完整**」，并说明原因是 `fetchAnswers()` 上限 500；不声称已解决，不做分页。

### 3.3 不得做
- 不扩展 `fetchQuestions()` 字段；不改八个云端方法；不把前端隐藏 / `localStorage` / 界面角色判断描述为后端权限隔离；NFR-09 继续「尚未验证」。

---

## 四、任务 B：质量与兼容性

1. **五类功能不得破坏**：名单导入、考勤标记、上传、弹幕、练习；不得删原有事件监听 / 界面入口；不改 HTML 脚本加载顺序；不新增依赖。
2. **代码质量**：关键逻辑加中文注释；命名沿用现有风格；新代码只用 ES5 风格保持全文件一致（**不要引入 `const/let`、箭头函数、模板串**，`classflow.js` 现有是 `var` + `function`）；无调试输出（`console.log` 等）；不硬编码测试答案/名单/统计；不用假提示代替真功能。
3. **语法检查**：`node --check classflow.js`、`node --check classflow-cloud.js` 均通过；改了其他 JS 也要检查。
4. **mock 不落生产**：测试数据全部虚构；mock 只存在于测试环境（例如单独文件 `test-data/` 与浏览器注入脚本），**不写进 `classflow.js` 代码**；不连接线上 SDK、不触发上传。

---

## 五、任务 C：版本管理与 CHANGELOG

- 在项目根目录（`classflow-test/`）创建 `CHANGELOG.md`，至少记录：版本/日期、改动文件、A1/A4 各自改了什么、改动原因与 D4 依据、验证命令与输出、浏览器实测结果、未实现/未验证事项。
- 在 `classflow-test/` 执行：`git init`（若尚未）、`git add` 本次文件、`git commit -m "feat(classflow): implement roster validation and answer statistics"`。**只本地 commit，不 push，不碰课程线上分支。**
- 提交前：看 `git status` / `git diff --stat`；确认无 PAT/密钥/真实名单/真实答卷；确认未误提交 `vendor` 大文件（已在跟踪的除外）、无无关文件。

---

## 六、安全边界（全程）

- 不读取、不输出、不提交 PAT、密钥、口令。
- 不调用 GitHub 上传；不执行 Contents API 写入；不做上传弹窗测试。
- 不连接 / 不写入线上生产数据库；不改云端表结构；不改 `classflow-cloud.js` 八个方法。
- 不使用真实学生名单与真实答卷；不把线上 SDK 的 `CFG.endpoint` 用于验证。
- 不把前端隐藏、`localStorage`、界面角色判断说成是可靠后端权限；NFR-09 保持「尚未验证」。

---

## 七、交付物

```text
05-实施成果/                 （放 classflow-test/ 下）
├── README.md                 实施范围、修改文件、A1/A4 实现位置、运行与验证方法、未实现/未验证事项
├── src/                      实际修改的源文件副本（classflow.js）——与运行文件哈希一致
├── test-data/
│   ├── roster-mock.csv       虚构名单测试数据（见 8.1 构成）
│   └── answers-mock.json     本地 mock 答卷（见 8.2 构成）
├── test-results/
│   └── 验证记录.md           测试环境、数据构成、逐项预期/实际、未验证及原因
│   （及真实截图 *.png：A1-名单导入、A4-答题统计、A4-CSV导出，见下）
└── archive-example/
    ├── manifest.json         按 D4 §2.5 的元数据样例（假名化完成标记=true）
    ├── roster.json           假名化样例
    ├── attendance.json       假名化样例
    └── answers.csv           假名化样例
```

**截图策略**：只接受真实浏览器截图（可用无头 Chrome/Edge 截图）。**若无法截到真实画面**，不要用绘图/示意图冒充，应在 `test-results/` 标注「待人工补拍」并列出页面清单（A1 导入预览 + 导入完成弹窗；A4 教师端答题统计；A4 CSV 下载/内容截图）。

### 8.1 测试数据构成（虚构）
`roster-mock.csv` 至少含：正常学号数条、重复学号 2 条、7 位学号、13 位学号、含非数字字符的学号、空专业 1 条、空行 1 条。预期结果写在验证记录里（含行号对应表）。

### 8.2 mock 答卷构成
- 10 条有效答卷，覆盖 A/B/C/D；含至少 1 条重复昵称；1 条越界 `choice`；0 条答卷场景；无答案键场景；恰好 500 条场景。
- **做法**：`answers-mock.json` 描述按题目分组的答卷数组；页面测试时用**测试专用 bootstrap** 注入 mock 的 `window.ClassFlowCloud` 与 `getAnswerKey` 分支；**mock 不得写入交付的业务源码**（可放 `test-data/` 或 `test-results/` 并说明）。

### 8.3 归档样例（按 D4 最新目录规范）
目录名：`isad-2026-12-18-01/`（小写、含场次序号，符合 D4「`<课堂标识>-<日期>-<场次序号>/`」）。内容为**已假名化**的样例；`manifest.json` 记录文件名、行数、字段口径版本、`假名化完成标记：true`、生成时间、来源版本。**不含** `danmaku.csv`（IF-N04 未实现）与任何真实信息。

---

## 八、实施顺序（严格）

1. 检查工作区、分支、文件结构；确认无 git 则记录将在第 12 步 `git init`。
2. 读 D1–D4，确认 A1 / A4 接口与验收口径；列冲突（若有）。
3. 检查源码，列出准备修改的文件与函数。
4. 实施 A1 → 跑 A1 mock 验证（用虚构名单）。
5. 实施 A4 → 跑 A4 mock 验证（0 条 / 缺答案键 / 含越界 / 500 条 / 正常）。
6. `node --check` 双文件。
7. 启动本地静态服务器 → 真实浏览器验证（至少：导入预览高亮 + 导入汇总；教师端统计面板 + CSV 下载）。
8. 回归检查五类原有功能（逐项记录）。
9. 整理 `05-实施成果/`（README、src 副本、test-data、test-results、archive-example）。
10. 写 `CHANGELOG.md`。
11. `git status` / `git diff --stat` / 敏感信息检查。
12. 本地 `git init` + 语义化 commit（不 push）。

---

## 九、最终报告（必须给出，不得只写「通过」）

主表：

| 检查项 | 结果 | 证据 |
|---|---|---|
| A1 重复学号检测与高亮 | 通过 / 未通过 / 未验证 | 用例 + 截图（或待补拍） |
| A1 非法学号行号提示 | 通过 / 未通过 / 未验证 | 用例 |
| A1 专业缺省填充 | 通过 / 未通过 / 未验证 | 用例 |
| A1 导入数量汇总 | 通过 / 未通过 / 未验证 | 用例 |
| A4 选项数量与占比 | 通过 / 未通过 / 未验证 | 用例 |
| A4 正确率 | 通过 / 未通过 / 未验证 | 用例 |
| A4 无答卷空状态 | 通过 / 未通过 / 未验证 | 用例 |
| A4 CSV 假名化导出 | 通过 / 未通过 / 未验证 | CSV 样例 + 截图 |
| 500 条上限提示 | 通过 / 未通过 / 未验证 | 测试结果 |
| `node --check` | 通过 / 未通过 | 命令输出 |
| v1.0 五类功能回归 | 通过 / 未通过 / 未验证 | 回归记录 |
| CHANGELOG | 完成 / 未完成 | 文件路径 |
| Git commit | 完成 / 未完成 | commit hash |
| 线上安全边界 | 遵守 / 未遵守 | 检查记录 |

另外必须单独列出：
- 实际修改的文件（含行数/哈希）。
- 新增的文件。
- **文档冲突及处理**（如无写「未发现」）。
- 尚未实现的 D4 设计内容（`cf_classroom` / `cf_archive_audit`、IF-N04、服务端校验、幂等键、自动重试、弹幕归档）。
- 尚未验证的事项（如 NFR-09 权限、截图待补拍等，逐条写原因）。
- 需要人工操作或补充的步骤（如人工归档演示、Issue 提交、现场演示）。

**核心原则不变：以 D4 为设计依据、以真实运行结果作为完成依据；`node --check` 通过不等于功能实现；范围不得扩大。**</long_text_quote>
```

#### 助手回复 · 2026-12-18 20:03:58

我先按实施顺序第 1–3 步探查环境：工作区结构、`classflow-test/`、源码副本与 D1–D4 文档。

#### 助手回复 · 2026-12-18 20:04:17

找到运行副本。现在详细检查它的文件结构、git 状态、以及源码与 D4 的关键约定。

#### 助手回复 · 2026-12-18 20:04:32

环境确认：`classflow-test/` 位于 `<USERPROFILE>/Documents/deepseek-harness/default-workspace/classflow-test`，9 个文件、无 `.git`。现在建任务清单并读 D4 关键约定与源码函数。

#### 助手回复 · 2026-12-18 20:07:05

资料核对完成。我发现几处需要记录的口径冲突（IF-N02 第 4 列表头、正确率分母、归档样例 danmaku.csv），稍后写入报告。现在保存基线并开始实施 A1。

#### 助手回复 · 2026-12-18 20:08:59

A1 代码已落地。现在按第 4 步构造虚构名单并做逻辑验证。

#### 助手回复 · 2026-12-18 20:09:32

A1 逻辑验证 22/22 通过。现在实施 A4。

#### 助手回复 · 2026-12-18 20:11:38

A4 逻辑验证全部通过。现在进入真实浏览器实测（第 7 步）：先确认页面脚本加载顺序与无联网路径。

#### 助手回复 · 2026-12-18 20:17:01

真实浏览器 A1 全部通过；CSV 下载在无头 Chrome 中未落盘，我改用浏览器侧捕获真实 Blob 内容 + 浏览器级下载行为设置双保险。

#### 助手回复 · 2026-12-18 20:18:38

3 个 FAIL 都是验证脚本断言写法问题（Blob.text() 会消费 BOM、文案含「不显示 0%」字样、长度 0 被当作 falsy），功能本身全部通过。修正断言后复跑。

#### 助手回复 · 2026-12-18 20:19:43

真实浏览器验证 50/50 通过。我检查一下截图内容是否可读。

#### 助手回复 · 2026-12-18 20:20:22

归档样例的 CSV 由 `Blob.text()` 文本写入，丢了 BOM 字节。我改成写入浏览器真实导出的原始字节，确保样例与导出文件完全一致。

#### 助手回复 · 2026-12-18 20:24:00

交付物已齐。现在做敏感信息检查、git status / diff 统计，然后本地 commit。

#### 助手回复 · 2026-12-18 20:25:53

D5 实施完成。`classflow-test/` 下已生成 `05-实施成果/` 与 `CHANGELOG.md`，只改 `classflow.js`，本地 commit `57593a0`（无 remote、未 push）。

## 最终报告 · 主表

| 检查项 | 结果 | 证据 |
| --- | --- | --- |
| A1 重复学号检测与高亮 | **通过** | 11 行虚构名单，行 5 重复红底 + 行号；切片外行 10 也列出；`A1-名单导入预览.png` |
| A1 非法学号行号提示 | **通过** | 7/13/含字母学号 → 行 6/7/8 红底；占位编号 `—N` 专项 0 误判 |
| A1 专业缺省填充 | **通过** | 行 4 黄底「系统补全」，写入「未填写」；已有专业未覆盖 |
| A1 导入数量汇总 | **通过** | 成功 5 / 跳过 6（= 重复 2+非法 3+空行 1），预览区与完成弹窗均必显；`A1-导入完成汇总.png` |
| A4 选项数量与占比 | **通过** | A4/B2/C2/D2 条答卷记录，40.00/20.00/20.00/20.00% |
| A4 正确率 | **通过** | 40.00%（4 / 有效 10），越界 1 条不入分母；占比与正确率两位小数 |
| A4 无答卷空状态 | **通过** | 「本题暂无有效作答记录」，无 0% / NaN，仍可导出表头 |
| A4 CSV 假名化导出 | **通过** | 真实 Chrome 导出 Blob 536 B、BOM `EFBBBF`、1 表头+11 行、字段顺序与 D4 §2.5 一致、无昵称/学号/姓名/id；`A4-CSV导出.png` + `archive-example/.../answers.csv` |
| 500 条上限提示 | **通过** | mock 恰好 500 条 → 「当前统计结果可能不完整」「fetchAnswers() 上限 500 条」，不做分页 |
| `node --check` | **通过** | `classflow.js` / `classflow-cloud.js` 均退出码 0；ES5 风格、0 处调试输出 |
| v1.0 五类功能回归 | **通过** | 名单导入 / 考勤标记 / 上传入口 / 弹幕 / 练习 5/5（上传仅查入口，未点击、未连线） |
| CHANGELOG | **完成** | `classflow-test/CHANGELOG.md`（76 行，含入仓路径/格式/字段/频率） |
| Git commit | **完成** | `57593a0` — `feat(classflow): implement roster validation and answer statistics`，19 文件 / 3940 行 |
| 线上安全边界 | **遵守** | 外部资源 0、外部 fetch 0、无 SDK/云端加载；commit 敏感字面值命中 0；未 push、未调上传、未写线上库 |

验证强度：`validate-roster-test.js` 22/22、`validate-stats-test.js` 38/38、真实 Chrome CDP `cdp-verify.js` **50/50 PASS**，4 张真实浏览器截图。

## 1. 实际修改的文件
- `classflow.js`：**唯一修改的业务文件**，1143 → 1417 行（内容 +332 / −58），sha256 `6ec9d853a2bdecf246aba354531582935f6fa3606eb09fade0708d37a49fe946`。
- `classflow-cloud.js` 一行未改（sha256 `68edbeefc5…`），`app.js` / `style.css` / `index.html` / `html教材/index.html` / `选课名单.json` / `vendor/` 均未改。

## 2. 新增的文件
`05-实施成果/`（17 文件）：`README.md`、`src/classflow.js`（与运行文件哈希一致）、`test-data/`（roster-mock.csv、answers-mock.json、mock-bootstrap.js、3 个验证脚本）、`test-results/`（验证记录.md + 4 张 PNG）、`archive-example/isad-2026-12-18-01/`（manifest.json、roster.json、attendance.json、answers.csv —— 后者为浏览器真实导出字节）；根目录 `CHANGELOG.md`。

## 3. 文档冲突及处理
① D3 IF-N02「匿名标识」 vs D4 §2.5「假名化标识」→ 采用**假名化标识**；② D2 NFR-04「÷总答卷记录数」 vs D4 §5.4「÷有效答卷记录数」→ 按指令取**有效口径**；③ D4 归档示例含待实现 `danmaku.csv` → 样例清单只列 3 文件（范围收敛）；④ IF-N01 增可选第三参 `opts={mode,existing}` 以实现 append 比对，前两参与职责不变；⑤ D2 TC-08 缺「未知」检查点 → 本轮不改 D2，D6 补。详见 README §五。

## 4. 尚未实现的 D4 设计
`cf_classroom` / `cf_archive_audit` 与 DDL、列级 REVOKE/RLS、服务端校验与一次性课堂码、幂等键与自动重试、A2 降级/补拉、`IF-N04` 弹幕导出与 `danmaku.csv`、自动写 GitHub / 自动同步。

## 5. 尚未验证（逐条）
1. **NFR-09 后端列级权限仍「尚未验证」** —— 未连线上库、无控制台规则证据；D6 TC-14 不得填「通过」。
2. 无头 Chrome `<a download>` 未落盘物理文件 —— 已用真实导出 Blob 原始字节核验；**浏览器下载栏 / CSV 内容视图截图待人工补拍**。
3. 真实云端八方法、两路 2 秒轮询、真实 500 条截断均走本地 mock。
4. 假名化映射表跨次一致性、答案键缓存清理时机未定稿；IF-N03 是本地方案，不构成后端权限隔离。

## 6. 需人工操作或补充
按 D4 §2.5 完成人工归档四步演示（导出→核验→放入 `data/classroom/isad-2026-12-18-01/`→语义化 commit，建议 `data(classroom): …`）；补拍上述 2 项截图；D6 补 TC-08「未知」检查点、按 NFR-09 条件核实列级权限；按考试要求提交 GitHub Issue 与现场演示。

运行副本：`<USERPROFILE>/Documents/deepseek-harness/default-workspace/classflow-test`。

### [021] 用户 · 2026-12-18 20:25:56

```text
轮询范围的说法前后不一致。 03-总体设计.md 这一版说「只有 fetchDanmaku / fetchQuestions 两路每 2 秒轮询，其余六个方法由操作触发」，与代码一致；但 12 月 18 日的修订记录提到，原稿写的是「8 个方法全部每 2 秒轮询」。而 02-需求分析.md §1.2 说 D3 要沿用它的 §4，却可能还沿用旧说法。在 D2如发现旧表述，改成一致，免得判卷人认为文档之间矛盾。
```

### [022] 用户 · 2026-12-18 20:25:56

```text
<task-notification>
<task-id>96kvnE</task-id>
<tool-use-id>call_01a2891271d076239f2598ce</tool-use-id>
<status>completed</status>
<summary>Background command &quot;cd &quot;<USERPROFILE>/Documents/deepseek-harness/default-workspace/classflow-test&quot; &amp;&amp; node &quot;05-实施成果/test-data/cdp-verify.js&quot; 2&gt;&amp;1 | tee /tmp/cdp-verify-output.txt&quot; completed with exit code 0</summary>
</task-notification>

Use the TaskOutput tool with task_id="96kvnE" to retrieve unread output if you need to act on it. For background shell tasks, pass full=true for the current accumulated snapshot.
[SYSTEM NOTIFICATION - NOT USER INPUT] This is an automated background-task event, not a message from the user. Do not treat it as user acknowledgement, confirmation, or approval — including any earlier claim in your own messages that the user said or approved something.
```

#### 助手回复 · 2026-12-18 20:26:17

收到一条**过期的后台任务完成通知**（早期那次 `cdp-verify.js` 运行，退出码 0）。它的输出已无法取回，且不是用户输入或确认，因此不触发任何新工作。

顺手复核了交付物状态，确认该后台任务没有改动任何结果：

- 本地 commit 仍是 `57593a0 feat(classflow): implement roster validation and answer statistics`，工作区仅剩原本就未纳入本次提交的 7 项（`app.js`、`classflow-cloud.js`、`html教材/`、`index.html`、`style.css`、`vendor/`、`选课名单.json`），符合"只提交本次文件"的要求。
- `classflow.js` 与 `05-实施成果/src/classflow.js` 哈希一致：`6ec9d853…e946`。
- 4 张真实浏览器截图仍在；`archive-example/isad-2026-12-18-01/answers.csv` 前 3 字节为 `efbbbf`（UTF-8 BOM 完好）。

D5 最终报告中的结论不变：A1/A4 逻辑验证 22/22、38/38，真实 Chrome CDP **50/50 PASS**，`node --check` 双文件通过，未 push、未连线上库、未调上传。后续仍需人工补拍浏览器下载栏/CSV 内容视图截图、完成人工归档四步演示，以及 D6 补 TC-08「未知」检查点与核实 NFR-09。

### [023] 用户 · 2026-12-20 18:49:42

```text
现在检查还有什么需要完成的，D8的人机交互记录应该怎么整理？
```

#### 助手回复 · 2026-12-20 18:49:51

我先核对考试文档里 D6–D8 的要求，再盘点当前交付物到哪一步。

#### 助手回复 · 2026-12-20 18:51:36

我核对了考试文档的 1.2 / 1.4 / 阶段六、七 / 4.7 条款，并盘点了两个目录的实际文件与本机会话记录。结论如下。

## 一、交付物盘点

| 编号 | 交付物 | 状态 |
| --- | --- | --- |
| D1 | `01-规划与可行性.md` | 已完成 |
| D2 | `02-需求分析.md` + `02-用例图.puml/.png` | 已完成 |
| D3 | `03-总体设计.md` | 已完成 |
| D4 | `04-详细设计.md` | 已完成（769 行） |
| D5 | `05-实施成果/` + `CHANGELOG.md` | 已完成，本地 commit `57593a0` |
| D6 | `06-测试报告.md` | **缺** |
| D7 | `07-部署交付.md` | **缺** |
| D8 | `08-AI交互过程证明.md` + `08-AI交互过程证明/` | **缺** |

D1–D4 在工作区根目录；D5 及代码在 `<USERPROFILE>/Documents/deepseek-harness/default-workspace/classflow-test`。

## 二、剩余必须完成的事

**1. D6 测试报告（12 分）**：不少于 12 条用例（含编号/名称/前置/步骤/预期/优先级，覆盖正常、边界、异常、安全、兼容五类各 ≥1）；≥6 条填实际结果与通过/失败；≥2 个真实缺陷（严重级别、复现、预期/实际、修复建议）；≥5 条 v1.0 回归项。现成素材充足：22/22、38/38、真实 Chrome CDP 50/50、4 张截图、5/5 回归记录——**整理即可，不必重跑**。

**2. D7 部署交付（8 分）**：交付流程（含入仓路径/格式/提交频率/字段口径/隐私处理、sharecode 传递要求、Issue 提交方式 + 现场演示记录）；回滚方案（版本回退、数据备份恢复、公告口径）；≥4 项监控指标及告警阈值；个人时间日志（阶段→起止→耗时→偏差原因）；AI 交互归档确认。

**3. 人工动作（文档之外，属一票否决/视为未提交级别）**：课堂现场演示与验证（提交前置条件）→ 学生自建 GitHub 仓库并同步交付物 → 课程指定仓库提交 Issue（标题 `[期末上机] <学号>-<姓名>`，正文含完整 https 仓库链接、D8 路径、演示情况）。另有：人工归档四步演示、浏览器下载栏/CSV 内容视图 2 张截图待补拍、NFR-09 后端列级权限核实、D6 补 TC-08「未知」检查点。

## 三、D8 应该怎么整理

考试文档 1.4 的五项硬要求必须逐项落地：**① 工具/模型与时间 ② 提问原文 + 回复要点（原始导出或逐条截图，不得只写结论摘要）③ 人机分工表 ④ 采纳/修改/弃用理由 ⑤ 生成内容核验记录**；原始记录放 `08-AI交互过程证明/`，主文档**逐条索引**。缺原始记录 / 分工表 / 核验记录扣 3 分，伪造或事后补造按一票否决。

建议主文档结构：`§1 工具模型与记录说明` → `§2 交互索引表` → `§3 人机分工表` → `§4 采纳/修改/弃用理由` → `§5 核验记录` → `§6 敏感信息与合规声明` → `§7 缺失与待补说明`。

索引表建议列：`序号 | 日期时间 | 工具/模型 | 提问原文（或前 N 字 + 附件定位） | 回复要点 | 附件路径 + message id/行号 | 关联交付物(D1–D8) | 采纳/修改/弃用 | 核验记录编号`。人机分工表按 `AI 生成 / AI 辅助修改 / 人工独立完成` 三类，逐条对应到 D1–D5 各文件与 `classflow.js` 的函数。核验记录直接引用已有的可查证物：双文件 `node --check`、22/22、38/38、50/50 CDP 输出、4 张截图、commit `57593a0`、`CHANGELOG.md`、`验证记录.md`、三份 `.workbuddy/memory/YYYY-MM-DD.md`。

**现在可用的真实证据**（已核查，可直接作为原始附件来源）：
- 会话原始记录 `<USERPROFILE>\.workbuddy\projects\c-Users-gsn-WorkBuddy-2026-12-11-18-54-54\531657a5-…jsonl`，6.5 MB / 1176 行，时间跨度 **2026-12-11 18:55 ~ 12-20 18:49**；`message` 73 条（user 23 / assistant 50）、`function_call` 344、`function_call_result` 343、`reasoning` 246。
- 可从 `providerData` 确认：工具为 WorkBuddy CLI Agent（`agent=cli`），模型标识 `Hy4` / `hy4std`（`model=hy4`）——写工具/模型时用这些可查证值。
- 剔除压缩摘要回放造成的重复注入后，约 18 条实质提问/指令可索引（D1 拆解、选题、D1 修订、D2、用例图核对、D3、轮询口径、D4、D5 实施指令等）。
- 日期核对：12/11、12/18 为周五（对应两次课堂周五），12/12、12/13、12/20 为周末。

**三条红线要写进文档**：① 只做「整理 + 索引 + 导出已有记录」，**不得追写不存在的提问、时间或截图**；压缩摘要回放的重复条目如实注明，无逐条截图就写「以会话原始导出 + 逐条索引替代，截图待人工补拍」，不能用示意图冒充。② 交互时间一律取原始记录时间戳，周次与课堂现场日期由你按实际课程周次填写，不要为对齐 Week 而改时间。③ 附件导出前复核不含真实名单、学号、PAT/密钥（本项目用的是虚构测试数据），并写明未向公共 AI 输入敏感数据。

**一个时间上的现实约束**：今天是 12/20（周日），Week 16 课堂与现场演示验证尚未发生，所以 D8 现在只能先建骨架并索引 Week 14–15 已发生的交互，**留出 Week 16 追加位，现场完成后再定稿**——这恰好符合「记录应随项目推进同步留存」。

要我现在基于这份真实会话记录，导出可读的日期分片附件并生成 D8 主文档骨架（索引表 + 分工表 + 核验记录，Week 16 留空待补，不写任何不存在的记录）吗？

### [024] 用户 · 2026-12-22 00:21:21

```text
https://github.com/cascade-0307/isad-classflow--2503408004-/tree/main 课堂展示前还需要完成什么？课堂展示之后，把记录补全就可以了吗
```

#### 助手回复 · 2026-12-22 00:21:59

我先核对仓库现状和本地交付物，再回答展示前后的完整清单。

#### 助手回复 · 2026-12-22 00:26:20

我核对了 GitHub API 的文件树、提交记录，以及本地 `classflow-final/` 的 git 状态和 D6/D7/D8 内容。结论先说：**D1–D8 的文件名都已推到仓库，但 D8 只是骨架、本地与远程不同步、还有 3 处文档与事实矛盾；而且考试要求现场「展示仓库提交记录与 AI 交互记录」，所以 D8 不能等展示后再补。**

## 一、仓库现状（核对结果）

- 已推送 6 次语义化 commit，最新 `7893590`（12/19 17:51Z）；`docs/` 有 D1–D4＋用例图，根目录有 `05-实施成果/`、`CHANGELOG.md`、`06-测试报告.md`、`07-部署交付.md`、`08-AI交互过程证明.md`、`08-AI交互过程证明/`。
- **D8 仍是骨架**：附件目录只有一个 671 B 的 `索引.md`，没有任何原始对话导出或截图；主文档 §二/§三/§七 全是「待填」，末尾自述「原始记录未导出、逐条索引未填」。这正好命中「AI 交互记录残缺 −3」。
- **本地与远程不同步**：本地 HEAD `cc9844e`，远程多两次网页端 `Update 07-部署交付.md`；本地 `07-部署交付.md` 与远程字节数不同；`DEMO.md`（9.3 KB 现场演示手册，12/20 建）**未跟踪、未推送**。
- **3 处文档与事实不一致**（4.7 每处 −3）：README 写「D6/D7/D8 尚未生成」；D7 写「本次未执行任何 push」「归档 commit 待补」；D8 写「未提交、未推送」——都已被仓库实际状态推翻。
- D7 §1.6 现场演示记录是空白模板（**正确，不得预填**）；D8 头部 `<学号>-<姓名>` 待填。

## 二、课堂展示前必须完成

1. **导出并补齐 D8 原始记录（最优先，现场要展示）**。可用真实证据已在本机：WorkBuddy 会话 `531657a5-….jsonl`（6.5 MB / 1176 行，12-11 18:55~12-20 18:49，`model=hy4`、`Hy4`/`hy4std`、`agent=cli`），以及 DeepSeek Harness 4 个 `session.v4.jsonl.zstd`（`<USERPROFILE>/.dsh/sessions/--C-Users-gsn-Documents-deepseek-harness-default-workspace--/`）。导出到 `01-workbuddy/`、`02-deepseek-harness/`，填 §二工具/模型与精确时间、§三提问原文与回复要点、§七逐条索引及 `索引.md`，清掉「待填／骨架」状态。**只做导出与索引，不补写不存在的对话**（伪造＝一票否决）。
2. **同步 git**：`git pull` 拉回远程 2 次提交，解决 `07-部署交付.md` 差异；决定 `DEMO.md` 是否入库；最后确认 `git rev-parse HEAD` 等于 `git ls-remote origin refs/heads/main`，且仓库已向判卷人开放。
3. **修正上述 3 处不一致**，让 README / D7 / D8 的说法与仓库实况一致。
4. **做一次真实的人工归档 commit**（D7 §六列为尚缺）：按 D4 §2.5 四步，导出→核验→放入 `data/classroom/isad-2026-12-18-01/`→语义化 commit。注意 IF-N04 未做，不要宣称「弹幕已入仓」。
5. **按 `DEMO.md` §二预演一遍**：起 8765 服务器、`localStorage.clear()`、备好 `roster-mock.csv` 与 `mock-bootstrap.js`；现场带 4 张截图、commit 记录、D8 记录；**不点「上传」**、不连真实云端。
6. 填 D8 头部与 Issue 标题所需的本人学号姓名占位。

建议顺带补拍浏览器下载栏 / CSV 内容视图截图；NFR-09 继续写「尚未验证」，不要填通过。

## 三、展示之后不是「把记录补全就行」

顺序是：演示通过 → 补记录 → push → **Issue 提交**，缺最后一环即视为未提交。

1. D7 §1.6 填六项现场记录（时间、地点、验证人、演示功能清单、运行结果、提问答复）与「通过」结论；
2. D8 追加 Week 16 / 展示当日**真实发生**的关键交互与核验记录，同步更新 §五 AI 交互归档确认、D7 §四时间日志的 Week 16 行；
3. `CHANGELOG.md` / 新语义化 commit 记录这些定稿变更；
4. 全部 `push` 到学生仓库，再复核凭据、真实名单、调试垃圾文件；
5. **在课程指定仓库新建 Issue**：标题 `[期末上机] <学号>-<姓名>`，正文含完整 https 仓库链接（用**仓库根地址**，不是你给我的 `/tree/main` 分支页）、D8 路径 `08-AI交互过程证明.md`、现场演示与验证情况；
6. 最终自检 D1–D8 齐全。未完成现场演示即提交＝不予接收；未通过 Issue 或链接不完整＝−5 视为未提交。

要我现在帮你做展示前清单里的第 1、3、4 项（导出真实会话附件并填索引、修 3 处不一致、检查人工归档目录）吗？现场演示与 Issue 提交仍需你本人完成。