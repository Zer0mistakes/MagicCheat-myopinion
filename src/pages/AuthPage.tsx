import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { KeyRound, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { IS_DEMO_MODE } from '../api/client';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { SeoHead } from '../components/ui/SeoHead';

export type AuthMode = 'login' | 'register' | 'forgot' | 'reset';

export function AuthPage({ mode }: { mode: AuthMode }) {
  const {
    data,
    login,
    register,
    demoSignIn,
    requestPasswordReset,
    resetPassword,
  } = useStore();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [refCode, setRefCode] = useState(
    params.get('ref') || data.pendingReferralCode || ''
  );
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [needs2fa, setNeeds2fa] = useState(false);
  const [resetToken, setResetToken] = useState(params.get('token') || '');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'login') {
      const res = login(email, password, needs2fa ? twoFactorCode : undefined);
      if (res.needs2fa && !needs2fa) {
        setNeeds2fa(true);
        return;
      }
      if (!res.ok) {
        setError(res.error || 'Ошибка входа');
        return;
      }
      navigate('/profile');
      return;
    }

    if (mode === 'register') {
      const res = register(nickname, email, password, refCode);
      if (!res.ok) {
        setError(res.error || 'Ошибка регистрации');
        return;
      }
      navigate('/profile');
      return;
    }

    if (mode === 'forgot') {
      if (requestPasswordReset(email)) {
        navigate('/auth/reset?token=MC-RESET-2026');
      }
      return;
    }

    if (mode === 'reset') {
      if (resetPassword(resetToken, password)) {
        navigate('/auth/login');
      }
    }
  };

  return (
    <main className="mc-page">
      <SeoHead
        title="Авторизация — MAGICCHEAT"
        description="Вход, регистрация, восстановление пароля и двухфакторная аутентификация MAGICCHEAT."
        canonicalPath={`/auth/${mode}`}
        noindex
      />
      <div className="mc-container" style={{ maxWidth: 500 }}>
        <div className="mc-card" style={{ padding: 28 }}>
          <div className="mc-eyebrow">
            <Sparkles size={14} /> Личный аккаунт
          </div>
          <h1 className="mc-display" style={{ fontSize: 26, marginBottom: 6 }}>
            {mode === 'login' && 'Вход в MAGICCHEAT'}
            {mode === 'register' && 'Регистрация'}
            {mode === 'forgot' && 'Восстановление пароля'}
            {mode === 'reset' && 'Сброс пароля'}
          </h1>
          <p className="mc-muted" style={{ fontSize: 13.5, marginBottom: 20 }}>
            {mode === 'login' && 'Доступ к заказам, ключам, балансу и накопительным рангам.'}
            {mode === 'register' && 'Создайте аккаунт и начните копить скидку до 15%.'}
            {mode === 'forgot' && 'Укажите email — мы подготовим токен для сброса.'}
            {mode === 'reset' && 'Введите токен восстановления и новый пароль.'}
          </p>

          {error && (
            <div
              className="mc-panel"
              style={{
                padding: 12,
                marginBottom: 14,
                background: 'var(--mc-status-risk-bg)',
                borderColor: 'var(--mc-status-risk-border)',
                color: 'var(--mc-status-risk)',
                fontSize: 13,
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {mode === 'register' && (
              <Input
                label="Никнейм"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Arkanist"
                required
              />
            )}

            {(mode === 'login' || mode === 'register' || mode === 'forgot') && (
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mage@magiccheat.market"
                required
              />
            )}

            {mode === 'reset' && (
              <Input
                label="Токен сброса"
                value={resetToken}
                onChange={(e) => setResetToken(e.target.value)}
                placeholder="MC-RESET-2026"
                required
              />
            )}

            {(mode === 'login' || mode === 'register' || mode === 'reset') && (
              <Input
                label={mode === 'reset' ? 'Новый пароль' : 'Пароль'}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Минимум 6 символов"
                required
              />
            )}

            {mode === 'register' && (
              <Input
                label="Реферальный код (если есть)"
                value={refCode}
                onChange={(e) => setRefCode(e.target.value)}
                placeholder="Например: ARCANE77"
              />
            )}

            {mode === 'login' && needs2fa && (
              <Input
                label="Код Google Authenticator (6 цифр)"
                value={twoFactorCode}
                onChange={(e) => setTwoFactorCode(e.target.value)}
                placeholder="123456"
                required
              />
            )}

            <Button type="submit" variant="primary" size="lg" fullWidth>
              <KeyRound size={16} />
              {mode === 'login' && (needs2fa ? 'Подтвердить 2FA и войти' : 'Войти')}
              {mode === 'register' && 'Создать аккаунт'}
              {mode === 'forgot' && 'Получить токен сброса'}
              {mode === 'reset' && 'Сохранить новый пароль'}
            </Button>
          </form>

          {/* Navigation between auth modes */}
          <div
            style={{
              marginTop: 18,
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 8,
              fontSize: 13,
            }}
          >
            {mode !== 'login' ? (
              <Link to="/auth/login" style={{ color: 'var(--mc-accent)' }}>
                Уже есть аккаунт? Войти
              </Link>
            ) : (
              <Link to="/auth/register" style={{ color: 'var(--mc-accent)' }}>
                Создать аккаунт
              </Link>
            )}
            {mode === 'login' && (
              <Link to="/auth/forgot" className="mc-muted">
                Забыли пароль?
              </Link>
            )}
          </div>

          {/* Quick Demo Access (DEV only) */}
          {IS_DEMO_MODE && (
            <div
              style={{
                marginTop: 22,
                paddingTop: 18,
                borderTop: '1px solid var(--mc-border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div className="mc-subtle" style={{ fontSize: 12, fontWeight: 700 }}>
                Быстрый тестовый вход (только режим разработки):
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    demoSignIn('user');
                    navigate('/profile');
                  }}
                >
                  <UserCheck size={14} /> Демо-игрок
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    demoSignIn('admin');
                    navigate('/admin');
                  }}
                >
                  <ShieldCheck size={14} /> Демо-админ
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
