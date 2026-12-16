import type { AdminUser, Dashboard, NewsletterSubscriber, Order, PageData, Product, Review } from '../types';
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const TOKEN_KEY = 'forma_admin_token';
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem(TOKEN_KEY);
  const response = await fetch(`${API}${path}`, { ...options, headers: { 'Content-Type':'application/json', ...(token ? {Authorization:`Bearer ${token}`} : {}), ...options.headers } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Request failed. Please try again.');
  return data as T;
}
export const adminApi = {
  login: (email:string,password:string) => request<{token:string;user:AdminUser}>('/auth/login',{method:'POST',body:JSON.stringify({email,password})}),
  me: () => request<{user:AdminUser}>('/auth/me'),
  dashboard: () => request<Dashboard>('/admin/dashboard'),
  products: (page:number,limit:number,search:string) => request<PageData<Product>>(`/admin/products?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`),
  createProduct: (payload:Partial<Product>) => request<{product:Product}>('/products',{method:'POST',body:JSON.stringify(payload)}),
  updateProduct: (id:string,payload:Partial<Product>) => request<{product:Product}>(`/products/${id}`,{method:'PATCH',body:JSON.stringify(payload)}),
  deleteProduct: (id:string) => request<{message:string}>(`/products/${id}`,{method:'DELETE'}),
  orders: (page:number,limit:number,status:string,search:string) => request<PageData<Order>>(`/admin/orders?page=${page}&limit=${limit}&status=${encodeURIComponent(status)}&search=${encodeURIComponent(search)}`),
  updateOrder: (id:string,status:string) => request<{order:Order}>(`/admin/orders/${id}/status`,{method:'PATCH',body:JSON.stringify({status})}),
  customers: (page:number,limit:number,search:string) => request<PageData<AdminUser>>(`/admin/customers?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`),
  updateCustomer: (id:string,isActive:boolean) => request<{user:AdminUser}>(`/admin/customers/${id}/status`,{method:'PATCH',body:JSON.stringify({isActive})}),
  reviews: (page:number,limit:number,status:string) => request<PageData<Review>>(`/admin/reviews?page=${page}&limit=${limit}&status=${encodeURIComponent(status)}`),
  moderateReview: (id:string,status:string) => request<{review:Review}>(`/admin/reviews/${id}/status`,{method:'PATCH',body:JSON.stringify({status})}),
  subscribers: (page:number,limit:number) => request<PageData<NewsletterSubscriber>>(`/admin/subscribers?page=${page}&limit=${limit}`),
  removeSubscriber: (id:string) => request<{message:string}>(`/admin/subscribers/${id}`,{method:'DELETE'})
};
export { TOKEN_KEY };
