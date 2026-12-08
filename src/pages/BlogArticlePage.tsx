import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ArcaneArtworkBanner } from '../components/brand/ArcaneVisual';
import { Breadcrumb } from '../components/ui/NavigationUI';
import { EmptyState } from '../components/ui/States';
import { SeoHead } from '../components/ui/SeoHead';

export function BlogArticlePage() {
  const { articleSlug } = useParams<{ articleSlug: string }>();
  const { data } = useStore();

  const post = data.posts.find((p) => p.slug === articleSlug);
  const otherPosts = data.posts.filter((p) => p.slug !== articleSlug).slice(0, 2);

  if (!post) {
    return (
      <main className="mc-page">
        <div className="mc-container">
          <EmptyState title="Статья не найдена" />
          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <Link to="/blog" className="mc-btn mc-btn--primary">
              Ко всем статьям
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mc-page">
      <SeoHead
        title={post.seoTitle || `${post.title} — Блог MAGICCHEAT`}
        description={post.seoDescription || post.excerpt}
        canonicalPath={`/blog/${post.slug}`}
      />
      <div className="mc-container" style={{ maxWidth: 920 }}>
        <Breadcrumb
          items={[
            { label: 'Главная', to: '/' },
            { label: 'Блог', to: '/blog' },
            { label: post.title },
          ]}
        />

        <article className="mc-card" style={{ padding: 'clamp(20px, 3.5vw, 36px)' }}>
          <ArcaneArtworkBanner
            coverImage={post.coverImage}
            title={post.category}
            subtitle={post.publishedAt}
            theme={post.sigilTheme}
            height={210}
            showTitle
          />

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 14,
              marginTop: 20,
              fontSize: 13,
              color: 'var(--mc-text-muted)',
            }}
          >
            <span className="mc-badge mc-badge--accent">{post.category}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Calendar size={14} /> {post.publishedAt}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Clock size={14} /> {post.readTimeMin} мин
            </span>
          </div>

          <h1 className="mc-display" style={{ fontSize: 'clamp(24px, 3vw, 34px)', marginTop: 14 }}>
            {post.title}
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 20 }}>
            {post.content.map((para, idx) => (
              <p key={idx} className="mc-muted" style={{ fontSize: 15.5, lineHeight: 1.7 }}>
                {para}
              </p>
            ))}
          </div>

          <div
            style={{
              marginTop: 28,
              paddingTop: 18,
              borderTop: '1px solid var(--mc-border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <Link to="/blog" className="mc-btn mc-btn--ghost mc-btn--sm">
              <ArrowLeft size={15} /> Назад к блогу
            </Link>
            <Link to="/catalog" className="mc-btn mc-btn--primary mc-btn--sm">
              Перейти в каталог
            </Link>
          </div>
        </article>

        {otherPosts.length > 0 && (
          <section style={{ marginTop: 32 }}>
            <h2 className="mc-display" style={{ fontSize: 20, marginBottom: 14 }}>
              Читайте также
            </h2>
            <div className="mc-grid-2">
              {otherPosts.map((item) => (
                <Link
                  key={item.id}
                  to={`/blog/${item.slug}`}
                  className="mc-card mc-card-interactive"
                  style={{ padding: 18 }}
                >
                  <div className="mc-subtle" style={{ fontSize: 12 }}>{item.category}</div>
                  <div className="mc-display" style={{ fontSize: 16, marginTop: 6 }}>{item.title}</div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
