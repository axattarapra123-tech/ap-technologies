const CONFIGURED_API_URL = process.env.NEXT_PUBLIC_API_URL?.trim();
const BASE_URL = CONFIGURED_API_URL || 'http://localhost:5000/api';

function isLocalhostFallbackUnavailable() {
  if (CONFIGURED_API_URL) return false;
  if (typeof window === 'undefined') return true;
  const host = window.location.hostname;
  return host !== 'localhost' && host !== '127.0.0.1';
}

// Helper to retrieve auth token
export const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('ap_tech_admin_token');
  }
  return null;
};

// Helper to set auth token
export const setAuthToken = (token: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('ap_tech_admin_token', token);
  }
};

// Helper to remove auth token
export const removeAuthToken = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('ap_tech_admin_token');
  }
};

// Generic fetch client supporting authorization headers with a 1.5-second network timeout
async function fetchClient(endpoint: string, options: RequestInit = {}) {
  if (isLocalhostFallbackUnavailable()) {
    throw new Error('Static fallback mode: no external API configured');
  }

  const token = getAuthToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  // Merge additional custom headers safely
  if (options.headers) {
    const customHeaders = options.headers as Record<string, string>;
    for (const key in customHeaders) {
      headers[key] = customHeaders[key];
    }
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // Set up connection abort timeout
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2000);

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers: headers as HeadersInit,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  } catch (error: any) {
    clearTimeout(timeoutId);
    throw error;
  }
}

export const api = {
  // Public requests
  get: (endpoint: string) => fetchClient(endpoint, { method: 'GET' }),
  post: (endpoint: string, body: any) => fetchClient(endpoint, { method: 'POST', body: JSON.stringify(body) }),

  // Admin CRUD requests (requires tokens)
  adminPost: (endpoint: string, body: any) => fetchClient(endpoint, { method: 'POST', body: JSON.stringify(body) }),
  adminPut: (endpoint: string, body: any) => fetchClient(endpoint, { method: 'PUT', body: JSON.stringify(body) }),
  adminDelete: (endpoint: string) => fetchClient(endpoint, { method: 'DELETE' }),

  // Auth Operations
  login: async (credentials: any) => {
    const data = await fetchClient('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    if (data.token) {
      setAuthToken(data.token);
    }
    return data;
  },

  getCurrentUser: () => fetchClient('/auth/me', { method: 'GET' }),
};
