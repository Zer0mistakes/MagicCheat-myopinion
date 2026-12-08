import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import type { ProductStatus } from '../types/domain';
import { useStore } from '../context/StoreContext';
import { ArcaneArtworkBanner } from '../components/brand/ArcaneVisual';
import { ProductCard } from '../components/cards/ProductCard';
import { Breadcrumb } from '../components/ui/NavigationUI';
import { RevealSection } from '../components/ui/RevealSection';
import { EmptyState } from '../components/ui/States';
import { SeoHead } from '../components/ui/SeoHead';

export function GamePage() {
  const { gameSlug } = useParams<{ gameSlug: string }>();
  const { data } = useStore();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ProductStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState('Все');
  const [tagFilter, setTagFilter] = useState('Все');
  const [seoOpen, setSeoOpen] = useState(false);

  const game = data.games.find((g) => g.slug === gameSlug);

  const allGameProducts = useMemo(
    () => data.products.filter((p) => p.gameSlug === gameSlug),
    [data.products, gameSlug]
  );

  const categories = useMemo(
    () => ['Все', ...Array.from(new Set(allGameProducts.map((p) => p.category)))],
    [allGameProducts]
  );

  const featureTags = useMemo(
    () => ['Все', ...Array.from(new Set(allGameProducts.flatMap((p) => p.tags)))],
    [allGameProducts]
  );

  const gameProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allGameProducts.filter((p) => {
      const matchStatus = statusFilter === 'all' || p.status === statusFilter;
      const matchCat = categoryFilter === 'Все' || p.category === categoryFilter;
      const matchTag = tagFilter === 'Все' || p.tags.includes(tagFilter);
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.features.some((f) => f.toLowerCase().includes(q)) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchStatus && matchCat && matchTag && matchQ;
    });
  }, [allGameProducts, categoryFilter, query, statusFilter, tagFilter]);

  if (!game) {
    return (
      <main className="mc-page">
        <div className="mc-container">
          <EmptyState
            title="Игра не найдена"
            description="Возможно, раздел был переименован или временно скрыт."
          />
          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <Link to="/catalog" className="mc-btn mc-btn--primary">
              В каталог игр
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mc-page">
      <SeoHead
        title={`${game.name} — сборки и артефакты MAGICCHEAT`}
        description={game.seoText}
        canonicalPath={`/games/${game.slug}`}
      />
      <div className="mc-container">
        <Breadcrumb
          items={[
            { label: 'Главная', to: '/' },
            { label: 'Каталог', to: '/catalog' },
            { label: game.name },
          ]}
        />

        {/* Visual Banner without duplicate title */}
        <div style={{ marginBottom: 24 }}>
          <ArcaneArtworkBanner
            coverImage={game.coverImage}
            subtitle={`${game.genre} • Предложений: ${allGameProducts.length}`}
            theme={game.sigilTheme}
            height={196}
            showTitle={false}
          />
        </div>

        <h1 className="mc-display" style={{ fontSize: 'clamp(28px, 3.4vw, 38px)', marginBottom: 8 }}>
          {game.name}
        </h1>
        <p className="mc-muted" style={{ marginBottom: 22, maxWidth: 740 }}>
          {game.shortDesc}
        </p>

        {/* Search + Status + Category + Feature Filters */}
        <div
          className="mc-panel"
          style={{
            marginBottom: 24,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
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
                placeholder={`Поиск по товарам ${game.name}...`}
                style={{ paddingLeft: 42 }}
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {(
                [
                  ['all', 'Все статусы'],
                  ['undetected', 'Undetected'],
                  ['on_update', 'On Update'],
                  ['risk', 'Risk'],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setStatusFilter(val)}
                  className={`mc-btn mc-btn--sm ${statusFilter === val ? 'mc-btn--primary' : 'mc-btn--ghost'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            {categories.length > 1 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
                <span className="mc-subtle" style={{ fontSize: 12, fontWeight: 700, marginRight: 4 }}>
                  Категория:
                </span>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`mc-btn mc-btn--sm ${categoryFilter === cat ? 'mc-btn--secondary' : 'mc-btn--ghost'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            {featureTags.length > 1 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
                <span className="mc-subtle" style={{ fontSize: 12, fontWeight: 700, marginRight: 4 }}>
                  Функции:
                </span>
                {featureTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setTagFilter(tag)}
                    className={`mc-btn mc-btn--sm ${tagFilter === tag ? 'mc-btn--secondary' : 'mc-btn--ghost'}`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {gameProducts.length === 0 ? (
          <EmptyState
            title="Товары не найдены"
            actionLabel="Сбросить фильтры"
            onAction={() => {
              setQuery('');
              setStatusFilter('all');
              setCategoryFilter('Все');
              setTagFilter('Все');
            }}
          />
        ) : (
          <div className="mc-grid-3">
            {gameProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {/* Expandable Category SEO */}
        <RevealSection>
          <section className="mc-panel" style={{ marginTop: 36 }}>
            <button
              type="button"
              aria-expanded={seoOpen}
              onClick={() => setSeoOpen((v) => !v)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontWeight: 700,
                fontSize: 15,
              }}
            >
              <span>Описание категории {game.name}</span>
              <ChevronDown
                size={18}
                style={{
                  transform: seoOpen ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.24s var(--mc-ease-out)',
                }}
              />
            </button>
            <p className="mc-muted" style={{ marginTop: 10, fontSize: 14 }}>
              {game.seoText}
            </p>
            <div className={`mc-accordion-panel ${seoOpen ? 'is-open' : ''}`}>
              <div className="mc-accordion-inner">
                <p className="mc-muted" style={{ marginTop: 8, fontSize: 14 }}>
                  Перед оформлением проверьте системные требования на странице выбранного продукта. После подтверждения оплаты ключ выдаётся автоматически и отображается в личном кабинете.
                </p>
              </div>
            </div>
          </section>
        </RevealSection>
      </div>
    </main>
  );
}
