import { ipcMain } from 'electron';
import path from 'node:path';
import fs from 'node:fs';
import https from 'node:https';

const iconName = path.join(__dirname, 'iconForDragAndDrop.png');
const icon = fs.createWriteStream(iconName);
https.get('https://img.icons8.com/ios/452/drag-and-drop.png', (res) => res.pipe(icon));

fs.writeFileSync(path.join(__dirname, 'drag-and-drop.md'), '# First file to test drag and drop');

export const ondragstart = () => {
  ipcMain.on('ondragstart', (event, filename) => {
    console.log('ipcMain, ondragstart');
    // 作用是什么？
    event.sender.startDrag({
      file: path.join(__dirname, filename),
      icon: iconName,
    });
  });
};
