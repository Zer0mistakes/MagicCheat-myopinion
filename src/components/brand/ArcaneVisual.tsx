import { assetUrl } from '../../utils/assetUrl';
import type { SigilTheme } from '../../types/domain';

const THEME_TOKEN_MAP: Record<SigilTheme, { soft: string }> = {
  violet: { soft: 'var(--mc-accent-soft)' },
  emerald: { soft: 'var(--mc-accent-emerald-soft)' },
  blue: { soft: 'var(--mc-accent-blue-soft)' },
  amber: { soft: 'var(--mc-status-update-bg)' },
  crimson: { soft: 'var(--mc-status-risk-bg)' },
};

export function ArcaneHeroSigil({
  offset = { x: 0, y: 0 },
}: {
  offset?: { x: number; y: number };
}) {
  return (
    <img
      src={assetUrl('images/hero-character.png')}
      alt="MAGICCHEAT"
      className="mc-hero-figure"
      loading="eager"
      decoding="async"
      style={{
        transform: `translateX(calc(-50% + ${offset.x}px)) translateY(${offset.y}px)`,
        transition: 'transform 0.22s ease-out',
      }}
    />
  );
}

export function ArcaneArtworkBanner({
  coverImage,
  title,
  subtitle,
  theme = 'blue',
  height = 160,
  showTitle = false,
}: {
  coverImage?: string;
  title?: string;
  subtitle?: string;
  theme?: SigilTheme;
  rune?: string;
  height?: number;
  showTitle?: boolean;
  eyebrow?: string;
}) {
  const palette = THEME_TOKEN_MAP[theme];

  return (
    <div
      className="mc-cover-box"
      style={{
        height,
        border: '1px solid var(--mc-border-subtle)',
        background: `radial-gradient(circle at 75% 25%, ${palette.soft}, transparent 65%), var(--mc-bg-surface)`,
      }}
    >
      {coverImage && (
        <img
          src={assetUrl(coverImage)}
          alt={title || subtitle || 'MAGICCHEAT'}
          className="mc-cover-img"
          loading="lazy"
          decoding="async"
        />
      )}
      <div className="mc-cover-gradient" />

      {(showTitle && (title || subtitle)) ? (
        <div
          style={{
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: 14,
            zIndex: 2,
          }}
        >
          {title && (
            <div className="mc-display" style={{ fontSize: 18, color: 'var(--mc-text-primary)' }}>
              {title}
            </div>
          )}
          {subtitle && (
            <div className="mc-muted" style={{ fontSize: 12.5, marginTop: 2 }}>
              {subtitle}
            </div>
          )}
        </div>
      ) : subtitle ? (
        <div
          style={{
            position: 'absolute',
            left: 14,
            bottom: 12,
            zIndex: 2,
            fontSize: 12,
            fontWeight: 700,
            color: 'var(--mc-text-secondary)',
          }}
        >
          {subtitle}
        </div>
      ) : null}
    </div>
  );
}
