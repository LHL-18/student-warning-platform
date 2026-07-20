/**
 * config.example.js — 配置模板
 * 
 * 使用方式：
 *   1. 复制此文件为 config.js
 *   2. 填入你的金蝶 AppKey / AppSecret
 *   3. apiMode 切换 'mock' 为 'real' 即可对接真实接口
 */

var CONFIG = {
  apiMode: 'mock',

  mock: {
    delayMin: 1000,
    delayMax: 2500
  },

  real: {
    apiBaseUrl: 'https://your-kingdee-server.com',
    tokenUrl: 'https://your-kingdee-server.com/ierp/kapi/oauth2/getToken',
    chatUrl: 'https://your-kingdee-server.com/kpai/URL/v2/gai/chat',
    appKey: 'YOUR_APP_KEY',
    appSecret: 'YOUR_APP_SECRET',
    skillId: 'process-260618D00D05A7',
    knowledgeBaseId: 'kb-academic-warning-001',
    fallbackToken: 'YOUR_FALLBACK_TOKEN',
    tokenRefreshMargin: 300
  },

  ui: {
    maxHistorySize: 50,
    resultAnimationDuration: 400
  }
};