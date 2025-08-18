import { app, BrowserWindow, globalShortcut, ipcMain, Menu, MenuItem, nativeTheme } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';
import { dockMenu } from './dock-menu';
import { appMenu } from './app-menu';
import { ondragstart } from './dragstart';
import { showAppError } from './show-notification';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

ipcMain.handle('ping', () => '来自主线程的 pong');
ipcMain.handle('mainError', () => {
  console.log(nativeTheme.themeSource, 'shouldUseDarkColors');
  nativeTheme.themeSource = 'dark';
  return Error('this is a err msg');
});

ondragstart();

const createWindow = () => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  appMenu.append(
    new MenuItem({
      label: 'Counter',
      submenu: [
        {
          label: 'increment',
          click: () => mainWindow.webContents.send('update-counter', 1),
        },
        {
          label: 'decrement',
          click: () => mainWindow.webContents.send('update-counter', -1),
        },
      ],
    })
  );
  // 为app添加菜单项 & 键盘快捷键
  Menu.setApplicationMenu(appMenu);

  // and load the index.html of the app.
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`));
  }

  // Open the DevTools.
  mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
// app.on('ready', createWindow);

// 只运行一次，热更新会有问题
app
  .whenReady()
  .then(() => {
    app.dock.setMenu(dockMenu);

    // 全局快捷键
    const shortcut = 'Alt+CommandOrControl+H';
    globalShortcut.register(shortcut, () => {
      console.log('Electron loves global shortcuts!');

      globalShortcut.unregister(shortcut);
    });

    createWindow();
  })
  .then(() => {
    showAppError();
  });

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
