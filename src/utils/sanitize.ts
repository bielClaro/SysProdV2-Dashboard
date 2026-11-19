export function sanitizeText(value: unknown, maxLen = 140): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[<> `"'\\]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function sanitizePartNumber(value: unknown): string {
  return String(value || '')
    .replace(/\D/g, '')
    .slice(0, 8);
}

export function sanitizeSafeImageUrl(url: unknown): string {
  const clean = String(url || '').trim();
  if (!clean) return '';
  if (clean.startsWith('https://') || clean.startsWith('data:image/')) {
    return clean;
  }
  return '';
}

export function normalizarChaveColuna(chave: string): string {
  return String(chave || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
}
