// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron';

// 为渲染进程赋能
contextBridge.exposeInMainWorld('versions', {
  electron: () => process.versions.electron,
  ping: () => ipcRenderer.invoke('ping'),
  mainError: () => ipcRenderer.invoke('mainError'),
});

contextBridge.exposeInMainWorld('electron', {
  $on: (name: string, callback: (event: IpcRendererEvent, ...args: any[]) => void) => ipcRenderer.on(name, callback),
  startDrag: (fileName: string) => {
    console.log('ipcRenderer.send: ', fileName);
    ipcRenderer.send('ondragstart', fileName);
  },
});
