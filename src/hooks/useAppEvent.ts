'use client';

import { useEffect, useRef } from 'react';
import { appEvents, type AppEvents } from '@/lib/events/appEvents';

export function useAppEvent<K extends keyof AppEvents>(event: K, handler: (payload: AppEvents[K]) => void): void {
  const latest = useRef(handler);
  useEffect(() => {
    latest.current = handler;
  });
  useEffect(() => appEvents.on(event, (payload) => latest.current(payload)), [event]);
}
