/* A1 名单校验逻辑验证脚本（测试环境专用，不属于业务源码）
 * 用法：node 05-实施成果/test-data/validate-roster-test.js
 * 原理：用 vm 加载 classflow.js，在 IIFE 结束前把内部函数挂到测试句柄；
 *       仅提供最小 DOM / window stub，不加载云端 SDK、不联网、不写 localStorage。
 */
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var root = path.resolve(__dirname, "../..");
var src = fs.readFileSync(path.join(root, "classflow.js"), "utf8");
var marker = "})();";
if (src.lastIndexOf(marker) < 0) throw new Error("未找到 IIFE 结束标记");
src = src.slice(0, src.lastIndexOf(marker)) +
  "\n  globalThis.__cfTest = {parseRosterText:parseRosterText, guessMapping:guessMapping, validateRoster:validateRoster, rowIndexOf:rowIndexOf};\n" + marker;

var listeners = [];
var sandbox = {
  console: console,
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  Promise: Promise,
  Date: Date,
  Math: Math,
  JSON: JSON,
  String: String,
  Number: Number,
  Array: Array,
  Object: Object,
  RegExp: RegExp,
  isNaN: isNaN,
  parseInt: parseInt,
  encodeURIComponent: encodeURIComponent,
  decodeURIComponent: decodeURIComponent,
  location: {pathname: "/index.html"},
  localStorage: {getItem:function(){return null;}, setItem:function(){}, removeItem:function(){}},
  sessionStorage: {getItem:function(){return null;}, setItem:function(){}},
  document: {
    getElementById:function(){return null;},
    createElement:function(){return {setAttribute:function(){}, appendChild:function(){}, style:{}, classList:{add:function(){}, remove:function(){}}};},
    querySelector:function(){return null;},
    querySelectorAll:function(){return [];},
    addEventListener:function(t, f){ listeners.push([t, f]); },
    body:{appendChild:function(){}, classList:{add:function(){}, remove:function(){}}}
  }
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.runInNewContext(src, sandbox, {filename:"classflow.js"});
var t = sandbox.__cfTest;
var cf = sandbox.window.ClassFlow;

var csv = fs.readFileSync(path.join(__dirname, "roster-mock.csv"), "utf8");
var parsed = t.parseRosterText(csv);
var mapping = t.guessMapping(parsed);
var r = t.validateRoster(parsed, mapping, {mode:"replace", existing:[]});

function check(name, actual, expected){
  var ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log((ok ? "PASS" : "FAIL") + " | " + name + " | 实际=" + JSON.stringify(actual) + " 预期=" + JSON.stringify(expected));
  if (!ok) process.exitCode = 1;
}
console.log("解析行数=" + parsed.rows.length + " 表头=" + parsed.hasHeader + " 行号偏移=" + (parsed.hasHeader ? 2 : 1));
console.log("列映射=" + JSON.stringify(mapping));
console.log("summary=" + JSON.stringify(r.summary));
console.log("issues(全量)：");
r.issues.forEach(function(x){ console.log("  行 " + x.rowIndex + " [" + x.type + "] " + x.reason); });

check("总行数", parsed.rows.length, 11);
check("成功行数", r.summary.added, 5);
check("跳过行数", r.summary.skipped, 6);
check("重复学号", r.summary.byType["重复学号"], 2);
check("非法学号", r.summary.byType["非法学号"], 3);
check("空行", r.summary.byType["空行"], 1);
check("专业缺省", r.summary.byType["专业缺省"], 1);
check("issues 未被丢弃(含专业缺省)", r.issues.length, 7);
check("重复学号行号", r.issues.filter(function(x){return x.type === "重复学号";}).map(function(x){return x.rowIndex;}), [5, 10]);
check("非法学号行号", r.issues.filter(function(x){return x.type === "非法学号";}).map(function(x){return x.rowIndex;}), [6, 7, 8]);
check("空行行号", r.issues.filter(function(x){return x.type === "空行";}).map(function(x){return x.rowIndex;}), [11]);
check("专业缺省行号", r.issues.filter(function(x){return x.type === "专业缺省";}).map(function(x){return x.rowIndex;}), [4]);
check("专业缺省填未填写", r.list.filter(function(s){return s.学号 === "2503408003";})[0].专业, "未填写");
check("已有专业不被覆盖", r.list.filter(function(s){return s.学号 === "2503408002";})[0].专业, "图书馆学");
check("重复学号未写入名单", r.list.filter(function(s){return s.学号 === "2503408001";}).length, 1);
check("重复学号未覆盖原记录姓名", r.list.filter(function(s){return s.学号 === "2503408001";})[0].姓名, "测试甲");
check("占位编号豁免格式校验", r.list.filter(function(s){return /^—\d+$/.test(String(s.学号));}).length, 0);

/* 占位编号专项：只有姓名、学号为空时生成 —N，且不得判为非法学号 */
var p2 = t.parseRosterText("学号,姓名\n,测试甲\n,测试乙");
var m2 = t.guessMapping(p2);
var r2 = t.validateRoster(p2, m2, {mode:"replace", existing:[]});
console.log("占位编号专项 list.学号=" + JSON.stringify(r2.list.map(function(s){return s.学号;})) +
  " 非法学号数=" + r2.summary.byType["非法学号"]);
check("占位编号生成 2 条", r2.list.filter(function(s){return /^—\d+$/.test(String(s.学号));}).length, 2);
check("占位编号不误判非法", r2.summary.byType["非法学号"], 0);
check("占位编号不计入跳过", r2.summary.skipped, 0);

/* append 模式：现有名单学号也算重复 */
var r3 = t.validateRoster(parsed, mapping, {mode:"append", existing:[{学号:"2503408002", 姓名:"已存在"}]});
check("append 模式现有名单重复检出", r3.summary.byType["重复学号"], 3);

/* 物理空白行：原始行号不得因跳过空白物理行而前移。
   物理行号：1 表头；2 正常；3 空白物理行；4 正常；5 空白物理行；6 重复学号；7 非法学号 */
var phys = "学号,姓名,专业\n2503408123,测试甲,信息管理\n\n2503408124,测试乙,图书馆学\n   \n2503408123,测试丙,档案学\n12345,测试丁,档案学";
var pp = t.parseRosterText(phys);
var pm = t.guessMapping(pp);
var pr = t.validateRoster(pp, pm, {mode:"replace", existing:[]});
check("纯空白物理行被跳过（不进入数据行）", pp.rows.length, 4);
check("rowLines 记录原始物理行号", pp.rowLines, [2, 4, 6, 7]);
check("物理空行后重复学号仍报第 6 行", pr.issues.filter(function(x){return x.type === "重复学号";}).map(function(x){return x.rowIndex;}), [6]);
check("物理空行后非法学号仍报第 7 行", pr.issues.filter(function(x){return x.type === "非法学号";}).map(function(x){return x.rowIndex;}), [7]);
check("物理空行场景成功 2 / 跳过 2", [pr.summary.added, pr.summary.skipped], [2, 2]);
check("无表头时物理行号也保留", t.parseRosterText("2503408123,测试甲,信息管理\n\n2503408124,测试乙,图书馆学").rowLines, [1, 3]);
console.log("自动化检查句柄可用：" + (typeof cf.parseText === "function"));
