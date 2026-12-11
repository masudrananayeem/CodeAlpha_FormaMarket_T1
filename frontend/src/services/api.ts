import type { Product, Order, User, AdminOrder, AdminStats } from '../types';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const token = () => localStorage.getItem('forma_token');
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...(token() ? { Authorization: `Bearer ${token()}` } : {}), ...options.headers } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Something went wrong. Please try again.');
  return data as T;
}
export const api = {
  products: (query = '') => request<{ products: Product[]; pagination: { total: number } }>(`/products${query}`),
  product: (slug: string) => request<{ product: Product }>(`/products/${slug}`),
  login: (email: string, password: string) => request<{ token: string; user: User }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (name: string, email: string, password: string) => request<{ token: string; user: User }>('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }),
  me: () => request<{ user: User }>('/auth/me'),
  createOrder: (items: { productId: string; quantity: number }[], shippingAddress: Record<string, string>) => request<{ order: Order; message: string }>('/orders', { method: 'POST', body: JSON.stringify({ items, shippingAddress }) }),
  orders: () => request<{ orders: Order[] }>('/orders/my-orders'),
  adminDashboard: () => request<{ stats: AdminStats; recentOrders: AdminOrder[]; lowStock: Product[] }>('/admin/dashboard'),
  adminOrders: () => request<{ orders: AdminOrder[] }>('/admin/orders'),
  updateOrderStatus: (id: string, status: string) => request<{ order: AdminOrder; message: string }>(`/admin/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  createProduct: (product: Partial<Product>) => request<{ product: Product }>('/products', { method: 'POST', body: JSON.stringify(product) }),
  updateProduct: (id: string, product: Partial<Product>) => request<{ product: Product }>(`/products/${id}`, { method: 'PATCH', body: JSON.stringify(product) }),
  deleteProduct: (id: string) => request<{ message: string }>(`/products/${id}`, { method: 'DELETE' })
};
