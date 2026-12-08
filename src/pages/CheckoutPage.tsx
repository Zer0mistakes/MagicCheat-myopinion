import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ExternalLink, ShieldCheck, Wallet } from 'lucide-react';
import toast from 'react-hot-toast';
import { MANUAL_PAYMENT_TEXT, TELEGRAM_PAYMENT_URL } from '../data/seed';
import { IS_DEMO_MODE, formatRub } from '../api/client';
import type { OrderPaymentMethod } from '../types/domain';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { Breadcrumb } from '../components/ui/NavigationUI';
import { EmptyState } from '../components/ui/States';
import { SeoHead } from '../components/ui/SeoHead';

export function CheckoutPage() {
  const {
    data,
    currentUser,
    cartSummary,
    applyPromoCode,
    placeOrder,
    demoSignIn,
  } = useStore();
  const navigate = useNavigate();
  const [method, setMethod] = useState<OrderPaymentMethod>('telegram_manual');
  const [promoCode, setPromoCode] = useState('');

  if (data.cart.length === 0) {
    return (
      <main className="mc-page">
        <div className="mc-container">
          <EmptyState
            title="Нет товаров для оформления"
            description="Добавьте продукт или игровой аккаунт в корзину перед оформлением."
            actionLabel="Открыть каталог"
            onAction={() => navigate('/catalog')}
          />
        </div>
      </main>
    );
  }

  const handleCheckout = () => {
    const res = placeOrder(method);
    if (!res.ok) {
      toast.error(res.error || 'Не удалось оформить заказ');
      return;
    }
    if (method === 'balance') {
      navigate(`/delivery/${res.orderId}`);
    } else {
      navigate(`/payment-status?order=${res.orderId}`);
    }
  };

  return (
    <main className="mc-page">
      <SeoHead
        title="Оформление заказа — MAGICCHEAT"
        description="Оформление заказа и ручная оплата через Telegram @millex."
        canonicalPath="/checkout"
        noindex
      />
      <div className="mc-container">
        <Breadcrumb
          items={[
            { label: 'Главная', to: '/' },
            { label: 'Корзина', to: '/cart' },
            { label: 'Оформление заказа' },
          ]}
        />

        <h1 className="mc-display" style={{ fontSize: 'clamp(28px, 3.4vw, 38px)', marginBottom: 22 }}>
          Оформление заказа
        </h1>

        {!currentUser && (
          <div
            className="mc-panel"
            style={{
              marginBottom: 22,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              borderColor: 'var(--mc-accent)',
            }}
          >
            <div>
              <div style={{ fontWeight: 700 }}>Для получения ключа и учёта ранга войдите в аккаунт</div>
              <div className="mc-muted" style={{ fontSize: 13 }}>
                {IS_DEMO_MODE
                  ? 'Вы можете войти, зарегистрироваться или использовать быстрый демо-профиль.'
                  : 'Войдите или создайте аккаунт перед подтверждением заказа.'}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {IS_DEMO_MODE && (
                <Button variant="secondary" size="sm" onClick={() => demoSignIn('user')}>
                  Демо-вход (Игрок)
                </Button>
              )}
              <Link to="/auth/login" className="mc-btn mc-btn--primary mc-btn--sm">
                Войти / Регистрация
              </Link>
            </div>
          </div>
        )}

        <div className="mc-grid-2" style={{ alignItems: 'start' }}>
          {/* Payment Method & Instructions */}
          <div className="mc-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h2 className="mc-display" style={{ fontSize: 20 }}>Способ оплаты</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                type="button"
                onClick={() => setMethod('telegram_manual')}
                className="mc-card"
                style={{
                  padding: 16,
                  textAlign: 'left',
                  borderRadius: 'var(--mc-radius-md)',
                  borderColor: method === 'telegram_manual' ? 'var(--mc-accent)' : undefined,
                  boxShadow: method === 'telegram_manual' ? 'var(--mc-glow-accent)' : undefined,
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 15 }}>Ручная оплата через Telegram (@millex)</div>
                <p className="mc-muted" style={{ fontSize: 13, marginTop: 4 }}>
                  {MANUAL_PAYMENT_TEXT}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMethod('balance')}
                className="mc-card"
                style={{
                  padding: 16,
                  textAlign: 'left',
                  borderRadius: 'var(--mc-radius-md)',
                  borderColor: method === 'balance' ? 'var(--mc-accent)' : undefined,
                  boxShadow: method === 'balance' ? 'var(--mc-glow-accent)' : undefined,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, fontSize: 15, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Wallet size={16} color="var(--mc-accent-emerald)" /> Баланс личного кабинета
                  </span>
                  <span className="mc-mono" style={{ color: 'var(--mc-accent-emerald)', fontWeight: 700 }}>
                    {formatRub(currentUser?.balanceRub ?? 0)}
                  </span>
                </div>
                <p className="mc-muted" style={{ fontSize: 13, marginTop: 4 }}>
                  Мгновенное списание с баланса и автоматическая выдача ключей сразу после клика.
                </p>
              </button>
            </div>

            {/* Mandatory Telegram Manual Payment Block */}
            <div
              className="mc-panel"
              style={{
                background: 'var(--mc-accent-soft)',
                borderColor: 'var(--mc-border-card)',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 14.5, marginBottom: 8 }}>
                Инструкция по ручной оплате
              </div>
              <p style={{ fontSize: 14, marginBottom: 12 }}>{MANUAL_PAYMENT_TEXT}</p>
              <a
                href={TELEGRAM_PAYMENT_URL}
                target="_blank"
                rel="noreferrer"
                className="mc-btn mc-btn--secondary mc-btn--sm"
              >
                Перейти в Telegram @millex <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Order Summary */}
          <aside className="mc-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h2 className="mc-display" style={{ fontSize: 20 }}>Состав заказа</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {data.cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 10,
                    paddingBottom: 10,
                    borderBottom: '1px solid var(--mc-border-subtle)',
                    fontSize: 13.5,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700 }}>
                      {item.title} × {item.quantity}
                    </div>
                    <div className="mc-subtle" style={{ fontSize: 12 }}>
                      {item.kind === 'product' ? 'Цифровой ключ' : 'Игровой аккаунт'} • {item.planLabel}
                    </div>
                  </div>
                  <div className="mc-mono" style={{ fontWeight: 700 }}>
                    {formatRub(item.unitPriceRub * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <input
                className="mc-input"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Промокод"
              />
              <Button
                variant="secondary"
                onClick={() => {
                  const res = applyPromoCode(promoCode);
                  if (res.ok) toast.success(res.message);
                  else toast.error(res.message);
                }}
              >
                ОК
              </Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="mc-muted">Без скидок</span>
                <span className="mc-mono">{formatRub(cartSummary.subtotalRub)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="mc-muted">Скидка ранга ({cartSummary.rankDiscountPercent}%)</span>
                <span className="mc-mono" style={{ color: 'var(--mc-accent-emerald)' }}>
                  -{formatRub(cartSummary.rankDiscountRub)}
                </span>
              </div>
              {cartSummary.promoDiscountRub > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="mc-muted">Промокод</span>
                  <span className="mc-mono" style={{ color: 'var(--mc-accent)' }}>
                    -{formatRub(cartSummary.promoDiscountRub)}
                  </span>
                </div>
              )}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  marginTop: 8,
                  paddingTop: 12,
                  borderTop: '1px solid var(--mc-border-subtle)',
                }}
              >
                <span style={{ fontWeight: 700 }}>Итоговая сумма</span>
                <span className="mc-display mc-mono" style={{ fontSize: 26 }}>
                  {formatRub(cartSummary.totalRub)}
                </span>
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              disabled={!currentUser}
              onClick={handleCheckout}
            >
              <ShieldCheck size={17} /> Подтвердить покупку
            </Button>
          </aside>
        </div>
      </div>
    </main>
  );
}
