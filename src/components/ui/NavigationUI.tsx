import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProductStatus } from '../../types/domain';

export function StatusBadge({ status }: { status: ProductStatus }) {
  const labels: Record<ProductStatus, string> = {
    undetected: 'Undetected',
    on_update: 'On Update',
    risk: 'Risk',
  };
  return (
    <span className={`mc-badge mc-badge--${status}`}>
      <span className="mc-badge-dot" aria-hidden="true" />
      {labels[status]}
    </span>
  );
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Хлебные крошки" style={{ marginBottom: 18 }}>
      <ol
        style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
          listStyle: 'none',
          margin: 0,
          padding: 0,
          fontSize: 13,
          color: 'var(--mc-text-muted)',
        }}
      >
        {items.map((item, idx) => (
          <li key={`${item.label}-${idx}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            {idx > 0 && <ChevronRight size={14} />}
            {item.to ? (
              <Link to={item.to} style={{ color: 'var(--mc-text-secondary)' }}>
                {item.label}
              </Link>
            ) : (
              <span style={{ color: 'var(--mc-text-primary)', fontWeight: 700 }}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (next: number) => void;
}) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 28 }}>
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className="mc-btn mc-btn--ghost mc-btn--sm"
        aria-label="Предыдущая страница"
      >
        <ChevronLeft size={16} />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onChange(p)}
          className={`mc-btn mc-btn--sm ${p === page ? 'mc-btn--primary' : 'mc-btn--ghost'}`}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        className="mc-btn mc-btn--ghost mc-btn--sm"
        aria-label="Следующая страница"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
