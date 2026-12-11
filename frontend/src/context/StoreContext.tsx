import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CartItem, Product, User } from '../types';
import { api } from '../services/api';
interface StoreValue { user: User | null; cart: CartItem[]; cartCount: number; subtotal: number; login: (email: string, password: string) => Promise<void>; register: (name: string, email: string, password: string) => Promise<void>; logout: () => void; addToCart: (product: Product, quantity?: number) => void; updateQuantity: (id: string, quantity: number) => void; removeFromCart: (id: string) => void; clearCart: () => void; }
const StoreContext = createContext<StoreValue | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => { try { return JSON.parse(localStorage.getItem('forma_user') || 'null'); } catch { return null; } });
  const [cart, setCart] = useState<CartItem[]>(() => { try { return JSON.parse(localStorage.getItem('forma_cart') || '[]'); } catch { return []; } });
  useEffect(() => { localStorage.setItem('forma_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { if (localStorage.getItem('forma_token')) api.me().then(({ user: current }) => setUser(current)).catch(() => { localStorage.removeItem('forma_token'); localStorage.removeItem('forma_user'); setUser(null); }); }, []);
  const persist = (token: string, nextUser: User) => { localStorage.setItem('forma_token', token); localStorage.setItem('forma_user', JSON.stringify(nextUser)); setUser(nextUser); };
  const login = async (email: string, password: string) => { const result = await api.login(email, password); persist(result.token, result.user); };
  const register = async (name: string, email: string, password: string) => { const result = await api.register(name, email, password); persist(result.token, result.user); };
  const logout = () => { localStorage.removeItem('forma_token'); localStorage.removeItem('forma_user'); setUser(null); };
  const addToCart = (product: Product, quantity = 1) => setCart((items) => { const found = items.find((item) => item.product._id === product._id); return found ? items.map((item) => item.product._id === product._id ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) } : item) : [...items, { product, quantity: Math.min(quantity, product.stock) }]; });
  const updateQuantity = (id: string, quantity: number) => setCart((items) => items.map((item) => item.product._id === id ? { ...item, quantity: Math.max(1, Math.min(quantity, item.product.stock)) } : item));
  const removeFromCart = (id: string) => setCart((items) => items.filter((item) => item.product._id !== id));
  const clearCart = () => setCart([]);
  const value = useMemo(() => ({ user, cart, cartCount: cart.reduce((sum, item) => sum + item.quantity, 0), subtotal: cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0), login, register, logout, addToCart, updateQuantity, removeFromCart, clearCart }), [user, cart]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function useStore() { const value = useContext(StoreContext); if (!value) throw new Error('useStore must be used within StoreProvider'); return value; }
