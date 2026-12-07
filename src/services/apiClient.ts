/**
 * KANNIMAR E-Commerce V2 - Centralized Typed API Client
 * Connects React frontend directly to the NestJS backend API.
 * Features:
 * - Bearer JWT injection
 * - Automatic 401 token refresh queue
 * - Standardized error extraction matching NestJS validation exception filters
 */

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

// Memory token cache for high security
let inMemoryAccessToken: string | null = null;
let inMemoryRefreshToken: string | null = null;

// On page load, restore from sessionStorage (session-scoped, not localStorage)
try {
  inMemoryAccessToken = sessionStorage.getItem('kannimar_access_token');
  inMemoryRefreshToken = sessionStorage.getItem('kannimar_refresh_token');
} catch {
  // Session storage not available
}

export function setAuthTokens(accessToken: string | null, refreshToken: string | null) {
  inMemoryAccessToken = accessToken;
  inMemoryRefreshToken = refreshToken;

  try {
    if (accessToken) {
      sessionStorage.setItem('kannimar_access_token', accessToken);
    } else {
      sessionStorage.removeItem('kannimar_access_token');
    }

    if (refreshToken) {
      sessionStorage.setItem('kannimar_refresh_token', refreshToken);
    } else {
      sessionStorage.removeItem('kannimar_refresh_token');
    }
  } catch {
    // Ignore storage errors
  }
}

export function getAccessToken(): string | null {
  return inMemoryAccessToken;
}

export function getRefreshToken(): string | null {
  return inMemoryRefreshToken;
}

export interface ApiErrorResponse {
  statusCode: number;
  message: string | string[];
  error?: string;
  code?: string;
}

export class ApiError extends Error {
  statusCode: number;
  messages: string[];
  code?: string;

  constructor(statusCode: number, message: string | string[], code?: string) {
    const errorList = Array.isArray(message) ? message : [message];
    super(errorList.join(', '));
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.messages = errorList;
    this.code = code;
  }
}

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

function processQueue(error: unknown, token: string | null = null) {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else if (token) {
      prom.resolve(token);
    }
  });
  failedQueue = [];
}

/**
 * Executes a typed HTTP fetch request to the NestJS backend
 */
export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${API_BASE_URL}${normalizedEndpoint}`;

  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  // Check if this is a public customer catalog endpoint where auth header is unnecessary
  // and would disable HTTP caching (via SecurityHeadersMiddleware private/no-store)
  const isPublicCatalogGet =
    (!options.method || options.method.toUpperCase() === 'GET') &&
    (normalizedEndpoint === '/products' || normalizedEndpoint.startsWith('/products?') || normalizedEndpoint.startsWith('/products/'));

  const token = getAccessToken();
  if (token && !headers.has('Authorization') && !isPublicCatalogGet) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      headers,
    });
  } catch (networkErr: unknown) {
    const msg = networkErr instanceof Error ? networkErr.message : 'Network error';
    throw new ApiError(0, `Cannot connect to server at ${url}: ${msg}`);
  }

  // Handle Token Expiry (401 Unauthorized) & Attempt Automatic Refresh
  if (response.status === 401 && !endpoint.includes('/auth/login') && !endpoint.includes('/auth/refresh')) {
    const refreshToken = getRefreshToken();
    if (!refreshToken) {
      setAuthTokens(null, null);
      throw new ApiError(401, 'Session expired. Please log in again.');
    }

    if (isRefreshing) {
      // Queue concurrent requests while refreshing
      return new Promise<T>((resolve, reject) => {
        failedQueue.push({
          resolve: (newToken: string) => {
            headers.set('Authorization', `Bearer ${newToken}`);
            apiRequest<T>(endpoint, { ...options, headers }).then(resolve).catch(reject);
          },
          reject,
        });
      });
    }

    isRefreshing = true;

    try {
      const refreshRes = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });

      if (!refreshRes.ok) {
        throw new Error('Refresh token rejected');
      }

      const refreshData = await refreshRes.json();
      setAuthTokens(refreshData.accessToken, refreshData.refreshToken);
      processQueue(null, refreshData.accessToken);

      headers.set('Authorization', `Bearer ${refreshData.accessToken}`);
      return apiRequest<T>(endpoint, { ...options, headers });
    } catch (refreshErr) {
      processQueue(refreshErr, null);
      setAuthTokens(null, null);
      throw new ApiError(401, 'Session expired. Please log in again.');
    } finally {
      isRefreshing = false;
    }
  }

  // Parse payload
  let data: unknown;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      data = await response.json();
    } catch {
      data = null;
    }
  } else {
    data = await response.text();
  }

  if (!response.ok) {
    const errPayload = data as ApiErrorResponse | null;
    const msg = errPayload?.message || response.statusText || 'Request failed';
    throw new ApiError(response.status, msg, errPayload?.code);
  }

  return data as T;
}

export const apiClient = {
  get<T>(endpoint: string, options?: RequestInit): Promise<T> {
    return apiRequest<T>(endpoint, { ...options, method: 'GET' });
  },
  post<T>(endpoint: string, body?: unknown, options?: RequestInit): Promise<T> {
    const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
    return apiRequest<T>(endpoint, {
      ...options,
      method: 'POST',
      body: isFormData ? (body as any) : body !== undefined ? JSON.stringify(body) : undefined,
    });
  },
  patch<T>(endpoint: string, body?: unknown, options?: RequestInit): Promise<T> {
    const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
    return apiRequest<T>(endpoint, {
      ...options,
      method: 'PATCH',
      body: isFormData ? (body as any) : body !== undefined ? JSON.stringify(body) : undefined,
    });
  },
  delete<T>(endpoint: string, options?: RequestInit): Promise<T> {
    return apiRequest<T>(endpoint, { ...options, method: 'DELETE' });
  },
};

