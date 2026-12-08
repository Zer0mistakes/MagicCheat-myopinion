import { apiRequest } from './client';
import type {
  Game,
  OrderPaymentMethod,
  OrderRecord,
  Product,
  ProductStatus,
  UserProfile,
} from '../types/domain';

export interface CreateOrderPayload {
  items: Array<{ kind: 'product' | 'account'; itemId: string; planId?: string; quantity: number }>;
  paymentMethod: OrderPaymentMethod;
  promoCode?: string;
}

export const endpoints = {
  getGames: () => apiRequest<Game[]>('/api/games'),
  getProducts: () => apiRequest<Product[]>('/api/products'),
  getStatuses: () =>
    apiRequest<Array<{ productId: string; status: ProductStatus; updatedAt: string }>>('/api/statuses'),

  authLogin: (email: string, password: string, twoFactorCode?: string) =>
    apiRequest<{ user?: UserProfile; needs2fa?: boolean }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, twoFactorCode }),
    }),

  authRegister: (nickname: string, email: string, password: string, refCode?: string) =>
    apiRequest<{ user: UserProfile }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ nickname, email, password, refCode }),
    }),

  authMe: () => apiRequest<UserProfile>('/api/auth/me'),

  authLogout: () => apiRequest<{ ok: boolean }>('/api/auth/logout', { method: 'POST' }),

  createOrder: (payload: CreateOrderPayload) =>
    apiRequest<OrderRecord>('/api/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getOrder: (orderId: string) => apiRequest<OrderRecord>(`/api/orders/${encodeURIComponent(orderId)}`),

  getOrderDelivery: (orderId: string) =>
    apiRequest<{ order: OrderRecord; keys: string[] }>(
      `/api/orders/${encodeURIComponent(orderId)}/delivery`
    ),

  adminAction: <T = unknown>(resource: string, method: 'POST' | 'PATCH' | 'DELETE', body?: unknown) =>
    apiRequest<T>(`/api/admin/${resource}`, {
      method,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }),
};
