import 'server-only';
import { serverEvents } from './serverEvents';

const globalFlag = globalThis as unknown as { __listenersReady?: boolean };

/** Structured JSON logs are picked up automatically by Google Cloud Logging. */
export function registerServerListeners(): void {
  if (globalFlag.__listenersReady) return;
  globalFlag.__listenersReady = true;
  serverEvents.on('submission:saved', (e) =>
    console.info(JSON.stringify({ severity: 'INFO', message: 'submission saved', ...e })),
  );
  serverEvents.on('submission:rejected', (e) =>
    console.warn(JSON.stringify({ severity: 'WARNING', message: 'submission rejected', ...e })),
  );
}
