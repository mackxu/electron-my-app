import { IpcRendererEvent } from 'electron';

declare global {
  interface Window {
    versions: {
      electron: () => string;
      ping: () => Promise<string>;
      mainError: () => Promise<string>;
    };
    electron: {
      $on: (name: string, callback: (event: IpcRendererEvent, ...args: any[]) => void) => void;
      startDrag: (filename: string) => void;
    };
  }
}
