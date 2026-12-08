import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  HelpCircle,
  MessageCircle,
  Search,
} from 'lucide-react';
import {
  DISCORD_URL,
  HOME_FAQS,
  RECENT_PURCHASES,
  TELEGRAM_HANDLE,
  TELEGRAM_PAYMENT_URL,
} from '../data/seed';
import { HAS_REMOTE_API, formatRub } from '../api/client';
import { useStore } from '../context/StoreContext';
import { ArcaneHeroSigil } from '../components/brand/ArcaneVisual';
import { GameCard } from '../components/cards/GameCard';
import { ProductCard } from '../components/cards/ProductCard';
import { RankCard } from '../components/cards/RankCard';
import { Button } from '../components/ui/Button';
import { RevealSection } from '../components/ui/RevealSection';
import { SeoHead } from '../components/ui/SeoHead';
import { StatusBadge } from '../components/ui/NavigationUI';

export function HomePage({ onOpenSupport }: { onOpenSupport: () => void }) {
  const { data, currentRank } = useStore();
  const navigate = useNavigate();
  const [quickSearch, setQuickSearch] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const popularGames = useMemo(
    () => data.games.filter((g) => g.popular).slice(0, 6),
    [data.games]
  );

  const featuredProducts = useMemo(
    () => data.products.filter((p) => p.isFeatured).slice(0, 4),
    [data.products]
  );

  const statusCounts = useMemo(() => {
    return {
      undetected: data.products.filter((p) => p.status === 'undetected').length,
      on_update: data.products.filter((p) => p.status === 'on_update').length,
      risk: data.products.filter((p) => p.status === 'risk').length,
    };
  }, [data.products]);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/catalog?q=${encodeURIComponent(quickSearch.trim())}`);
  };

  return (
    <main style={{ paddingBottom: 64 }}>
      <SeoHead
        title={data.seoSettings.siteTitle}
        description={data.seoSettings.siteDescription}
        canonicalPath="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Store',
          name: 'MAGICCHEAT',
          description: data.seoSettings.siteDescription,
        }}
      />

      {/* Full-bleed Commercial Hero Stage (no enclosing box) */}
      <section className="mc-hero-stage">
        <div className="mc-hero-wordmark-wrap" aria-hidden="true">
          <div className="mc-hero-wordmark-inner">
            <span className="mc-hero-wordmark">MAGIC</span>
            <span className="mc-hero-wordmark mc-hero-wordmark--accent">CHEAT</span>
          </div>
        </div>

        <ArcaneHeroSigil />
        <div className="mc-hero-vignette" />

        <div className="mc-hero-bottom">
          <div className="mc-hero-copy">
            <h1
              className="mc-display-gradient"
              style={{ fontSize: 'clamp(28px, 3.6vw, 48px)' }}
            >
              MAGICCHEAT
            </h1>
            <p style={{ fontSize: 16, fontWeight: 700, color: 'var(--mc-text-primary)' }}>
              {data.homeSettings.heroTitle}
            </p>
            <p className="mc-muted" style={{ fontSize: 14.5 }}>
              {data.homeSettings.heroSubtitle}
            </p>
          </div>

          <div className="mc-hero-controls">
            <form
              onSubmit={handleQuickSearch}
              style={{
                display: 'flex',
                gap: 8,
                width: '100%',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ position: 'relative', flex: '1 1 210px', minWidth: 0 }}>
                <Search
                  size={17}
                  color="var(--mc-text-muted)"
                  style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  className="mc-input"
                  value={quickSearch}
                  onChange={(e) => setQuickSearch(e.target.value)}
                  placeholder="Поиск: CS2, Tarkov, Rust..."
                  aria-label="Поиск по каталогу"
                  style={{ paddingLeft: 42 }}
                />
              </div>
              <Button type="submit" variant="secondary">
                Найти
              </Button>
            </form>

            <div className="mc-hero-cta-row">
              <Link to="/catalog" className="mc-btn mc-btn--primary mc-btn--lg">
                Перейти в каталог <ArrowRight size={17} />
              </Link>
              <Link to="/statuses" className="mc-btn mc-btn--secondary mc-btn--lg">
                Статусы
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Open Editorial KPI Strip (No nested boxes) */}
      <RevealSection>
        <section className="mc-container">
          <div className="mc-kpi-strip">
            {[
              { label: 'Позиций в каталоге', value: `${data.products.length}`, sub: 'Обновляются под патчи' },
              { label: 'Статус Undetected', value: `${statusCounts.undetected}`, sub: 'Готовы к запуску сейчас' },
              { label: 'Максимальный ранг', value: '15%', sub: 'Постоянная скидка «Архимаг»' },
              { label: 'Реферальный бонус', value: '5%', sub: 'На баланс с покупок друзей' },
            ].map((stat) => (
              <div key={stat.label} className="mc-kpi-cell">
                <span className="mc-subtle" style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {stat.label}
                </span>
                <span className="mc-display mc-mono" style={{ fontSize: 34, color: 'var(--mc-text-primary)' }}>
                  {stat.value}
                </span>
                <span className="mc-muted" style={{ fontSize: 13 }}>
                  {stat.sub}
                </span>
              </div>
            ))}
          </div>
        </section>
      </RevealSection>

      {/* Popular Games */}
      <RevealSection>
        <section className="mc-section">
          <div className="mc-container">
            <div className="mc-section-head">
              <h2 className="mc-display" style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>
                Популярные игры
              </h2>
              <Link to="/catalog" className="mc-btn mc-btn--secondary mc-btn--sm">
                Все игры ({data.games.length}) <ArrowRight size={15} />
              </Link>
            </div>

            <div className="mc-grid-3">
              {popularGames.map((game) => (
                <GameCard
                  key={game.id}
                  game={game}
                  productCount={data.products.filter((p) => p.gameSlug === game.slug).length}
                />
              ))}
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Featured Products */}
      <RevealSection>
        <section className="mc-section">
          <div className="mc-container">
            <div className="mc-section-head">
              <h2 className="mc-display" style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>
                Рекомендуемые сборки
              </h2>
              <Link to="/accounts" className="mc-btn mc-btn--secondary mc-btn--sm">
                Игровые аккаунты <ArrowRight size={15} />
              </Link>
            </div>

            <div className="mc-grid-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Statuses & Support + Socials + Promo */}
      <RevealSection>
        <section className="mc-section">
          <div className="mc-container">
            <div className="mc-grid-2">
              <div className="mc-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <h2 className="mc-display" style={{ fontSize: 22, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Activity size={19} color="var(--mc-accent-emerald)" /> Статусы программ
                  </h2>
                  <Link to="/statuses" className="mc-btn mc-btn--ghost mc-btn--sm">
                    Все статусы →
                  </Link>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                  <StatusBadge status="undetected" />
                  <span className="mc-mono" style={{ fontSize: 13 }}>{statusCounts.undetected}</span>
                  <StatusBadge status="on_update" />
                  <span className="mc-mono" style={{ fontSize: 13 }}>{statusCounts.on_update}</span>
                  <StatusBadge status="risk" />
                  <span className="mc-mono" style={{ fontSize: 13 }}>{statusCounts.risk}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {data.products.slice(0, 4).map((p) => (
                    <Link
                      key={p.id}
                      to={`/product/${p.slug}`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        padding: '9px 12px',
                        borderRadius: 'var(--mc-radius-sm)',
                        background: 'var(--mc-bg-input)',
                        border: '1px solid var(--mc-border-subtle)',
                      }}
                    >
                      <span style={{ fontSize: 13.5, fontWeight: 700 }}>
                        {p.title} <span className="mc-subtle">({p.gameName})</span>
                      </span>
                      <StatusBadge status={p.status} />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mc-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <h2 className="mc-display" style={{ fontSize: 22, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <MessageCircle size={19} color="var(--mc-accent)" /> Поддержка и акции
                </h2>
                <p className="mc-muted" style={{ fontSize: 14 }}>
                  Оплата, пополнение баланса и помощь с запуском через ЛС Telegram {TELEGRAM_HANDLE}. {data.homeSettings.promoBannerText}.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <a
                    href={TELEGRAM_PAYMENT_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mc-btn mc-btn--primary"
                  >
                    Telegram {TELEGRAM_HANDLE} <ExternalLink size={15} />
                  </a>
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mc-btn mc-btn--secondary"
                  >
                    Discord <ExternalLink size={15} />
                  </a>
                  <Button variant="ghost" onClick={onOpenSupport}>
                    Написать в поддержку
                  </Button>
                </div>
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: 14,
                    borderTop: '1px solid var(--mc-border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 8,
                    fontSize: 13.5,
                  }}
                >
                  <span style={{ fontWeight: 700 }}>Реферальная программа — 5% с покупок</span>
                  <Link to="/referral" style={{ fontWeight: 700, color: 'var(--mc-accent)' }}>
                    Условия →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Ranking System Preview */}
      <RevealSection>
        <section className="mc-section">
          <div className="mc-container">
            <div className="mc-section-head">
              <h2 className="mc-display" style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>
                Система рангов
              </h2>
              <Link to="/ranks" className="mc-btn mc-btn--secondary mc-btn--sm">
                Все ранги и условия <ArrowRight size={15} />
              </Link>
            </div>
            <div className="mc-grid-5">
              {data.ranks.map((rank) => (
                <RankCard key={rank.id} rank={rank} active={rank.id === currentRank.id} />
              ))}
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Recent Purchases & FAQ */}
      <RevealSection>
        <section className="mc-section">
          <div className="mc-container">
            <div className="mc-grid-2">
              {data.homeSettings.showRecentPurchases && (
                <div className="mc-card" style={{ padding: 24 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
                    <h2 className="mc-display" style={{ fontSize: 22 }}>
                      Последние покупки
                    </h2>
                    {!HAS_REMOTE_API && (
                      <span className="mc-badge mc-badge--on_update" title="Показаны демонстрационные примеры без живого API">
                        Демо-данные
                      </span>
                    )}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {RECENT_PURCHASES.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 10,
                          padding: '10px 14px',
                          borderRadius: 'var(--mc-radius-md)',
                          background: 'var(--mc-bg-input)',
                          border: '1px solid var(--mc-border-subtle)',
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 14 }}>{item.productTitle}</div>
                          <div style={{ fontSize: 12, color: 'var(--mc-text-muted)' }}>
                            {item.userMask} • {item.planLabel} • {item.timeAgo}
                          </div>
                        </div>
                        <span className="mc-mono" style={{ fontWeight: 700, color: 'var(--mc-accent-emerald)', whiteSpace: 'nowrap' }}>
                          {formatRub(item.amountRub)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mc-card" style={{ padding: 24 }}>
                <h2 className="mc-display" style={{ fontSize: 22, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <HelpCircle size={19} color="var(--mc-accent)" /> Частые вопросы
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {HOME_FAQS.map((item, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div
                        key={item.q}
                        style={{
                          borderRadius: 'var(--mc-radius-md)',
                          border: '1px solid var(--mc-border-subtle)',
                          background: 'var(--mc-bg-input)',
                          overflow: 'hidden',
                        }}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          style={{
                            width: '100%',
                            padding: '12px 14px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 12,
                            textAlign: 'left',
                            fontWeight: 700,
                            fontSize: 14,
                          }}
                        >
                          <span>{item.q}</span>
                          <ChevronDown
                            size={16}
                            style={{
                              transform: isOpen ? 'rotate(180deg)' : 'none',
                              transition: 'transform 0.24s var(--mc-ease-out)',
                              flexShrink: 0,
                            }}
                          />
                        </button>
                        <div className={`mc-accordion-panel ${isOpen ? 'is-open' : ''}`}>
                          <div className="mc-accordion-inner">
                            <p className="mc-muted" style={{ padding: '0 14px 14px', fontSize: 13.5 }}>
                              {item.a}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>
    </main>
  );
}
