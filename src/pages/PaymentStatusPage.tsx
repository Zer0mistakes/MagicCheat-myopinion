import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, ExternalLink } from 'lucide-react';
import { MANUAL_PAYMENT_TEXT, TELEGRAM_PAYMENT_URL } from '../data/seed';
import { IS_DEMO_MODE, formatRub } from '../api/client';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { Breadcrumb } from '../components/ui/NavigationUI';
import { EmptyState } from '../components/ui/States';
import { SeoHead } from '../components/ui/SeoHead';

export function PaymentStatusPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const orderId = (params.get('order') || '').trim();
  const { data, currentUser, confirmManualOrder } = useStore();

  if (!currentUser) {
    return <Navigate to="/auth/login" replace />;
  }

  const foundOrder = orderId ? data.orders.find((o) => o.id === orderId) : undefined;
  const isStaff = currentUser.role === 'admin' || currentUser.role === 'support';
  const canAccess = Boolean(foundOrder && (foundOrder.userId === currentUser.id || isStaff));
  const order = canAccess ? foundOrder : undefined;

  if (!order) {
    return (
      <main className="mc-page">
        <SeoHead
          title="Заказ не найден — MAGICCHEAT"
          description="Проверка статуса оплаты заказа MAGICCHEAT."
          canonicalPath="/payment-status"
          noindex
        />
        <div className="mc-container" style={{ maxWidth: 760 }}>
          <Breadcrumb items={[{ label: 'Главная', to: '/' }, { label: 'Состояние оплаты' }]} />
          <EmptyState
            title="Заказ не найден"
            description="Указанный номер заказа отсутствует или принадлежит другому аккаунту. Проверьте список ваших покупок в личном кабинете."
            actionLabel="История покупок"
            onAction={() => navigate('/profile/orders')}
          />
          <div style={{ textAlign: 'center', marginTop: 14 }}>
            <Link to="/catalog" className="mc-btn mc-btn--ghost mc-btn--sm">
              Перейти в каталог
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const isPaid = order.status === 'paid';

  return (
    <main className="mc-page">
      <SeoHead
        title={`Состояние оплаты ${order.id} — MAGICCHEAT`}
        description="Проверка статуса оплаты заказа MAGICCHEAT и переход к выдаче цифрового товара."
        canonicalPath="/payment-status"
        noindex
      />
      <div className="mc-container" style={{ maxWidth: 760 }}>
        <Breadcrumb items={[{ label: 'Главная', to: '/' }, { label: 'Состояние оплаты' }]} />

        <div
          className="mc-card"
          style={{
            padding: 30,
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
          }}
        >
          {isPaid ? (
            <CheckCircle2 size={46} color="var(--mc-status-undetected)" />
          ) : (
            <Clock size={46} color="var(--mc-status-update)" />
          )}

          <h1 className="mc-display" style={{ fontSize: 28 }}>
            {isPaid ? 'Оплата подтверждена' : 'Ожидает подтверждения оплаты'}
          </h1>

          <div className="mc-mono" style={{ fontSize: 15, color: 'var(--mc-accent)' }}>
            Заказ {order.id} • {formatRub(order.totalRub)}
          </div>

          {!isPaid && (
            <div
              className="mc-panel"
              style={{
                width: '100%',
                background: 'var(--mc-accent-soft)',
                borderColor: 'var(--mc-border-card)',
              }}
            >
              <p style={{ fontSize: 14.5, marginBottom: 12 }}>{MANUAL_PAYMENT_TEXT}</p>
              <a
                href={TELEGRAM_PAYMENT_URL}
                target="_blank"
                rel="noreferrer"
                className="mc-btn mc-btn--primary"
              >
                Открыть чат с @millex <ExternalLink size={15} />
              </a>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              justifyContent: 'center',
              marginTop: 8,
            }}
          >
            {IS_DEMO_MODE && !isPaid && (
              <Button variant="secondary" onClick={() => confirmManualOrder(order.id)}>
                Симулировать подтверждение менеджером
              </Button>
            )}
            {isPaid && (
              <Link to={`/delivery/${order.id}`} className="mc-btn mc-btn--primary">
                Перейти к выдаче товара
              </Link>
            )}
            <Link to="/profile/orders" className="mc-btn mc-btn--ghost">
              История покупок
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
