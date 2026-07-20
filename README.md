# 学业预警帮扶平台

对接金蝶AI苍穹学情分析任务流的 Electron 桌面客户端。

## 技术栈

- Electron 28.x
- HTML / CSS / 原生 JavaScript
- electron-builder 打包

## 项目结构

```
student-warning-app/
├── main.js              # Electron 主进程 — 窗口管理、安全策略、单实例锁
├── preload.js           # 安全桥接层 — 文件导出等受限 Node API
├── config.js            # 配置中心 — Mock/Real 切换、API 参数
├── index.html           # 主界面 — 两栏布局：输入区 + 结果区
├── style.css            # 样式表 — 专业工具风格
├── app.js               # 前端逻辑 — 表单处理、API 调用、UI 渲染
├── package.json         # 项目依赖
├── electron-builder.yml # 打包配置
└── README.md            # 本文件
```

## 快速开始

### 1. 安装依赖

```bash
cd student-warning-app
npm install
```

### 2. 运行 (Mock 模式)

```bash
npm start
```

默认使用 Mock 模拟模式，无需金蝶 API 密钥即可完整体验全部交互流程。

### 3. 切换到真实 API 模式

拿到金蝶 AppKey / AppSecret 后：

1. 打开 `config.js`
2. 将 `apiMode` 改为 `'real'`
3. 填入真实的 `appKey`、`appSecret`、`skillId`
4. 确认 `tokenUrl` 和 `chatUrl` 指向正确地址
5. 重新启动应用

### 4. 打包为 .exe 安装包

```bash
npm run build:win
```

构建产物在 `dist/` 目录下：
- `dist/学业预警帮扶平台 Setup x.x.x.exe` — 安装包
- `dist/win-unpacked/` — 解压即用版

## Mock 模式功能说明

Mock 模式根据输入内容的关键词动态生成分析结果：

| 输入关键词 | 风险等级 | 核查结论 |
|---|---|---|
| 挂科、不及格、缺勤、旷课等 | 高风险 | 不合格 -> 二次预警 |
| 一般、中等、偶有波动等 | 中风险 | 不合格 -> 二次预警 |
| 良好、优秀、全勤、进步等 | 低风险 | 合格 -> 归档回访 |

## 安全配置

- `nodeIntegration: false`
- `contextIsolation: true`
- 通过 `preload.js` + `contextBridge` 暴露安全 API
- 单实例锁防止重复启动

## License

MIT
