export function sanitizeText(value, maxLen = 140) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[<>`"'\\]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function sanitizePartNumber(value) {
  return String(value || '')
    .replace(/\D/g, '')
    .slice(0, 8);
}

export function sanitizeSafeImageUrl(url) {
  const clean = String(url || '').trim();
  if (!clean) return '';
  if (clean.startsWith('https://') || clean.startsWith('data:image/')) {
    return clean;
  }
  return '';
}
