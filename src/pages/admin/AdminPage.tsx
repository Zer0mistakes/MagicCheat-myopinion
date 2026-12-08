import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  BookOpen,
  CreditCard,
  FileText,
  Gamepad2,
  Globe,
  Home,
  KeyRound,
  LayoutDashboard,
  Mail,
  Package,
  Plus,
  ShieldAlert,
  ShoppingCart,
  Trash2,
  Users,
  Wallet,
} from 'lucide-react';
import { formatRub } from '../../api/client';
import type { ProductStatus, UserRole } from '../../types/domain';
import { useStore } from '../../context/StoreContext';
import { Button } from '../../components/ui/Button';
import { Input, Textarea } from '../../components/ui/Input';
import { StatusBadge } from '../../components/ui/NavigationUI';
import { SeoHead } from '../../components/ui/SeoHead';

type AdminSection =
  | 'dashboard'
  | 'games'
  | 'products'
  | 'accounts'
  | 'users'
  | 'orders'
  | 'topups'
  | 'payouts'
  | 'accounting'
  | 'articles'
  | 'emails'
  | 'home'
  | 'seo'
  | 'statuses'
  | 'keys';

const ADMIN_NAV: Array<{ id: AdminSection; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'dashboard', label: '1. Панель управления', icon: LayoutDashboard },
  { id: 'games', label: '2. Игры и категории', icon: Gamepad2 },
  { id: 'products', label: '3. Читы и товары', icon: Package },
  { id: 'accounts', label: '4. Аккаунты', icon: CreditCard },
  { id: 'users', label: '5. Пользователи', icon: Users },
  { id: 'orders', label: '6. Заказы', icon: ShoppingCart },
  { id: 'topups', label: '7. Баланс и пополнения', icon: Wallet },
  { id: 'payouts', label: '8. Выплаты', icon: CreditCard },
  { id: 'accounting', label: '9. Бухгалтерия', icon: BarChart3 },
  { id: 'articles', label: '10. Статьи', icon: FileText },
  { id: 'emails', label: '11. Email-рассылки', icon: Mail },
  { id: 'home', label: '12. Настройки главной', icon: Home },
  { id: 'seo', label: '13. SEO-настройки', icon: Globe },
  { id: 'statuses', label: '14. Статусы товаров', icon: Activity },
  { id: 'keys', label: '15. Управление ключами', icon: KeyRound },
];

