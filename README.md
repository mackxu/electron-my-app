# Electron App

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
