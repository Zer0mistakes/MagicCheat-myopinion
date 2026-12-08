import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  HelpCircle,
  MessageCircle,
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
import { CountUp } from '../components/ui/CountUp';
import { MaskText } from '../components/ui/MaskText';
import { RevealSection } from '../components/ui/RevealSection';
import { SeoHead } from '../components/ui/SeoHead';
import { StatusBadge } from '../components/ui/NavigationUI';

export function HomePage({ onOpenSupport }: { onOpenSupport: () => void }) {
  const { data, currentRank } = useStore();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [selectedGameFilter, setSelectedGameFilter] = useState<string>('all');

  const popularGames = useMemo(
    () => data.games.filter((g) => g.popular).slice(0, 6),
    [data.games]
  );

  const visibleProducts = useMemo(() => {
    if (selectedGameFilter === 'all') {
      return data.products.filter((p) => p.isFeatured).slice(0, 4);
    }
    return data.products.filter((p) => p.gameSlug === selectedGameFilter).slice(0, 4);
  }, [data.products, selectedGameFilter]);

  const statusCounts = useMemo(() => {
    return {
      undetected: data.products.filter((p) => p.status === 'undetected').length,
      on_update: data.products.filter((p) => p.status === 'on_update').length,
      risk: data.products.filter((p) => p.status === 'risk').length,
    };
  }, [data.products]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx * 14, y: ny * 10 });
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

      {/* 1. HERO STAGE (Ghost One structure, no search bar here, no square behind character) */}
      <section className="mc-hero-stage" onMouseMove={handleHeroMouseMove}>
        <div className="mc-hero-grid-bg" aria-hidden="true" />
        <div className="mc-hero-rays" aria-hidden="true" />

        <div className="mc-hero-wordmark-wrap" aria-hidden="true">
          <MaskText delay={40}>
            <div className="mc-hero-wordmark-inner">
              <span className="mc-hero-wordmark">MAGIC</span>
              <span className="mc-hero-wordmark mc-hero-wordmark--accent">CHEAT</span>
            </div>
          </MaskText>
        </div>

        <ArcaneHeroSigil offset={mouseOffset} />
        <div className="mc-hero-vignette" />

        <div className="mc-hero-bottom">
          <div>
            <h1
              className="mc-display-gradient"
              style={{ fontSize: 'clamp(28px, 3.2vw, 44px)', marginBottom: 10 }}
            >
              MAGICCHEAT
            </h1>
            <p className="mc-hero-lead">
              {data.homeSettings.heroTitle}. {data.homeSettings.heroSubtitle}
            </p>
          </div>

          <div className="mc-hero-cta-row">
            <Link to="/catalog" className="mc-btn mc-btn--primary mc-btn--lg">
              Перейти в каталог <ArrowRight size={17} />
            </Link>
            <Link to="/statuses" className="mc-btn mc-btn--secondary mc-btn--lg">
              Статусы
            </Link>
          </div>
        </div>
      </section>

      {/* 2. OPEN KPI STRIP (CountUp animations) */}
      <RevealSection>
        <section className="mc-container">
          <div className="mc-kpi-strip">
            <div className="mc-kpi-cell">
              <span className="mc-subtle" style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Позиций в каталоге
              </span>
              <span className="mc-display-gradient mc-mono" style={{ fontSize: 'clamp(34px, 4vw, 52px)' }}>
                <CountUp end={data.products.length} />
              </span>
              <span className="mc-muted" style={{ fontSize: 13 }}>
                Обновляются под патчи игр
              </span>
            </div>

            <div className="mc-kpi-cell">
              <span className="mc-subtle" style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Статус Undetected
              </span>
              <span className="mc-display-gradient mc-mono" style={{ fontSize: 'clamp(34px, 4vw, 52px)' }}>
                <CountUp end={statusCounts.undetected} />
              </span>
              <span className="mc-muted" style={{ fontSize: 13 }}>
                Готовы к запуску сейчас
              </span>
            </div>

            <div className="mc-kpi-cell">
              <span className="mc-subtle" style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Максимальный ранг
              </span>
              <span className="mc-display-gradient mc-mono" style={{ fontSize: 'clamp(34px, 4vw, 52px)' }}>
                <CountUp end={15} suffix="%" />
              </span>
              <span className="mc-muted" style={{ fontSize: 13 }}>
                Постоянная скидка «Архимаг»
              </span>
            </div>

            <div className="mc-kpi-cell">
              <span className="mc-subtle" style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Реферальный бонус
              </span>
              <span className="mc-display-gradient mc-mono" style={{ fontSize: 'clamp(34px, 4vw, 52px)' }}>
                <CountUp end={5} suffix="%" />
              </span>
              <span className="mc-muted" style={{ fontSize: 13 }}>
                На баланс с покупок друзей
              </span>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* 3. POPULAR GAMES */}
      <RevealSection>
        <section className="mc-section">
          <div className="mc-container">
            <div className="mc-section-head">
              <h2 className="mc-display" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)' }}>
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

      {/* 4. FEATURED PRODUCTS WITH GAME TABS */}
      <RevealSection>
        <section className="mc-section">
          <div className="mc-container">
            <div className="mc-section-head">
              <h2 className="mc-display" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)' }}>
                Наша продукция
              </h2>
              <Link to="/accounts" className="mc-btn mc-btn--secondary mc-btn--sm">
                Игровые аккаунты <ArrowRight size={15} />
              </Link>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
              <button
                type="button"
                onClick={() => setSelectedGameFilter('all')}
                className={`mc-btn mc-btn--sm ${selectedGameFilter === 'all' ? 'mc-btn--primary' : 'mc-btn--ghost'}`}
              >
                Топ-сборки
              </button>
              {popularGames.slice(0, 5).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedGameFilter(g.slug)}
                  className={`mc-btn mc-btn--sm ${selectedGameFilter === g.slug ? 'mc-btn--primary' : 'mc-btn--ghost'}`}
                >
                  {g.name}
                </button>
              ))}
            </div>

            <div className="mc-grid-4">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      </RevealSection>

      {/* 5. STATUSES & SUPPORT */}
      <RevealSection>
        <section className="mc-section">
          <div className="mc-container">
            <div className="mc-grid-2">
              <div className="mc-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <h2 className="mc-display" style={{ fontSize: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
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
                <h2 className="mc-display" style={{ fontSize: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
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

      {/* 6. RANKING SYSTEM */}
      <RevealSection>
        <section className="mc-section">
          <div className="mc-container">
            <div className="mc-section-head">
              <h2 className="mc-display" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)' }}>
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

      {/* 7. RECENT PURCHASES & FAQ */}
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
