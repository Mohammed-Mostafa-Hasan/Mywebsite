import { randomUUID } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { SUBMISSION_TYPES, type ApiResult, type StoredSubmission } from '@/types/submissions';
import { submissionSchemas } from '@/lib/validation/schemas';
import { zodToFieldErrors } from '@/lib/validation/errors';
import { rateLimit } from '@/lib/security/rateLimit';
import { getSubmissionRepository } from '@/lib/gcp/submissionRepository';
import { serverEvents } from '@/lib/events/serverEvents';
import { registerServerListeners } from '@/lib/events/serverListeners';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

registerServerListeners();

const MAX_BODY_BYTES = 10_000;

const envelopeSchema = z.object({
  type: z.enum(SUBMISSION_TYPES),
  payload: z.record(z.unknown()),
  website: z.string().max(200).optional(), // honeypot: real users never fill it
});

function respond<T>(body: ApiResult<T>, status: number, headers?: Record<string, string>) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

function fail(code: string, message: string, status: number, fieldErrors?: Record<string, string>, headers?: Record<string, string>) {
  return respond<never>({ ok: false, error: { code, message, ...(fieldErrors ? { fieldErrors } : {}) } }, status, headers);
}

function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true; // non-browser clients; browsers always send Origin on POST
  try {
    return new URL(origin).host === (request.headers.get('x-forwarded-host') ?? request.headers.get('host'));
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';

  if (!isSameOrigin(request)) return fail('FORBIDDEN', 'Cross-origin requests are not allowed.', 403);
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return fail('UNSUPPORTED_MEDIA_TYPE', 'Send JSON.', 415);
  }

  const limit = rateLimit(`submit:${ip}`);
  if (!limit.ok) {
    serverEvents.emit('submission:rejected', { reason: 'rate_limited', ip });
    return fail('RATE_LIMITED', 'Too many attempts. Please wait a moment.', 429, undefined, {
      'Retry-After': String(limit.retryAfter),
    });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return fail('PAYLOAD_TOO_LARGE', 'Request is too large.', 413);

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return fail('BAD_JSON', 'Invalid JSON.', 400);
  }

  const envelope = envelopeSchema.safeParse(json);
  if (!envelope.success) return fail('BAD_REQUEST', 'Invalid request.', 400);
  const { type, payload, website } = envelope.data;

  if (website) {
    // Bot detected: pretend success so it learns nothing.
    serverEvents.emit('submission:rejected', { reason: 'honeypot', ip });
    return respond({ ok: true, data: { id: randomUUID() } }, 201);
  }

  // Sanitisation + validation happen inside the schema (see lib/validation).
  const parsed = submissionSchemas[type].safeParse(payload);
  if (!parsed.success) {
    return fail('VALIDATION_FAILED', 'Please check the highlighted fields.', 422, zodToFieldErrors(parsed.error));
  }

  const record = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    status: 'received',
    meta: { ip, userAgent: (request.headers.get('user-agent') ?? '').slice(0, 300) },
    type,
    payload: parsed.data,
  } as unknown as StoredSubmission;

  try {
    await getSubmissionRepository().save(record);
  } catch (error) {
    console.error(JSON.stringify({ severity: 'ERROR', message: 'storage failure', error: String(error) }));
    return fail('STORAGE_ERROR', 'We could not save your details. Please try again.', 500);
  }

  serverEvents.emit('submission:saved', { id: record.id, type });
  return respond({ ok: true, data: { id: record.id } }, 201);
}
