import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, Tag, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatRub } from '../api/client';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { Breadcrumb } from '../components/ui/NavigationUI';
import { EmptyState } from '../components/ui/States';
import { SeoHead } from '../components/ui/SeoHead';

export function CartPage() {
  const {
    data,
    currentRank,
    cartSummary,
    updateCartQty,
    removeCartItem,
    applyPromoCode,
    removePromoCode,
  } = useStore();
  const navigate = useNavigate();
  const [promoInput, setPromoInput] = useState('');

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    if (res.ok) {
      toast.success(res.message);
      setPromoInput('');
    } else {
      toast.error(res.message);
    }
  };

  return (
    <main className="mc-page">
      <SeoHead
        title="Корзина — MAGICCHEAT"
        description="Управление корзиной, расчёт накопительной скидки и применение промокода."
        canonicalPath="/cart"
        noindex
      />
      <div className="mc-container">
        <Breadcrumb items={[{ label: 'Главная', to: '/' }, { label: 'Корзина' }]} />

        <h1 className="mc-display" style={{ fontSize: 'clamp(28px, 3.4vw, 38px)', marginBottom: 22 }}>
          Корзина заказа
        </h1>

        {data.cart.length === 0 ? (
          <EmptyState
            title="Корзина пока пуста"
            description="Выберите сборку в каталоге или игровой аккаунт, чтобы оформить заказ."
            actionLabel="Перейти в каталог"
            onAction={() => navigate('/catalog')}
          />
        ) : (
          <div className="mc-split-grid">
            {/* Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {data.cart.map((item) => (
                <div
                  key={item.id}
                  className="mc-card"
                  style={{
                    padding: 18,
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 14,
                  }}
                >
                  <div style={{ flex: '1 1 200px' }}>
                    <div className="mc-subtle" style={{ fontSize: 12 }}>
                      {item.subtitle} • {item.planLabel}
                    </div>
                    <div className="mc-display" style={{ fontSize: 18, marginTop: 2 }}>
                      {item.title}
                    </div>
                    <div className="mc-mono" style={{ fontSize: 13.5, color: 'var(--mc-accent)', marginTop: 4 }}>
                      {formatRub(item.unitPriceRub)} / шт.
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <button
                      type="button"
                      aria-label="Уменьшить количество"
                      onClick={() => updateCartQty(item.id, -1)}
                      className="mc-btn mc-btn--ghost mc-btn--sm"
                      style={{ paddingInline: 10 }}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="mc-mono" style={{ minWidth: 24, textAlign: 'center', fontWeight: 700 }}>
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Увеличить количество"
                      onClick={() => updateCartQty(item.id, 1)}
                      className="mc-btn mc-btn--ghost mc-btn--sm"
                      style={{ paddingInline: 10 }}
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className="mc-display mc-mono" style={{ fontSize: 18 }}>
                      {formatRub(item.unitPriceRub * item.quantity)}
                    </div>
                    <button
                      type="button"
                      aria-label="Удалить позицию"
                      onClick={() => removeCartItem(item.id)}
                      className="mc-btn mc-btn--danger mc-btn--sm"
                      style={{ paddingInline: 10 }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <aside className="mc-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <h2 className="mc-display" style={{ fontSize: 20 }}>Итог заказа</h2>

              <form onSubmit={handlePromo} style={{ display: 'flex', gap: 8 }}>
                <input
                  className="mc-input"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Промокод (напр. MAGIC10)"
                />
                <Button type="submit" variant="secondary">
                  Применить
                </Button>
              </form>

              {cartSummary.appliedPromo && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    borderRadius: 'var(--mc-radius-sm)',
                    background: 'var(--mc-accent-soft)',
                    border: '1px solid var(--mc-border-card)',
                    fontSize: 13,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Tag size={14} color="var(--mc-accent)" /> {cartSummary.appliedPromo.code} (-{cartSummary.promoDiscountPercent}%)
                  </span>
                  <button
                    type="button"
                    onClick={removePromoCode}
                    style={{ color: 'var(--mc-status-risk)', fontSize: 12, fontWeight: 700 }}
                  >
                    Убрать
                  </button>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="mc-muted">Сумма товаров</span>
                  <span className="mc-mono">{formatRub(cartSummary.subtotalRub)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="mc-muted">Скидка ранга «{currentRank.name}» ({cartSummary.rankDiscountPercent}%)</span>
                  <span className="mc-mono" style={{ color: 'var(--mc-accent-emerald)' }}>
                    -{formatRub(cartSummary.rankDiscountRub)}
                  </span>
                </div>
                {cartSummary.promoDiscountRub > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span className="mc-muted">Промокод ({cartSummary.promoDiscountPercent}%)</span>
                    <span className="mc-mono" style={{ color: 'var(--mc-accent)' }}>
                      -{formatRub(cartSummary.promoDiscountRub)}
                    </span>
                  </div>
                )}
              </div>

              <div
                style={{
                  paddingTop: 14,
                  borderTop: '1px solid var(--mc-border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <span style={{ fontWeight: 700 }}>К оплате</span>
                <span className="mc-display mc-mono" style={{ fontSize: 26 }}>
                  {formatRub(cartSummary.totalRub)}
                </span>
              </div>

              <Link to="/checkout" className="mc-btn mc-btn--primary mc-btn--lg mc-btn--full">
                Перейти к оформлению <ArrowRight size={16} />
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
