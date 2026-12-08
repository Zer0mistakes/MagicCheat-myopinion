import { Link } from 'react-router-dom';

export function MagicLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to="/"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        flexShrink: 0,
      }}
      aria-label="MAGICCHEAT — На главную"
    >
      <svg className="mc-logo-svg" width="30" height="30" viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <circle
          cx="32"
          cy="32"
          r="28"
          stroke="var(--mc-accent)"
          strokeOpacity="0.4"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <polygon
          points="32,8 50,24 43,52 21,52 14,24"
          fill="var(--mc-accent-soft)"
          stroke="var(--mc-accent)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M32 14L41 27L32 47L23 27L32 14Z"
          fill="var(--mc-accent-strong)"
          fillOpacity="0.85"
        />
        <circle cx="32" cy="27" r="3" fill="var(--mc-accent-emerald)" />
      </svg>
      {!compact && (
        <span
          className="mc-display mc-logo-text"
          style={{
            fontSize: 16,
            letterSpacing: '0.02em',
            color: 'var(--mc-text-primary)',
          }}
        >
          MAGIC<span style={{ color: 'var(--mc-accent)' }}>CHEAT</span>
        </span>
      )}
    </Link>
  );
}
