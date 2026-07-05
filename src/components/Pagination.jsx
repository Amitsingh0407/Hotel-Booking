import './Pagination.css';

export default function Pagination({ page, pageCount, onPageChange }) {
  if (pageCount <= 1) return null;

  const pages = getPageWindow(page, pageCount);

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        className="pagination__btn"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
      >
        ←
      </button>

      {pages.map((p, i) =>
        p === '…' ? (
          <span key={`ellipsis-${i}`} className="pagination__ellipsis">
            …
          </span>
        ) : (
          <button
            key={p}
            className={`pagination__btn ${p === page ? 'pagination__btn--active' : ''}`}
            onClick={() => onPageChange(p)}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        )
      )}

      <button
        className="pagination__btn"
        onClick={() => onPageChange(page + 1)}
        disabled={page === pageCount}
        aria-label="Next page"
      >
        →
      </button>
    </nav>
  );
}

function getPageWindow(current, total, span = 1) {
  const pages = [];
  const start = Math.max(2, current - span);
  const end = Math.min(total - 1, current + span);

  pages.push(1);
  if (start > 2) pages.push('…');
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push('…');
  if (total > 1) pages.push(total);

  return pages;
}
