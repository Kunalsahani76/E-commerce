import { AppUser, CartItem } from '../types/commerce';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim();
const USER_STORAGE_KEY = 'jkdh_user';

function cartStorageKey(userId: string) {
  return `jkdh_cart_${userId}`;
}

async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error('API base URL missing');
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Request failed');
  }

  return response.json() as Promise<T>;
}

export function getStoredUser() {
  const raw = localStorage.getItem(USER_STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AppUser;
  } catch {
    return null;
  }
}

export function storeUser(user: AppUser | null) {
  if (!user) {
    localStorage.removeItem(USER_STORAGE_KEY);
    return;
  }
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
}

export async function signInWithGmail(name: string, email: string): Promise<AppUser> {
  return apiRequest<AppUser>('/auth/gmail', {
    method: 'POST',
    body: JSON.stringify({ name, email }),
  });
}

export async function requestPhoneOtp(phone: string): Promise<{ message: string }> {
  return apiRequest<{ message: string }>('/auth/phone/request-otp', {
    method: 'POST',
    body: JSON.stringify({ phone }),
  });
}

export async function verifyPhoneOtp(phone: string, otp: string): Promise<AppUser> {
  return apiRequest<AppUser>('/auth/phone/verify-otp', {
    method: 'POST',
    body: JSON.stringify({ phone, otp }),
  });
}

export async function getCart(userId: string): Promise<CartItem[]> {
  try {
    if (!API_BASE_URL) {
      throw new Error('No API');
    }
    const response = await apiRequest<{ items: CartItem[] }>(`/cart?userId=${encodeURIComponent(userId)}`);
    return response.items ?? [];
  } catch {
    const raw = localStorage.getItem(cartStorageKey(userId));
    if (!raw) {
      return [];
    }
    try {
      return JSON.parse(raw) as CartItem[];
    } catch {
      return [];
    }
  }
}

export async function saveCart(userId: string, items: CartItem[]): Promise<void> {
  try {
    if (!API_BASE_URL) {
      throw new Error('No API');
    }
    await apiRequest('/cart', {
      method: 'PUT',
      body: JSON.stringify({ userId, items }),
    });
    return;
  } catch {
    localStorage.setItem(cartStorageKey(userId), JSON.stringify(items));
  }
}
