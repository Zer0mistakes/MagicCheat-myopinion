import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { GameCard } from '../components/cards/GameCard';
import { Breadcrumb } from '../components/ui/NavigationUI';
import { RevealSection } from '../components/ui/RevealSection';
import { EmptyState, Loader } from '../components/ui/States';
import { SeoHead } from '../components/ui/SeoHead';

export function CatalogPage() {
  const { data } = useStore();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [genre, setGenre] = useState('Все');
  const [loading, setLoading] = useState(true);
  const [seoExpanded, setSeoExpanded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 180);
    return () => clearTimeout(t);
  }, []);

  const genres = useMemo(
    () => ['Все', ...Array.from(new Set(data.games.map((g) => g.genre)))],
    [data.games]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.games.filter((g) => {
      const matchGenre = genre === 'Все' || g.genre === genre;
      const relatedProducts = data.products.filter((p) => p.gameSlug === g.slug);
      const matchQuery =
        !q ||
        g.name.toLowerCase().includes(q) ||
        g.slug.toLowerCase().includes(q) ||
        g.genre.toLowerCase().includes(q) ||
        g.tags.some((t) => t.toLowerCase().includes(q)) ||
        relatedProducts.some((p) => p.title.toLowerCase().includes(q));
      return matchGenre && matchQuery;
    });
  }, [data.games, data.products, genre, query]);

  return (
    <main className="mc-page">
      <SeoHead
        title="Каталог игр — MAGICCHEAT"
        description={data.seoSettings.catalogSeoText}
        canonicalPath="/catalog"
      />
      <div className="mc-container">
        <Breadcrumb items={[{ label: 'Главная', to: '/' }, { label: 'Каталог игр' }]} />

        <div className="mc-section-head">
          <div>
            <div className="mc-eyebrow">Все дисциплины</div>
            <h1 className="mc-display" style={{ fontSize: 'clamp(28px, 3.5vw, 40px)' }}>
              Каталог игр MAGICCHEAT
            </h1>
          </div>
          <span className="mc-mono mc-muted" style={{ fontSize: 13 }}>
            Найдено игр: {filtered.length}
          </span>
        </div>

        {/* Search & Filters */}
        <div
          className="mc-panel"
          style={{
            marginBottom: 26,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div style={{ position: 'relative', flex: '1 1 260px' }}>
            <Search
              size={17}
              color="var(--mc-text-muted)"
              style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              className="mc-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по названию игры или тегу..."
              style={{ paddingLeft: 42 }}
            />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {genres.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setGenre(item)}
                className={`mc-btn mc-btn--sm ${genre === item ? 'mc-btn--primary' : 'mc-btn--ghost'}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <Loader />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="Игры по запросу не найдены"
            actionLabel="Сбросить фильтры"
            onAction={() => {
              setQuery('');
              setGenre('Все');
            }}
          />
        ) : (
          <div className="mc-grid-3">
            {filtered.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                productCount={data.products.filter((p) => p.gameSlug === game.slug).length}
              />
            ))}
          </div>
        )}

        {/* Expandable SEO block */}
        <RevealSection>
          <section className="mc-panel" style={{ marginTop: 40 }}>
            <button
              type="button"
              aria-expanded={seoExpanded}
              onClick={() => setSeoExpanded((v) => !v)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontWeight: 700,
                fontSize: 15,
              }}
            >
              <span>О каталоге цифровых продуктов MAGICCHEAT</span>
              <ChevronDown
                size={18}
                style={{
                  transform: seoExpanded ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.24s var(--mc-ease-out)',
                }}
              />
            </button>
            <p className="mc-muted" style={{ marginTop: 12, fontSize: 14 }}>
              {data.seoSettings.catalogSeoText}
            </p>
            <div className={`mc-accordion-panel ${seoExpanded ? 'is-open' : ''}`}>
              <div className="mc-accordion-inner">
                <p className="mc-muted" style={{ marginTop: 10, fontSize: 14 }}>
                  Каждая карточка содержит актуальный статус совместимости (Undetected, On Update или Risk), список функций, минимальные системные требования и инструкции по первому запуску. Покупка защищена историей транзакций, а накопительная скидка ранга применяется автоматически.
                </p>
              </div>
            </div>
          </section>
        </RevealSection>
      </div>
    </main>
  );
}
