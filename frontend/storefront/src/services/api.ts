import type { Product, Order, User } from '../types';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const token = () => localStorage.getItem('forma_token');
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...(token() ? { Authorization: `Bearer ${token()}` } : {}), ...options.headers } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Something went wrong. Please try again.');
  return data as T;
}
export const api = {
  products: (query = '') => request<{ products: Product[]; pagination: { page: number; limit: number; total: number; pages: number } }>(`/products${query}`),
  product: (slug: string) => request<{ product: Product }>(`/products/${slug}`),
  artists: () => request<{ artists: { name: string; pieces: number; cover: string }[] }>('/products/artists'),
  categories: () => request<{ categories: string[] }>('/products/categories'),
  login: (email: string, password: string) => request<{ token: string; user: User }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (name: string, email: string, password: string) => request<{ token: string; user: User }>('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }),
  me: () => request<{ user: User }>('/auth/me'),
  createOrder: (items: { productId: string; quantity: number }[], shippingAddress: Record<string, string>) => request<{ order: Order; message: string }>('/orders', { method: 'POST', body: JSON.stringify({ items, shippingAddress }) }),
  orders: (page = 1, limit = 10) => request<{ orders: Order[]; pagination: { page: number; limit: number; total: number; pages: number } }>(`/orders/my-orders?page=${page}&limit=${limit}`),
  reviews: (productId: string) => request<{ reviews: ProductReview[]; summary: { average: number; count: number } }>(`/reviews/product/${productId}`),
  submitReview: (payload: { productId: string; rating: number; title: string; comment: string }) => request<{ message: string }>('/reviews', { method: 'POST', body: JSON.stringify(payload) }),
  subscribe: (email: string) => request<{ message: string }>('/newsletter/subscribe', { method: 'POST', body: JSON.stringify({ email }) })
};
