import type { ApiResult, SubmissionType } from '@/types/submissions';

/** Browser helper that posts any submission type to the generic endpoint. */
export async function postSubmission(
  type: SubmissionType,
  payload: object,
  honeypot = '',
  signal?: AbortSignal,
): Promise<ApiResult<{ id: string }>> {
  try {
    const response = await fetch('/api/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, payload, website: honeypot }),
      signal,
    });
    return (await response.json()) as ApiResult<{ id: string }>;
  } catch {
    return { ok: false, error: { code: 'NETWORK', message: 'Network error. Please check your connection and try again.' } };
  }
}
