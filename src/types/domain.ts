export type ProductStatus = 'undetected' | 'on_update' | 'risk';

export type UserRole = 'user' | 'support' | 'admin';

export type SigilTheme = 'violet' | 'emerald' | 'blue' | 'amber' | 'crimson';

export type MediaKind = 'image' | 'youtube' | 'vimeo' | 'video';

export interface ProductMedia {
  id: string;
  kind: MediaKind;
  title: string;
  url: string;
  poster?: string;
}

export interface ProductPlan {
  id: string;
  label: string;
  days: number;
  priceRub: number;
  badge?: string;
}

export interface ProductFeatureGroup {
  group: string;
  items: string[];
}

export interface Product {
  id: string;
  slug: string;
  gameSlug: string;
  gameName: string;
  title: string;
  arcaneTitle: string;
  shortDesc: string;
  fullDesc: string;
  status: ProductStatus;
  category: string;
  sigilTheme: SigilTheme;
  coverImage?: string;
  isFeatured: boolean;
  tags: string[];
  features: string[];
  featureGroups: ProductFeatureGroup[];
  systemRequirements: {
    os: string;
    cpu: string;
    ram: string;
    client: string;
    gpuMode: string;
  };
  instructions: string[];
  plans: ProductPlan[];
  media: ProductMedia[];
  seoText: string;
  updatedAt: string;
}

export interface Game {
  id: string;
  slug: string;
  name: string;
  genre: string;
  sigilTheme: SigilTheme;
  coverImage?: string;
  runeSymbol: string;
  shortDesc: string;
  seoText: string;
  popular: boolean;
  tags: string[];
}

export interface GameAccountItem {
  id: string;
  slug: string;
  gameSlug: string;
  gameName: string;
  title: string;
  region: string;
  rankLabel: string;
  hoursPlayed: number;
  guarantee: string;
  priceRub: number;
  inStock: number;
  sigilTheme: SigilTheme;
  coverImage?: string;
  highlights: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string[];
  publishedAt: string;
  readTimeMin: number;
  sigilTheme: SigilTheme;
  coverImage?: string;
  seoTitle: string;
  seoDescription: string;
}

export interface RankTier {
  level: string;
  id: string;
  name: string;
  minSpentRub: number;
  discountPercent: number;
  sigilTheme: SigilTheme;
  privileges: string[];
  description: string;
}

export interface PromoCode {
  code: string;
  discountPercent: number;
  description: string;
  oneTime: boolean;
  minOrderRub: number;
  active: boolean;
  priority: number;
}

export interface CartItem {
  id: string;
  kind: 'product' | 'account';
  itemId: string;
  slug: string;
  title: string;
  subtitle: string;
  planId?: string;
  planLabel: string;
  days?: number;
  unitPriceRub: number;
  quantity: number;
}

export type OrderPaymentMethod = 'balance' | 'telegram_manual';
export type OrderStatus = 'paid' | 'pending_manual' | 'cancelled' | 'refunded';

export interface OrderRecord {
  id: string;
  userId: string;
  userEmail: string;
  items: CartItem[];
  subtotalRub: number;
  rankDiscountRub: number;
  promoDiscountRub: number;
  promoCodeUsed?: string;
  totalRub: number;
  paymentMethod: OrderPaymentMethod;
  status: OrderStatus;
  issuedKeys: string[];
  createdAt: string;
}

export interface UserProfile {
  id: string;
  nickname: string;
  email: string;
  role: UserRole;
  telegram: string;
  balanceRub: number;
  lifetimeSpentRub: number;
  referralCode: string;
  referredBy?: string;
  twoFactorEnabled: boolean;
  twoFactorSecret: string;
  joinedAt: string;
  banned?: boolean;
}

export interface ReferralEntry {
  id: string;
  referrerUserId: string;
  invitedUserId: string;
  invitedEmail: string;
  orderId: string;
  orderAmountRub: number;
  rewardRub: number;
  credited: boolean;
  createdAt: string;
}

export interface BalanceTransaction {
  id: string;
  userId: string;
  userEmail: string;
  type: 'topup_manual' | 'purchase' | 'referral_bonus' | 'refund' | 'admin_adjust';
  amountRub: number;
  note: string;
  status: 'completed' | 'pending';
  createdAt: string;
}

export interface PayoutRequest {
  id: string;
  userId: string;
  userEmail: string;
  amountRub: number;
  destination: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface KeyStockItem {
  id: string;
  productSlug: string;
  planLabel: string;
  keyValue: string;
  assignedOrderId?: string;
  used: boolean;
  addedAt: string;
}

export interface EmailCampaign {
  id: string;
  subject: string;
  segment: string;
  body: string;
  sentCount: number;
  createdAt: string;
}

export interface SeoSettings {
  siteTitle: string;
  siteDescription: string;
  catalogSeoText: string;
  ogImageNote: string;
}

export interface HomeSettings {
  heroTitle: string;
  heroSubtitle: string;
  heroBadge: string;
  showRecentPurchases: boolean;
  promoBannerText: string;
}

export interface SupportTicket {
  id: string;
  contact: string;
  topic: string;
  message: string;
  status: 'open' | 'resolved';
  createdAt: string;
}

export interface PartnerApplication {
  id: string;
  nickname: string;
  platform: string;
  channelUrl: string;
  audienceSize: string;
  status: 'pending' | 'approved';
  createdAt: string;
}

export interface RecentPurchasePreview {
  id: string;
  userMask: string;
  productTitle: string;
  planLabel: string;
  amountRub: number;
  timeAgo: string;
}
