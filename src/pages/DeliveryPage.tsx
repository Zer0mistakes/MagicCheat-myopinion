import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { Copy, ExternalLink, Eye, EyeOff, KeyRound } from 'lucide-react';
import toast from 'react-hot-toast';
import { MANUAL_PAYMENT_TEXT, TELEGRAM_PAYMENT_URL } from '../data/seed';
import { formatRub, maskLicenseKey } from '../api/client';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { Breadcrumb } from '../components/ui/NavigationUI';
import { EmptyState } from '../components/ui/States';
import { SeoHead } from '../components/ui/SeoHead';

export function DeliveryPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const { data, currentUser } = useStore();
  const [revealed, setRevealed] = useState(false);

  if (!currentUser) {
    return <Navigate to="/auth/login" replace />;
  }

  const foundOrder = data.orders.find((o) => o.id === orderId);
  const isStaff = currentUser.role === 'admin' || currentUser.role === 'support';
  const canAccess = Boolean(foundOrder && (foundOrder.userId === currentUser.id || isStaff));
  const order = canAccess ? foundOrder : undefined;

  if (!order) {
    return (
      <main className="mc-page">
        <SeoHead title="Заказ не найден — MAGICCHEAT" description="Выдача заказа" noindex />
        <div className="mc-container" style={{ maxWidth: 760 }}>
          <EmptyState
            title="Заказ не найден или недоступен"
            description="Проверьте номер заказа в истории покупок вашего аккаунта."
            actionLabel="История покупок"
            onAction={() => navigate('/profile/orders')}
          />
        </div>
      </main>
    );
  }

  const isPaid = order.status === 'paid';

  return (
    <main className="mc-page">
      <SeoHead
        title={`Выдача заказа ${order.id} — MAGICCHEAT`}
        description="Получение цифрового ключа и инструкции по активации MAGICCHEAT."
        canonicalPath={`/delivery/${order.id}`}
        noindex
      />
      <div className="mc-container" style={{ maxWidth: 840 }}>
        <Breadcrumb
          items={[
            { label: 'Главная', to: '/' },
            { label: 'История покупок', to: '/profile/orders' },
            { label: `Выдача ${order.id}` },
          ]}
        />

        <div className="mc-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <div className="mc-eyebrow">Цифровая выдача</div>
              <h1 className="mc-display" style={{ fontSize: 26 }}>Заказ {order.id}</h1>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className={`mc-badge ${isPaid ? 'mc-badge--undetected' : 'mc-badge--on_update'}`}>
                {isPaid ? 'Выдано' : 'Ожидает оплаты'}
              </span>
              <div className="mc-mono" style={{ fontSize: 18, fontWeight: 700, marginTop: 6 }}>
                {formatRub(order.totalRub)}
              </div>
            </div>
          </div>

          {!isPaid ? (
            <div
              className="mc-panel"
              style={{
                background: 'var(--mc-accent-soft)',
                borderColor: 'var(--mc-border-card)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                alignItems: 'flex-start',
              }}
            >
              <p style={{ fontSize: 14.5 }}>{MANUAL_PAYMENT_TEXT}</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a
                  href={TELEGRAM_PAYMENT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mc-btn mc-btn--primary mc-btn--sm"
                >
                  Написать @millex <ExternalLink size={14} />
                </a>
                <Link to={`/payment-status?order=${order.id}`} className="mc-btn mc-btn--secondary mc-btn--sm">
                  Проверить статус оплаты
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                }}
              >
                <div style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <KeyRound size={17} color="var(--mc-accent)" /> Выданные ключи и доступы
                </div>
                <Button variant="ghost" size="sm" onClick={() => setRevealed((v) => !v)}>
                  {revealed ? <EyeOff size={15} /> : <Eye size={15} />}
                  {revealed ? 'Скрыть ключи' : 'Показать полностью'}
                </Button>
              </div>

              {order.issuedKeys.length === 0 ? (
                <p className="mc-muted">Ключи готовятся, обновите страницу или напишите @millex.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {order.issuedKeys.map((key, idx) => (
                    <div
                      key={`${key}-${idx}`}
                      className="mc-panel"
                      style={{
                        padding: '12px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        flexWrap: 'wrap',
                      }}
                    >
                      <code className="mc-mono" style={{ fontSize: 14.5, color: 'var(--mc-accent-emerald)' }}>
                        {revealed ? key : maskLicenseKey(key)}
                      </code>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={async () => {
                          await navigator.clipboard.writeText(key).catch(() => {});
                          toast.success('Ключ скопирован в буфер обмена');
                        }}
                      >
                        <Copy size={14} /> Копировать
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to="/instructions" className="mc-btn mc-btn--primary">
              Открыть инструкцию запуска
            </Link>
            <Link to="/profile/orders" className="mc-btn mc-btn--secondary">
              В историю покупок
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
