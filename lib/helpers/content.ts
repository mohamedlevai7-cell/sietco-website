export function getLocalizedField(item: any, field: string, language: 'en' | 'ar') {
  const fieldName = `${field}_${language}`;
  return item?.[fieldName] || item?.[`${field}_en`] || '';
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length).trim() + '...';
}
