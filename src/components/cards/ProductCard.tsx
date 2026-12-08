import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatRub } from '../../api/client';
import type { Product } from '../../types/domain';
import { StatusBadge } from '../ui/NavigationUI';
import { ArcaneArtworkBanner } from '../brand/ArcaneVisual';

export function ProductCard({ product }: { product: Product }) {
  const minPrice = Math.min(...product.plans.map((p) => p.priceRub));

  return (
    <article
      className="mc-card mc-card-interactive"
      style={{
        display: 'flex',
        flexDirection: 'column',
        padding: 14,
        gap: 12,
      }}
    >
      <ArcaneArtworkBanner
        coverImage={product.coverImage}
        subtitle={product.gameName}
        theme={product.sigilTheme}
        height={138}
        showTitle={false}
      />

      {/* Single visual row: Title + Status + Price */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) auto auto',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <h3
          className="mc-display"
          title={product.title}
          style={{
            fontSize: 18,
            minWidth: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {product.title}
        </h3>
        <StatusBadge status={product.status} />
        <span
          className="mc-display mc-mono"
          style={{ fontSize: 15, color: 'var(--mc-accent)', whiteSpace: 'nowrap' }}
        >
          от {formatRub(minPrice)}
        </span>
      </div>

      <p className="mc-muted" style={{ fontSize: 13, flex: 1 }}>
        {product.shortDesc}
      </p>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 10,
          borderTop: '1px solid var(--mc-border-subtle)',
          gap: 10,
        }}
      >
        <span style={{ fontSize: 12, color: 'var(--mc-text-muted)' }}>
          {product.category}
        </span>
        <Link to={`/product/${product.slug}`} className="mc-btn mc-btn--secondary mc-btn--sm">
          Подробнее <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
