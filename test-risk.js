var fs = require("fs");
var vm = require("vm");
var code = fs.readFileSync("D:/金蝶/student-warning-app/app.js", "utf-8");

// Simulate the minimal browser environment + CONFIG that the app.js expects
var CONFIG = {
  apiMode: "mock",
  mock: { delayMin: 100, delayMax: 200 },
  real: { tokenUrl: "", chatUrl: "", appKey: "", appSecret: "", skillId: "", tokenRefreshMargin: 0 },
  ui: { maxHistorySize: 50 }
};

var sandbox = {
  console: console,
  document: { getElementById: function() { return null; } },
  localStorage: { getItem: function() { return null; }, setItem: function() {}, removeItem: function() {} },
  setTimeout: setTimeout,
  window: {},
  navigator: { clipboard: { writeText: function() { return Promise.resolve(); } } },
  CONFIG: CONFIG,
  Math: Math, Date: Date, JSON: JSON, Object: Object,
  Array: Array, String: String, RegExp: RegExp,
  Promise: Promise
};
vm.createContext(sandbox);

// Inject global reference capture
var patched = code.replace(
  "function analyzeRiskLevel(grades, homework, attendance) {",
  "function analyzeRiskLevel(grades, homework, attendance) { globalThis._fn = analyzeRiskLevel;"
);
patched = patched.replace(
  "function isNegated(text, keyword) {",
  "function isNegated(text, keyword) { globalThis._isNegated = isNegated;"
);
patched = patched.replace(
  "function scoreField(text, type) {",
  "function scoreField(text, type) { globalThis._scoreField = scoreField;"
);

try {
  vm.runInContext(patched, sandbox);
} catch(e) {
  console.log("Script error:", e.message);
}

var fn = sandbox._fn;

function test(name, grades, homework, attendance, expectedLevel, minScore) {
  if (!fn) { console.log("FAIL - function not captured"); return; }
  var result = fn(grades, homework, attendance);
  var pass = result.level === expectedLevel;
  var scoreOk = minScore === undefined || result.score >= minScore;
  var status = (pass && scoreOk) ? "PASS" : "FAIL";
  console.log(
    status + " | " + name +
    " | Lv=" + result.level + " Sc=" + result.score +
    " (want Lv=" + expectedLevel + (minScore ? " Sc>=" + minScore : "") + ")"
  );
  if (!pass && result.factors && result.factors.length) {
    console.log("  factors:", result.factors.join(", "));
  }
}

console.log("=== Risk Analysis Tests ===");
test("张三-低风险1", "高数85分，英语78分，编程90分", "全部按时提交，质量良好", "全勤，无迟到旷课", "低", 80);
test("张三-低风险2", "成绩优秀，班级前列", "按时提交", "全勤", "低", 80);
test("李四-中风险", "高数60分，英语72分，偏科严重", "偶尔迟交", "偶尔迟到", "中", 40);
test("王五-高风险", "高数不及格，英语挂科", "不交作业，未提交", "多次旷课", "高");
test("赵六-无旷课", "成绩优秀，进步明显", "按时提交，认真", "全勤，无旷课，无迟到", "低", 80);
test("孙七-单科不及格", "英语不及格，其他良好", "按时提交", "全勤", "中", 40);
