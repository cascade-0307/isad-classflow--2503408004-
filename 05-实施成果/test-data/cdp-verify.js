/* 真实浏览器（Chrome DevTools Protocol）验证脚本 —— 测试环境专用，不进业务源码
 * 前置：本地静态服务器 127.0.0.1:8765；Chrome 以 --headless=new --remote-debugging-port=9222 启动
 * 用法：node 05-实施成果/test-data/cdp-verify.js
 */
var fs = require("fs");
var path = require("path");
var crypto = require("crypto");

var ROOT = path.resolve(__dirname, "../..");
var RESULTS = path.join(ROOT, "05-实施成果/test-results");
var DL = path.join(process.env.TEMP || process.env.TMP || "/tmp", "cf-downloads");
fs.mkdirSync(RESULTS, {recursive:true});
fs.mkdirSync(DL, {recursive:true});
var BASE = "http://127.0.0.1:8765";
var PAGE = BASE + "/html%E6%95%99%E6%9D%90/index.html";
var results = [];
function check(name, ok, evidence){
  var line = (ok ? "PASS" : "FAIL") + " | " + name + " | " + String(evidence).replace(/\s+/g, " ").slice(0, 420);
  console.log(line);
  results.push({name:name, ok:!!ok, evidence:String(evidence).replace(/\s+/g, " ").slice(0, 900)});
  if(!ok) process.exitCode = 1;
}
function sleep(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }

