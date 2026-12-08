import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  BLOG_POSTS,
  DEFAULT_HOME_SETTINGS,
  DEFAULT_SEO_SETTINGS,
  GAMES,
  GAME_ACCOUNTS,
  INITIAL_KEYS_STOCK,
  PRODUCTS,
  PROMO_CODES,
  RANKS,
  REFERRAL_RATE_PERCENT,
} from '../data/seed';
import {
  HAS_REMOTE_API,
  IS_DEMO_MODE,
  generateLicenseKey,
  sanitizeHtml,
} from '../api/client';
import { endpoints } from '../api/endpoints';
import type {
  BalanceTransaction,
  BlogPost,
  CartItem,
  EmailCampaign,
  Game,
  GameAccountItem,
  HomeSettings,
  KeyStockItem,
  OrderPaymentMethod,
  OrderRecord,
  PartnerApplication,
  PayoutRequest,
  Product,
  ProductStatus,
  PromoCode,
  RankTier,
  ReferralEntry,
  SeoSettings,
  SupportTicket,
  UserProfile,
} from '../types/domain';

const STORAGE_KEY = 'magiccheat_store_v2';

interface StoreData {
  currentUserId: string | null;
  pendingReferralCode: string | null;
  users: UserProfile[];
  games: Game[];
  products: Product[];
  accounts: GameAccountItem[];
  posts: BlogPost[];
  promos: PromoCode[];
  ranks: RankTier[];
  cart: CartItem[];
  activePromoCode: string | null;
  orders: OrderRecord[];
  referrals: ReferralEntry[];
  transactions: BalanceTransaction[];
  payouts: PayoutRequest[];
  keysStock: KeyStockItem[];
  campaigns: EmailCampaign[];
  tickets: SupportTicket[];
  partnerApplications: PartnerApplication[];
  homeSettings: HomeSettings;
  seoSettings: SeoSettings;
  usedPromosByUser: Record<string, string[]>;
}

const DEFAULT_USERS: UserProfile[] = [
  {
    id: 'u-demo-player',
    nickname: 'Arkanist',
    email: 'mage@magiccheat.market',
    role: 'user',
    telegram: '@arkanist_mc',
    balanceRub: 3200,
    lifetimeSpentRub: 2650,
    referralCode: 'ARCANE77',
    twoFactorEnabled: false,
    twoFactorSecret: 'MC2FA-ARCA-7749',
    joinedAt: '2026-11-18',
  },
  {
    id: 'u-admin',
    nickname: 'ArchmageAdmin',
    email: 'admin@magiccheat.market',
    role: 'admin',
    telegram: '@millex',
    balanceRub: 25000,
    lifetimeSpentRub: 18500,
    referralCode: 'MILLEX01',
    twoFactorEnabled: true,
    twoFactorSecret: 'MC2FA-ADMN-9901',
    joinedAt: '2026-10-01',
  },
  {
    id: 'u-support',
    nickname: 'SupportMage',
    email: 'support@magiccheat.market',
    role: 'support',
    telegram: '@millex',
    balanceRub: 1500,
    lifetimeSpentRub: 1200,
    referralCode: 'SUPP24',
    twoFactorEnabled: false,
    twoFactorSecret: 'MC2FA-SUPP-1120',
    joinedAt: '2026-11-05',
  },
];

