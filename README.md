# Electron App

## 架构梳理

[https://www.processon.com/view/643cc25b32880b0ae9672f10](https://www.processon.com/view/643cc25b32880b0ae9672f10)

## 关键概念与流程：

- 主进程 (Main Process) 与渲染进程 (Renderer Process)：

访问原生 GUI API 通常必须在主进程中进行，因为主进程运行在 Node.js 环境中，拥有完整的操作系统访问权限。

渲染进程（你的网页 UI）默认运行在受限的浏览器环境中（类似普通网页），不能直接调用原生模块或底层 Node.js API。

- 进程间通信 (IPC - Inter-Process Communication)：

当渲染进程需要触发一个原生 GUI 操作（如打开文件对话框）时，它通过 IPC (ipcRenderer.send) 向主进程发送消息。

主进程 (ipcMain.on) 监听该消息，调用相应的原生 GUI API（如 dialog.showOpenDialog）。

原生操作完成后，主进程通过 IPC (event.reply 或 webContents.send) 将结果（如选择的文件路径）发送回请求的渲染进程。

渲染进程收到结果后，更新 Web UI 或进行后续处理。

- 预加载脚本 (Preload Scripts)：  
  用于安全地向渲染进程暴露特定的 Node.js 功能或主进程方法。  
  它运行在渲染进程环境中，但早于网页内容加载，且能访问 Node.js API 和 DOM API。  
  通过 contextBridge 模块，你可以有选择地将 IPC 方法或其他安全的方法暴露给渲染进程的 window 对象，避免渲染进程拥有完全 Node.js 访问权限带来的安全隐患。

## 预加载脚本

将 Electron 的不同类型的进程桥接在一起

增强渲染器

BrowserWindow 的预加载脚本运行在具有 HTML DOM 和 Node.js、Electron API 的有限子集访问权限的环境中

预加载脚本默认 **沙盒化** ，不再拥有完整 Node.js 环境的访问权

预加载脚本在渲染器加载网页之前注入

contextBridge API

## 进程之间通信

预加载脚本包含在浏览器窗口加载网页之前运行的代码。  
其可访问 DOM 接口（渲染进程）和 Node.js 环境（主进程），  
并且经常在其中使用 contextBridge 接口将特权接口暴露给渲染器。

主进程和渲染进程有着清楚的分工并且不可互换

你在主进程中可以访问 Node.js 环境的所有能力

ipcMain 设置一个主进程处理程序(在 HTML 文件加载**_之前_**完成)

ipcRenderer ipcRenderer.invoke 的函数来触发该处理程序(预处理脚本中)

```js
// Renderer process 向主进程发送消息
ipcRenderer.invoke('some-name', someArgument).then((result) => {
  // ...
});

// Main process 注册处理消息的程序
ipcMain.handle('some-name', async (event, someArgument) => {
  const result = await doSomeWork(someArgument);
  return result;
});
```

向主进程发送消息：

1. 使用 `ipcRenderer.invoke` 方法 + `ipcMain.handle`
2. 使用 `ipcRenderer.send` 方法 + `ipcMain.on`

### mainWindow.webContents

`mainWindow.webContents.send(消息名, 消息内容)` 向渲染进程发送消息

```js
ipcRenderer.on(消息名, (事件, 消息内容) => {
  // 处理来自主进程的消息
});
```

## nativeTheme

- shouldUseDarkColors
- themeSource: system, light or dark
- prefers-color-scheme 媒体查询

```css
:root {
  color-scheme: light dark;
}

@media (prefers-color-scheme: light) {
  body {
    background-color: #fff;
    color: #000;
  }
}

@media (prefers-color-scheme: dark) {
  body {
    background-color: #333;
    color: #fff;
  }
}
```
