import './EmptyState.css';

export default function EmptyState({
  title = 'No hotels found',
  message = 'Try adjusting your search or filters to see more results.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="empty-state fade-in">
      <div className="empty-state__icon">🧭</div>
      <h3>{title}</h3>
      <p>{message}</p>
      {actionLabel && onAction && (
        <button className="btn btn--secondary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