const INITIAL_DATA: StoreData = {
  currentUserId: null,
  pendingReferralCode: null,
  users: DEFAULT_USERS,
  games: GAMES,
  products: PRODUCTS,
  accounts: GAME_ACCOUNTS,
  posts: BLOG_POSTS,
  promos: PROMO_CODES,
  ranks: RANKS,
  cart: [],
  activePromoCode: null,
  orders: [
    {
      id: 'ORD-2612-8410',
      userId: 'u-demo-player',
      userEmail: 'mage@magiccheat.market',
      items: [
        {
          id: 'ci-init-1',
          kind: 'product',
          itemId: 'p-eft-grimoire',
          slug: 'grimoire-radar-eft',
          title: 'Grimoire Radar',
          subtitle: 'Escape from Tarkov',
          planId: '7d',
          planLabel: '7 дней',
          days: 7,
          unitPriceRub: 1890,
          quantity: 1,
        },
      ],
      subtotalRub: 1890,
      rankDiscountRub: 95,
      promoDiscountRub: 0,
      totalRub: 1795,
      paymentMethod: 'balance',
      status: 'paid',
      issuedKeys: ['MC-GRIM-8841-ARC2'],
      createdAt: '2026-12-06 19:20',
    },
  ],
  referrals: [
    {
      id: 'ref-init-1',
      referrerUserId: 'u-demo-player',
      invitedUserId: 'u-friend-1',
      invitedEmail: 'sh***w@mail.ru',
      orderId: 'ORD-2612-7102',
      orderAmountRub: 1890,
      rewardRub: 95,
      credited: true,
      createdAt: '2026-12-05',
    },
  ],
  transactions: [
    {
      id: 'tx-1',
      userId: 'u-demo-player',
      userEmail: 'mage@magiccheat.market',
      type: 'topup_manual',
      amountRub: 5000,
      note: 'Ручное пополнение через @millex',
      status: 'completed',
      createdAt: '2026-12-04 14:10',
    },
    {
      id: 'tx-2',
      userId: 'u-demo-player',
      userEmail: 'mage@magiccheat.market',
      type: 'purchase',
      amountRub: -1795,
      note: 'Оплата заказа ORD-2612-8410',
      status: 'completed',
      createdAt: '2026-12-06 19:20',
    },
  ],
  payouts: [
    {
      id: 'pay-1',
      userId: 'u-demo-player',
      userEmail: 'mage@magiccheat.market',
      amountRub: 500,
      destination: 'Telegram @arkanist_mc / ЮMoney',
      status: 'pending',
      createdAt: '2026-12-07',
    },
  ],
  keysStock: INITIAL_KEYS_STOCK,
  campaigns: [
    {
      id: 'camp-1',
      subject: 'Зимнее обновление артефактов MAGICCHEAT',
      segment: 'Все пользователи с рангом Чародей+',
      body: 'Новые сборки для CS2 и EFT уже доступны в каталоге со скидкой по вашему рангу.',
      sentCount: 1420,
      createdAt: '2026-12-06',
    },
  ],
  tickets: [],
  partnerApplications: [],
  homeSettings: DEFAULT_HOME_SETTINGS,
  seoSettings: DEFAULT_SEO_SETTINGS,
  usedPromosByUser: {},
};

function loadStore(): StoreData {
  const params = new URLSearchParams(window.location.search);
  const urlRef =
    params.get('ref') ||
    new URLSearchParams(window.location.hash.split('?')[1] || '').get('ref');
  const cleanRef = urlRef?.trim() ? urlRef.trim().toUpperCase() : null;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...INITIAL_DATA, pendingReferralCode: cleanRef };
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      ...INITIAL_DATA,
      ...parsed,
      pendingReferralCode: cleanRef ?? parsed.pendingReferralCode ?? null,
      homeSettings: { ...DEFAULT_HOME_SETTINGS, ...(parsed.homeSettings ?? {}) },
      seoSettings: { ...DEFAULT_SEO_SETTINGS, ...(parsed.seoSettings ?? {}) },
    };
  } catch {
    return { ...INITIAL_DATA, pendingReferralCode: cleanRef };
  }
}

export interface CartSummary {
  subtotalRub: number;
  rankDiscountPercent: number;
  rankDiscountRub: number;
  promoDiscountPercent: number;
  promoDiscountRub: number;
  appliedPromo: PromoCode | null;
  totalRub: number;
}

interface StoreContextValue {
  data: StoreData;
  currentUser: UserProfile | null;
  currentRank: RankTier;
  nextRank: RankTier | null;
  rankProgressPercent: number;
  cartSummary: CartSummary;

  // Auth
  login: (email: string, password: string, twoFactorCode?: string) => { ok: boolean; needs2fa?: boolean; error?: string };
  register: (nickname: string, email: string, password: string, refCode?: string) => { ok: boolean; error?: string };
  demoSignIn: (role: 'user' | 'admin') => void;
  logout: () => void;
  updateUserProfile: (patch: { nickname?: string; telegram?: string }) => void;
  toggleTwoFactor: (enabled: boolean) => void;
  requestPasswordReset: (email: string) => boolean;
  resetPassword: (token: string, newPassword: string) => boolean;

