/**
 * preload.js — 安全桥接层
 * 通过 contextBridge 暴露有限的 Node.js 能力给渲染进程，
 * 避免开启 nodeIntegration 带来的安全风险。
 */

var contextBridge = require('electron').contextBridge;
var ipcRenderer = require('electron').ipcRenderer;
var fs = require('fs');
var path = require('path');
var os = require('os');

contextBridge.exposeInMainWorld('electronAPI', {
  /**
   * OCR 图片识别
   * @param {string} imageDataUrl — base64 图片数据
   * @returns {Promise<{success: boolean, text?: string, error?: string}>}
   */
  ocrImage: function (imageDataUrl) {
    return ipcRenderer.invoke('ocr-image', imageDataUrl);
  },

  /**
   * 监听 OCR 进度
   * @param {function} callback — ({progress: number, status: string}) => void
   */
  onOcrProgress: function (callback) {
    ipcRenderer.on('ocr-progress', function (event, data) {
      callback(data);
    });
  },

  /**
   * 导出结果为文本文件到桌面
   * @param {string} content — 要保存的文本内容
   * @returns {Promise<{success: boolean, filePath: string, error: string}>}
   */
  exportToFile: function (content) {
    return new Promise(function (resolve) {
      try {
        var now = new Date();
        var timestamp = '' + now.getFullYear() +
          pad(now.getMonth() + 1) +
          pad(now.getDate()) + '_' +
          pad(now.getHours()) +
          pad(now.getMinutes()) +
          pad(now.getSeconds());
        var filename = '学业帮扶报告_' + timestamp + '.txt';
        var desktopPath = path.join(os.homedir(), 'Desktop', filename);
        fs.writeFileSync(desktopPath, content, 'utf-8');
        resolve({ success: true, filePath: desktopPath });
      } catch (err) {
        resolve({ success: false, error: err.message });
      }
    });
  },

  /**
   * 获取应用版本号
   */
  getAppVersion: function () {
    return '1.0.0';
  }
});

// 辅助：补零
function pad(n) {
  return n < 10 ? '0' + n : '' + n;
}
