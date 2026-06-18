export function PageHeader({ breadcrumb, title, description, actions }) {
  return (
    <div className="page-header">
      <div>
        {breadcrumb && <p className="small">{breadcrumb}</p>}
        <h1>{title}</h1>
        {description && <p className="page-description">{description}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  );
}
