import GithubSlugger from 'github-slugger';

export type TocItem = { id: string; text: string; level: 2 | 3 };

// Mirrors rehype-slug (which also uses github-slugger), so ids match the rendered headings.
export function getToc(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let inFence = false;

  for (const line of markdown.split('\n')) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const text = match[2].replace(/[*_`]/g, '').replace(/\[(.+?)\]\(.+?\)/g, '$1');
    const id = slugger.slug(text);
    const level = match[1].length;
    if (level === 2 || level === 3) items.push({ id, text, level });
  }
  return items;
}