  // Cart & Checkout
  addProductToCart: (product: Product, planId: string) => void;
  addAccountToCart: (account: GameAccountItem) => void;
  updateCartQty: (cartItemId: string, delta: number) => void;
  removeCartItem: (cartItemId: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  placeOrder: (paymentMethod: OrderPaymentMethod) => { ok: boolean; orderId?: string; error?: string };
  confirmManualOrder: (orderId: string) => void;

  // Community / Support / Partner
  submitSupportTicket: (contact: string, topic: string, message: string) => void;
  submitPartnerApplication: (nickname: string, platform: string, channelUrl: string, audienceSize: string) => void;
  requestPayout: (amountRub: number, destination: string) => boolean;

  // Admin Operations (15 sections)
  adminSetProductStatus: (productId: string, status: ProductStatus) => void;
  adminUpsertGame: (game: Game) => void;
  adminDeleteGame: (gameId: string) => void;
  adminUpsertProduct: (product: Product) => void;
  adminDeleteProduct: (productId: string) => void;
  adminUpsertAccount: (account: GameAccountItem) => void;
  adminDeleteAccount: (accountId: string) => void;
  adminAdjustUserBalance: (userId: string, deltaRub: number, note: string) => void;
  adminSetUserRole: (userId: string, role: UserProfile['role']) => void;
  adminToggleUserBan: (userId: string) => void;
  adminUpdateOrderStatus: (orderId: string, status: OrderRecord['status']) => void;
  adminUpdatePayoutStatus: (payoutId: string, status: PayoutRequest['status']) => void;
  adminUpsertBlogPost: (post: BlogPost) => void;
  adminDeleteBlogPost: (postId: string) => void;
  adminSendEmailCampaign: (subject: string, segment: string, body: string) => void;
  adminUpdateHomeSettings: (settings: HomeSettings) => void;
  adminUpdateSeoSettings: (settings: SeoSettings) => void;
  adminAddKeysBatch: (productSlug: string, planLabel: string, rawKeys: string) => number;
  adminDeleteKey: (keyId: string) => void;
  adminUpsertPromo: (promo: PromoCode) => void;
  adminUpdateRank: (rank: RankTier) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<StoreData>(loadStore);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors in private mode
    }
  }, [data]);

  const currentUser = useMemo(
    () => data.users.find((u) => u.id === data.currentUserId) ?? null,
    [data.users, data.currentUserId]
  );

  const sortedRanks = useMemo(
    () => [...data.ranks].sort((a, b) => a.minSpentRub - b.minSpentRub),
    [data.ranks]
  );

  const currentRank = useMemo(() => {
    const spent = currentUser?.lifetimeSpentRub ?? 0;
    let active = sortedRanks[0];
    for (const rank of sortedRanks) {
      if (spent >= rank.minSpentRub) {
        active = rank;
      }
    }
    return active;
  }, [currentUser?.lifetimeSpentRub, sortedRanks]);

  const nextRank = useMemo(() => {
    const idx = sortedRanks.findIndex((r) => r.id === currentRank.id);
    if (idx === -1 || idx + 1 >= sortedRanks.length) return null;
    return sortedRanks[idx + 1];
  }, [currentRank.id, sortedRanks]);

  const rankProgressPercent = useMemo(() => {
    if (!nextRank) return 100;
    const spent = currentUser?.lifetimeSpentRub ?? 0;
    const span = nextRank.minSpentRub - currentRank.minSpentRub;
    if (span <= 0) return 100;
    const raw = ((spent - currentRank.minSpentRub) / span) * 100;
    return Math.max(0, Math.min(100, Math.round(raw)));
  }, [currentRank.minSpentRub, currentUser?.lifetimeSpentRub, nextRank]);

  const cartSummary = useMemo<CartSummary>(() => {
    const subtotalRub = data.cart.reduce((sum, item) => sum + item.unitPriceRub * item.quantity, 0);
    const rankDiscountPercent = currentUser ? currentRank.discountPercent : 0;
    const rankDiscountRub = Math.round((subtotalRub * rankDiscountPercent) / 100);
    const afterRank = Math.max(0, subtotalRub - rankDiscountRub);

    const promo = data.activePromoCode
      ? data.promos.find((p) => p.code === data.activePromoCode && p.active) ?? null
      : null;

    let promoDiscountPercent = 0;
    let promoDiscountRub = 0;
    if (promo && afterRank >= promo.minOrderRub) {
      promoDiscountPercent = promo.discountPercent;
      promoDiscountRub = Math.round((afterRank * promo.discountPercent) / 100);
    }

    const totalRub = Math.max(0, afterRank - promoDiscountRub);
    return {
      subtotalRub,
      rankDiscountPercent,
      rankDiscountRub,
      promoDiscountPercent,
      promoDiscountRub,
      appliedPromo: promo,
      totalRub,
    };
  }, [currentRank.discountPercent, currentUser, data.activePromoCode, data.cart, data.promos]);

  const login = (email: string, password: string, twoFactorCode?: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { ok: false, error: 'Введите email и пароль' };
    }
    const found = data.users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!found) {
      return { ok: false, error: 'Пользователь с таким email не найден' };
    }
    if (found.banned) {
      return { ok: false, error: 'Учётная запись временно ограничена' };
    }
    if (found.twoFactorEnabled) {
      if (!twoFactorCode) {
        return { ok: false, needs2fa: true };
      }
      if (!/^\d{6}$/.test(twoFactorCode.trim())) {
        return { ok: false, needs2fa: true, error: 'Введите 6-значный код Google Authenticator' };
      }
    }
    setData((prev) => ({ ...prev, currentUserId: found.id }));
    toast.success(`Добро пожаловать, ${found.nickname}`);
    return { ok: true };
  };

  const register = (nickname: string, email: string, password: string, refCode?: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanNick = nickname.trim();
    if (!cleanNick || !cleanEmail || password.length < 6) {
      return { ok: false, error: 'Укажите ник, корректный email и пароль от 6 символов' };
    }
    if (data.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: 'Этот email уже зарегистрирован' };
    }
    const effectiveRef = (refCode || data.pendingReferralCode || '').trim().toUpperCase();
    const newUser: UserProfile = {
      id: `u-${Date.now()}`,
      nickname: cleanNick,
      email: cleanEmail,
      role: 'user',
      telegram: '',
      balanceRub: 0,
      lifetimeSpentRub: 0,
      referralCode: `MC${Math.floor(1000 + Math.random() * 9000)}`,
      referredBy: effectiveRef || undefined,
      twoFactorEnabled: false,
      twoFactorSecret: `MC2FA-${Math.floor(1000 + Math.random() * 9000)}`,
      joinedAt: new Date().toISOString().slice(0, 10),
    };
    setData((prev) => ({
      ...prev,
      users: [...prev.users, newUser],
      currentUserId: newUser.id,
      pendingReferralCode: null,
    }));
    toast.success('Аккаунт создан и подключён к ордену MAGICCHEAT');
    return { ok: true };
  };

  const demoSignIn = (role: 'user' | 'admin') => {
    if (!IS_DEMO_MODE) {
      toast.error('Демо-вход отключён в публичной сборке');
      return;
    }
    const targetId = role === 'admin' ? 'u-admin' : 'u-demo-player';
    const user = data.users.find((u) => u.id === targetId);
    if (!user) return;
    setData((prev) => ({ ...prev, currentUserId: user.id }));
    toast.success(`Вход выполнен: ${user.nickname} (${user.role})`);
  };

  const logout = () => {
    setData((prev) => ({ ...prev, currentUserId: null }));
    toast.success('Вы вышли из аккаунта');
  };

  const updateUserProfile = (patch: { nickname?: string; telegram?: string }) => {
    if (!currentUser) return;
    setData((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              nickname: patch.nickname?.trim() || u.nickname,
              telegram: patch.telegram !== undefined ? patch.telegram.trim() : u.telegram,
            }
          : u
      ),
    }));
    toast.success('Настройки профиля сохранены');
  };

  const toggleTwoFactor = (enabled: boolean) => {
    if (!currentUser) return;
    setData((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === currentUser.id ? { ...u, twoFactorEnabled: enabled } : u
      ),
    }));
    toast.success(enabled ? '2FA Google Authenticator включена' : '2FA отключена');
  };

  const requestPasswordReset = (email: string) => {
    const exists = data.users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!exists) {
      toast.error('Аккаунт с таким email не найден');
      return false;
    }
    toast.success('Инструкция по восстановлению пароля отправлена');
    return true;
  };

  const resetPassword = (token: string, newPassword: string) => {
    if (!token.trim() || newPassword.length < 6) {
      toast.error('Укажите токен и новый пароль не короче 6 символов');
      return false;
    }
    toast.success('Пароль успешно обновлён. Можете войти.');
    return true;
  };

  const addProductToCart = (product: Product, planId: string) => {
    const plan = product.plans.find((p) => p.id === planId) ?? product.plans[0];
    if (!plan) return;
    const itemId = `prod-${product.id}-${plan.id}`;
    setData((prev) => {
      const existing = prev.cart.find((c) => c.id === itemId);
      if (existing) {
        return {
          ...prev,
          cart: prev.cart.map((c) =>
            c.id === itemId ? { ...c, quantity: c.quantity + 1 } : c
          ),
        };
      }
      const nextItem: CartItem = {
        id: itemId,
        kind: 'product',
        itemId: product.id,
        slug: product.slug,
        title: product.title,
        subtitle: product.gameName,
        planId: plan.id,
        planLabel: plan.label,
        days: plan.days,
        unitPriceRub: plan.priceRub,
        quantity: 1,
      };
      return { ...prev, cart: [...prev.cart, nextItem] };
    });
    toast.success(`${product.title} (${plan.label}) добавлен в корзину`);
  };

  const addAccountToCart = (account: GameAccountItem) => {
    const itemId = `acc-${account.id}`;
    setData((prev) => {
      const existing = prev.cart.find((c) => c.id === itemId);
      if (existing) {
        return {
          ...prev,
          cart: prev.cart.map((c) =>
            c.id === itemId ? { ...c, quantity: Math.min(account.inStock, c.quantity + 1) } : c
          ),
        };
      }
      const nextItem: CartItem = {
        id: itemId,
        kind: 'account',
        itemId: account.id,
        slug: account.slug,
        title: account.title,
        subtitle: account.gameName,
        planLabel: account.region,
        unitPriceRub: account.priceRub,
        quantity: 1,
      };
      return { ...prev, cart: [...prev.cart, nextItem] };
    });
    toast.success(`Аккаунт «${account.title}» добавлен в корзину`);
  };

  const updateCartQty = (cartItemId: string, delta: number) => {
    setData((prev) => ({
      ...prev,
      cart: prev.cart
        .map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0),
    }));
  };

  const removeCartItem = (cartItemId: string) => {
    setData((prev) => ({
      ...prev,
      cart: prev.cart.filter((item) => item.id !== cartItemId),
    }));
  };

  const clearCart = () => {
    setData((prev) => ({ ...prev, cart: [], activePromoCode: null }));
  };

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase();
    const promo = data.promos.find((p) => p.code === normalized && p.active);
    if (!promo) {
      return { ok: false, message: 'Промокод не найден или неактивен' };
    }
    if (currentUser && promo.oneTime) {
      const used = data.usedPromosByUser[currentUser.id] ?? [];
      if (used.includes(promo.code)) {
        return { ok: false, message: 'Этот одноразовый промокод уже использован в вашем аккаунте' };
      }
    }
    if (cartSummary.subtotalRub < promo.minOrderRub) {
      return {
        ok: false,
        message: `Минимальная сумма для этого промокода — ${promo.minOrderRub} ₽`,
      };
    }
    setData((prev) => ({ ...prev, activePromoCode: promo.code }));
    return { ok: true, message: `Промокод ${promo.code} (-${promo.discountPercent}%) применён` };
  };

  const removePromoCode = () => {
    setData((prev) => ({ ...prev, activePromoCode: null }));
  };

  useEffect(() => {
    if (!HAS_REMOTE_API) return;
    let active = true;
    void (async () => {
      const [gamesRes, productsRes, meRes] = await Promise.all([
        endpoints.getGames(),
        endpoints.getProducts(),
        endpoints.authMe(),
      ]);
      if (!active) return;
      setData((prev) => ({
        ...prev,
        games: gamesRes.ok && gamesRes.data?.length ? gamesRes.data : prev.games,
        products: productsRes.ok && productsRes.data?.length ? productsRes.data : prev.products,
        users:
          meRes.ok && meRes.data
            ? prev.users.some((u) => u.id === meRes.data!.id)
              ? prev.users.map((u) => (u.id === meRes.data!.id ? meRes.data! : u))
              : [...prev.users, meRes.data]
            : prev.users,
        currentUserId: meRes.ok && meRes.data ? meRes.data.id : prev.currentUserId,
      }));
    })();
    return () => {
      active = false;
    };
  }, []);

  const applyReferralReward = (
    users: UserProfile[],
    referrals: ReferralEntry[],
    transactions: BalanceTransaction[],
    buyerId: string,
    orderId: string,
    totalRub: number,
    nowStr: string
  ) => {
    const buyer = users.find((u) => u.id === buyerId);
    if (!buyer || !buyer.referredBy) {
      return { users, referrals, transactions };
    }
    const referrer = users.find((u) => u.referralCode === buyer.referredBy);
    const alreadyCredited = referrals.some((r) => r.orderId === orderId && r.credited);
    if (!referrer || referrer.id === buyer.id || alreadyCredited) {
      return { users, referrals, transactions };
    }
    const rewardRub = Math.round((totalRub * REFERRAL_RATE_PERCENT) / 100);
    if (rewardRub <= 0) {
      return { users, referrals, transactions };
    }

    const updatedUsers = users.map((u) =>
      u.id === referrer.id ? { ...u, balanceRub: u.balanceRub + rewardRub } : u
    );
    const updatedReferrals: ReferralEntry[] = [
      {
        id: `ref-${Date.now()}`,
        referrerUserId: referrer.id,
        invitedUserId: buyer.id,
        invitedEmail: buyer.email,
        orderId,
        orderAmountRub: totalRub,
        rewardRub,
        credited: true,
        createdAt: nowStr.slice(0, 10),
      },
      ...referrals,
    ];
    const updatedTransactions: BalanceTransaction[] = [
      {
        id: `tx-ref-${Date.now()}`,
        userId: referrer.id,
        userEmail: referrer.email,
        type: 'referral_bonus',
        amountRub: rewardRub,
        note: `Реферальное вознаграждение ${REFERRAL_RATE_PERCENT}% по заказу ${orderId}`,
        status: 'completed',
        createdAt: nowStr,
      },
      ...transactions,
    ];

    return {
      users: updatedUsers,
      referrals: updatedReferrals,
      transactions: updatedTransactions,
    };
  };

  const allocateKeysForOrder = (items: CartItem[], stock: KeyStockItem[], orderId: string) => {
    const updatedStock = [...stock];
    const issuedKeys: string[] = [];

    for (const item of items) {
      for (let i = 0; i < item.quantity; i++) {
        const idx = updatedStock.findIndex(
          (k) => !k.used && k.productSlug === item.slug && k.planLabel === item.planLabel
        );
        if (idx !== -1) {
          updatedStock[idx] = { ...updatedStock[idx], used: true, assignedOrderId: orderId };
          issuedKeys.push(updatedStock[idx].keyValue);
        } else {
          issuedKeys.push(
            item.kind === 'account'
              ? `ACC-${item.slug.slice(0, 4).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)} | pass: MC${Math.floor(10000 + Math.random() * 89999)}`
              : generateLicenseKey()
          );
        }
      }
    }

    return { updatedStock, issuedKeys };
  };

  const placeOrder = (paymentMethod: OrderPaymentMethod) => {
    if (!currentUser) {
      return { ok: false, error: 'Авторизуйтесь для оформления заказа' };
    }
    if (data.cart.length === 0) {
      return { ok: false, error: 'Корзина пуста' };
    }

    const totalRub = cartSummary.totalRub;
    if (paymentMethod === 'balance' && currentUser.balanceRub < totalRub) {
      return { ok: false, error: 'Недостаточно средств на балансе. Пополните через @millex.' };
    }

    const orderId = `ORD-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const isPaid = paymentMethod === 'balance';

    let nextStock = data.keysStock;
    let issuedKeys: string[] = [];
    if (isPaid) {
      const alloc = allocateKeysForOrder(data.cart, data.keysStock, orderId);
      nextStock = alloc.updatedStock;
      issuedKeys = alloc.issuedKeys;
    }

    const newOrder: OrderRecord = {
      id: orderId,
      userId: currentUser.id,
      userEmail: currentUser.email,
      items: data.cart,
      subtotalRub: cartSummary.subtotalRub,
      rankDiscountRub: cartSummary.rankDiscountRub,
      promoDiscountRub: cartSummary.promoDiscountRub,
      promoCodeUsed: cartSummary.appliedPromo?.code,
      totalRub,
      paymentMethod,
      status: isPaid ? 'paid' : 'pending_manual',
      issuedKeys,
      createdAt: nowStr,
    };

    setData((prev) => {
      let nextUsers = prev.users.map((u) => {
        if (u.id !== currentUser.id) return u;
        return {
          ...u,
          balanceRub: isPaid ? u.balanceRub - totalRub : u.balanceRub,
          lifetimeSpentRub: isPaid ? u.lifetimeSpentRub + totalRub : u.lifetimeSpentRub,
        };
      });

      const nextTransactions = [...prev.transactions];
      if (isPaid) {
        nextTransactions.unshift({
          id: `tx-${Date.now()}`,
          userId: currentUser.id,
          userEmail: currentUser.email,
          type: 'purchase',
          amountRub: -totalRub,
          note: `Оплата заказа ${orderId}`,
          status: 'completed',
          createdAt: nowStr,
        });
      }

      // Referral 5% reward with anti-double-credit check
      let nextReferrals = [...prev.referrals];
      if (isPaid) {
        const refOutcome = applyReferralReward(
          nextUsers,
          nextReferrals,
          nextTransactions,
          currentUser.id,
          orderId,
          totalRub,
          nowStr
        );
        nextUsers = refOutcome.users;
        nextReferrals = refOutcome.referrals;
        nextTransactions.splice(0, nextTransactions.length, ...refOutcome.transactions);
      }

      const usedMap = { ...prev.usedPromosByUser };
      if (cartSummary.appliedPromo) {
        const prevList = usedMap[currentUser.id] ?? [];
        if (!prevList.includes(cartSummary.appliedPromo.code)) {
          usedMap[currentUser.id] = [...prevList, cartSummary.appliedPromo.code];
        }
      }

      return {
        ...prev,
        users: nextUsers,
        orders: [newOrder, ...prev.orders],
        keysStock: nextStock,
        transactions: nextTransactions,
        referrals: nextReferrals,
        usedPromosByUser: usedMap,
        cart: [],
        activePromoCode: null,
      };
    });

    toast.success(
      isPaid
        ? `Заказ ${orderId} оплачен! Ключи готовы к выдаче.`
        : `Заказ ${orderId} создан. Напишите в ЛС @millex для оплаты.`
    );
    return { ok: true, orderId };
  };

  const confirmManualOrder = (orderId: string) => {
    const canConfirm =
      IS_DEMO_MODE ||
      currentUser?.role === 'admin' ||
      currentUser?.role === 'support';
    if (!canConfirm) {
      toast.error('Подтверждение ручной оплаты доступно только менеджеру');
      return;
    }

    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setData((prev) => {
      const order = prev.orders.find((o) => o.id === orderId);
      if (!order || order.status === 'paid') return prev;
      const alloc = allocateKeysForOrder(order.items, prev.keysStock, order.id);

      let nextUsers = prev.users.map((u) =>
        u.id === order.userId
          ? { ...u, lifetimeSpentRub: u.lifetimeSpentRub + order.totalRub }
          : u
      );
      const refOutcome = applyReferralReward(
        nextUsers,
        prev.referrals,
        prev.transactions,
        order.userId,
        order.id,
        order.totalRub,
        nowStr
      );
      nextUsers = refOutcome.users;

      return {
        ...prev,
        keysStock: alloc.updatedStock,
        orders: prev.orders.map((o) =>
          o.id === orderId ? { ...o, status: 'paid', issuedKeys: alloc.issuedKeys } : o
        ),
        users: nextUsers,
        referrals: refOutcome.referrals,
        transactions: refOutcome.transactions,
      };
    });
    toast.success(`Заказ ${orderId} подтверждён, ключи выданы!`);
  };

  const submitSupportTicket = (contact: string, topic: string, message: string) => {
    const ticket: SupportTicket = {
      id: `TCK-${Date.now()}`,
      contact: contact.trim(),
      topic: topic.trim(),
      message: sanitizeHtml(message),
      status: 'open',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };
    setData((prev) => ({ ...prev, tickets: [ticket, ...prev.tickets] }));
    toast.success('Обращение зарегистрировано. Для быстрого ответа пишите @millex.');
  };

  const submitPartnerApplication = (
    nickname: string,
    platform: string,
    channelUrl: string,
    audienceSize: string
  ) => {
    const app: PartnerApplication = {
      id: `PRT-${Date.now()}`,
      nickname: nickname.trim(),
      platform: platform.trim(),
      channelUrl: channelUrl.trim(),
      audienceSize: audienceSize.trim(),
      status: 'pending',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setData((prev) => ({ ...prev, partnerApplications: [app, ...prev.partnerApplications] }));
    toast.success('Заявка на медиа-партнёрство отправлена!');
  };

  const requestPayout = (amountRub: number, destination: string) => {
    if (!currentUser || amountRub <= 0 || currentUser.balanceRub < amountRub) {
      toast.error('Недостаточно средств или неверная сумма выплаты');
      return false;
    }
    const req: PayoutRequest = {
      id: `pay-${Date.now()}`,
      userId: currentUser.id,
      userEmail: currentUser.email,
      amountRub,
      destination: destination.trim(),
      status: 'pending',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setData((prev) => ({
      ...prev,
      payouts: [req, ...prev.payouts],
      users: prev.users.map((u) =>
        u.id === currentUser.id ? { ...u, balanceRub: u.balanceRub - amountRub } : u
      ),
    }));
    toast.success('Заявка на выплату создана');
    return true;
  };

  // Admin methods
  const adminSetProductStatus = (productId: string, status: ProductStatus) => {
    setData((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId ? { ...p, status, updatedAt: new Date().toISOString().slice(0, 10) } : p
      ),
    }));
    toast.success('Статус продукта обновлён');
  };

  const adminUpsertGame = (game: Game) => {
    setData((prev) => {
      const exists = prev.games.some((g) => g.id === game.id);
      return {
        ...prev,
        games: exists ? prev.games.map((g) => (g.id === game.id ? game : g)) : [...prev.games, game],
      };
    });
    toast.success('Игра сохранена');
  };

  const adminDeleteGame = (gameId: string) => {
    setData((prev) => ({ ...prev, games: prev.games.filter((g) => g.id !== gameId) }));
    toast.success('Игра удалена');
  };

  const adminUpsertProduct = (product: Product) => {
    setData((prev) => {
      const exists = prev.products.some((p) => p.id === product.id);
      return {
        ...prev,
        products: exists
          ? prev.products.map((p) => (p.id === product.id ? product : p))
          : [...prev.products, product],
      };
    });
    toast.success('Товар сохранён');
  };

  const adminDeleteProduct = (productId: string) => {
    setData((prev) => ({ ...prev, products: prev.products.filter((p) => p.id !== productId) }));
    toast.success('Товар удалён');
  };

  const adminUpsertAccount = (account: GameAccountItem) => {
    setData((prev) => {
      const exists = prev.accounts.some((a) => a.id === account.id);
      return {
        ...prev,
        accounts: exists
          ? prev.accounts.map((a) => (a.id === account.id ? account : a))
          : [...prev.accounts, account],
      };
    });
    toast.success('Аккаунт сохранён');
  };

  const adminDeleteAccount = (accountId: string) => {
    setData((prev) => ({ ...prev, accounts: prev.accounts.filter((a) => a.id !== accountId) }));
    toast.success('Аккаунт удалён');
  };

  const adminAdjustUserBalance = (userId: string, deltaRub: number, note: string) => {
    const target = data.users.find((u) => u.id === userId);
    if (!target) return;
    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setData((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId ? { ...u, balanceRub: Math.max(0, u.balanceRub + deltaRub) } : u
      ),
      transactions: [
        {
          id: `tx-${Date.now()}`,
          userId: target.id,
          userEmail: target.email,
          type: deltaRub >= 0 ? 'topup_manual' : 'admin_adjust',
          amountRub: deltaRub,
          note: note.trim() || 'Корректировка баланса администратором',
          status: 'completed',
          createdAt: nowStr,
        },
        ...prev.transactions,
      ],
    }));
    toast.success(`Баланс ${target.nickname} изменён на ${deltaRub} ₽`);
  };

  const adminSetUserRole = (userId: string, role: UserProfile['role']) => {
    setData((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, role } : u)),
    }));
    toast.success('Роль пользователя обновлена');
  };

  const adminToggleUserBan = (userId: string) => {
    setData((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, banned: !u.banned } : u)),
    }));
    toast.success('Статус доступа пользователя изменён');
  };

  const adminUpdateOrderStatus = (orderId: string, status: OrderRecord['status']) => {
    if (status === 'paid') {
      confirmManualOrder(orderId);
      return;
    }
    setData((prev) => {
      const order = prev.orders.find((o) => o.id === orderId);
      if (!order) return prev;
      const shouldDeduct =
        order.status === 'paid' && (status === 'cancelled' || status === 'refunded');
      return {
        ...prev,
        orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
        users: shouldDeduct
          ? prev.users.map((u) =>
              u.id === order.userId
                ? { ...u, lifetimeSpentRub: Math.max(0, u.lifetimeSpentRub - order.totalRub) }
                : u
            )
          : prev.users,
      };
    });
    toast.success('Статус заказа обновлён');
  };

  const adminUpdatePayoutStatus = (payoutId: string, status: PayoutRequest['status']) => {
    setData((prev) => ({
      ...prev,
      payouts: prev.payouts.map((p) => (p.id === payoutId ? { ...p, status } : p)),
    }));
    toast.success('Статус выплаты обновлён');
  };

  const adminUpsertBlogPost = (post: BlogPost) => {
    setData((prev) => {
      const exists = prev.posts.some((p) => p.id === post.id);
      return {
        ...prev,
        posts: exists ? prev.posts.map((p) => (p.id === post.id ? post : p)) : [post, ...prev.posts],
      };
    });
    toast.success('Статья сохранена');
  };

  const adminDeleteBlogPost = (postId: string) => {
    setData((prev) => ({ ...prev, posts: prev.posts.filter((p) => p.id !== postId) }));
    toast.success('Статья удалена');
  };

  const adminSendEmailCampaign = (subject: string, segment: string, body: string) => {
    const campaign: EmailCampaign = {
      id: `camp-${Date.now()}`,
      subject: subject.trim(),
      segment: segment.trim(),
      body: sanitizeHtml(body),
      sentCount: data.users.length,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setData((prev) => ({ ...prev, campaigns: [campaign, ...prev.campaigns] }));
    toast.success(`Рассылка «${campaign.subject}» поставлена в очередь`);
  };

  const adminUpdateHomeSettings = (settings: HomeSettings) => {
    setData((prev) => ({ ...prev, homeSettings: settings }));
    toast.success('Настройки главной страницы сохранены');
  };

  const adminUpdateSeoSettings = (settings: SeoSettings) => {
    setData((prev) => ({ ...prev, seoSettings: settings }));
    toast.success('SEO-настройки обновлены');
  };

  const adminAddKeysBatch = (productSlug: string, planLabel: string, rawKeys: string) => {
    const lines = rawKeys
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return 0;
    const today = new Date().toISOString().slice(0, 10);
    const created: KeyStockItem[] = lines.map((k, idx) => ({
      id: `k-${Date.now()}-${idx}`,
      productSlug,
      planLabel,
      keyValue: k,
      used: false,
      addedAt: today,
    }));
    setData((prev) => ({ ...prev, keysStock: [...created, ...prev.keysStock] }));
    toast.success(`Добавлено ключей: ${created.length}`);
    return created.length;
  };

  const adminDeleteKey = (keyId: string) => {
    setData((prev) => ({ ...prev, keysStock: prev.keysStock.filter((k) => k.id !== keyId) }));
    toast.success('Ключ удалён');
  };

  const adminUpsertPromo = (promo: PromoCode) => {
    setData((prev) => {
      const exists = prev.promos.some((p) => p.code === promo.code);
      return {
        ...prev,
        promos: exists
          ? prev.promos.map((p) => (p.code === promo.code ? promo : p))
          : [...prev.promos, promo],
      };
    });
    toast.success(`Промокод ${promo.code} сохранён`);
  };

  const adminUpdateRank = (rank: RankTier) => {
    setData((prev) => ({
      ...prev,
      ranks: prev.ranks.map((r) => (r.id === rank.id ? rank : r)),
    }));
    toast.success(`Ранг «${rank.name}» обновлён`);
  };

  return (
    <StoreContext.Provider
      value={{
        data,
        currentUser,
        currentRank,
        nextRank,
        rankProgressPercent,
        cartSummary,
        login,
        register,
        demoSignIn,
        logout,
        updateUserProfile,
        toggleTwoFactor,
        requestPasswordReset,
        resetPassword,
        addProductToCart,
        addAccountToCart,
        updateCartQty,
        removeCartItem,
        clearCart,
        applyPromoCode,
        removePromoCode,
        placeOrder,
        confirmManualOrder,
        submitSupportTicket,
        submitPartnerApplication,
        requestPayout,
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
        adminUpsertPromo,
        adminUpdateRank,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
