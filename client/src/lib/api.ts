import {
  AdminMedicine,
  AdminUser,
  InventoryHistoryItem,
  PaginationInfo,
  PharmacyProfile,
  PublicMedicine,
  StockSummary
} from '../types/pharmacy';
import { demoFallback } from './demoFallback';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5050').replace(/\/$/, '');
const TOKEN_KEY = 'gms_admin_token';

export function getPublicSiteUrl(serverConfiguredUrl?: string): string {
  const envUrl = import.meta.env.VITE_PUBLIC_SITE_URL;
  if (envUrl && envUrl.trim()) {
    return envUrl.replace(/\/$/, '');
  }
  if (serverConfiguredUrl && serverConfiguredUrl.trim()) {
    return serverConfiguredUrl.replace(/\/$/, '');
  }
  return window.location.origin;
}

export function resolveAssetUrl(url?: string): string {
  if (!url) return '/images/pharmacist-avatar.jpg';
  if (url.startsWith('data:') || url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  if (url.startsWith('/uploads/')) return `${API_BASE}${url}`;
  return url;
}

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearStoredToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

class ApiUnreachableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApiUnreachableError';
  }
}

async function request<T>(path: string, options: RequestInit = {}, auth = false): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (!(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (auth) {
    const token = getStoredToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers
    });
  } catch {
    throw new ApiUnreachableError('Backend server is unreachable');
  }

  // If deployed statically (no backend), static hosts return 404/405/502/503 for /api/*
  if (res.status === 404 || res.status === 405 || res.status === 502 || res.status === 503) {
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new ApiUnreachableError(`API unavailable (${res.status})`);
    }
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }
  return data as T;
}

async function withDemoFallback<T>(apiCall: () => Promise<T>, fallbackCall: () => Promise<T>): Promise<T> {
  try {
    return await apiCall();
  } catch (err) {
    if (err instanceof ApiUnreachableError) {
      return await fallbackCall();
    }
    throw err;
  }
}

export const publicApi = {
  getPharmacy: () =>
    withDemoFallback(
      () =>
        request<{ profile: PharmacyProfile; stockSummary: StockSummary; publicBaseUrl: string }>(
          '/api/public/pharmacy'
        ),
      () => demoFallback.getPublicPharmacy()
    ),

  getMedicines: (params: {
    search?: string;
    category?: string;
    availability?: string;
    sort?: string;
    page?: number;
    limit?: number;
  }) => {
    const qs = new URLSearchParams();
    if (params.search) qs.set('search', params.search);
    if (params.category && params.category !== 'All') qs.set('category', params.category);
    if (params.availability && params.availability !== 'All') qs.set('availability', params.availability);
    if (params.sort) qs.set('sort', params.sort);
    if (params.page) qs.set('page', String(params.page));
    if (params.limit) qs.set('limit', String(params.limit));
    return withDemoFallback(
      () =>
        request<{
          items: PublicMedicine[];
          pagination: PaginationInfo;
          categories: string[];
          dosageForms: string[];
          lastStockUpdatedAt: string;
        }>(`/api/public/medicines?${qs.toString()}`),
      () => demoFallback.getPublicMedicines(params)
    );
  }
};

export const adminApi = {
  login: (email: string, password: string) =>
    withDemoFallback(
      () =>
        request<{ token: string; admin: AdminUser }>('/api/admin/login', {
          method: 'POST',
          body: JSON.stringify({ email, password })
        }),
      () => demoFallback.directLogin()
    ),

  directLogin: () =>
    withDemoFallback(
      () =>
        request<{ token: string; admin: AdminUser }>('/api/admin/direct-login', {
          method: 'POST'
        }),
      () => demoFallback.directLogin()
    ),

  me: () =>
    withDemoFallback(
      () => request<{ admin: AdminUser }>('/api/admin/me', {}, true),
      () => demoFallback.me()
    ),

  getDashboard: () =>
    withDemoFallback(
      () =>
        request<{
          stats: StockSummary;
          profile: PharmacyProfile;
          recentHistory: InventoryHistoryItem[];
          publicBaseUrl: string;
        }>('/api/admin/dashboard', {}, true),
      () => demoFallback.getDashboard()
    ),

  updatePharmacy: (payload: Partial<PharmacyProfile>) =>
    withDemoFallback(
      () =>
        request<{ profile: PharmacyProfile }>(
          '/api/admin/pharmacy',
          {
            method: 'PUT',
            body: JSON.stringify(payload)
          },
          true
        ),
      () => demoFallback.updatePharmacy(payload)
    ),

  uploadPharmacistPhoto: (file: File) => {
    const formData = new FormData();
    formData.append('photo', file);
    return withDemoFallback(
      () =>
        request<{ photoUrl: string; profile: PharmacyProfile }>(
          '/api/admin/pharmacist/photo',
          {
            method: 'POST',
            body: formData
          },
          true
        ),
      () => demoFallback.uploadPharmacistPhoto(file)
    );
  },

  getMedicines: (params: {
    search?: string;
    category?: string;
    availability?: string;
    sort?: string;
    page?: number;
    limit?: number;
  }) => {
    const qs = new URLSearchParams();
    if (params.search) qs.set('search', params.search);
    if (params.category && params.category !== 'All') qs.set('category', params.category);
    if (params.availability && params.availability !== 'All') qs.set('availability', params.availability);
    if (params.sort) qs.set('sort', params.sort);
    if (params.page) qs.set('page', String(params.page));
    if (params.limit) qs.set('limit', String(params.limit));
    return withDemoFallback(
      () =>
        request<{
          items: AdminMedicine[];
          pagination: PaginationInfo;
          categories: string[];
          dosageForms: string[];
        }>(`/api/admin/medicines?${qs.toString()}`, {}, true),
      () => demoFallback.getAdminMedicines(params)
    );
  },

  createMedicine: (payload: Partial<AdminMedicine>) =>
    withDemoFallback(
      () =>
        request<{ medicine: AdminMedicine }>(
          '/api/admin/medicines',
          {
            method: 'POST',
            body: JSON.stringify(payload)
          },
          true
        ),
      () => demoFallback.createMedicine(payload)
    ),

  updateMedicine: (id: string, payload: Partial<AdminMedicine>) =>
    withDemoFallback(
      () =>
        request<{ medicine: AdminMedicine }>(
          `/api/admin/medicines/${id}`,
          {
            method: 'PUT',
            body: JSON.stringify(payload)
          },
          true
        ),
      () => demoFallback.updateMedicine(id, payload)
    ),

  deleteMedicine: (id: string) =>
    withDemoFallback(
      () =>
        request<{ message: string }>(
          `/api/admin/medicines/${id}`,
          {
            method: 'DELETE'
          },
          true
        ),
      () => demoFallback.deleteMedicine(id)
    ),

  bulkUpdateAvailability: (
    ids: string[],
    availabilityStatus: 'In Stock' | 'Out of Stock',
    stockQuantity?: number
  ) =>
    withDemoFallback(
      () =>
        request<{ modifiedCount: number; lastUpdatedAt: string }>(
          '/api/admin/medicines/bulk-availability',
          {
            method: 'PATCH',
            body: JSON.stringify({ ids, availabilityStatus, stockQuantity })
          },
          true
        ),
      () => demoFallback.bulkUpdateAvailability(ids, availabilityStatus, stockQuantity)
    ),

  getHistory: (limit = 30) =>
    withDemoFallback(
      () => request<{ items: InventoryHistoryItem[] }>(`/api/admin/history?limit=${limit}`, {}, true),
      () => demoFallback.getHistory(limit)
    )
};
