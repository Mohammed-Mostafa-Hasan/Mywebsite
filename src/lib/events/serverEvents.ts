import type { SubmissionType } from '@/types/submissions';
import { TypedEmitter } from './typedEmitter';

export type ServerEvents = {
  'submission:saved': { id: string; type: SubmissionType };
  'submission:rejected': { reason: string; ip: string };
};

const globalForEvents = globalThis as unknown as { __serverEvents?: TypedEmitter<ServerEvents> };

/** Server-side bus (singleton survives hot reload). Hook emails, CRM, analytics here later. */
export const serverEvents = (globalForEvents.__serverEvents ??= new TypedEmitter<ServerEvents>());
