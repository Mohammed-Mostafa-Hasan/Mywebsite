import { TypedEmitter } from './typedEmitter';

export type ToastTone = 'success' | 'error' | 'info';
export interface ToastMessage {
  tone: ToastTone;
  title: string;
  description?: string;
}

export type AppEvents = {
  'registration:submitted': { courseSlug: string };
  'registration:success': { id: string; courseSlug: string };
  'registration:error': { message: string };
  'toast:show': ToastMessage;
};

/** Browser-side event bus: decouples forms from UI feedback (toasts, analytics, ...). */
export const appEvents = new TypedEmitter<AppEvents>();
