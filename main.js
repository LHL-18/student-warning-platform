/**
 * main.js — Electron 主进程
 * 负责窗口创建、安全策略、单实例锁、窗口状态管理
 */

var app = require('electron').app;
var BrowserWindow = require('electron').BrowserWindow;
var ipcMain = require('electron').ipcMain;
var path = require('path');
var fs = require('fs');
var os = require('os');
var createWorker = null; try { createWorker = require('tesseract.js').createWorker; } catch(e) {}

var ocrWorker = null;

// 单实例锁 — 防止重复启动
var gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
}

var mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1100,
    height: 750,
    minWidth: 900,
    minHeight: 600,
    title: '学业预警帮扶平台',
    icon: path.join(__dirname, 'assets', 'icon.png'),
    webPreferences: {
      // ===== 安全配置 =====
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false,     // sandbox:true 与 preload 兼容性因平台而异，暂用 false
      preload: path.join(__dirname, 'preload.js'),
      // ===== 性能 =====
      spellcheck: false
    }
  });

  // 移除默认菜单（生产环境）
  // 开发时可注释下面这行以保留 DevTools 入口
  mainWindow.setMenuBarVisibility(false);

  // 加载主页面
  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // 开发环境：打开 DevTools
  // mainWindow.webContents.openDevTools();

  mainWindow.on('closed', function () {
    mainWindow = null;
  });
}

// 第二个实例启动时，聚焦已有窗口
app.on('second-instance', function () {
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  }
});

// ===== OCR 图片识别 IPC =====
ipcMain.handle('ocr-image', async function (event, imageDataUrl) {
  try {
    if (!ocrWorker) {
      ocrWorker = await createWorker('chi_sim', 1, {
        logger: function (m) {
          if (m.status === 'recognizing text') {
            mainWindow && mainWindow.webContents.send('ocr-progress', {
              progress: Math.round(m.progress * 100),
              status: 'recognizing'
            });
          }
        }
      });
    }
    var base64Data = imageDataUrl.replace(/^data:image\/\w+;base64,/, '');
    var tmpPath = path.join(os.tmpdir(), 'ocr_' + Date.now() + '.png');
    fs.writeFileSync(tmpPath, base64Data, 'base64');
    var result = await ocrWorker.recognize(tmpPath);
    fs.unlinkSync(tmpPath);
    return { success: true, text: result.data.text };
  } catch (err) {
    return { success: false, error: err.message };
  }
});

app.on('will-quit', function () {
  if (ocrWorker) {
    ocrWorker.terminate();
    ocrWorker = null;
  }
});

app.whenReady().then(createWindow);

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', function () {
  if (mainWindow === null) {
    createWindow();
  }
});
