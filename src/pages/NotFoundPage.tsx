import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';
import { SeoHead } from '../components/ui/SeoHead';

export function NotFoundPage() {
  return (
    <main className="mc-page">
      <SeoHead
        title="404 — Страница не найдена | MAGICCHEAT"
        description="Запрошенная страница отсутствует в каталоге MAGICCHEAT."
        noindex
      />
      <div className="mc-container" style={{ maxWidth: 680 }}>
        <div className="mc-card" style={{ padding: 44, textAlign: 'center' }}>
          <div className="mc-display-gradient mc-mono" style={{ fontSize: 64 }}>
            404
          </div>
          <h1 className="mc-display" style={{ fontSize: 26, marginTop: 10 }}>
            Портал не найден
          </h1>
          <p className="mc-muted" style={{ marginTop: 10, marginBottom: 24 }}>
            Возможно, руна устарела или адрес был введён с опечаткой. Вернитесь на главную или откройте каталог.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/" className="mc-btn mc-btn--primary">
              <Home size={16} /> На главную
            </Link>
            <Link to="/catalog" className="mc-btn mc-btn--secondary">
              <Search size={16} /> Каталог игр
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
