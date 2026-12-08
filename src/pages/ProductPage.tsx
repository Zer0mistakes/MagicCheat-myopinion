import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Cpu,
  ExternalLink,
  LifeBuoy,
  Play,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Wallet,
} from 'lucide-react';
import {
  MANUAL_PAYMENT_TEXT,
  TELEGRAM_PAYMENT_URL,
} from '../data/seed';
import {
  formatRub,
  getVimeoEmbedUrl,
  getYoutubeEmbedUrl,
} from '../api/client';
import { assetUrl } from '../utils/assetUrl';
import { useStore } from '../context/StoreContext';
import { ArcaneArtworkBanner } from '../components/brand/ArcaneVisual';
import { ProductCard } from '../components/cards/ProductCard';
import { Button } from '../components/ui/Button';
import { Breadcrumb, StatusBadge } from '../components/ui/NavigationUI';
import { RevealSection } from '../components/ui/RevealSection';
import { EmptyState } from '../components/ui/States';
import { SeoHead } from '../components/ui/SeoHead';

export function ProductPage() {
  const { productSlug } = useParams<{ productSlug: string }>();
  const { data, currentUser, currentRank, addProductToCart } = useStore();
  const navigate = useNavigate();

  const product = data.products.find((p) => p.slug === productSlug);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    product?.plans[1]?.id || product?.plans[0]?.id || ''
  );
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(true);

  const related = useMemo(() => {
    if (!product) return [];
    return data.products
      .filter((p) => p.id !== product.id && (p.gameSlug === product.gameSlug || p.isFeatured))
      .slice(0, 3);
  }, [data.products, product]);

  if (!product) {
    return (
      <main className="mc-page">
        <div className="mc-container">
          <EmptyState title="Товар не найден" description="Проверьте ссылку или откройте каталог." />
          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <Link to="/catalog" className="mc-btn mc-btn--primary">
              В каталог
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const activePlan = product.plans.find((p) => p.id === selectedPlanId) ?? product.plans[0];
  const rankDiscount = currentUser ? currentRank.discountPercent : 0;
  const finalPrice = Math.max(
    0,
    Math.round(activePlan.priceRub * (1 - rankDiscount / 100))
  );
  const insufficientBalance = Boolean(currentUser && currentUser.balanceRub < finalPrice);
  const activeMedia = product.media[activeMediaIdx] ?? product.media[0];
  const ytUrl = activeMedia?.kind === 'youtube' ? getYoutubeEmbedUrl(activeMedia.url) : null;
  const vimeoUrl = activeMedia?.kind === 'vimeo' ? getVimeoEmbedUrl(activeMedia.url) : null;

  return (
    <main className="mc-page">
      <SeoHead
        title={`${product.title} для ${product.gameName} — MAGICCHEAT`}
        description={product.seoText}
        canonicalPath={`/product/${product.slug}`}
      />
      <div className="mc-container">
        <Breadcrumb
          items={[
            { label: 'Главная', to: '/' },
            { label: 'Каталог', to: '/catalog' },
            { label: product.gameName, to: `/games/${product.gameSlug}` },
            { label: product.title },
          ]}
        />

        {/* Top Grid: Gallery + Prominent Purchase Panel */}
        <div className="mc-split-grid">
          {/* Gallery */}
          <div className="mc-card" style={{ padding: 16, minWidth: 0 }}>
            <div
              key={activeMedia?.id || activeMediaIdx}
              className="mc-media-fade"
              style={{ borderRadius: 'var(--mc-radius-md)', overflow: 'hidden' }}
            >
              {activeMedia?.kind === 'youtube' && ytUrl ? (
                isPlayingVideo ? (
                  <iframe
                    title={activeMedia.title}
                    src={ytUrl}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ width: '100%', height: 290, border: 0 }}
                  />
                ) : (
                  <div
                    style={{
                      height: 290,
                      background: 'var(--mc-bg-surface)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Button onClick={() => setIsPlayingVideo(true)}>
                      <Play size={16} /> Воспроизвести видео
                    </Button>
                  </div>
                )
              ) : activeMedia?.kind === 'vimeo' && vimeoUrl ? (
                <iframe
                  title={activeMedia.title}
                  src={vimeoUrl}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  style={{ width: '100%', height: 290, border: 0 }}
                />
              ) : activeMedia?.kind === 'video' ? (
                <video src={activeMedia.url} controls style={{ width: '100%', height: 290 }} />
              ) : activeMedia && !activeMedia.url.startsWith('sigil://') ? (
                <img
                  src={activeMedia.url.startsWith('http') ? activeMedia.url : assetUrl(activeMedia.url)}
                  alt={activeMedia.title}
                  style={{ width: '100%', height: 290, objectFit: 'cover' }}
                />
              ) : (
                <ArcaneArtworkBanner
                  coverImage={product.coverImage}
                  subtitle={activeMedia?.title || `${product.gameName} • ${product.arcaneTitle}`}
                  theme={product.sigilTheme}
                  height={290}
                  showTitle={false}
                />
              )}
            </div>

            {/* Thumbnails */}
            <div style={{ display: 'flex', gap: 8, marginTop: 12, overflowX: 'auto', paddingBottom: 4 }}>
              {product.media.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setActiveMediaIdx(idx);
                    setIsPlayingVideo(true);
                  }}
                  className="mc-card"
                  style={{
                    minWidth: 118,
                    padding: '8px 11px',
                    borderRadius: 'var(--mc-radius-sm)',
                    borderColor: idx === activeMediaIdx ? 'var(--mc-accent)' : undefined,
                    boxShadow: idx === activeMediaIdx ? 'var(--mc-glow-accent)' : undefined,
                    textAlign: 'left',
                    fontSize: 12,
                    flexShrink: 0,
                  }}
                >
                  <div style={{ fontWeight: 700, color: 'var(--mc-accent)' }}>
                    {m.kind === 'image' ? 'Превью' : 'Видео'}
                  </div>
                  <div className="mc-muted" style={{ fontSize: 11.5 }}>
                    {m.title}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Purchase Panel */}
          <div className="mc-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
              <Link
                to={`/games/${product.gameSlug}`}
                style={{ fontSize: 13, fontWeight: 700, color: 'var(--mc-accent)' }}
              >
                {product.gameName}
              </Link>
              <StatusBadge status={product.status} />
            </div>

            <div>
              <h1 className="mc-display" style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>
                {product.title}
              </h1>
              <p className="mc-muted" style={{ marginTop: 8, fontSize: 14.5 }}>
                {product.shortDesc}
              </p>
            </div>

            {/* Prominent Plan Selector */}
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: 'var(--mc-text-secondary)' }}>
                1. Выберите срок действия ключа:
              </div>
              <div className="mc-plans-grid">
                {product.plans.map((plan) => {
                  const selected = plan.id === activePlan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedPlanId(plan.id)}
                      className="mc-card mc-card-interactive"
                      style={{
                        padding: '12px 11px',
                        borderRadius: 'var(--mc-radius-md)',
                        textAlign: 'left',
                        borderColor: selected ? 'var(--mc-accent)' : undefined,
                        background: selected ? 'var(--mc-accent-soft)' : undefined,
                        boxShadow: selected ? 'var(--mc-glow-accent)' : undefined,
                      }}
                    >
                      <div style={{ fontSize: 13, fontWeight: 700 }}>{plan.label}</div>
                      <div className="mc-display mc-mono" style={{ fontSize: 18, marginTop: 4, color: 'var(--mc-text-primary)' }}>
                        {formatRub(plan.priceRub)}
                      </div>
                      {plan.badge && (
                        <span
                          style={{
                            display: 'inline-block',
                            marginTop: 4,
                            fontSize: 10.5,
                            color: 'var(--mc-accent-emerald)',
                            fontWeight: 700,
                          }}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Prominent Final Price Block */}
            <div
              className="mc-panel"
              style={{
                padding: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
                borderColor: 'var(--mc-border-card)',
                background: 'var(--mc-accent-soft)',
              }}
            >
              <div>
                <div style={{ fontSize: 12, color: 'var(--mc-text-secondary)', fontWeight: 700 }}>
                  {rankDiscount > 0
                    ? `Цена со скидкой ранга «${currentRank.name}» (-${rankDiscount}%)`
                    : `К оплате за тариф «${activePlan.label}»`}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 4 }}>
                  <span className="mc-display mc-mono" style={{ fontSize: 30, color: 'var(--mc-text-primary)' }}>
                    {formatRub(finalPrice)}
                  </span>
                  {rankDiscount > 0 && (
                    <span
                      className="mc-mono"
                      style={{ fontSize: 14, color: 'var(--mc-text-muted)', textDecoration: 'line-through' }}
                    >
                      {formatRub(activePlan.priceRub)}
                    </span>
                  )}
                </div>
              </div>
              {currentUser && (
                <div style={{ textAlign: 'right', fontSize: 12.5 }}>
                  <div className="mc-subtle">Ваш баланс</div>
                  <div className="mc-mono" style={{ fontWeight: 700, color: 'var(--mc-accent-emerald)' }}>
                    {formatRub(currentUser.balanceRub)}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => {
                  addProductToCart(product, activePlan.id);
                  navigate('/checkout');
                }}
              >
                Купить сейчас за {formatRub(finalPrice)}
              </Button>
              <Button
                variant="secondary"
                size="md"
                fullWidth
                onClick={() => addProductToCart(product, activePlan.id)}
              >
                <ShoppingBag size={16} /> Добавить в корзину
              </Button>
            </div>

            {insufficientBalance && (
              <div
                className="mc-panel"
                style={{
                  padding: 14,
                  background: 'var(--mc-status-update-bg)',
                  borderColor: 'var(--mc-status-update-border)',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
                  На балансе недостаточно средств. {MANUAL_PAYMENT_TEXT}
                </div>
                <a
                  href={TELEGRAM_PAYMENT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mc-btn mc-btn--secondary mc-btn--sm"
                >
                  <Wallet size={14} /> Пополнить баланс через @millex <ExternalLink size={13} />
                </a>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: 13 }}>
              <Link to="/support" style={{ color: 'var(--mc-accent)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <LifeBuoy size={14} /> Нужна помощь перед покупкой?
              </Link>
              <span className="mc-subtle">Обновлено: {product.updatedAt}</span>
            </div>
          </div>
        </div>

        {/* Details, System Requirements, Instructions, Guarantee */}
        <RevealSection>
          <div className="mc-grid-2" style={{ marginTop: 28 }}>
            <section className="mc-card" style={{ padding: 24 }}>
              <h2 className="mc-display" style={{ fontSize: 20, marginBottom: 14 }}>
                Описание и возможности
              </h2>
              <p className="mc-muted" style={{ fontSize: 14.5, marginBottom: 18 }}>
                {product.fullDesc}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {product.featureGroups.map((group) => (
                  <div
                    key={group.group}
                    style={{
                      padding: 14,
                      borderRadius: 'var(--mc-radius-md)',
                      background: 'var(--mc-bg-input)',
                      border: '1px solid var(--mc-border-subtle)',
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--mc-accent)', marginBottom: 8 }}>
                      <Sparkles size={14} style={{ display: 'inline', marginRight: 6 }} />
                      {group.group}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {group.items.map((item) => (
                        <span
                          key={item}
                          style={{
                            fontSize: 12.5,
                            padding: '4px 10px',
                            borderRadius: 'var(--mc-radius-pill)',
                            background: 'var(--mc-bg-surface)',
                            border: '1px solid var(--mc-border-subtle)',
                          }}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <section className="mc-card" style={{ padding: 24 }}>
                <h2 className="mc-display" style={{ fontSize: 20, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Cpu size={19} color="var(--mc-accent)" /> Системные требования
                </h2>
                <div className="mc-table-wrap">
                  <table className="mc-table">
                    <tbody>
                      <tr><td>ОС</td><td className="mc-mono">{product.systemRequirements.os}</td></tr>
                      <tr><td>Процессор</td><td className="mc-mono">{product.systemRequirements.cpu}</td></tr>
                      <tr><td>Память</td><td className="mc-mono">{product.systemRequirements.ram}</td></tr>
                      <tr><td>Клиент</td><td className="mc-mono">{product.systemRequirements.client}</td></tr>
                      <tr><td>Режим экрана</td><td className="mc-mono">{product.systemRequirements.gpuMode}</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="mc-card" style={{ padding: 24 }}>
                <h2 className="mc-display" style={{ fontSize: 20, marginBottom: 14 }}>
                  Инструкция по запуску
                </h2>
                <ol style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {product.instructions.map((step) => (
                    <li key={step} className="mc-muted" style={{ fontSize: 14 }}>
                      {step}
                    </li>
                  ))}
                </ol>
              </section>

              <section
                className="mc-card"
                style={{ padding: 20, borderColor: 'var(--mc-border-card)', display: 'flex', gap: 12 }}
              >
                <ShieldAlert size={22} color="var(--mc-accent)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14.5 }}>Гарантия и ответственность</div>
                  <p className="mc-muted" style={{ fontSize: 13, marginTop: 4 }}>
                    Покупатель получает рабочий лицензионный ключ на выбранный срок. В случае несовместимости системы поддержка помогает с настройкой или рассматривает замену согласно правилам сервиса.
                  </p>
                </div>
              </section>
            </div>
          </div>
        </RevealSection>

        {/* Related Products */}
        {related.length > 0 && (
          <RevealSection>
            <section style={{ marginTop: 44 }}>
              <h2 className="mc-display" style={{ fontSize: 24, marginBottom: 18 }}>
                Похожие артефакты
              </h2>
              <div className="mc-grid-3">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </section>
          </RevealSection>
        )}
      </div>
    </main>
  );
}
