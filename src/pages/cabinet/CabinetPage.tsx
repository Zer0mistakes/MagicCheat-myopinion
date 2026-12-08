import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import {
  Award,
  Copy,
  Crown,
  ExternalLink,
  History,
  LogOut,
  Percent,
  Settings,
  Shield,
  User,
  Users,
  Wallet,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { MANUAL_PAYMENT_TEXT, TELEGRAM_PAYMENT_URL } from '../../data/seed';
import { formatRub } from '../../api/client';
import { useStore } from '../../context/StoreContext';
import { RankCard } from '../../components/cards/RankCard';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { ConfirmDialog } from '../../components/ui/Modal';
import { SeoHead } from '../../components/ui/SeoHead';

type CabinetSection =
  | 'overview'
  | 'balance'
  | 'orders'
  | 'bonuses'
  | 'referrals'
  | 'ranks'
  | 'settings'
  | '2fa'
  | 'logout';

const SECTIONS: Array<{ id: CabinetSection; label: string; icon: typeof User }> = [
  { id: 'overview', label: 'Профиль', icon: User },
  { id: 'balance', label: 'Баланс', icon: Wallet },
  { id: 'orders', label: 'История покупок', icon: History },
  { id: 'bonuses', label: 'Бонусы и скидка', icon: Percent },
  { id: 'referrals', label: 'Рефералы', icon: Users },
  { id: 'ranks', label: 'Система рангов', icon: Crown },
  { id: 'settings', label: 'Настройки профиля', icon: Settings },
  { id: '2fa', label: 'Двухфакторная защита', icon: Shield },
  { id: 'logout', label: 'Выход из аккаунта', icon: LogOut },
];

export function CabinetPage() {
  const { section } = useParams<{ section?: string }>();
  const activeSection: CabinetSection =
    SECTIONS.find((s) => s.id === section)?.id ?? 'overview';

  const {
    data,
    currentUser,
    currentRank,
    nextRank,
    rankProgressPercent,
    updateUserProfile,
    toggleTwoFactor,
    requestPayout,
    logout,
  } = useStore();
  const navigate = useNavigate();

  const [nickname, setNickname] = useState(currentUser?.nickname || '');
  const [telegram, setTelegram] = useState(currentUser?.telegram || '');
  const [payoutAmt, setPayoutAmt] = useState('500');
  const [payoutDest, setPayoutDest] = useState('');
  const [logoutConfirm, setLogoutConfirm] = useState(false);

  if (!currentUser) {
    return <Navigate to="/auth/login" replace />;
  }

  const userOrders = data.orders.filter((o) => o.userId === currentUser.id);
  const userTxs = data.transactions.filter((t) => t.userId === currentUser.id);
  const userRefs = data.referrals.filter((r) => r.referrerUserId === currentUser.id);
  const refLink = `${window.location.origin}/#/auth/register?ref=${currentUser.referralCode}`;

  const handleSelectSection = (sec: CabinetSection) => {
    if (sec === 'logout') {
      setLogoutConfirm(true);
      return;
    }
    navigate(sec === 'overview' ? '/profile' : `/profile/${sec}`);
  };

  return (
    <main className="mc-page">
      <SeoHead
        title={`Личный кабинет — ${currentUser.nickname} | MAGICCHEAT`}
        description="Личный кабинет пользователя MAGICCHEAT."
        canonicalPath="/profile"
        noindex
      />
      <div className="mc-container">
        <div className="mc-cabinet-grid">
          {/* Sidebar Navigation */}
          <aside className="mc-card" style={{ padding: 16 }}>
            <div style={{ padding: '6px 10px 14px', borderBottom: '1px solid var(--mc-border-subtle)' }}>
              <div className="mc-display" style={{ fontSize: 18 }}>{currentUser.nickname}</div>
              <div className="mc-subtle" style={{ fontSize: 12.5 }}>{currentUser.email}</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                <span className="mc-badge mc-badge--accent">
                  <Crown size={12} /> {currentRank.name} (-{currentRank.discountPercent}%)
                </span>
                {currentUser.role === 'admin' && (
                  <Link to="/admin" className="mc-badge mc-badge--undetected">
                    Админ-панель →
                  </Link>
                )}
              </div>
            </div>

            <nav aria-label="Разделы личного кабинета" style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 12 }}>
              {SECTIONS.map((sec) => {
                const Icon = sec.icon;
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => handleSelectSection(sec.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
                      borderRadius: 'var(--mc-radius-sm)',
                      fontSize: 14,
                      fontWeight: 700,
                      textAlign: 'left',
                      color:
                        sec.id === 'logout'
                          ? 'var(--mc-status-risk)'
                          : isActive
                          ? 'var(--mc-text-primary)'
                          : 'var(--mc-text-secondary)',
                      background: isActive ? 'var(--mc-accent-soft)' : 'transparent',
                      border: isActive
                        ? '1px solid var(--mc-border-card)'
                        : '1px solid transparent',
                    }}
                  >
                    <Icon size={16} />
                    <span>{sec.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Section Content */}
          <section className="mc-card" style={{ padding: 24, minWidth: 0 }}>
            {activeSection === 'overview' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Обзор профиля</h1>
                <div className="mc-grid-3">
                  <div className="mc-panel" style={{ padding: 16 }}>
                    <div className="mc-subtle" style={{ fontSize: 12 }}>Баланс</div>
                    <div className="mc-display mc-mono" style={{ fontSize: 24, color: 'var(--mc-accent-emerald)', marginTop: 4 }}>
                      {formatRub(currentUser.balanceRub)}
                    </div>
                  </div>
                  <div className="mc-panel" style={{ padding: 16 }}>
                    <div className="mc-subtle" style={{ fontSize: 12 }}>Накоплено покупок</div>
                    <div className="mc-display mc-mono" style={{ fontSize: 24, marginTop: 4 }}>
                      {formatRub(currentUser.lifetimeSpentRub)}
                    </div>
                  </div>
                  <div className="mc-panel" style={{ padding: 16 }}>
                    <div className="mc-subtle" style={{ fontSize: 12 }}>Заказов</div>
                    <div className="mc-display mc-mono" style={{ fontSize: 24, marginTop: 4 }}>
                      {userOrders.length}
                    </div>
                  </div>
                </div>

                <div className="mc-panel">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13.5 }}>
                    <span>Ранг: <strong>{currentRank.name}</strong></span>
                    <span className="mc-muted">
                      {nextRank
                        ? `До «${nextRank.name}»: ${formatRub(Math.max(0, nextRank.minSpentRub - currentUser.lifetimeSpentRub))}`
                        : 'Максимальный ранг'}
                    </span>
                  </div>
                  <div className="mc-progress">
                    <div className="mc-progress-fill" style={{ width: `${rankProgressPercent}%` }} />
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'balance' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Баланс и пополнения</h1>
                <div
                  className="mc-panel"
                  style={{ background: 'var(--mc-accent-soft)', borderColor: 'var(--mc-border-card)' }}
                >
                  <div style={{ fontSize: 13, color: 'var(--mc-text-muted)' }}>Доступный баланс</div>
                  <div className="mc-display mc-mono" style={{ fontSize: 32, marginTop: 4, marginBottom: 12 }}>
                    {formatRub(currentUser.balanceRub)}
                  </div>
                  <p style={{ fontSize: 14, marginBottom: 12 }}>{MANUAL_PAYMENT_TEXT}</p>
                  <a
                    href={TELEGRAM_PAYMENT_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mc-btn mc-btn--primary mc-btn--sm"
                  >
                    Пополнить через @millex <ExternalLink size={14} />
                  </a>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (requestPayout(Number(payoutAmt), payoutDest)) {
                      setPayoutDest('');
                    }
                  }}
                  className="mc-panel"
                  style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  <div style={{ fontWeight: 700, fontSize: 15 }}>Запрос на вывод реферальных средств</div>
                  <div className="mc-grid-2">
                    <Input
                      label="Сумма (₽)"
                      type="number"
                      value={payoutAmt}
                      onChange={(e) => setPayoutAmt(e.target.value)}
                    />
                    <Input
                      label="Реквизиты (Telegram / карта)"
                      value={payoutDest}
                      onChange={(e) => setPayoutDest(e.target.value)}
                      placeholder="@username или номер счёта"
                      required
                    />
                  </div>
                  <Button type="submit" variant="secondary" size="sm" style={{ alignSelf: 'flex-start' }}>
                    Отправить заявку
                  </Button>
                </form>

                <div className="mc-table-wrap">
                  <table className="mc-table">
                    <thead>
                      <tr>
                        <th>Дата</th>
                        <th>Операция</th>
                        <th>Сумма</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userTxs.map((tx) => (
                        <tr key={tx.id}>
                          <td className="mc-mono">{tx.createdAt}</td>
                          <td>{tx.note}</td>
                          <td
                            className="mc-mono"
                            style={{
                              color: tx.amountRub >= 0 ? 'var(--mc-accent-emerald)' : 'var(--mc-text-primary)',
                              fontWeight: 700,
                            }}
                          >
                            {tx.amountRub >= 0 ? `+${formatRub(tx.amountRub)}` : formatRub(tx.amountRub)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSection === 'orders' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>История покупок</h1>
                {userOrders.length === 0 ? (
                  <p className="mc-muted">У вас пока нет покупок.</p>
                ) : (
                  <div className="mc-table-wrap">
                    <table className="mc-table">
                      <thead>
                        <tr>
                          <th>Заказ</th>
                          <th>Дата</th>
                          <th>Сумма</th>
                          <th>Статус</th>
                          <th>Действие</th>
                        </tr>
                      </thead>
                      <tbody>
                        {userOrders.map((ord) => (
                          <tr key={ord.id}>
                            <td className="mc-mono">{ord.id}</td>
                            <td className="mc-mono">{ord.createdAt}</td>
                            <td className="mc-mono">{formatRub(ord.totalRub)}</td>
                            <td>
                              <span
                                className={`mc-badge ${
                                  ord.status === 'paid'
                                    ? 'mc-badge--undetected'
                                    : ord.status === 'pending_manual'
                                    ? 'mc-badge--on_update'
                                    : 'mc-badge--risk'
                                }`}
                              >
                                {ord.status === 'paid'
                                  ? 'Оплачен'
                                  : ord.status === 'pending_manual'
                                  ? 'Ожидает @millex'
                                  : 'Отменён'}
                              </span>
                            </td>
                            <td>
                              {ord.status === 'paid' ? (
                                <Link to={`/delivery/${ord.id}`} className="mc-btn mc-btn--secondary mc-btn--sm">
                                  Ключи
                                </Link>
                              ) : (
                                <Link to={`/payment-status?order=${ord.id}`} className="mc-btn mc-btn--ghost mc-btn--sm">
                                  Статус
                                </Link>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeSection === 'bonuses' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Бонусы и накопительная скидка</h1>
                <div className="mc-panel">
                  <div style={{ fontSize: 14, fontWeight: 700 }}>
                    Ваша постоянная скидка по рангу «{currentRank.name}»: {currentRank.discountPercent}%
                  </div>
                  <p className="mc-muted" style={{ fontSize: 13.5, marginTop: 6 }}>
                    Скидка применяется автоматически к новым заказам и суммируется с промокодами согласно приоритету акций.
                  </p>
                </div>
                <Link to="/bonuses" className="mc-btn mc-btn--primary" style={{ alignSelf: 'flex-start' }}>
                  Смотреть активные промокоды
                </Link>
              </div>
            )}

            {activeSection === 'referrals' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Реферальная программа</h1>
                <div className="mc-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                  <div>
                    <div className="mc-subtle" style={{ fontSize: 12 }}>Ваша ссылка</div>
                    <code className="mc-mono" style={{ fontSize: 13, color: 'var(--mc-accent)' }}>{refLink}</code>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={async () => {
                      await navigator.clipboard.writeText(refLink).catch(() => {});
                      toast.success('Ссылка скопирована');
                    }}
                  >
                    <Copy size={14} /> Копировать
                  </Button>
                </div>
                <div className="mc-table-wrap">
                  <table className="mc-table">
                    <thead>
                      <tr>
                        <th>Дата</th>
                        <th>Приглашённый</th>
                        <th>Заказ</th>
                        <th>Бонус</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userRefs.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="mc-muted">Приглашённых покупок пока нет</td>
                        </tr>
                      ) : (
                        userRefs.map((r) => (
                          <tr key={r.id}>
                            <td className="mc-mono">{r.createdAt}</td>
                            <td>{r.invitedEmail}</td>
                            <td className="mc-mono">{r.orderId}</td>
                            <td className="mc-mono" style={{ color: 'var(--mc-accent-emerald)' }}>
                              +{formatRub(r.rewardRub)}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSection === 'ranks' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Ваш ранг и шкала</h1>
                <div className="mc-grid-2">
                  {data.ranks.map((r) => (
                    <RankCard
                      key={r.id}
                      rank={r}
                      active={r.id === currentRank.id}
                      unlocked={currentUser.lifetimeSpentRub >= r.minSpentRub}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'settings' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateUserProfile({ nickname, telegram });
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 460 }}
              >
                <h1 className="mc-display" style={{ fontSize: 24 }}>Настройки профиля</h1>
                <Input
                  label="Отображаемый ник"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  required
                />
                <Input
                  label="Telegram для уведомлений"
                  value={telegram}
                  onChange={(e) => setTelegram(e.target.value)}
                  placeholder="@username"
                />
                <Button type="submit" variant="primary" style={{ alignSelf: 'flex-start' }}>
                  Сохранить изменения
                </Button>
              </form>
            )}

            {activeSection === '2fa' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 520 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>
                  Двухфакторная аутентификация (Google Authenticator)
                </h1>
                <div className="mc-panel">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontWeight: 700 }}>Статус защиты:</span>
                    <span className={`mc-badge ${currentUser.twoFactorEnabled ? 'mc-badge--undetected' : 'mc-badge--on_update'}`}>
                      {currentUser.twoFactorEnabled ? 'Включена' : 'Отключена'}
                    </span>
                  </div>
                  <p className="mc-muted" style={{ fontSize: 13.5 }}>
                    Секретный ключ для привязки в приложении Google Authenticator:{' '}
                    <code className="mc-mono" style={{ color: 'var(--mc-accent)' }}>
                      {currentUser.twoFactorSecret}
                    </code>
                  </p>
                </div>
                <Button
                  variant={currentUser.twoFactorEnabled ? 'danger' : 'primary'}
                  onClick={() => toggleTwoFactor(!currentUser.twoFactorEnabled)}
                  style={{ alignSelf: 'flex-start' }}
                >
                  <Award size={16} />
                  {currentUser.twoFactorEnabled ? 'Отключить 2FA' : 'Включить Google Authenticator 2FA'}
                </Button>
              </div>
            )}
          </section>
        </div>
      </div>

      <ConfirmDialog
        open={logoutConfirm}
        onClose={() => setLogoutConfirm(false)}
        onConfirm={() => {
          logout();
          navigate('/');
        }}
        title="Выйти из аккаунта?"
        description="Вы всегда можете снова войти со своим email и паролем."
        confirmLabel="Выйти"
        danger
      />
    </main>
  );
}
