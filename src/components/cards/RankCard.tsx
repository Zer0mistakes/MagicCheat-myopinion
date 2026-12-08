import { Check, Crown } from 'lucide-react';
import { formatRub } from '../../api/client';
import type { RankTier } from '../../types/domain';

export function RankCard({
  rank,
  active = false,
  unlocked = false,
}: {
  rank: RankTier;
  active?: boolean;
  unlocked?: boolean;
}) {
  return (
    <div
      className="mc-card mc-card-interactive"
      style={{
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        borderColor: active
          ? 'var(--mc-accent)'
          : unlocked
          ? 'var(--mc-status-undetected-border)'
          : undefined,
        boxShadow: active ? 'var(--mc-glow-accent)' : undefined,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <span className="mc-mono" style={{ fontSize: 12, color: 'var(--mc-text-muted)' }}>
          LVL {rank.level}
        </span>
        {active ? (
          <span className="mc-badge mc-badge--accent">
            <Crown size={12} /> Текущий ранг
          </span>
        ) : unlocked ? (
          <span className="mc-badge mc-badge--undetected">Открыт</span>
        ) : (
          <span className="mc-mono" style={{ fontSize: 12, color: 'var(--mc-text-muted)' }}>
            от {formatRub(rank.minSpentRub)}
          </span>
        )}
      </div>

      <div>
        <h3 className="mc-display" style={{ fontSize: 20 }}>
          {rank.name}
        </h3>
        <div
          className="mc-display mc-mono"
          style={{ fontSize: 26, color: 'var(--mc-accent)', marginTop: 6 }}
        >
          -{rank.discountPercent}%
        </div>
        <p className="mc-muted" style={{ fontSize: 13, marginTop: 6 }}>
          {rank.description}
        </p>
      </div>

      <div
        style={{
          paddingTop: 12,
          borderTop: '1px solid var(--mc-border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          marginTop: 'auto',
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--mc-text-secondary)' }}>
          Порог: {formatRub(rank.minSpentRub)}
        </div>
        {rank.privileges.map((priv) => (
          <div
            key={priv}
            style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 12.5, color: 'var(--mc-text-secondary)' }}
          >
            <Check size={14} color="var(--mc-accent-emerald)" style={{ marginTop: 2, flexShrink: 0 }} />
            <span>{priv}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
