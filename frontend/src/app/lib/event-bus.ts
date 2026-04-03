import mitt from 'mitt';

export const emitter = mitt();

export enum ResumeEvent {
  DO_LOGIN = 'do-login',
  DO_SAVE = 'do-save',
}
