import { Notification } from 'electron';

export const showAppError = () => {
  return new Notification({
    title: '出错啦',
    body: '这是一个提示错误',
  }).show();
};
