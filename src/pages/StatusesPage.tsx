import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ExternalLink, Search } from 'lucide-react';
import { TELEGRAM_PAYMENT_URL } from '../data/seed';
import type { ProductStatus } from '../types/domain';
import { useStore } from '../context/StoreContext';
import { Breadcrumb, StatusBadge } from '../components/ui/NavigationUI';
import { RevealSection } from '../components/ui/RevealSection';
import { EmptyState } from '../components/ui/States';
import { SeoHead } from '../components/ui/SeoHead';

export function StatusesPage() {
  const { data } = useStore();
  const [filter, setFilter] = useState<'all' | ProductStatus>('all');
  const [query, setQuery] = useState('');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.games
      .map((game) => {
        const items = data.products.filter((p) => {
          if (p.gameSlug !== game.slug) return false;
          const matchFilter = filter === 'all' || p.status === filter;
          const matchQ =
            !q ||
            game.name.toLowerCase().includes(q) ||
            p.title.toLowerCase().includes(q);
          return matchFilter && matchQ;
        });
        return { game, items };
      })
      .filter((entry) => entry.items.length > 0);
  }, [data.games, data.products, filter, query]);

  const toggleGroup = (slug: string) => {
    setCollapsed((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  return (
    <main className="mc-page">
      <SeoHead
        title="Статусы программ — MAGICCHEAT"
        description="Актуальный мониторинг статусов продуктов MAGICCHEAT: Undetected, On Update и Risk по каждой игре."
        canonicalPath="/statuses"
      />
      <div className="mc-container">
        <Breadcrumb items={[{ label: 'Главная', to: '/' }, { label: 'Статусы программ' }]} />

        <div className="mc-section-head">
          <div>
            <div className="mc-eyebrow">Мониторинг защиты</div>
            <h1 className="mc-display" style={{ fontSize: 'clamp(28px, 3.5vw, 40px)' }}>
              Статусы программ
            </h1>
          </div>
          <a
            href={TELEGRAM_PAYMENT_URL}
            target="_blank"
            rel="noreferrer"
            className="mc-btn mc-btn--secondary mc-btn--sm"
          >
            Уточнить статус у @millex <ExternalLink size={14} />
          </a>
        </div>

        <div
          className="mc-panel"
          style={{
            marginBottom: 24,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div style={{ position: 'relative', flex: '1 1 240px', minWidth: 0 }}>
            <Search
              size={17}
              color="var(--mc-text-muted)"
              style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              className="mc-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по игре или названию сборки..."
              style={{ paddingLeft: 42 }}
            />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {(
              [
                ['all', 'All'],
                ['undetected', 'Undetected'],
                ['on_update', 'On Update'],
                ['risk', 'Risk'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setFilter(val)}
                className={`mc-btn mc-btn--sm ${filter === val ? 'mc-btn--primary' : 'mc-btn--ghost'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {grouped.length === 0 ? (
          <EmptyState
            title="Сборок с выбранным статусом нет"
            actionLabel="Показать все"
            onAction={() => {
              setFilter('all');
              setQuery('');
            }}
          />
        ) : (
          <RevealSection>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {grouped.map(({ game, items }) => {
                const isOpen = !collapsed[game.slug];
                return (
                  <section key={game.id} className="mc-card" style={{ padding: 20 }}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleGroup(game.slug)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        textAlign: 'left',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                        <span className="mc-mono" style={{ fontSize: 18, color: 'var(--mc-accent)' }}>
                          {game.runeSymbol}
                        </span>
                        <span className="mc-display" style={{ fontSize: 19 }}>
                          {game.name}
                        </span>
                        <span className="mc-badge mc-badge--accent">{items.length}</span>
                      </div>
                      <ChevronDown
                        size={18}
                        style={{
                          transform: isOpen ? 'rotate(0deg)' : 'rotate(-90deg)',
                          transition: 'transform 0.24s var(--mc-ease-out)',
                          flexShrink: 0,
                        }}
                      />
                    </button>

                    <div className={`mc-accordion-panel ${isOpen ? 'is-open' : ''}`}>
                      <div className="mc-accordion-inner">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 16 }}>
                          {items.map((product) => (
                            <div
                              key={product.id}
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: 12,
                                padding: '12px 14px',
                                borderRadius: 'var(--mc-radius-md)',
                                background: 'var(--mc-bg-input)',
                                border: '1px solid var(--mc-border-subtle)',
                              }}
                            >
                              <div>
                                <div style={{ fontWeight: 700, fontSize: 15 }}>{product.title}</div>
                                <div style={{ fontSize: 12.5, color: 'var(--mc-text-muted)' }}>
                                  {product.category} • Обновлено {product.updatedAt}
                                </div>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                                <StatusBadge status={product.status} />
                                <Link
                                  to={`/product/${product.slug}`}
                                  className="mc-btn mc-btn--secondary mc-btn--sm"
                                >
                                  Перейти к товару
                                </Link>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>
          </RevealSection>
        )}
      </div>
    </main>
  );
}
