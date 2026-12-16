/* What the Auto typer demo does to copied text: tidy spaces and commas, fix "teh", sentence case, end with a stop. */
export function cleanText(raw: string): string {
  const t = raw.replace(/\s+/g, ' ').trim().toLowerCase();
  if (!t) return '';
  return t.replace(/,+/g, ',').replace(/\bteh\b/g, 'the')
    .replace(/(^|[.!?]\s)([a-z])/g, (_, a: string, b: string) => a + b.toUpperCase())
    .replace(/,(\S)/g, ', $1')
    .replace(/([^.!?])$/, '$1.');
}
