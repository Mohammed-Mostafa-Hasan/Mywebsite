'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useAppEvent } from '@/hooks/useAppEvent';
import type { ToastMessage } from '@/lib/events/appEvents';

interface ToastItem extends ToastMessage {
  id: number;
}

export function ToastHost() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counter = useRef(0);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    timers.current.delete(id);
  }, []);

  useAppEvent('toast:show', (message) => {
    const id = ++counter.current;
    setToasts((current) => [...current.slice(-2), { ...message, id }]);
    timers.current.set(id, setTimeout(() => dismiss(id), 6000));
  });

  useEffect(() => {
    const active = timers.current;
    return () => active.forEach(clearTimeout);
  }, []);

  if (toasts.length === 0) return null; // conditional render

  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast--${toast.tone}`}>
          <div>
            <strong>{toast.title}</strong>
            {toast.description && <p className="small">{toast.description}</p>}
          </div>
          <button type="button" className="toast__close" onClick={() => dismiss(toast.id)} aria-label="Dismiss notification">
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
