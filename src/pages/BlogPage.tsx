import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ArcaneArtworkBanner } from '../components/brand/ArcaneVisual';
import { Breadcrumb, Pagination } from '../components/ui/NavigationUI';
import { EmptyState } from '../components/ui/States';
import { SeoHead } from '../components/ui/SeoHead';

const PER_PAGE = 6;

export function BlogPage() {
  const { data } = useStore();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все');
  const [page, setPage] = useState(1);

  const categories = useMemo(
    () => ['Все', ...Array.from(new Set(data.posts.map((p) => p.category)))],
    [data.posts]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.posts.filter((post) => {
      const matchCat = category === 'Все' || post.category === category;
      const matchQ =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [category, data.posts, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentItems = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <main className="mc-page">
      <SeoHead
        title="Блог MAGICCHEAT — гайды, обновления и новости"
        description="Статьи о системе рангов, настройке Windows, мониторинге статусов и новостях каталога MAGICCHEAT."
        canonicalPath="/blog"
      />
      <div className="mc-container">
        <Breadcrumb items={[{ label: 'Главная', to: '/' }, { label: 'Блог' }]} />

        <div className="mc-section-head">
          <div>
            <div className="mc-eyebrow">Статьи и обновления</div>
            <h1 className="mc-display" style={{ fontSize: 'clamp(28px, 3.5vw, 40px)' }}>
              Блог MAGICCHEAT
            </h1>
          </div>
          <span className="mc-mono mc-muted" style={{ fontSize: 13 }}>
            Статей: {filtered.length}
          </span>
        </div>

        <div
          className="mc-panel"
          style={{ marginBottom: 24, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}
        >
          <div style={{ position: 'relative', flex: '1 1 240px' }}>
            <Search
              size={17}
              color="var(--mc-text-muted)"
              style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              className="mc-input"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Поиск статей..."
              style={{ paddingLeft: 42 }}
            />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
                }}
                className={`mc-btn mc-btn--sm ${category === cat ? 'mc-btn--primary' : 'mc-btn--ghost'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {currentItems.length === 0 ? (
          <EmptyState
            title="Статьи не найдены"
            actionLabel="Сбросить фильтры"
            onAction={() => {
              setQuery('');
              setCategory('Все');
            }}
          />
        ) : (
          <div className="mc-grid-2">
            {currentItems.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="mc-card mc-card-interactive"
                style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <ArcaneArtworkBanner
                  coverImage={post.coverImage}
                  title={post.category}
                  subtitle={`${post.publishedAt} • ${post.readTimeMin} мин чтения`}
                  theme={post.sigilTheme}
                  height={148}
                  showTitle
                />
                <h2 className="mc-display" style={{ fontSize: 19 }}>
                  {post.title}
                </h2>
                <p className="mc-muted" style={{ fontSize: 14, flex: 1 }}>
                  {post.excerpt}
                </p>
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
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--mc-text-muted)' }}>
                    <Clock size={14} /> {post.publishedAt}
                  </span>
                  <span style={{ color: 'var(--mc-accent)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    Читать <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>
    </main>
  );
}
