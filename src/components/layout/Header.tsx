import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  LifeBuoy,
  Menu,
  Search,
  Shield,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { MagicLogo } from '../brand/MagicLogo';
import { SearchOverlay } from './SearchOverlay';

const NAV_LINKS = [
  { to: '/catalog', label: 'Каталог' },
  { to: '/statuses', label: 'Статусы' },
  { to: '/accounts', label: 'Аккаунты' },
  { to: '/instructions', label: 'Инструкции' },
  { to: '/ranks', label: 'Ранги' },
  { to: '/referral', label: 'Рефералка' },
  { to: '/partnership', label: 'Партнёрам' },
  { to: '/blog', label: 'Блог' },
];

export function Header({
  onOpenSupport,
}: {
  onOpenSupport: () => void;
}) {
  const { data, currentUser } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const cartCount = data.cart.reduce((s, item) => s + item.quantity, 0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 70,
          height: 'var(--mc-header-h)',
          background: 'var(--mc-bg-glass)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--mc-border-subtle)',
        }}
      >
        <div
          className="mc-container-wide mc-header-inner"
          style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div style={{ minWidth: 0, flexShrink: 0 }}>
            <MagicLogo />
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Основная навигация"
            className="mc-desktop-nav"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              flexWrap: 'nowrap',
              minWidth: 0,
            }}
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                style={({ isActive }) => ({
                  padding: '6px 8px',
                  borderRadius: 'var(--mc-radius-pill)',
                  fontSize: 12.5,
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  color: isActive ? 'var(--mc-text-primary)' : 'var(--mc-text-secondary)',
                  background: isActive ? 'var(--mc-accent-soft)' : 'transparent',
                  border: isActive ? '1px solid var(--mc-border-card)' : '1px solid transparent',
                })}
              >
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={onOpenSupport}
              style={{
                padding: '6px 8px',
                borderRadius: 'var(--mc-radius-pill)',
                fontSize: 12.5,
                fontWeight: 700,
                color: 'var(--mc-text-secondary)',
                whiteSpace: 'nowrap',
              }}
            >
              Поддержка
            </button>
          </nav>

          {/* Actions */}
          <div className="mc-header-actions" style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Поиск"
              className="mc-btn mc-btn--ghost mc-btn--sm mc-header-action"
            >
              <Search size={15} />
              <span className="mc-hide-compact mc-mono" style={{ fontSize: 11 }}>
                Ctrl+K
              </span>
            </button>

            <Link
              to="/cart"
              aria-label="Корзина"
              className="mc-btn mc-btn--ghost mc-btn--sm mc-header-action"
              style={{ position: 'relative' }}
            >
              <ShoppingBag size={15} />
              {cartCount > 0 && (
                <span
                  className="mc-mono"
                  style={{
                    fontSize: 11,
                    padding: '1px 5px',
                    borderRadius: 'var(--mc-radius-pill)',
                    background: 'var(--mc-accent-strong)',
                    color: 'var(--mc-text-primary)',
                  }}
                >
                  {cartCount}
                </span>
              )}
            </Link>

            {currentUser?.role === 'admin' && (
              <Link
                to="/admin"
                className="mc-btn mc-btn--secondary mc-btn--sm mc-hide-mobile mc-header-action"
                title="Панель администратора"
              >
                <Shield size={14} color="var(--mc-accent)" /> Админка
              </Link>
            )}

            {currentUser ? (
              <Link
                to="/profile"
                className="mc-btn mc-btn--primary mc-btn--sm mc-header-action mc-hide-xs"
                style={{ maxWidth: 140 }}
                title={currentUser.nickname}
              >
                <User size={14} style={{ flexShrink: 0 }} />
                <span
                  style={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {currentUser.nickname}
                </span>
              </Link>
            ) : (
              <Link to="/auth/login" className="mc-btn mc-btn--primary mc-btn--sm mc-header-action mc-hide-xs">
                <User size={14} />
                <span>Войти</span>
              </Link>
            )}

            <button
              type="button"
              aria-label="Меню"
              aria-expanded={mobileOpen}
              className="mc-mobile-burger"
              onClick={() => setMobileOpen((v) => !v)}
              style={{
                width: 36,
                height: 36,
                borderRadius: 'var(--mc-radius-sm)',
                border: '1px solid var(--mc-border-card)',
                background: 'var(--mc-bg-card)',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer rendered outside backdrop-filter header to avoid stacking-context occlusion */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-label="Мобильное меню"
          style={{
            position: 'fixed',
            top: 'var(--mc-header-h)',
            left: 0,
            right: 0,
            bottom: 0,
            background: 'var(--mc-bg-void)',
            padding: 18,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            zIndex: 80,
          }}
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="mc-card"
              style={{ padding: '12px 16px', fontWeight: 700, borderRadius: 'var(--mc-radius-md)' }}
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenSupport();
            }}
            className="mc-card"
            style={{
              padding: '12px 16px',
              fontWeight: 700,
              borderRadius: 'var(--mc-radius-md)',
              textAlign: 'left',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <LifeBuoy size={16} color="var(--mc-accent)" /> Поддержка
          </button>
          <Link
            to="/bonuses"
            onClick={() => setMobileOpen(false)}
            className="mc-card"
            style={{ padding: '12px 16px', fontWeight: 700, borderRadius: 'var(--mc-radius-md)' }}
          >
            Накопительные бонусы и акции
          </Link>
          {currentUser?.role === 'admin' && (
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="mc-btn mc-btn--secondary"
            >
              <Shield size={16} /> Админ-панель
            </Link>
          )}
          <Link
            to={currentUser ? '/profile' : '/auth/login'}
            onClick={() => setMobileOpen(false)}
            className="mc-btn mc-btn--primary"
          >
            <User size={16} /> {currentUser ? `Профиль: ${currentUser.nickname}` : 'Войти в аккаунт'}
          </Link>
        </div>
      )}

      <style>{`
        .mc-mobile-burger { display: none; }
        .mc-header-action { padding-inline: 10px !important; min-height: 36px !important; }
        @media (max-width: 1480px) {
          .mc-hide-compact { display: none !important; }
        }
        @media (max-width: 1240px) {
          .mc-desktop-nav { display: none !important; }
          .mc-mobile-burger { display: inline-flex !important; }
        }
        @media (max-width: 640px) {
          .mc-hide-mobile { display: none !important; }
          .mc-hide-xs { display: none !important; }
          .mc-logo-text { font-size: 14px !important; }
          .mc-header-inner { padding-inline: 12px !important; gap: 8px !important; }
          .mc-header-action { padding-inline: 9px !important; min-width: 34px !important; }
        }
        @media (max-width: 420px) {
          .mc-logo-svg { width: 24px !important; height: 24px !important; }
          .mc-logo-text { font-size: 12px !important; }
          .mc-header-inner { padding-inline: 10px !important; gap: 6px !important; }
          .mc-header-actions { gap: 4px !important; }
          .mc-header-action { padding-inline: 7px !important; min-width: 30px !important; min-height: 32px !important; }
          .mc-mobile-burger { width: 32px !important; height: 32px !important; }
        }
      `}</style>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
