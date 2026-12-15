import {
  AdminMedicine,
  AdminUser,
  InventoryHistoryItem,
  PaginationInfo,
  PharmacyProfile,
  PublicMedicine,
  StockSummary
} from '../types/pharmacy';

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
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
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

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }
  return data as T;
}

export const publicApi = {
  getPharmacy: () =>
    request<{ profile: PharmacyProfile; stockSummary: StockSummary; publicBaseUrl: string }>(
      '/api/public/pharmacy'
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
    return request<{
      items: PublicMedicine[];
      pagination: PaginationInfo;
      categories: string[];
      dosageForms: string[];
      lastStockUpdatedAt: string;
    }>(`/api/public/medicines?${qs.toString()}`);
  }
};

export const adminApi = {
  login: (email: string, password: string) =>
    request<{ token: string; admin: AdminUser }>('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    }),

  directLogin: () =>
    request<{ token: string; admin: AdminUser }>('/api/admin/direct-login', {
      method: 'POST'
    }),

  me: () => request<{ admin: AdminUser }>('/api/admin/me', {}, true),

  getDashboard: () =>
    request<{
      stats: StockSummary;
      profile: PharmacyProfile;
      recentHistory: InventoryHistoryItem[];
      publicBaseUrl: string;
    }>('/api/admin/dashboard', {}, true),

  updatePharmacy: (payload: Partial<PharmacyProfile>) =>
    request<{ profile: PharmacyProfile }>(
      '/api/admin/pharmacy',
      {
        method: 'PUT',
        body: JSON.stringify(payload)
      },
      true
    ),

  uploadPharmacistPhoto: (file: File) => {
    const formData = new FormData();
    formData.append('photo', file);
    return request<{ photoUrl: string; profile: PharmacyProfile }>(
      '/api/admin/pharmacist/photo',
      {
        method: 'POST',
        body: formData
      },
      true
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
    return request<{
      items: AdminMedicine[];
      pagination: PaginationInfo;
      categories: string[];
      dosageForms: string[];
    }>(`/api/admin/medicines?${qs.toString()}`, {}, true);
  },

  createMedicine: (payload: Partial<AdminMedicine>) =>
    request<{ medicine: AdminMedicine }>(
      '/api/admin/medicines',
      {
        method: 'POST',
        body: JSON.stringify(payload)
      },
      true
    ),

  updateMedicine: (id: string, payload: Partial<AdminMedicine>) =>
    request<{ medicine: AdminMedicine }>(
      `/api/admin/medicines/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify(payload)
      },
      true
    ),

  deleteMedicine: (id: string) =>
    request<{ message: string }>(
      `/api/admin/medicines/${id}`,
      {
        method: 'DELETE'
      },
      true
    ),

  bulkUpdateAvailability: (ids: string[], availabilityStatus: 'In Stock' | 'Out of Stock', stockQuantity?: number) =>
    request<{ modifiedCount: number; lastUpdatedAt: string }>(
      '/api/admin/medicines/bulk-availability',
      {
        method: 'PATCH',
        body: JSON.stringify({ ids, availabilityStatus, stockQuantity })
      },
      true
    ),

  getHistory: (limit = 30) =>
    request<{ items: InventoryHistoryItem[] }>(`/api/admin/history?limit=${limit}`, {}, true)
};