export function AdminPage() {
  const { section } = useParams<{ section?: string }>();
  const activeSection: AdminSection =
    ADMIN_NAV.find((s) => s.id === section)?.id ?? 'dashboard';
  const navigate = useNavigate();

  const {
    data,
    currentUser,
    adminSetProductStatus,
    adminUpsertGame,
    adminDeleteGame,
    adminUpsertProduct,
    adminDeleteProduct,
    adminUpsertAccount,
    adminDeleteAccount,
    adminAdjustUserBalance,
    adminSetUserRole,
    adminToggleUserBan,
    adminUpdateOrderStatus,
    adminUpdatePayoutStatus,
    adminUpsertBlogPost,
    adminDeleteBlogPost,
    adminSendEmailCampaign,
    adminUpdateHomeSettings,
    adminUpdateSeoSettings,
    adminAddKeysBatch,
    adminDeleteKey,
  } = useStore();

  // Form states for admin sections
  const [newGameName, setNewGameName] = useState('');
  const [newGameGenre, setNewGameGenre] = useState('Шутер');

  const [newProdTitle, setNewProdTitle] = useState('');
  const [newProdGame, setNewProdGame] = useState(data.games[0]?.slug || 'cs2');
  const [newProdPrice, setNewProdPrice] = useState('490');

  const [newAccTitle, setNewAccTitle] = useState('');
  const [newAccPrice, setNewAccPrice] = useState('1290');

  const [topupUserId, setTopupUserId] = useState(data.users[0]?.id || '');
  const [topupAmount, setTopupAmount] = useState('1000');
  const [topupNote, setTopupNote] = useState('Ручное пополнение @millex');

  const [postTitle, setPostTitle] = useState('');
  const [postCat, setPostCat] = useState('Обновления');
  const [postExcerpt, setPostExcerpt] = useState('');

  const [campSubject, setCampSubject] = useState('');
  const [campSegment, setCampSegment] = useState('Все активные игроки');
  const [campBody, setCampBody] = useState('');

  const [homeTitle, setHomeTitle] = useState(data.homeSettings.heroTitle);
  const [homeSub, setHomeSub] = useState(data.homeSettings.heroSubtitle);
  const [homeBadge, setHomeBadge] = useState(data.homeSettings.heroBadge);
  const [homePromo, setHomePromo] = useState(data.homeSettings.promoBannerText);

  const [seoTitle, setSeoTitle] = useState(data.seoSettings.siteTitle);
  const [seoDesc, setSeoDesc] = useState(data.seoSettings.siteDescription);
  const [seoCatalog, setSeoCatalog] = useState(data.seoSettings.catalogSeoText);

  const [keyProdSlug, setKeyProdSlug] = useState(data.products[0]?.slug || '');
  const [keyPlan, setKeyPlan] = useState('7 дней');
  const [keysBatch, setKeysBatch] = useState('');

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <main className="mc-page">
        <SeoHead title="Доступ ограничен — MAGICCHEAT" description="Закрытый раздел." noindex />
        <div className="mc-container" style={{ maxWidth: 620 }}>
          <div className="mc-card" style={{ padding: 36, textAlign: 'center' }}>
            <ShieldAlert size={36} color="var(--mc-status-risk)" style={{ marginInline: 'auto' }} />
            <h1 className="mc-display" style={{ fontSize: 24, marginTop: 12 }}>
              Доступ только для администратора
            </h1>
            <p className="mc-muted" style={{ marginTop: 8, marginBottom: 20 }}>
              Войдите под учётной записью администратора, чтобы управлять разделами магазина MAGICCHEAT.
            </p>
            <Link to="/auth/login" className="mc-btn mc-btn--primary">
              Перейти ко входу
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const paidOrders = data.orders.filter((o) => o.status === 'paid');
  const totalRevenue = paidOrders.reduce((s, o) => s + o.totalRub, 0);
  const totalPayouts = data.payouts
    .filter((p) => p.status === 'approved')
    .reduce((s, p) => s + p.amountRub, 0);

  return (
    <main className="mc-page">
      <SeoHead title="Админ-панель — MAGICCHEAT" description="Панель управления MAGICCHEAT" noindex />
      <div className="mc-container-wide">
        <div className="mc-admin-grid">
          {/* Sidebar */}
          <aside className="mc-card" style={{ padding: 14 }}>
            <div style={{ padding: '6px 10px 12px', borderBottom: '1px solid var(--mc-border-subtle)' }}>
              <div className="mc-display" style={{ fontSize: 17 }}>Админ-панель MILLEX/MC</div>
              <div className="mc-subtle" style={{ fontSize: 12 }}>15 модулей управления</div>
            </div>
            <nav aria-label="Разделы админки" style={{ display: 'flex', flexDirection: 'column', gap: 3, marginTop: 10 }}>
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id === 'dashboard' ? '/admin' : `/admin/${item.id}`)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 9,
                      padding: '9px 11px',
                      borderRadius: 'var(--mc-radius-sm)',
                      fontSize: 13.5,
                      fontWeight: 700,
                      textAlign: 'left',
                      color: active ? 'var(--mc-text-primary)' : 'var(--mc-text-secondary)',
                      background: active ? 'var(--mc-accent-soft)' : 'transparent',
                      border: active ? '1px solid var(--mc-border-card)' : '1px solid transparent',
                    }}
                  >
                    <Icon size={15} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Content */}
          <section className="mc-card" style={{ padding: 24, minWidth: 0 }}>
            {activeSection === 'dashboard' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Панель управления</h1>
                <div className="mc-grid-4">
                  <div className="mc-panel" style={{ padding: 16 }}>
                    <div className="mc-subtle" style={{ fontSize: 12 }}>Выручка</div>
                    <div className="mc-display mc-mono" style={{ fontSize: 24, color: 'var(--mc-accent-emerald)' }}>
                      {formatRub(totalRevenue)}
                    </div>
                  </div>
                  <div className="mc-panel" style={{ padding: 16 }}>
                    <div className="mc-subtle" style={{ fontSize: 12 }}>Заказов</div>
                    <div className="mc-display mc-mono" style={{ fontSize: 24 }}>{data.orders.length}</div>
                  </div>
                  <div className="mc-panel" style={{ padding: 16 }}>
                    <div className="mc-subtle" style={{ fontSize: 12 }}>Товаров</div>
                    <div className="mc-display mc-mono" style={{ fontSize: 24 }}>{data.products.length}</div>
                  </div>
                  <div className="mc-panel" style={{ padding: 16 }}>
                    <div className="mc-subtle" style={{ fontSize: 12 }}>Пользователей</div>
                    <div className="mc-display mc-mono" style={{ fontSize: 24 }}>{data.users.length}</div>
                  </div>
                </div>
                <div className="mc-panel">
                  <div style={{ fontWeight: 700, marginBottom: 8 }}>Быстрый обзор тикетов и заявок</div>
                  <div className="mc-muted" style={{ fontSize: 13.5 }}>
                    Открытых обращений в поддержку: {data.tickets.length} • Партнёрских заявок: {data.partnerApplications.length} • Свободных ключей на складе: {data.keysStock.filter((k) => !k.used).length}
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'games' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Игры и категории</h1>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newGameName.trim()) return;
                    const slug = newGameName.trim().toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-');
                    adminUpsertGame({
                      id: `g-${Date.now()}`,
                      slug,
                      name: newGameName.trim(),
                      genre: newGameGenre.trim() || 'Шутер',
                      sigilTheme: 'violet',
                      runeSymbol: 'ᛟ',
                      popular: true,
                      tags: ['Новое'],
                      shortDesc: `Цифровые решения для ${newGameName.trim()}`,
                      seoText: `Каталог сборок ${newGameName.trim()} в MAGICCHEAT.`,
                    });
                    setNewGameName('');
                  }}
                  className="mc-panel"
                  style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-end' }}
                >
                  <div style={{ flex: '1 1 200px' }}>
                    <Input label="Название игры" value={newGameName} onChange={(e) => setNewGameName(e.target.value)} required />
                  </div>
                  <div style={{ flex: '1 1 160px' }}>
                    <Input label="Жанр / Категория" value={newGameGenre} onChange={(e) => setNewGameGenre(e.target.value)} />
                  </div>
                  <Button type="submit" variant="primary"><Plus size={15} /> Добавить игру</Button>
                </form>

                <div className="mc-table-wrap">
                  <table className="mc-table">
                    <thead>
                      <tr><th>Игра</th><th>Slug</th><th>Жанр</th><th>Товаров</th><th>Удалить</th></tr>
                    </thead>
                    <tbody>
                      {data.games.map((g) => (
                        <tr key={g.id}>
                          <td>{g.runeSymbol} {g.name}</td>
                          <td className="mc-mono">{g.slug}</td>
                          <td>{g.genre}</td>
                          <td className="mc-mono">{data.products.filter((p) => p.gameSlug === g.slug).length}</td>
                          <td>
                            <Button variant="danger" size="sm" onClick={() => adminDeleteGame(g.id)}>
                              <Trash2 size={14} />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSection === 'products' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Читы и товары</h1>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newProdTitle.trim()) return;
                    const game = data.games.find((g) => g.slug === newProdGame) ?? data.games[0];
                    const basePrice = Math.max(50, Number(newProdPrice) || 490);
                    adminUpsertProduct({
                      id: `p-${Date.now()}`,
                      slug: `${newProdTitle.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-3)}`,
                      gameSlug: game.slug,
                      gameName: game.name,
                      title: newProdTitle.trim(),
                      arcaneTitle: 'Арканный артефакт',
                      shortDesc: `Новый модуль для ${game.name}`,
                      fullDesc: `Продукт ${newProdTitle.trim()} добавлен через административную панель MAGICCHEAT.`,
                      status: 'undetected',
                      category: game.genre,
                      sigilTheme: 'violet',
                      isFeatured: false,
                      tags: ['New'],
                      features: ['Актуальная защита', 'Быстрый запуск'],
                      featureGroups: [{ group: 'Основное', items: ['ESP', 'Настройка пресетов'] }],
                      systemRequirements: {
                        os: 'Windows 10 / 11',
                        cpu: 'Intel / AMD',
                        ram: '16 GB',
                        client: 'Steam',
                        gpuMode: 'Без рамок',
                      },
                      instructions: ['Запустите игру в безрамочном режиме и активируйте ключ.'],
                      plans: [
                        { id: '1d', label: '1 день', days: 1, priceRub: basePrice },
                        { id: '7d', label: '7 дней', days: 7, priceRub: basePrice * 3 },
                        { id: '30d', label: '30 дней', days: 30, priceRub: basePrice * 6 },
                      ],
                      media: [{ id: 'm1', kind: 'image', title: newProdTitle.trim(), url: 'sigil://custom' }],
                      seoText: `${newProdTitle.trim()} для ${game.name}`,
                      updatedAt: new Date().toISOString().slice(0, 10),
                    });
                    setNewProdTitle('');
                  }}
                  className="mc-panel"
                  style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-end' }}
                >
                  <div style={{ flex: '1 1 200px' }}>
                    <Input label="Название товара" value={newProdTitle} onChange={(e) => setNewProdTitle(e.target.value)} required />
                  </div>
                  <div className="mc-field" style={{ flex: '1 1 160px' }}>
                    <label className="mc-label">Игра</label>
                    <select className="mc-select" value={newProdGame} onChange={(e) => setNewProdGame(e.target.value)}>
                      {data.games.map((g) => (
                        <option key={g.id} value={g.slug}>{g.name}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ flex: '0 1 130px' }}>
                    <Input label="Цена 1 д. (₽)" type="number" value={newProdPrice} onChange={(e) => setNewProdPrice(e.target.value)} />
                  </div>
                  <Button type="submit" variant="primary"><Plus size={15} /> Добавить</Button>
                </form>

                <div className="mc-table-wrap">
                  <table className="mc-table">
                    <thead>
                      <tr><th>Товар</th><th>Игра</th><th>Статус</th><th>Цена от</th><th>Удалить</th></tr>
                    </thead>
                    <tbody>
                      {data.products.map((p) => (
                        <tr key={p.id}>
                          <td>{p.title}</td>
                          <td>{p.gameName}</td>
                          <td><StatusBadge status={p.status} /></td>
                          <td className="mc-mono">{formatRub(Math.min(...p.plans.map((pl) => pl.priceRub)))}</td>
                          <td>
                            <Button variant="danger" size="sm" onClick={() => adminDeleteProduct(p.id)}>
                              <Trash2 size={14} />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSection === 'accounts' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Игровые аккаунты</h1>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newAccTitle.trim()) return;
                    adminUpsertAccount({
                      id: `acc-${Date.now()}`,
                      slug: `acc-${Date.now()}`,
                      gameSlug: 'cs2',
                      gameName: 'Counter-Strike 2',
                      title: newAccTitle.trim(),
                      region: 'Global',
                      rankLabel: 'Verified',
                      hoursPlayed: 500,
                      guarantee: 'Полная перепривязка почты',
                      priceRub: Number(newAccPrice) || 990,
                      inStock: 1,
                      sigilTheme: 'emerald',
                      highlights: ['Чистая история', 'Без блокировок'],
                    });
                    setNewAccTitle('');
                  }}
                  className="mc-panel"
                  style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-end' }}
                >
                  <div style={{ flex: '1 1 240px' }}>
                    <Input label="Название аккаунта" value={newAccTitle} onChange={(e) => setNewAccTitle(e.target.value)} required />
                  </div>
                  <div style={{ flex: '0 1 130px' }}>
                    <Input label="Цена (₽)" type="number" value={newAccPrice} onChange={(e) => setNewAccPrice(e.target.value)} />
                  </div>
                  <Button type="submit" variant="primary"><Plus size={15} /> Добавить</Button>
                </form>

                <div className="mc-table-wrap">
                  <table className="mc-table">
                    <thead>
                      <tr><th>Аккаунт</th><th>Игра</th><th>Цена</th><th>В наличии</th><th>Удалить</th></tr>
                    </thead>
                    <tbody>
                      {data.accounts.map((a) => (
                        <tr key={a.id}>
                          <td>{a.title}</td>
                          <td>{a.gameName}</td>
                          <td className="mc-mono">{formatRub(a.priceRub)}</td>
                          <td className="mc-mono">{a.inStock}</td>
                          <td>
                            <Button variant="danger" size="sm" onClick={() => adminDeleteAccount(a.id)}>
                              <Trash2 size={14} />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSection === 'users' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Пользователи</h1>
                <div className="mc-table-wrap">
                  <table className="mc-table">
                    <thead>
                      <tr><th>Ник / Email</th><th>Роль</th><th>Баланс</th><th>Накоплено</th><th>Доступ</th></tr>
                    </thead>
                    <tbody>
                      {data.users.map((u) => (
                        <tr key={u.id}>
                          <td>
                            <div style={{ fontWeight: 700 }}>{u.nickname}</div>
                            <div className="mc-subtle" style={{ fontSize: 12 }}>{u.email}</div>
                          </td>
                          <td>
                            <select
                              className="mc-select"
                              style={{ minHeight: 34, padding: '4px 8px', fontSize: 13 }}
                              value={u.role}
                              onChange={(e) => adminSetUserRole(u.id, e.target.value as UserRole)}
                            >
                              <option value="user">user</option>
                              <option value="support">support</option>
                              <option value="admin">admin</option>
                            </select>
                          </td>
                          <td className="mc-mono">{formatRub(u.balanceRub)}</td>
                          <td className="mc-mono">{formatRub(u.lifetimeSpentRub)}</td>
                          <td>
                            <Button
                              variant={u.banned ? 'secondary' : 'danger'}
                              size="sm"
                              onClick={() => adminToggleUserBan(u.id)}
                            >
                              {u.banned ? 'Разблокировать' : 'Ограничить'}
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSection === 'orders' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Заказы</h1>
                <div className="mc-table-wrap">
                  <table className="mc-table">
                    <thead>
                      <tr><th>ID</th><th>Покупатель</th><th>Сумма</th><th>Статус</th><th>Управление</th></tr>
                    </thead>
                    <tbody>
                      {data.orders.map((ord) => (
                        <tr key={ord.id}>
                          <td className="mc-mono">{ord.id}</td>
                          <td>{ord.userEmail}</td>
                          <td className="mc-mono">{formatRub(ord.totalRub)}</td>
                          <td>{ord.status}</td>
                          <td style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                            {ord.status !== 'paid' && (
                              <Button variant="primary" size="sm" onClick={() => adminUpdateOrderStatus(ord.id, 'paid')}>
                                Подтвердить
                              </Button>
                            )}
                            {ord.status !== 'refunded' && (
                              <Button variant="danger" size="sm" onClick={() => adminUpdateOrderStatus(ord.id, 'refunded')}>
                                Возврат
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSection === 'topups' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Баланс и ручные пополнения</h1>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    adminAdjustUserBalance(topupUserId, Number(topupAmount) || 0, topupNote);
                  }}
                  className="mc-panel"
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, alignItems: 'end' }}
                >
                  <div className="mc-field">
                    <label className="mc-label">Пользователь</label>
                    <select className="mc-select" value={topupUserId} onChange={(e) => setTopupUserId(e.target.value)}>
                      {data.users.map((u) => (
                        <option key={u.id} value={u.id}>{u.nickname} ({u.email})</option>
                      ))}
                    </select>
                  </div>
                  <Input label="Сумма (+/- ₽)" type="number" value={topupAmount} onChange={(e) => setTopupAmount(e.target.value)} />
                  <Input label="Комментарий" value={topupNote} onChange={(e) => setTopupNote(e.target.value)} />
                  <Button type="submit" variant="primary">Зачислить</Button>
                </form>

                <div className="mc-table-wrap">
                  <table className="mc-table">
                    <thead><tr><th>Дата</th><th>Email</th><th>Комментарий</th><th>Сумма</th></tr></thead>
                    <tbody>
                      {data.transactions.map((t) => (
                        <tr key={t.id}>
                          <td className="mc-mono">{t.createdAt}</td>
                          <td>{t.userEmail}</td>
                          <td>{t.note}</td>
                          <td className="mc-mono">{formatRub(t.amountRub)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSection === 'payouts' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Выплаты</h1>
                <div className="mc-table-wrap">
                  <table className="mc-table">
                    <thead><tr><th>Дата</th><th>Пользователь</th><th>Реквизиты</th><th>Сумма</th><th>Статус</th><th>Действие</th></tr></thead>
                    <tbody>
                      {data.payouts.map((p) => (
                        <tr key={p.id}>
                          <td className="mc-mono">{p.createdAt}</td>
                          <td>{p.userEmail}</td>
                          <td>{p.destination}</td>
                          <td className="mc-mono">{formatRub(p.amountRub)}</td>
                          <td>{p.status}</td>
                          <td style={{ display: 'flex', gap: 6 }}>
                            <Button variant="primary" size="sm" onClick={() => adminUpdatePayoutStatus(p.id, 'approved')}>Одобрить</Button>
                            <Button variant="danger" size="sm" onClick={() => adminUpdatePayoutStatus(p.id, 'rejected')}>Отклонить</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSection === 'accounting' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Бухгалтерия</h1>
                <div className="mc-grid-3">
                  <div className="mc-panel" style={{ padding: 18 }}>
                    <div className="mc-subtle" style={{ fontSize: 12 }}>Оплаченные заказы (оборот)</div>
                    <div className="mc-display mc-mono" style={{ fontSize: 26, color: 'var(--mc-accent-emerald)', marginTop: 4 }}>
                      {formatRub(totalRevenue)}
                    </div>
                  </div>
                  <div className="mc-panel" style={{ padding: 18 }}>
                    <div className="mc-subtle" style={{ fontSize: 12 }}>Одобренные выплаты партнёрам</div>
                    <div className="mc-display mc-mono" style={{ fontSize: 26, color: 'var(--mc-status-update)', marginTop: 4 }}>
                      {formatRub(totalPayouts)}
                    </div>
                  </div>
                  <div className="mc-panel" style={{ padding: 18 }}>
                    <div className="mc-subtle" style={{ fontSize: 12 }}>Чистый итог</div>
                    <div className="mc-display mc-mono" style={{ fontSize: 26, marginTop: 4 }}>
                      {formatRub(totalRevenue - totalPayouts)}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'articles' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Статьи блога</h1>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!postTitle.trim()) return;
                    adminUpsertBlogPost({
                      id: `post-${Date.now()}`,
                      slug: `post-${Date.now()}`,
                      title: postTitle.trim(),
                      category: postCat.trim() || 'Обновления',
                      excerpt: postExcerpt.trim() || 'Новая публикация блога MAGICCHEAT.',
                      content: [postExcerpt.trim() || 'Подробный материал в блоге MAGICCHEAT.'],
                      publishedAt: new Date().toISOString().slice(0, 10),
                      readTimeMin: 3,
                      sigilTheme: 'violet',
                      seoTitle: `${postTitle.trim()} — Блог MAGICCHEAT`,
                      seoDescription: postExcerpt.trim() || postTitle.trim(),
                    });
                    setPostTitle('');
                    setPostExcerpt('');
                  }}
                  className="mc-panel"
                  style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  <div className="mc-grid-2">
                    <Input label="Заголовок статьи" value={postTitle} onChange={(e) => setPostTitle(e.target.value)} required />
                    <Input label="Категория" value={postCat} onChange={(e) => setPostCat(e.target.value)} />
                  </div>
                  <Textarea label="Краткий анонс / текст" value={postExcerpt} onChange={(e) => setPostExcerpt(e.target.value)} />
                  <Button type="submit" variant="primary" style={{ alignSelf: 'flex-start' }}>
                    <BookOpen size={15} /> Опубликовать статью
                  </Button>
                </form>

                <div className="mc-table-wrap">
                  <table className="mc-table">
                    <thead><tr><th>Заголовок</th><th>Категория</th><th>Дата</th><th>Удалить</th></tr></thead>
                    <tbody>
                      {data.posts.map((p) => (
                        <tr key={p.id}>
                          <td>{p.title}</td>
                          <td>{p.category}</td>
                          <td className="mc-mono">{p.publishedAt}</td>
                          <td>
                            <Button variant="danger" size="sm" onClick={() => adminDeleteBlogPost(p.id)}>
                              <Trash2 size={14} />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSection === 'emails' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Email-рассылки</h1>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!campSubject.trim()) return;
                    adminSendEmailCampaign(campSubject, campSegment, campBody);
                    setCampSubject('');
                    setCampBody('');
                  }}
                  className="mc-panel"
                  style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  <div className="mc-grid-2">
                    <Input label="Тема письма" value={campSubject} onChange={(e) => setCampSubject(e.target.value)} required />
                    <Input label="Сегмент получателей" value={campSegment} onChange={(e) => setCampSegment(e.target.value)} />
                  </div>
                  <Textarea label="Текст письма" value={campBody} onChange={(e) => setCampBody(e.target.value)} required />
                  <Button type="submit" variant="primary" style={{ alignSelf: 'flex-start' }}>
                    <Mail size={15} /> Запустить рассылку
                  </Button>
                </form>
                <div className="mc-table-wrap">
                  <table className="mc-table">
                    <thead><tr><th>Дата</th><th>Тема</th><th>Сегмент</th><th>Получателей</th></tr></thead>
                    <tbody>
                      {data.campaigns.map((c) => (
                        <tr key={c.id}>
                          <td className="mc-mono">{c.createdAt}</td>
                          <td>{c.subject}</td>
                          <td>{c.segment}</td>
                          <td className="mc-mono">{c.sentCount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSection === 'home' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  adminUpdateHomeSettings({
                    ...data.homeSettings,
                    heroTitle: homeTitle,
                    heroSubtitle: homeSub,
                    heroBadge: homeBadge,
                    promoBannerText: homePromo,
                  });
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 640 }}
              >
                <h1 className="mc-display" style={{ fontSize: 24 }}>Настройки главной страницы</h1>
                <Input label="Бейдж героя" value={homeBadge} onChange={(e) => setHomeBadge(e.target.value)} />
                <Input label="Главный заголовок (H1)" value={homeTitle} onChange={(e) => setHomeTitle(e.target.value)} />
                <Textarea label="Подзаголовок героя" value={homeSub} onChange={(e) => setHomeSub(e.target.value)} />
                <Input label="Текст промо-ленты" value={homePromo} onChange={(e) => setHomePromo(e.target.value)} />
                <Button type="submit" variant="primary" style={{ alignSelf: 'flex-start' }}>
                  Сохранить настройки главной
                </Button>
              </form>
            )}

            {activeSection === 'seo' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  adminUpdateSeoSettings({
                    ...data.seoSettings,
                    siteTitle: seoTitle,
                    siteDescription: seoDesc,
                    catalogSeoText: seoCatalog,
                  });
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 640 }}
              >
                <h1 className="mc-display" style={{ fontSize: 24 }}>SEO-настройки</h1>
                <Input label="Title главной страницы" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} />
                <Textarea label="Meta Description" value={seoDesc} onChange={(e) => setSeoDesc(e.target.value)} />
                <Textarea label="SEO-текст каталога" value={seoCatalog} onChange={(e) => setSeoCatalog(e.target.value)} />
                <Button type="submit" variant="primary" style={{ alignSelf: 'flex-start' }}>
                  Сохранить SEO
                </Button>
              </form>
            )}

            {activeSection === 'statuses' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Статусы товаров</h1>
                <div className="mc-table-wrap">
                  <table className="mc-table">
                    <thead><tr><th>Продукт</th><th>Игра</th><th>Текущий статус</th><th>Изменить</th></tr></thead>
                    <tbody>
                      {data.products.map((p) => (
                        <tr key={p.id}>
                          <td>{p.title}</td>
                          <td>{p.gameName}</td>
                          <td><StatusBadge status={p.status} /></td>
                          <td>
                            <select
                              className="mc-select"
                              style={{ minHeight: 34, padding: '4px 8px', fontSize: 13 }}
                              value={p.status}
                              onChange={(e) => adminSetProductStatus(p.id, e.target.value as ProductStatus)}
                            >
                              <option value="undetected">Undetected</option>
                              <option value="on_update">On Update</option>
                              <option value="risk">Risk</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSection === 'keys' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <h1 className="mc-display" style={{ fontSize: 24 }}>Управление ключами</h1>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (adminAddKeysBatch(keyProdSlug, keyPlan, keysBatch) > 0) {
                      setKeysBatch('');
                    }
                  }}
                  className="mc-panel"
                  style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  <div className="mc-grid-2">
                    <div className="mc-field">
                      <label className="mc-label">Продукт</label>
                      <select className="mc-select" value={keyProdSlug} onChange={(e) => setKeyProdSlug(e.target.value)}>
                        {data.products.map((p) => (
                          <option key={p.id} value={p.slug}>{p.title} ({p.gameName})</option>
                        ))}
                      </select>
                    </div>
                    <Input label="Тариф (напр. 7 дней)" value={keyPlan} onChange={(e) => setKeyPlan(e.target.value)} />
                  </div>
                  <Textarea
                    label="Ключи (по одному на строку)"
                    value={keysBatch}
                    onChange={(e) => setKeysBatch(e.target.value)}
                    placeholder="MC-XXXX-XXXX-XXXX"
                  />
                  <Button type="submit" variant="primary" style={{ alignSelf: 'flex-start' }}>
                    <Plus size={15} /> Загрузить ключи
                  </Button>
                </form>

                <div className="mc-table-wrap">
                  <table className="mc-table">
                    <thead><tr><th>Ключ</th><th>Продукт</th><th>Тариф</th><th>Статус</th><th>Удалить</th></tr></thead>
                    <tbody>
                      {data.keysStock.map((k) => (
                        <tr key={k.id}>
                          <td className="mc-mono">{k.keyValue}</td>
                          <td className="mc-mono">{k.productSlug}</td>
                          <td>{k.planLabel}</td>
                          <td>{k.used ? `Выдан (${k.assignedOrderId})` : 'Свободен'}</td>
                          <td>
                            <Button variant="danger" size="sm" onClick={() => adminDeleteKey(k.id)}>
                              <Trash2 size={14} />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
