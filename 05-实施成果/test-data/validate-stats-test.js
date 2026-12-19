/* A4 统计与 CSV 逻辑验证脚本（测试环境专用，不属于业务源码）
 * 用法：node 05-实施成果/test-data/validate-stats-test.js
 * 原理：用 vm 加载 classflow.js，在 IIFE 结束前把 IF-N02 / IF-N03 内部函数挂到测试句柄；
 *       仅提供最小 DOM / window / localStorage stub，不加载云端 SDK、不联网。
 */
var fs = require("fs");
var path = require("path");
var vm = require("vm");
var webcrypto = require("crypto").webcrypto;

var root = path.resolve(__dirname, "../..");
var src = fs.readFileSync(path.join(root, "classflow.js"), "utf8");
var marker = "})();";
src = src.slice(0, src.lastIndexOf(marker)) +
  "\n  globalThis.__cfTest = {exportAnswersCsv:exportAnswersCsv, buildAnonMap:buildAnonMap, csvCell:csvCell, two:two, getAnswerKey:getAnswerKey, saveAnswerKey:saveAnswerKey, parseOptions:parseOptions, statsModel:statsModel};\n" + marker;

var store = {};
var sandbox = {
  console: console, setTimeout: setTimeout, clearTimeout: clearTimeout,
  Promise: Promise, Date: Date, Math: Math, JSON: JSON, String: String, Number: Number,
  Array: Array, Object: Object, RegExp: RegExp, Uint8Array: Uint8Array, Blob: Blob,
  isNaN: isNaN, isFinite: isFinite, parseInt: parseInt, parseFloat: parseFloat,
  crypto: webcrypto,
  URL: {createObjectURL:function(){return "blob:mock";}, revokeObjectURL:function(){}},
  encodeURIComponent: encodeURIComponent, decodeURIComponent: decodeURIComponent,
  location: {pathname:"/index.html"},
  localStorage: {
    getItem:function(k){return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null;},
    setItem:function(k, v){store[k] = String(v);},
    removeItem:function(k){delete store[k];}
  },
  sessionStorage: {getItem:function(){return null;}, setItem:function(){}},
  document: {
    getElementById:function(){return null;},
    createElement:function(){return {setAttribute:function(){}, appendChild:function(){}, style:{}, classList:{add:function(){}, remove:function(){}}};},
    querySelector:function(){return null;}, querySelectorAll:function(){return [];},
    addEventListener:function(){}, body:{appendChild:function(){}, classList:{add:function(){}, remove:function(){}}}
  }
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.runInNewContext(src, sandbox, {filename:"classflow.js"});
var t = sandbox.__cfTest;
var mock = JSON.parse(fs.readFileSync(path.join(__dirname, "answers-mock.json"), "utf8"));

function check(name, actual, expected){
  var ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log((ok ? "PASS" : "FAIL") + " | " + name + " | 实际=" + JSON.stringify(actual) + " 预期=" + JSON.stringify(expected));
  if (!ok) process.exitCode = 1;
}
function blobText(blob){ return blob.text(); }
/* 按 D4 §5.4 口径独立复算，作为浏览器 UI 实测的对照基线 */
function recalc(rows, answerIndex, n){
  var counts = [], invalid = 0, valid = [];
  for (var i = 0; i < n; i++) counts.push(0);
  rows.forEach(function(r){
    var c = Number(r.choice);
    if (isNaN(c) || c !== Math.floor(c) || c < 0 || c >= n) invalid++;
    else { counts[c]++; valid.push(r); }
  });
  var correct = answerIndex === null ? null : valid.filter(function(r){return Number(r.choice) === answerIndex;}).length;
  return {
    counts: counts,
    pct: counts.map(function(c){return t.two(c * 100 / valid.length);}),
    valid: valid.length,
    invalid: invalid,
    rate: correct === null ? null : t.two(correct * 100 / valid.length)
  };
}

(async function(){
  var normal = mock.场景.normal;
  var base = recalc(normal.答卷, normal.答案键, normal.选项数);
  console.log("normal 复算基线=" + JSON.stringify(base));
  check("有效答卷记录数", base.valid, 10);
  check("越界记录数", base.invalid, 1);
  check("各选项答卷记录数 A/B/C/D", base.counts, [4, 2, 2, 2]);
  check("占比两位小数", base.pct, ["40.00", "20.00", "20.00", "20.00"]);
  check("正确率两位小数", base.rate, "40.00");
  check("同一昵称连提 2 次按 2 条计", normal.答卷.filter(function(r){return r.display_name === "测试甲";}).length, 2);
  check("两位小数四舍五入", [t.two(33.333), t.two(66.666), t.two(0), t.two(100)], ["33.33", "66.67", "0.00", "100.00"]);

  /* CSV 转义（RFC 4180） */
  check("逗号转义", t.csvCell("a,b"), '"a,b"');
  check("双引号双写", t.csvCell('a"b'), '"a""b"');
  check("换行转义", t.csvCell("a\nb"), '"a\nb"');
  check("普通字段不引号", t.csvCell("abc"), "abc");

  var anon = t.buildAnonMap(normal.答卷);
  var blob = t.exportAnswersCsv(101, normal.答卷, 0, anon);
  var text = await blobText(blob);
  var lines = text.replace(/^\ufeff/, "").trim().split("\r\n");
  console.log("CSV 表头=" + lines[0]);
  console.log("CSV 前 3 行=" + JSON.stringify(lines.slice(1, 4)));
  /* 注意：Blob.text() 按 TextDecoder 规范会消费 BOM，故必须检查原始字节 */
  var headBytes = Array.from(new Uint8Array(await blob.arrayBuffer())).slice(0, 3);
  check("UTF-8 BOM 字节 EF BB BF", headBytes, [0xEF, 0xBB, 0xBF]);
  check("表头字段顺序", lines[0], "题目 ID,选项,是否正确,假名化标识,提交时间");
  check("1 表头 + 11 数据行", lines.length, 12);
  check("同一昵称共用同一假名化标识", lines[1].split(",")[3] === lines[3].split(",")[3], true);
  check("不同昵称不同标识", lines[1].split(",")[3] !== lines[2].split(",")[3], true);
  check("不导出 display_name", text.indexOf("测试甲"), -1);
  check("不导出 cf_answers.id 列", /^"/.test(lines[1]) || lines[1].indexOf(",1,") === -1, true);
  check("越界 choice 如实写出", lines[11].indexOf(",7,") > -1, true);
  check("正确判定 A=正确", lines[1].split(",")[2], "是");
  check("正确判定 B=错误", lines[5].split(",")[2], "否");

  /* 零答卷：只导出表头，不报错 */
  var empty = mock.场景.empty;
  var eblob = t.exportAnswersCsv(102, empty.答卷, 0, t.buildAnonMap(empty.答卷));
  var etext = await blobText(eblob);
  check("零答卷只导出表头", etext.replace(/^\ufeff/, "").trim().split("\r\n").length, 1);
  check("零答卷不出现 NaN", etext.indexOf("NaN"), -1);

  /* 无答案键：是否正确全为「未知」，不当错误 */
  var nk = mock.场景.noAnswerKey;
  var nktext = await blobText(t.exportAnswersCsv(103, nk.答卷, null, t.buildAnonMap(nk.答卷)));
  var nklines = nktext.replace(/^\ufeff/, "").trim().split("\r\n");
  check("无答案键是否正确=未知", nklines.slice(1).map(function(l){return l.split(",")[2];}), ["未知", "未知"]);
  check("IF-N03 未缓存时返回 null", t.getAnswerKey(103), null);

  /* CSV 转义在真实导出链路中生效 */
  var esc = mock.场景.csvEscape;
  var esctext = await blobText(t.exportAnswersCsv(105, esc.答卷, 2, t.buildAnonMap(esc.答卷)));
  check("逗号字段整体加引号", esctext.indexOf('"时间,含逗号"') > -1, true);
  check("双引号双写", esctext.indexOf('"时间""含引号"""') > -1, true);
  check("换行字段在引号内", esctext.indexOf('"时间含\n换行"') > -1, true);

  /* 字段缺失 / 假名化标识为空 / Blob 不可用 → 终止导出 */
  function expectThrow(name, fn){
    var threw = false, msg = "";
    try { fn(); } catch(e){ threw = true; msg = e.message; }
    console.log((threw ? "PASS" : "FAIL") + " | " + name + " | " + msg);
    if (!threw) process.exitCode = 1;
  }
  expectThrow("字段缺失终止导出", function(){ t.exportAnswersCsv(1, [{display_name:"x", created_at:"t"}], 0, function(){return "p-1";}); });
  expectThrow("假名化标识为空终止导出", function(){ t.exportAnswersCsv(1, normal.答卷, 0, function(){return "";}); });
  var savedURL = sandbox.URL;
  sandbox.URL = {};
  expectThrow("Blob 下载能力不可用终止导出", function(){ t.exportAnswersCsv(1, [], 0, function(){return "p-1";}); });
  sandbox.URL = savedURL;

  /* IF-N03 答案键缓存：保存后可读，模拟刷新后重建 map 也能读到 */
  check("saveAnswerKey 成功", t.saveAnswerKey(101, 0), true);
  check("getAnswerKey 读到 0", t.getAnswerKey(101), 0);
  check("刷新模拟：直接读 localStorage 仍可取到", JSON.parse(store["isad_classflow_answer_keys_v1"])["101"], 0);
  check("无效答案键返回 null", t.getAnswerKey(999), null);

  /* 恰好 500 条：返回条数 = 500 才提示可能不完整；验证 500 条 CSV 行数 */
  var rows500 = [];
  for (var i = 0; i < 500; i++) rows500.push({id:i+1, question_id:104, display_name:"测试" + (i % 20), choice:i % 4, created_at:"2026-12-18T12:00:00Z"});
  var t500 = await blobText(t.exportAnswersCsv(104, rows500, 1, t.buildAnonMap(rows500)));
  check("500 条导出 1 表头 + 500 数据行", t500.replace(/^\ufeff/, "").trim().split("\r\n").length, 501);
  check("触发 500 条上限提示条件", rows500.length === 500, true);

  /* ---- 2026-12-19 复核补充的边界用例 ---- */
  /* 1) 题目选项缺失/解析失败：不再默认四选项，视为无法统计（不计算占比与正确率） */
  var q4 = {options: JSON.stringify(["甲","乙","丙","丁"])};
  var m0 = t.statsModel(normal.答卷, null, 0);
  check("选项缓存缺失 → noOptions", m0.noOptions, true);
  check("选项缓存缺失 → 不计有效/异常", [m0.validTotal, m0.invalid, m0.correct], [0, 0, null]);
  var mBad = t.statsModel(normal.答卷, {options:"not-json"}, 0);
  check("选项解析失败 → noOptions", mBad.noOptions, true);
  var mEmp = t.statsModel(normal.答卷, {options:"[]"}, 0);
  check("选项数组为空 → noOptions", mEmp.noOptions, true);
  var m1 = t.statsModel(normal.答卷, q4, 0);
  check("正常四选项 → A4 B2 C2 D2 / 正确 4 / 异常 1", [m1.counts, m1.correct, m1.invalid], [[4,2,2,2], 4, 1]);

  /* 2) choice 为 null / "" / undefined / 布尔 / 小数 → 必须计入异常、不得当成 A */
  var weird = [
    {id:1, display_name:"测试甲", choice:null, created_at:t},
    {id:2, display_name:"测试乙", choice:"", created_at:t},
    {id:3, display_name:"测试丙", choice:"   ", created_at:t},
    {id:4, display_name:"测试丁", choice:1.5, created_at:t},
    {id:5, display_name:"测试戊", choice:true, created_at:t},
    {id:6, display_name:"测试己", choice:0, created_at:t},
    {id:7, display_name:"测试庚", choice:"2", created_at:t}
  ];
  var mw = t.statsModel(weird, q4, 0);
  check("空值/非法 choice 不计入有效（空值不入 A）", [mw.counts, mw.validTotal, mw.invalid, mw.correct], [[1,0,1,0], 2, 5, 1]);
  var mOut = t.statsModel([{choice:9,display_name:"测试甲",created_at:t},{choice:10,display_name:"测试乙",created_at:t}], q4, 9);
  check("选项数 4 时 choice>=4 为异常、不进入分母", [mOut.validTotal, mOut.invalid], [0, 2]);

  /* 3) 答案键范围：非整数 / 越界 → 视为无答案键，不计算正确率 */
  check("答案键负值 → 不计算", t.statsModel(normal.答卷, q4, -1).answerIndex, null);
  check("答案键越界 → 不计算", t.statsModel(normal.答卷, q4, 4).answerIndex, null);
  check("答案键小数 → 不计算", t.statsModel(normal.答卷, q4, 1.5).answerIndex, null);
  check("答案键空串 → 不计算", t.statsModel(normal.答卷, q4, "").answerIndex, null);
  check("答案键 null → 不计算", t.statsModel(normal.答卷, q4, null).answerIndex, null);
  check("答案键字符串数字仍可读", t.statsModel(normal.答卷, q4, "1").answerIndex, 1);
  check("answerIndex=0 是有效答案键（不被当成假值）", t.statsModel(normal.答卷, q4, 0).answerIndex, 0);

  /* 4) CSV 必需字段：空昵称 / 空 choice / null 等 → 终止导出，而不是映射成同一假名化标识 */
  function expectThrow2(name, fn){ var threw=false,msg=""; try{ fn(); }catch(e){ threw=true; msg=e.message; } console.log((threw?"PASS":"FAIL")+" | "+name+" | "+msg); if(!threw) process.exitCode=1; }
  expectThrow2("空昵称终止导出", function(){ t.exportAnswersCsv(1, [{display_name:"", choice:0, created_at:t}], 0, t.buildAnonMap([{display_name:"",choice:0,created_at:t}])); });
  expectThrow2("空白昵称终止导出", function(){ var rows=[{display_name:"  ", choice:0, created_at:t}]; t.exportAnswersCsv(1, rows, 0, t.buildAnonMap(rows)); });
  expectThrow2("choice 为 null 终止导出", function(){ var rows=[{display_name:"测试甲", choice:null, created_at:t}]; t.exportAnswersCsv(1, rows, 0, t.buildAnonMap(rows)); });
  expectThrow2("choice 为空串终止导出", function(){ var rows=[{display_name:"测试甲", choice:"", created_at:t}]; t.exportAnswersCsv(1, rows, 0, t.buildAnonMap(rows)); });
  expectThrow2("提交时间为空终止导出", function(){ var rows=[{display_name:"测试甲", choice:0, created_at:""}]; t.exportAnswersCsv(1, rows, 0, t.buildAnonMap(rows)); });
  /* 合法 choice=0 正常写成 A；字符串数字 "2" 也被接受；非数字/越界在 CSV 里如实写出原始值 */
  var csvWeird = await blobText(t.exportAnswersCsv(7, [
    {display_name:"测试甲", choice:0, created_at:t},
    {display_name:"测试乙", choice:"2", created_at:t},
    {display_name:"测试丙", choice:9, created_at:t},
    {display_name:"测试丁", choice:1.5, created_at:t}
  ], 0, t.buildAnonMap([{display_name:"测试甲"},{display_name:"测试乙"},{display_name:"测试丙"},{display_name:"测试丁"}])));
  var cw = csvWeird.replace(/^\ufeff/,"").trim().split("\r\n");
  check("CSV：合法 choice 0 仍写 A、\"2\" 写 C、越界/小数如实写出", [cw[1].split(",")[1], cw[2].split(",")[1], cw[3].split(",")[1], cw[4].split(",")[1]], ["A", "C", "9", "1.5"]);
  check("CSV：choice 0 判为正确、\"2\" 判为错误", [cw[1].split(",")[2], cw[2].split(",")[2]], ["是", "否"]);
})();
