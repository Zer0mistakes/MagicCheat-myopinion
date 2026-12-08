import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Search, ShoppingBag } from 'lucide-react';
import { formatRub } from '../api/client';
import { useStore } from '../context/StoreContext';
import { ArcaneArtworkBanner } from '../components/brand/ArcaneVisual';
import { Button } from '../components/ui/Button';
import { Breadcrumb } from '../components/ui/NavigationUI';
import { EmptyState } from '../components/ui/States';
import { SeoHead } from '../components/ui/SeoHead';

export function AccountsPage() {
  const { data, addAccountToCart } = useStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [gameFilter, setGameFilter] = useState('Все');

  const games = useMemo(
    () => ['Все', ...Array.from(new Set(data.accounts.map((a) => a.gameName)))],
    [data.accounts]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.accounts.filter((acc) => {
      const matchGame = gameFilter === 'Все' || acc.gameName === gameFilter;
      const matchQ =
        !q ||
        acc.title.toLowerCase().includes(q) ||
        acc.gameName.toLowerCase().includes(q) ||
        acc.region.toLowerCase().includes(q);
      return matchGame && matchQ;
    });
  }, [data.accounts, gameFilter, query]);

  return (
    <main className="mc-page">
      <SeoHead
        title="Игровые аккаунты — MAGICCHEAT"
        description="Проверенные игровые аккаунты CS2 Prime, Escape from Tarkov, Rust и Apex Legends с гарантией."
        canonicalPath="/accounts"
      />
      <div className="mc-container">
        <Breadcrumb items={[{ label: 'Главная', to: '/' }, { label: 'Игровые аккаунты' }]} />

        <div className="mc-section-head">
          <div>
            <div className="mc-eyebrow">Готовые профили</div>
            <h1 className="mc-display" style={{ fontSize: 'clamp(28px, 3.5vw, 40px)' }}>
              Игровые аккаунты
            </h1>
          </div>
          <span className="mc-mono mc-muted" style={{ fontSize: 13 }}>
            В наличии: {filtered.length}
          </span>
        </div>

        <div
          className="mc-panel"
          style={{ marginBottom: 24, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}
        >
          <div style={{ position: 'relative', flex: '1 1 240px' }}>
            <Search
              size={17}
              color="var(--mc-text-muted)"
              style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              className="mc-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск аккаунта..."
              style={{ paddingLeft: 42 }}
            />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {games.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGameFilter(g)}
                className={`mc-btn mc-btn--sm ${gameFilter === g ? 'mc-btn--primary' : 'mc-btn--ghost'}`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="Аккаунты не найдены"
            actionLabel="Сбросить фильтры"
            onAction={() => {
              setQuery('');
              setGameFilter('Все');
            }}
          />
        ) : (
          <div className="mc-grid-2">
            {filtered.map((acc) => (
              <article
                key={acc.id}
                className="mc-card mc-card-interactive"
                style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <ArcaneArtworkBanner
                  coverImage={acc.coverImage}
                  title={acc.gameName}
                  subtitle={`${acc.rankLabel} • ${acc.hoursPlayed} ч.`}
                  theme={acc.sigilTheme}
                  height={148}
                  showTitle
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center' }}>
                  <span className="mc-badge mc-badge--undetected">В наличии: {acc.inStock} шт.</span>
                  <span className="mc-subtle" style={{ fontSize: 12 }}>{acc.region}</span>
                </div>
                <h2 className="mc-display" style={{ fontSize: 19 }}>{acc.title}</h2>
                <p className="mc-muted" style={{ fontSize: 13 }}>{acc.guarantee}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {acc.highlights.map((h) => (
                    <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--mc-text-secondary)' }}>
                      <Check size={14} color="var(--mc-accent-emerald)" /> {h}
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: 14,
                    borderTop: '1px solid var(--mc-border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  <div className="mc-display mc-mono" style={{ fontSize: 22 }}>
                    {formatRub(acc.priceRub)}
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => addAccountToCart(acc)}
                    >
                      <ShoppingBag size={14} /> В корзину
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        addAccountToCart(acc);
                        navigate('/checkout');
                      }}
                    >
                      Купить
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
