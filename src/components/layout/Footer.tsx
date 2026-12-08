import { Link } from 'react-router-dom';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { DISCORD_URL, TELEGRAM_HANDLE, TELEGRAM_PAYMENT_URL } from '../../data/seed';
import { MagicLogo } from '../brand/MagicLogo';

export function Footer({ onOpenSupport }: { onOpenSupport: () => void }) {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--mc-border-subtle)',
        background: 'var(--mc-bg-surface)',
        paddingBlock: 48,
      }}
    >
      <div className="mc-container">
        <div className="mc-grid-4" style={{ gap: 28 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <MagicLogo />
            <p className="mc-muted" style={{ fontSize: 13.5 }}>
              MAGICCHEAT — премиальный магазин цифровых игровых продуктов, сборок и аккаунтов с
              арканной эстетикой, прозрачными статусами и системой рангов до 15%.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a
                href={TELEGRAM_PAYMENT_URL}
                target="_blank"
                rel="noreferrer"
                className="mc-btn mc-btn--secondary mc-btn--sm"
              >
                Telegram {TELEGRAM_HANDLE} <ExternalLink size={13} />
              </a>
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noreferrer"
                className="mc-btn mc-btn--ghost mc-btn--sm"
              >
                Discord <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: 13.5 }}>
            <div className="mc-display" style={{ fontSize: 14, marginBottom: 4 }}>
              Навигация
            </div>
            <Link to="/catalog" className="mc-muted">Каталог игр</Link>
            <Link to="/statuses" className="mc-muted">Статусы программ</Link>
            <Link to="/accounts" className="mc-muted">Игровые аккаунты</Link>
            <Link to="/instructions" className="mc-muted">Инструкции</Link>
            <Link to="/blog" className="mc-muted">Блог и гайды</Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: 13.5 }}>
            <div className="mc-display" style={{ fontSize: 14, marginBottom: 4 }}>
              Орден и бонусы
            </div>
            <Link to="/ranks" className="mc-muted">Система рангов</Link>
            <Link to="/bonuses" className="mc-muted">Накопительные бонусы</Link>
            <Link to="/referral" className="mc-muted">Реферальная программа</Link>
            <Link to="/partnership" className="mc-muted">Медиа-партнёрство</Link>
            <Link to="/support" className="mc-muted">Центр поддержки</Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: 13.5 }}>
            <div className="mc-display" style={{ fontSize: 14, marginBottom: 4 }}>
              Документы и связь
            </div>
            <Link to="/terms" className="mc-muted">Пользовательское соглашение</Link>
            <Link to="/privacy" className="mc-muted">Политика конфиденциальности</Link>
            <Link to="/cookie" className="mc-muted">Политика cookie-файлов</Link>
            <button
              type="button"
              onClick={onOpenSupport}
              className="mc-btn mc-btn--ghost mc-btn--sm"
              style={{ alignSelf: 'flex-start', marginTop: 6 }}
            >
              <MessageCircle size={14} /> Открыть поддержку
            </button>
          </div>
        </div>

        <div
          style={{
            marginTop: 34,
            paddingTop: 20,
            borderTop: '1px solid var(--mc-border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 12,
            fontSize: 12.5,
            color: 'var(--mc-text-muted)',
          }}
        >
          <span>© 2026 MAGICCHEAT. Все права защищены.</span>
          <span>
            Оплата и пополнение через ЛС Telegram:{' '}
            <a href={TELEGRAM_PAYMENT_URL} target="_blank" rel="noreferrer" style={{ color: 'var(--mc-accent)' }}>
              {TELEGRAM_HANDLE}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
