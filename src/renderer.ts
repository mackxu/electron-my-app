/**
 * This file will automatically be loaded by vite and run in the "renderer" context.
 * To learn more about the differences between the "main" and the "renderer" context in
 * Electron, visit:
 *
 * https://electronjs.org/docs/tutorial/process-model
 *
 * By default, Node.js integration in this file is disabled. When enabling Node.js integration
 * in a renderer process, please be aware of potential security implications. You can read
 * more about security risks here:
 *
 * https://electronjs.org/docs/tutorial/security
 *
 * To enable Node.js integration in this file, open up `main.ts` and enable the `nodeIntegration`
 * flag:
 *
 * ```
 *  // Create the browser window.
 *  mainWindow = new BrowserWindow({
 *    width: 800,
 *    height: 600,
 *    webPreferences: {
 *      nodeIntegration: true
 *    }
 *  });
 * ```
 */

import './index.css';

console.log('👋 This message is being logged by "renderer.ts", included via Vite');

console.log('electron version:', window.versions.electron());

let num = 0;

window.electron.$on('update-counter', (_event, value) => {
  console.log(value, (num += value));
});

// 拖拽文件
const dragEl = document.querySelector('#drag');
dragEl.addEventListener('dragstart', (event) => {
  // event.preventDefault();
  window.electron.startDrag('drag-and-drop.md');
});

// 在渲染进程中使用 Web Notifications API 显示
document.querySelector('#notification').addEventListener('click', () => {
  new Notification('请求成功', { body: '您的提交已处理' });
});
