import { Link } from 'react-router-dom';
import { Copy, Sparkles, Tag } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatRub } from '../api/client';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { Breadcrumb } from '../components/ui/NavigationUI';
import { SeoHead } from '../components/ui/SeoHead';

export function BonusesPage() {
  const { data, currentUser, currentRank, nextRank, rankProgressPercent, applyPromoCode } = useStore();
  const spent = currentUser?.lifetimeSpentRub ?? 0;

  return (
    <main className="mc-page">
      <SeoHead
        title="Накопительные бонусы и акции — MAGICCHEAT"
        description="Накопительная скидка по рангам, промокоды и сезонные акции магазина MAGICCHEAT."
        canonicalPath="/bonuses"
      />
      <div className="mc-container">
        <Breadcrumb items={[{ label: 'Главная', to: '/' }, { label: 'Накопительные бонусы' }]} />

        <div className="mc-section-head">
          <div>
            <div className="mc-eyebrow">Привилегии и скидки</div>
            <h1 className="mc-display" style={{ fontSize: 'clamp(28px, 3.5vw, 40px)' }}>
              Накопительные бонусы и акции
            </h1>
          </div>
          <Link to="/cart" className="mc-btn mc-btn--primary mc-btn--sm">
            Применить в корзине
          </Link>
        </div>

        {/* Current Discount & Progress */}
        <div className="mc-card" style={{ padding: 24, marginBottom: 26 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14, marginBottom: 14 }}>
            <div>
              <div className="mc-subtle" style={{ fontSize: 12.5 }}>Текущая накопительная скидка</div>
              <div className="mc-display" style={{ fontSize: 28, color: 'var(--mc-accent)' }}>
                {currentRank.discountPercent}% ({currentRank.name})
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="mc-subtle" style={{ fontSize: 12.5 }}>Подтверждённых покупок на сумму</div>
              <div className="mc-display mc-mono" style={{ fontSize: 24 }}>
                {formatRub(spent)}
              </div>
            </div>
          </div>
          <div className="mc-progress">
            <div className="mc-progress-fill" style={{ width: `${rankProgressPercent}%` }} />
          </div>
          <p className="mc-muted" style={{ fontSize: 13.5, marginTop: 10 }}>
            {nextRank
              ? `До следующей скидки (${nextRank.discountPercent}% — ${nextRank.name}) осталось накопить ${formatRub(Math.max(0, nextRank.minSpentRub - spent))}.`
              : 'Вы достигли максимальной накопительной скидки 15%!'}
          </p>
        </div>

        {/* Active Promo Codes */}
        <h2 className="mc-display" style={{ fontSize: 22, marginBottom: 16 }}>
          Активные промокоды и акции
        </h2>
        <div className="mc-grid-3" style={{ marginBottom: 28 }}>
          {data.promos
            .filter((p) => p.active)
            .map((promo) => (
              <div key={promo.code} className="mc-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mc-badge mc-badge--accent">
                    <Tag size={12} /> -{promo.discountPercent}%
                  </span>
                  <span className="mc-subtle" style={{ fontSize: 12 }}>
                    {promo.oneTime ? 'Одноразовый' : 'Многоразовый'}
                  </span>
                </div>
                <div className="mc-display mc-mono" style={{ fontSize: 22 }}>
                  {promo.code}
                </div>
                <p className="mc-muted" style={{ fontSize: 13.5, flex: 1 }}>
                  {promo.description}. Мин. сумма заказа: {formatRub(promo.minOrderRub)}.
                </p>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={async () => {
                      await navigator.clipboard.writeText(promo.code).catch(() => {});
                      toast.success(`Код ${promo.code} скопирован`);
                    }}
                  >
                    <Copy size={14} /> Копировать
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      const res = applyPromoCode(promo.code);
                      if (res.ok) toast.success(res.message);
                      else toast.error(res.message);
                    }}
                  >
                    Активировать
                  </Button>
                </div>
              </div>
            ))}
        </div>

        <div className="mc-panel" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <Sparkles size={20} color="var(--mc-accent)" style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: 13.5 }} className="mc-muted">
            <strong style={{ color: 'var(--mc-text-primary)' }}>Прозрачный расчёт цены:</strong> итоговая сумма всегда рассчитывается до подтверждения заказа (сначала применяется скидка вашего ранга, затем действующий промокод с наивысшим приоритетом). Повторное применение одноразового кода или двойная реферальная скидка исключены.
          </div>
        </div>
      </div>
    </main>
  );
}
