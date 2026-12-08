import { AlertTriangle, Sparkles } from 'lucide-react';
import { Button } from './Button';

export function Loader({ label = 'Загружаем каталог...' }: { label?: string }) {
  return (
    <div
      className="mc-card"
      style={{
        padding: 40,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
        textAlign: 'center',
      }}
    >
      <span
        className="mc-spinner"
        style={{ width: 32, height: 32, borderWidth: 3 }}
        aria-hidden="true"
      />
      <p className="mc-muted" style={{ fontSize: 14 }}>
        {label}
      </p>
    </div>
  );
}

export function EmptyState({
  title = 'Ничего не найдено',
  description = 'Попробуйте изменить поисковый запрос или сбросить фильтры.',
  actionLabel,
  onAction,
}: {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div
      className="mc-card"
      style={{
        padding: 42,
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: 'var(--mc-accent-soft)',
          border: '1px solid var(--mc-border-card)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--mc-accent)',
        }}
      >
        <Sparkles size={22} />
      </div>
      <h3 className="mc-display" style={{ fontSize: 18 }}>
        {title}
      </h3>
      <p className="mc-muted" style={{ maxWidth: 420, fontSize: 14 }}>
        {description}
      </p>
      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction} style={{ marginTop: 6 }}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function ErrorState({
  title = 'Не удалось загрузить раздел',
  description = 'Проверьте соединение или повторите попытку чуть позже.',
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div
      className="mc-card"
      style={{
        padding: 38,
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 12,
        borderColor: 'var(--mc-status-risk-border)',
      }}
    >
      <AlertTriangle size={28} color="var(--mc-status-risk)" />
      <h3 className="mc-display" style={{ fontSize: 18 }}>
        {title}
      </h3>
      <p className="mc-muted" style={{ maxWidth: 440, fontSize: 14 }}>
        {description}
      </p>
      {onRetry && (
        <Button variant="danger" size="sm" onClick={onRetry}>
          Повторить запрос
        </Button>
      )}
    </div>
  );
}
