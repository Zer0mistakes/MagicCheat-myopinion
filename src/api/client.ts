const rawApiUrl = (import.meta.env.VITE_API_URL as string | undefined) || '';
export const API_BASE_URL = rawApiUrl.trim().replace(/\/+$/, '');
export const HAS_REMOTE_API = Boolean(API_BASE_URL);
export const IS_DEMO_MODE =
  import.meta.env.DEV && import.meta.env.VITE_ENABLE_DEMO !== 'false';

export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
  offlineFallback?: boolean;
  status?: number;
}

export async function apiRequest<T>(
  path: string,
  options?: RequestInit
): Promise<ApiResult<T>> {
  if (!API_BASE_URL) {
    return {
      ok: false,
      offlineFallback: true,
      error: 'Backend API URL (VITE_API_URL) не настроен',
    };
  }

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers ?? {}),
      },
      ...options,
    });

    if (response.status === 401) {
      return {
        ok: false,
        status: 401,
        error: 'Сессия авторизации истекла. Войдите снова.',
      };
    }

    if (response.status === 403) {
      return {
        ok: false,
        status: 403,
        error: 'Недостаточно прав доступа для выполнения операции.',
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        error: `Ошибка сервера (${response.status})`,
      };
    }

    const data = (await response.json()) as T;
    return { ok: true, status: response.status, data };
  } catch {
    return {
      ok: false,
      offlineFallback: true,
      error: 'Не удалось связаться с backend API. Работаем в локальном режиме.',
    };
  }
}

export function sanitizeHtml(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '')
    .replace(/\son\w+='[^']*'/gi, '')
    .replace(/javascript:/gi, '')
    .trim();
}

export function maskLicenseKey(key: string): string {
  const parts = key.split('-');
  if (parts.length < 3) return '****-****-****';
  return `${parts[0]}-****-****-${parts[parts.length - 1]}`;
}

export function formatRub(amount: number): string {
  return `${Math.round(amount).toLocaleString('ru-RU')} ₽`;
}

export function generateLicenseKey(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const block = () =>
    Array.from({ length: 4 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
  return `MC-${block()}-${block()}-${block()}`;
}

export function getYoutubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const id = parsed.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export function getVimeoEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('vimeo.com')) {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}
