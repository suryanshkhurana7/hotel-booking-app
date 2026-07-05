import './Pagination.css';

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const goTo = (target) => {
    const clamped = Math.min(Math.max(1, target), totalPages);
    onChange(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Build a compact page list: first, last, current +/-1, with ellipses.
  const pages = new Set([1, totalPages, page, page - 1, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);

  const items = [];
  let previous = 0;
  for (const p of sorted) {
    if (p - previous > 1) items.push('ellipsis-' + p);
    items.push(p);
    previous = p;
  }

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        onClick={() => goTo(page - 1)}
        disabled={page === 1}
        className="pagination__nav"
      >
        ← Prev
      </button>

      <ul className="pagination__list">
        {items.map((item) =>
          typeof item === 'number' ? (
            <li key={item}>
              <button
                type="button"
                className={item === page ? 'pagination__page is-active' : 'pagination__page'}
                onClick={() => goTo(item)}
                aria-current={item === page ? 'page' : undefined}
              >
                {item}
              </button>
            </li>
          ) : (
            <li key={item} className="pagination__ellipsis" aria-hidden="true">
              …
            </li>
          )
        )}
      </ul>

      <button
        type="button"
        onClick={() => goTo(page + 1)}
        disabled={page === totalPages}
        className="pagination__nav"
      >
        Next →
      </button>
    </nav>
  );
}
