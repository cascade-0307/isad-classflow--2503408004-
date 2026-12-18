/* 测试专用 bootstrap（由 CDP 在页面加载前注入，不属于交付的业务源码）
 * 作用：用本地 mock 覆盖 window.ClassFlowCloud 的八个云端方法 / poll / ready，
 *       并阻断一切非同源网络请求，确保本轮验证不触发 SDK 加载与真实云端。
 * 数据：与 answers-mock.json 一致的虚构数据；500 条场景按该文件的生成规则在内存构造。
 * 不读取、不输出、不提交任何 PAT / 密钥 / 教师口令。
 */
(function(){
  "use strict";
  var identity = null;
  var blocked = [];

  /* 只允许本地静态服务器同源 / 相对路径的 fetch，外部请求一律阻断并留痕 */
  var realFetch = window.fetch;
  window.fetch = function(input){
    var url = typeof input === "string" ? input : (input && input.url);
    var allowed = /^(\/|\.\.?\/|https?:\/\/127\.0\.0\.1:8765\/)/.test(String(url || ""));
    if(!allowed){
      blocked.push(String(url));
      return Promise.reject(new Error("测试环境禁止外部请求：" + url));
    }
    return realFetch.apply(window, arguments);
  };

  function mk(id, name, choice, time){
    return {id:id, question_id:0, display_name:name, choice:choice, created_at:time};
  }
  var t = "2026-12-18T10:00:00Z";
  var normal = [
    mk(1,"测试甲",0,t), mk(2,"测试乙",0,t), mk(3,"测试甲",0,t), mk(4,"测试丙",0,t),
    mk(5,"测试丁",1,t), mk(6,"测试戊",1,t), mk(7,"测试己",2,t), mk(8,"测试庚",2,t),
    mk(9,"测试辛",3,t), mk(10,"测试壬",3,t), mk(11,"测试癸",7,t)
  ];
  var escapeRows = [
    mk(31,"含,逗号的昵称",0,"时间,含逗号"),
    mk(32,'含"双引号"的昵称',2,'时间"含引号"'),
    mk(33,"含\n换行的昵称",3,"时间含\n换行")
  ];
  var rows500 = [];
  for(var i = 0; i < 500; i++) rows500.push(mk(1000+i, "测试" + (i % 20), i % 4, t));

  var answers = {
    "101": normal,
    "102": [],
    "103": [mk(21,"测试甲",0,t), mk(22,"测试乙",2,t)],
    "104": rows500,
    "105": escapeRows
  };
  var stems = {
    "101":"测试题：需求分析阶段的核心产出是什么？",
    "102":"测试题：尚无作答的题目",
    "103":"测试题：历史题目（无本地答案键）",
    "104":"测试题：恰好 500 条答卷",
    "105":"测试题：含特殊字符字段"
  };
  var questions = Object.keys(stems).map(function(id){
    return {
      id: parseInt(id, 10), room: "ISAD", stem: stems[id],
      options: JSON.stringify(["需求规格说明书","项目计划","测试报告","用户手册"]),
      published: true, created_at: t
    };
  });

  var KEY = "isad_classflow_answer_keys_v1";
  function setAnswerKeys(map){
    try { localStorage.setItem(KEY, JSON.stringify(map)); } catch(e){}
  }
  setAnswerKeys({"101":0, "102":0, "104":1, "105":2});  /* 103 故意不缓存 → 无答案键场景 */

  var mock = {
    /* teacherCode / publishableKey / endpoint 一律留空：测试不比对口令、不连 SDK */
    config: {endpoint:"", oauthRelayBaseUrl:"", publishableKey:"", sdkLocal:"", sdkCdn:"",
             teacherCode:"", defaultRoom:"ISAD", pollMs:2000},
    ready: function(){ return Promise.resolve(mock); },
    getIdentity: function(){ return identity; },
    setIdentity: function(role, room, nickname){
      identity = {role:role, room:room || "ISAD", nickname:nickname || "测试教师"};
      return identity;
    },
    clearIdentity: function(){ identity = null; },
    checkTeacherCode: function(){ return true; },  /* 测试环境跳过口令比对，不读取凭据 */
    sendDanmaku: function(text){ return Promise.resolve([{id:1, content:text, nickname:(identity||{}).nickname, created_at:t}]); },
    fetchDanmaku: function(){ return Promise.resolve([]); },
    hideDanmaku: function(){ return Promise.resolve([]); },
    publishQuestion: function(q){
      /* 模拟 IF-C04：返回不含 answer_index 的记录，由调用点按 IF-N03 本地留存答案键 */
      return Promise.resolve([{id:201, stem:q.stem, options:JSON.stringify(q.options), published:true, created_at:t}]);
    },
    fetchQuestions: function(){ return Promise.resolve(questions.slice()); },
    withdrawQuestion: function(){ return Promise.resolve([]); },
    submitAnswer: function(){ return Promise.resolve([]); },
    fetchAnswers: function(qid){ return Promise.resolve((answers[String(parseInt(qid,10))] || []).slice()); },
    /* 测试环境不创建定时器，避免轮询空转；返回可调用的停止函数 */
    poll: function(){ return function(){}; }
  };

  /* 捕获真实导出的 Blob，便于读取 IF-N02 产物内容；不改变业务下载流程 */
  var realCreate = window.URL && window.URL.createObjectURL;
  if(realCreate){
    window.URL.createObjectURL = function(blob){
      window.__CF_LAST_BLOB = blob;
      return realCreate.apply(window.URL, arguments);
    };
  }

  /* 锁定 ClassFlowCloud：真实 classflow-cloud.js 仍按原顺序加载，但其注册被 setter 忽略 */
  Object.defineProperty(window, "ClassFlowCloud", {
    configurable: true,
    get: function(){ return mock; },
    set: function(){ /* 忽略真实云模块的注册 */ }
  });

  window.__CF_MOCK = {
    blocked: blocked,
    answers: answers,
    questions: questions,
    setAnswers: function(qid, rows){ answers[String(qid)] = rows; },
    setAnswerKeys: setAnswerKeys,
    getAnswerKeys: function(){ try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch(e){ return {}; } },
    enterAsTeacher: function(){ return mock.setIdentity("teacher", "ISAD", "测试教师"); }
  };
})();
