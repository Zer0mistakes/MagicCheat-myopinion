import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Game } from '../../types/domain';
import { ArcaneArtworkBanner } from '../brand/ArcaneVisual';

export function GameCard({ game, productCount }: { game: Game; productCount: number }) {
  return (
    <Link
      to={`/games/${game.slug}`}
      className="mc-card mc-card-interactive"
      style={{
        display: 'flex',
        flexDirection: 'column',
        padding: 14,
        gap: 14,
      }}
    >
      <ArcaneArtworkBanner
        coverImage={game.coverImage}
        subtitle={game.genre}
        theme={game.sigilTheme}
        height={162}
        showTitle={false}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
        <h3 className="mc-display" style={{ fontSize: 21 }}>
          {game.name}
        </h3>
        <p className="mc-muted" style={{ fontSize: 13.5 }}>
          {game.shortDesc}
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 12,
          borderTop: '1px solid var(--mc-border-subtle)',
          fontSize: 13,
        }}
      >
        <span className="mc-mono" style={{ color: 'var(--mc-accent)', fontWeight: 700 }}>
          Предложений: {productCount}
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            color: 'var(--mc-text-primary)',
            fontWeight: 700,
          }}
        >
          Открыть <ArrowUpRight size={15} />
        </span>
      </div>
    </Link>
  );
}
