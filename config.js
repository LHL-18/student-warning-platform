/**
 * config.js — 应用配置中心
 *
 * 【切换真实 API】
 * 拿到金蝶 AppKey / AppSecret 后：
 *   1. 将 apiMode 改为 'real'
 *   2. 填入下方的 appKey、appSecret、skillId
 *   3. 确认 apiBaseUrl 指向正确的金蝶服务地址
 *   4. 重新启动应用即可
 */

var CONFIG = {
  // ================================================================
  //  ⚙  API 模式：'mock' | 'real'
  //    开发调试用 mock，上线前切换为 real
  // ================================================================
  apiMode: 'real',
  apiMode: 'real',
  apiMode: 'real',

  // ================================================================
  //  📡  Mock 模拟配置
  // ================================================================
  mock: {
    // 模拟网络延迟（毫秒），范围 [min, max]
    delayMin: 1000,
    delayMax: 2500
  },

  // ================================================================
  //  🔑  金蝶真实 API 配置（拿到密钥后填写）
  // ================================================================
  real: {
    // ===== 金蝶苍穹 API 地址（基础域名） =====
    // 替换为实际可访问的地址
    apiBaseUrl: 'http://1fs27kf359409.vicp.fun',

    // Token 获取接口
    tokenUrl: 'http://1fs27kf359409.vicp.fun/ierp/kapi/oauth2/getToken',

    // AI 对话接口
    chatUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',

    // 金蝶应用凭证 — 替换为你的真实值
    appKey: 'StudentWarning@2026',
    apiKey: 'sk-d78c8956cb274336a17aa8b6c2088130',
    appSecret: 'student_warning_V2',

    // 任务流 skillId（三 Agent 流程：预警分析师→学业帮扶智能体→执行监督员）
    skillId: 'process-260618D00D05A7',

    // 知识库 ID（用于匹配学习资料）
    knowledgeBaseId: 'kb-academic-warning-001',

    // Token 过期提前刷新时间（秒）
    tokenRefreshMargin: 300,

    // 内置备用 Token（API 不可达时的兜底方案）
    fallbackToken: '1565321489509515264_wklifoy1Jxavo44M8wmZBpRArNN7gjO4gH8xi8nUXKuvSJL9DEv88gG2kpX2x4IxkYXtY5xP5UeprXNKijR1Yui2TOuoaW9a9K6Q14'
  },

  // ================================================================
  //  🎨  界面配置
  // ================================================================
  ui: {
    // 历史记录最大条数
    maxHistorySize: 50,

    // 结果区动画持续时间（毫秒）
    resultAnimationDuration: 400
  }
};
