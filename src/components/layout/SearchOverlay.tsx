import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Modal } from '../ui/Modal';
import { StatusBadge } from '../ui/NavigationUI';

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { data } = useStore();
  const [query, setQuery] = useState('');

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  const q = query.trim().toLowerCase();

  const matchedGames = useMemo(() => {
    if (!q) return data.games.slice(0, 4);
    return data.games
      .filter((g) => g.name.toLowerCase().includes(q) || g.genre.toLowerCase().includes(q))
      .slice(0, 5);
  }, [data.games, q]);

  const matchedProducts = useMemo(() => {
    if (!q) return data.products.filter((p) => p.isFeatured).slice(0, 4);
    return data.products
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.gameName.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [data.products, q]);

  const matchedPosts = useMemo(() => {
    if (!q) return [];
    return data.posts
      .filter((p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
      .slice(0, 3);
  }, [data.posts, q]);

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Поиск по MAGICCHEAT"
      subtitle="Игры, артефакты, статусы и статьи блога"
      maxWidth={680}
    >
      <div style={{ position: 'relative', marginBottom: 18 }}>
        <Search
          size={18}
          color="var(--mc-text-muted)"
          style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
        />
        <input
          autoFocus
          className="mc-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Например: CS2, Grimoire, Rust, Tarkov..."
          style={{ paddingLeft: 42 }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {matchedGames.length > 0 && (
          <div>
            <div style={{ fontSize: 12, color: 'var(--mc-text-muted)', marginBottom: 8, fontWeight: 700 }}>
              Игры
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {matchedGames.map((game) => (
                <Link
                  key={game.id}
                  to={`/games/${game.slug}`}
                  onClick={handleClose}
                  className="mc-btn mc-btn--secondary mc-btn--sm"
                >
                  {game.runeSymbol} {game.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        {matchedProducts.length > 0 && (
          <div>
            <div style={{ fontSize: 12, color: 'var(--mc-text-muted)', marginBottom: 8, fontWeight: 700 }}>
              Товары
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {matchedProducts.map((prod) => (
                <Link
                  key={prod.id}
                  to={`/product/${prod.slug}`}
                  onClick={handleClose}
                  className="mc-card mc-card-interactive"
                  style={{
                    padding: '10px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    borderRadius: 'var(--mc-radius-md)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{prod.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--mc-text-muted)' }}>{prod.gameName}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <StatusBadge status={prod.status} />
                    <ArrowRight size={15} color="var(--mc-accent)" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {matchedPosts.length > 0 && (
          <div>
            <div style={{ fontSize: 12, color: 'var(--mc-text-muted)', marginBottom: 8, fontWeight: 700 }}>
              Блог
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {matchedPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  onClick={handleClose}
                  style={{
                    padding: '8px 12px',
                    borderRadius: 'var(--mc-radius-sm)',
                    border: '1px solid var(--mc-border-subtle)',
                    fontSize: 13,
                  }}
                >
                  {post.title}
                </Link>
              ))}
            </div>
          </div>
        )}

        {matchedGames.length === 0 && matchedProducts.length === 0 && matchedPosts.length === 0 && (
          <p className="mc-muted" style={{ textAlign: 'center', paddingBlock: 18 }}>
            По запросу «{query}» ничего не найдено.
          </p>
        )}
      </div>
    </Modal>
  );
}
