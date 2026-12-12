// Isomorphic text sanitiser (browser + server). The server ALWAYS re-sanitises: never trust the client.
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g;
const HTML_TAGS = /<[^>]*>?/g;

export interface SanitizeOptions {
  maxLength?: number;
  multiline?: boolean;
}

export function sanitizeText(input: unknown, { maxLength = 500, multiline = false }: SanitizeOptions = {}): string {
  if (typeof input !== 'string') return '';
  let value = input.normalize('NFKC').replace(CONTROL_CHARS, '');
  let previous: string;
  do {
    previous = value;
    value = value.replace(HTML_TAGS, '');
  } while (value !== previous);
  value = value.replace(/javascript\s*:/gi, '').replace(/data\s*:\s*text\/html/gi, '');
  value = multiline
    ? value.replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').replace(/\n{3,}/g, '\n\n')
    : value.replace(/\s+/g, ' ');
  return value.trim().slice(0, maxLength);
}

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Use when stored text is ever injected into HTML (emails, admin tools). React already escapes by default. */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ESCAPES[char] ?? char);
}