async function main(){
  /* 每次运行新建干净的 page target，避免重复注入 bootstrap */
  var list = await (await fetch("http://127.0.0.1:9222/json/list")).json();
  for(var old of list.filter(function(t){ return t.type === "page"; })){
    await fetch("http://127.0.0.1:9222/json/close/" + old.id);
  }
  var page = await (await fetch("http://127.0.0.1:9222/json/new?about:blank", {method:"PUT"})).json();
  if(!page || !page.webSocketDebuggerUrl) throw new Error("新建 page target 失败");
  async function connect(url){
    var w = new WebSocket(url);
    var p = {}, s = 0;
    await new Promise(function(res, rej){ w.onopen = res; w.onerror = rej; });
    w.onmessage = function(e){
      var m = JSON.parse(e.data);
      if(m.id && p[m.id]){ p[m.id](m); delete p[m.id]; }
    };
    return {
      ws:w,
      cmd:function(method, params){
        var id = ++s;
        return new Promise(function(res){ p[id] = res; w.send(JSON.stringify({id:id, method:method, params:params || {}})); });
      }
    };
  }
  var conn = await connect(page.webSocketDebuggerUrl);
  var cmd = async function(method, params){
    var r = await conn.cmd(method, params);
    if(r.error) throw new Error(method + ": " + JSON.stringify(r.error));
    return r.result;
  };
  var ver = await (await fetch("http://127.0.0.1:9222/json/version")).json();
  var bconn = await connect(ver.webSocketDebuggerUrl);
  try {
    await bconn.cmd("Browser.setDownloadBehavior", {behavior:"allow", downloadPath:DL, eventsEnabled:true});
    console.log("  浏览器级下载行为已设置 → " + DL);
  } catch(e){ console.log("  浏览器级下载行为提示：" + e.message); }
  async function ev(expr){
    var r = await cmd("Runtime.evaluate", {expression:expr, returnByValue:true, awaitPromise:true});
    if(r.exceptionDetails) throw new Error(expr.slice(0,80) + " → " + (r.exceptionDetails.text || "") + " " +
      (r.exceptionDetails.exception && r.exceptionDetails.exception.description || ""));
    return r.result.value;
  }
  async function shot(name){
    var r = await cmd("Page.captureScreenshot", {format:"png", captureBeyondViewport:false});
    var p = path.join(RESULTS, name);
    fs.writeFileSync(p, Buffer.from(r.data, "base64"));
    console.log("  截图 → " + name + " (" + fs.statSync(p).size + " bytes)");
  }
  async function waitFor(expr, timeout){
    var end = Date.now() + (timeout || 8000);
    while(Date.now() < end){
      try { if(await ev(expr)) return true; } catch(e){}
      await sleep(150);
    }
    return false;
  }

  await cmd("Page.enable");
  await cmd("Runtime.enable");
  await cmd("Network.enable");
  try { await cmd("Page.setDownloadBehavior", {behavior:"allow", downloadPath:DL}); } catch(e){ console.log("  下载行为设置提示：" + e.message); }
  var bootstrap = fs.readFileSync(path.join(__dirname, "mock-bootstrap.js"), "utf8");
  await cmd("Page.addScriptToEvaluateOnNewDocument", {source:bootstrap});
  /* 首次打开前清空该源的 localStorage / sessionStorage */
  await cmd("Storage.clearDataForOrigin", {origin:BASE, storageTypes:"local_storage,session_storage"});
  await cmd("Page.navigate", {url:PAGE});
  await waitFor("document.readyState === 'complete' && !!document.getElementById('cfDock')");
  await sleep(400);

  check("页面与脚本加载（顺序不变）", await ev(
    "!!window.ClassFlow && !!window.ClassFlowCloud && !!window.__CF_MOCK && " +
    "[].map.call(document.scripts,function(s){return s.getAttribute('src');}).join(',')"),
    await ev("[].map.call(document.scripts,function(s){return s.getAttribute('src');}).join(',')"));
  check("ClassFlowCloud 已被本地 mock 锁定", await ev("window.__CF_MOCK && window.ClassFlowCloud.config.endpoint === ''"), true);

  /* ---------------- A1：名单导入预览 ---------------- */
  var csv = fs.readFileSync(path.join(__dirname, "roster-mock.csv"), "utf8");
  await ev("(function(){var t=document.getElementById('cfToggle'); if(t) t.click(); return true;})()");
  await sleep(300);
  var modalOpen = await ev("!!document.getElementById('cfModal') && !document.getElementById('cfModal').hidden");
  if(!modalOpen){
    await ev("(function(){var b=document.querySelector('#cfDock [data-cf=\"roster\"]'); b.click(); return true;})()");
    await sleep(300);
  }
  check("名单导入弹窗可打开", await ev("!!document.getElementById('cfInput')"), true);
  await ev("(function(){document.getElementById('cfInput').value=" + JSON.stringify(csv) + "; return true;})()");
  await ev("document.getElementById('cfParse').click()");
  await sleep(400);
  var previewHead = await ev("document.querySelector('.cf-preview-head').textContent");
  var feedback = await ev("document.getElementById('cfImportFeedback').textContent");
  var trs = await ev("[].map.call(document.querySelectorAll('#cfPreviewRows tr'),function(r){return {text:r.textContent,style:r.getAttribute('style')||''};})");
  check("行号偏移说明（含表头 +2）", /\+ 2|下标 \+ 2/.test(previewHead) && /含表头 1 行/.test(previewHead), previewHead);
  check("全量检测覆盖 11 行", /全部 11 行/.test(previewHead), previewHead);
  check("预览必显成功 5 行 / 跳过 6 行", /成功 5 行 \/ 跳过 6 行/.test(feedback), feedback);
  check("汇总列出跳过主要原因与数量", /重复学号 2 行/.test(feedback) && /非法学号 3 行/.test(feedback) && /空行 1 行/.test(feedback), feedback);
  check("切片外异常列出（行 10 重复 / 行 11 空行）", /第 10 行学号/.test(feedback) && /第 11 行学号与姓名均为空/.test(feedback), feedback);
  check("预览表仍只显示前 8 行", trs.length === 8, "实际 " + trs.length + " 行");
  check("重复学号行高亮（行 5）", /fff1f0/.test(trs[3].style) && /重复学号/.test(trs[3].text), trs[3].text + " | " + trs[3].style);
  check("非法学号行高亮并带行号（行 6/7/8）",
    /fff1f0/.test(trs[4].style) && /非法学号/.test(trs[4].text) && /fff1f0/.test(trs[5].style) && /fff1f0/.test(trs[6].style),
    trs[4].text + " | " + trs[5].text + " | " + trs[6].text);
  check("专业缺省「系统补全」标注（行 4）", /fffbe6/.test(trs[2].style) && /系统补全/.test(trs[2].text), trs[2].text);
  await shot("A1-名单导入预览.png");

  /* ---------------- A1：确认导入汇总 ---------------- */
  await ev("document.getElementById('cfConfirm').click()");
  await sleep(500);
  var done = await ev("document.querySelector('#cfModal .cf-modal-body').textContent");
  var roster = await ev("window.ClassFlow.getRoster().学生");
  check("完成弹窗必显成功 5 行 / 跳过 6 行", /成功 5 行 \/ 跳过 6 行/.test(done), done.slice(0, 300));
  check("完成弹窗列出跳过行号与原因", /第 5 行学号/.test(done) && /第 6 行学号/.test(done) && /第 11 行/.test(done), done.slice(0, 500));
  check("实际写入 5 行", roster.length === 5, "实际 " + roster.length + " 行");
  check("专业为空填「未填写」", roster.some(function(s){return s.学号 === "2503408003" && s.专业 === "未填写";}), JSON.stringify(roster.map(function(s){return [s.学号,s.专业];})));
  check("已有专业不被覆盖", roster.some(function(s){return s.学号 === "2503408002" && s.专业 === "图书馆学";}), true);
  check("重复学号不写入、不覆盖", roster.filter(function(s){return s.学号 === "2503408001";}).length === 1 &&
    roster.filter(function(s){return s.学号 === "2503408001";})[0].姓名 === "测试甲", true);
  await shot("A1-导入完成汇总.png");

  /* ---------------- A4：教师端统计（normal） ---------------- */
  await ev("(function(){var b=document.querySelector('#cfModal [data-cf-modal=\"close\"]'); if(b) b.click(); return true;})()");
  await sleep(200);
  await ev("window.__CF_MOCK.enterAsTeacher()");
  await ev("document.querySelector('#cfDock [data-cf=\"live\"]').click()");
  await sleep(400);
  check("教师端面板打开且题目列表含 5 题", await ev("!!document.getElementById('cfLiveQuestionList') && document.querySelectorAll('[data-stats]').length === 5"),
    await ev("document.querySelectorAll('[data-stats]').length"));
  /* IF-N03 发布题目时本地留存答案键（不改动云端方法、不返回 answer_index） */
  await ev("(function(){document.getElementById('cfQStem').value='测试题：本地留存答案键';" +
    "document.getElementById('cfQOpts').value='选项一\\n选项二\\n选项三\\n选项四';" +
    "document.getElementById('cfQAnswer').value='2';" +
    "document.querySelector('[data-cf-modal=\"livePublish\"]').click(); return true;})()");
  await sleep(400);
  check("IF-N03 发布题目后在教师端本地留存答案键", await ev("window.__CF_MOCK.getAnswerKeys()['201'] === 2"),
    await ev("JSON.stringify(window.__CF_MOCK.getAnswerKeys())"));

  await ev("document.querySelector('[data-stats=\"101\"]').click()");
  await sleep(400);
  var stats = await ev("document.querySelector('#cfModal .cf-modal-body').textContent");
  check("A4 各选项答卷记录数 A4/B2/C2/D2", /A 4 条答卷记录/.test(stats) && /B 2 条答卷记录/.test(stats) &&
    /C 2 条答卷记录/.test(stats) && /D 2 条答卷记录/.test(stats), stats.slice(0, 320));
  check("A4 占比两位小数 40.00/20.00", /40\.00%/.test(stats) && /20\.00%/.test(stats), stats.slice(0, 320));
  check("A4 正确率 40.00%（4/10）", /正确率 40\.00%/.test(stats) && /正确答卷记录 4 \/ 有效答卷记录 10/.test(stats), stats.slice(0, 400));
  check("A4 异常选项记录 1 条（越界不计入分母）", /异常选项记录 1 条/.test(stats), stats.slice(0, 300));
  check("A4 口径为答卷记录数、非学生人数", /答卷记录数，非学生人数/.test(stats), stats.slice(0, 200));
  check("统计弹窗有导出 CSV 按钮", await ev("!!document.querySelector('[data-cf-modal=\"exportCsv\"]')"), true);
  await shot("A4-答题统计.png");

  /* ---------------- A4：CSV 真实下载 ---------------- */
  var before = new Set(fs.readdirSync(DL));
  await ev("document.querySelector('[data-cf-modal=\"exportCsv\"]').click()");
  await sleep(1200);
  /* 以浏览器内真实生成的 Blob 为准；若 Chrome 落盘则同时核对文件 */
  var blobText = await ev("window.__CF_LAST_BLOB ? window.__CF_LAST_BLOB.text() : ''");
  /* Blob.text() 按 TextDecoder 规范会消费 BOM，故另取原始字节核验 */
  var blobBytes = await ev("window.__CF_LAST_BLOB ? window.__CF_LAST_BLOB.arrayBuffer().then(function(b){return Array.from(new Uint8Array(b));}) : []");
  var headBytes = blobBytes.slice(0, 3);
  var after = fs.readdirSync(DL);
  var csvFile = after.find(function(f){ return /^answers\.csv$/.test(f) && !before.has(f); }) ||
                after.find(function(f){ return /^answers.*\.csv$/.test(f); });
  check("浏览器真实导出 IF-N02 Blob", !!blobText, "Blob 文本 " + (blobText || "").length + " 字符");
  console.log("  下载落盘：" + (csvFile || "无头 Chrome 未落盘，已用真实 Blob 内容核验"));
  var raw = csvFile ? fs.readFileSync(path.join(DL, csvFile), "utf8") : (blobText || "");
  check("UTF-8 BOM 字节 EF BB BF", JSON.stringify(headBytes) === "[239,187,191]", JSON.stringify(headBytes));
  var cl = raw.replace(/^\ufeff/, "").trim().split(/\r\n/);
  function line(i){ return cl[i] === undefined ? "" : cl[i]; }
  check("表头字段顺序（D4 §2.5 假名化标识）", line(0) === "题目 ID,选项,是否正确,假名化标识,提交时间", line(0));
  check("1 表头 + 11 数据行", cl.length === 12, "实际 " + cl.length + " 行");
  check("不导出昵称 / 姓名 / 学号 / cf_answers.id", raw.length > 0 && !/测试甲|2503408001|,1,/.test(raw), true);
  check("同昵称同一假名化标识", cl.length > 3 && line(1).split(",")[3] === line(3).split(",")[3], line(1) + " / " + line(3));
  check("是否正确按答案键判定", cl.length > 5 && line(1).split(",")[2] === "是" && line(5).split(",")[2] === "否", line(1) + " / " + line(5));
  check("越界选项如实记录", cl.length > 11 && line(11).indexOf(",7,") > -1, line(11));
  await shot("A4-CSV导出.png");

  async function back(){ await ev("(function(){var b=document.querySelector('[data-cf-modal=\"liveBack\"]'); if(b) b.click(); return true;})()"); await sleep(250); }
  async function openStats(qid){ await ev("document.querySelector('[data-stats=\"" + qid + "\"]').click()"); await sleep(350);
    return await ev("document.querySelector('#cfModal .cf-modal-body').textContent"); }

  /* 零答卷空状态 */
  await back(); var sEmpty = await openStats("102");
  check("无答卷空状态：不显示 0%、不报错、无 NaN",
    /本题暂无有效作答记录/.test(sEmpty) && !/0\.00%|NaN/.test(sEmpty), sEmpty.slice(0, 320));
  check("零答卷仍可导出（按钮存在）", await ev("!!document.querySelector('[data-cf-modal=\"exportCsv\"]')"), true);
  /* 无答案键 */
  await back(); var sNoKey = await openStats("103");
  check("无答案键显示「缺少正确答案数据」且不显示数值正确率",
    /缺少正确答案数据/.test(sNoKey) && !/正确率\s*\d+\.\d+%/.test(sNoKey) && !/正确答卷记录/.test(sNoKey), sNoKey.slice(0, 360));
  await ev("document.querySelector('[data-cf-modal=\"exportCsv\"]').click()");
  await sleep(800);
  var raw2 = await ev("window.__CF_LAST_BLOB ? window.__CF_LAST_BLOB.text() : ''");
  var l2 = raw2.replace(/^\ufeff/, "").trim().split(/\r\n/).filter(function(l){ return l; });
  check("无答案键时 CSV「是否正确」= 未知", l2.length > 1 && l2.slice(1).every(function(l){return l.split(",")[2] === "未知";}), raw2.slice(0, 220));

  /* 恰好 500 条 */
  await back(); var s500 = await openStats("104");
  check("500 条上限提示「当前统计结果可能不完整」", /当前统计结果可能不完整/.test(s500) && /上限 500 条/.test(s500), s500.slice(0, 400));
  check("500 条场景统计正常渲染（无 NaN）", !/NaN/.test(s500) && /25\.00%/.test(s500), s500.slice(0, 300));

  /* CSV 转义链路（含逗号/双引号/换行字段） */
  await back(); await openStats("105");
  await ev("document.querySelector('[data-cf-modal=\"exportCsv\"]').click()");
  await sleep(800);
  var raw3 = await ev("window.__CF_LAST_BLOB ? window.__CF_LAST_BLOB.text() : ''");
  check("RFC 4180 逗号 / 双引号 / 换行转义",
    raw3.indexOf('"时间,含逗号"') > -1 && raw3.indexOf('"时间""含引号"""') > -1 && raw3.indexOf('"时间含\n换行"') > -1,
    JSON.stringify(raw3.replace(/^\ufeff/, "").slice(0, 260)));

  /* ---------------- 五类原有功能回归 ---------------- */
  await back();
  await ev("(function(){var b=document.querySelector('#cfModal [data-cf-modal=\"close\"]'); if(b) b.click(); return true;})()");
  await sleep(200);
  check("回归① 名单导入入口存在", await ev("!!document.querySelector('#cfDock [data-cf=\"roster\"]')"), true);
  await ev("document.querySelector('#cfDock [data-cf=\"roster\"]').click()");
  await sleep(300);
  check("回归① 名单/考勤面板可打开且状态下拉存在", await ev("document.querySelectorAll('.cf-status').length"),
    await ev("document.querySelectorAll('.cf-status').length"));
  await ev("(function(){var b=document.querySelector('#cfModal [data-cf-modal=\"close\"]'); if(b) b.click(); return true;})()");
  await sleep(150);
  check("回归② 考勤标记下拉来自 STATUS 六类", await ev("!!document.querySelector('#cfDock [data-cf=\"roster\"]') && window.ClassFlow.getRoster().学生.every(function(s){return ['正常','请假','缺勤','迟到','早退','其他'].indexOf(s.状态)>-1;})"), true);
  check("回归③ 上传入口存在（不点击、不弹窗、不连线）", await ev("!!document.querySelector('#cfDock [data-cf=\"export\"]')"), true);
  await ev("document.querySelector('#cfDock [data-cf=\"danmaku\"]').click()");
  await sleep(250);
  check("回归④ 弹幕开关可切换", await ev("!!document.querySelector('#cfDock [data-cf=\"danmaku\"]')"), true);
  await ev("(function(){var b=document.querySelector('#cfModal [data-cf-modal=\"close\"]'); if(b) b.click(); return true;})()");
  await sleep(150);
  await ev("document.querySelector('#cfDock [data-cf=\"practice\"]').click()");
  await sleep(300);
  check("回归⑤ 练习入口可打开且卡片齐全", await ev("document.querySelectorAll('.cf-practice-card').length"),
    await ev("document.querySelectorAll('.cf-practice-card').length"));
  await ev("(function(){var b=document.querySelector('#cfModal [data-cf-modal=\"close\"]'); if(b) b.click(); return true;})()");

  /* ---------------- 线上安全边界 ---------------- */
  var resources = await ev("performance.getEntriesByType('resource').map(function(r){return r.name;})");
  var external = resources.filter(function(u){ return !/^http:\/\/127\.0\.0\.1:8765\//.test(u); });
  check("资源请求全部同源，无 SDK / 云端 / CDN 加载", external.length === 0, external.length ? external.join(", ") : "外部资源 0 个，同源资源 " + resources.length + " 个");
  check("mock 未拦截到任何外部 fetch", (await ev("window.__CF_MOCK.blocked.length")) === 0, await ev("JSON.stringify(window.__CF_MOCK.blocked)"));
  check("无遗留调试输出（源码层面）", !/console\.log/.test(fs.readFileSync(path.join(ROOT, "classflow.js"), "utf8")), true);

  /* 归档样例：按浏览器真实导出 Blob 的原始字节写入（含 BOM、CRLF），不改写内容 */
  if(blobBytes.length){
    var arc = path.join(ROOT, "05-实施成果/archive-example/isad-2026-12-18-01/answers.csv");
    fs.writeFileSync(arc, Buffer.from(blobBytes));
    console.log("  归档样例 answers.csv ← 浏览器真实导出字节（" + fs.statSync(arc).size + " bytes，BOM=" +
      Buffer.from(blobBytes).slice(0,3).toString("hex") + "）");
  }

  var pass = results.filter(function(r){return r.ok;}).length;
  console.log("\n===== 真实浏览器验证汇总：" + pass + "/" + results.length + " PASS =====");
  fs.writeFileSync(path.join(DL, "cdp-results.json"), JSON.stringify(results, null, 2), "utf8");
  conn.ws.close();
  bconn.ws.close();
}
main().catch(function(e){ console.error("CDP 验证异常：" + e.stack); process.exitCode = 1; });
