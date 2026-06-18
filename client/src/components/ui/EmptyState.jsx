export function EmptyState({ title, description }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      {description && <p className="small">{description}</p>}
    </div>
  );
}
