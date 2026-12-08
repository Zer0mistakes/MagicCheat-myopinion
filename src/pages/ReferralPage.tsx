import { Link } from 'react-router-dom';
import { Copy, Gift, ShieldCheck, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import { REFERRAL_RATE_PERCENT } from '../data/seed';
import { formatRub } from '../api/client';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { Breadcrumb } from '../components/ui/NavigationUI';
import { SeoHead } from '../components/ui/SeoHead';

export function ReferralPage() {
  const { currentUser, data } = useStore();
  const refCode = currentUser?.referralCode || 'ARCANE77';
  const refLink = `${window.location.origin}/#/auth/register?ref=${refCode}`;

  const userReferrals = currentUser
    ? data.referrals.filter((r) => r.referrerUserId === currentUser.id)
    : [];
  const totalEarned = userReferrals.reduce((s, r) => s + r.rewardRub, 0);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(refLink);
      toast.success('Реферальная ссылка скопирована');
    } catch {
      toast.success(`Ссылка: ${refLink}`);
    }
  };

  return (
    <main className="mc-page">
      <SeoHead
        title="Реферальная программа 5% — MAGICCHEAT"
        description="Приглашайте друзей по реферальной ссылке MAGICCHEAT и получайте 5% с их подтверждённых покупок."
        canonicalPath="/referral"
      />
      <div className="mc-container">
        <Breadcrumb items={[{ label: 'Главная', to: '/' }, { label: 'Реферальная программа' }]} />

        <div className="mc-card" style={{ padding: 'clamp(22px, 3.5vw, 38px)', marginBottom: 28 }}>
          <div className="mc-eyebrow">Ставка вознаграждения {REFERRAL_RATE_PERCENT}%</div>
          <h1 className="mc-display-gradient" style={{ fontSize: 'clamp(28px, 3.8vw, 42px)' }}>
            Реферальная программа MAGICCHEAT
          </h1>
          <p className="mc-muted" style={{ maxWidth: 680, marginTop: 12, fontSize: 15.5 }}>
            Делитесь персональной ссылкой с друзьями. Код автоматически сохраняется при регистрации, а
            после подтверждённой покупки вы получаете {REFERRAL_RATE_PERCENT}% на баланс с защитой от
            повторного начисления.
          </p>

          <div
            className="mc-panel"
            style={{
              marginTop: 22,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div style={{ flex: '1 1 280px', overflow: 'hidden' }}>
              <div style={{ fontSize: 12, color: 'var(--mc-text-muted)' }}>
                {currentUser ? 'Ваша персональная ссылка' : 'Демо-ссылка (войдите для персонального кода)'}
              </div>
              <div
                className="mc-mono"
                style={{ fontSize: 13.5, color: 'var(--mc-accent)', wordBreak: 'break-all', marginTop: 4 }}
              >
                {refLink}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <Button variant="primary" onClick={copyLink}>
                <Copy size={15} /> Скопировать ссылку
              </Button>
              {!currentUser && (
                <Link to="/auth/register" className="mc-btn mc-btn--secondary">
                  Создать аккаунт
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="mc-grid-3" style={{ marginBottom: 28 }}>
          <div className="mc-card" style={{ padding: 20 }}>
            <Users size={20} color="var(--mc-accent)" />
            <h2 className="mc-display" style={{ fontSize: 18, marginTop: 10 }}>Закрепление при регистрации</h2>
            <p className="mc-muted" style={{ fontSize: 13.5, marginTop: 6 }}>
              Параметр ?ref=CODE сохраняется в профиле приглашённого пользователя сразу при создании учётной записи.
            </p>
          </div>
          <div className="mc-card" style={{ padding: 20 }}>
            <Gift size={20} color="var(--mc-accent-emerald)" />
            <h2 className="mc-display" style={{ fontSize: 18, marginTop: 10 }}>Начисление {REFERRAL_RATE_PERCENT}%</h2>
            <p className="mc-muted" style={{ fontSize: 13.5, marginTop: 6 }}>
              Бонус зачисляется после подтверждения оплаты заказа и доступен для оплаты любых сборок или вывода.
            </p>
          </div>
          <div className="mc-card" style={{ padding: 20 }}>
            <ShieldCheck size={20} color="var(--mc-accent-blue)" />
            <h2 className="mc-display" style={{ fontSize: 18, marginTop: 10 }}>Защита от дублирования</h2>
            <p className="mc-muted" style={{ fontSize: 13.5, marginTop: 6 }}>
              Каждый заказ проверяется на повторное начисление и отмену возврата.
            </p>
          </div>
        </div>

        {currentUser && (
          <div className="mc-card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
              <h2 className="mc-display" style={{ fontSize: 20 }}>Ваши начисления</h2>
              <span className="mc-mono" style={{ color: 'var(--mc-accent-emerald)', fontWeight: 700 }}>
                Всего заработано: {formatRub(totalEarned)}
              </span>
            </div>
            {userReferrals.length === 0 ? (
              <p className="mc-muted" style={{ fontSize: 14 }}>
                Пока нет приглашённых покупок. Поделитесь ссылкой выше.
              </p>
            ) : (
              <div className="mc-table-wrap">
                <table className="mc-table">
                  <thead>
                    <tr>
                      <th>Дата</th>
                      <th>Пользователь</th>
                      <th>Заказ</th>
                      <th>Сумма</th>
                      <th>Бонус 5%</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userReferrals.map((r) => (
                      <tr key={r.id}>
                        <td className="mc-mono">{r.createdAt}</td>
                        <td>{r.invitedEmail}</td>
                        <td className="mc-mono">{r.orderId}</td>
                        <td className="mc-mono">{formatRub(r.orderAmountRub)}</td>
                        <td className="mc-mono" style={{ color: 'var(--mc-accent-emerald)', fontWeight: 700 }}>
                          +{formatRub(r.rewardRub)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
