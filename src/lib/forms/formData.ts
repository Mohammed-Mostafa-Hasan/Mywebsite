/** Convert a browser FormData into a plain string record (files are ignored). */
export function formDataToObject(formData: FormData): Record<string, string> {
  const result: Record<string, string> = {};
  formData.forEach((value, key) => {
    if (typeof value === 'string') result[key] = value;
  });
  return result;
}
