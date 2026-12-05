// End-of-article recap, from the `tldr` list in a post's or chapter's frontmatter.
export function InShort({ points }: { points?: string[] }) {
  if (!points?.length) return null;
  return (
    <aside className="in-short" aria-labelledby="in-short">
      <h2 id="in-short" className="label">In short</h2>
      <ul>
        {points.map((point) => <li key={point}>{point}</li>)}
      </ul>
    </aside>
  );
}
