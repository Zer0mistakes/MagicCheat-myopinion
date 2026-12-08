import { assetUrl } from '../../utils/assetUrl';
import type { SigilTheme } from '../../types/domain';

const THEME_TOKEN_MAP: Record<SigilTheme, { primary: string; soft: string }> = {
  violet: { primary: 'var(--mc-accent)', soft: 'var(--mc-accent-soft)' },
  emerald: { primary: 'var(--mc-accent-emerald)', soft: 'var(--mc-accent-emerald-soft)' },
  blue: { primary: 'var(--mc-accent-blue)', soft: 'var(--mc-accent-blue-soft)' },
  amber: { primary: 'var(--mc-status-update)', soft: 'var(--mc-status-update-bg)' },
  crimson: { primary: 'var(--mc-status-risk)', soft: 'var(--mc-status-risk-bg)' },
};

export function ArcaneHeroSigil() {
  return (
    <img
      src={assetUrl('images/hero-mage.jpg')}
      alt="MAGICCHEAT"
      className="mc-hero-figure mc-sigil-assemble"
      loading="eager"
      decoding="async"
    />
  );
}

export function ArcaneArtworkBanner({
  coverImage,
  title,
  subtitle,
  theme = 'violet',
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
