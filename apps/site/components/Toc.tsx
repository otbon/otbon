export function Toc({ items }: { items: { id: string; text: string }[] }) {
  if (items.length < 2) return <aside className="toc" aria-hidden="true" />;
  return (
    <aside className="toc">
      <nav aria-label="이 문서의 목차">
        <h2>이 문서에서</h2>
        <ul>
          {items.map((h) => (
            <li key={h.id}>
              <a href={`#${h.id}`}>{h.text}</a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
