export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export const pad2 = (value: number): string => String(value).padStart(2, '0');
