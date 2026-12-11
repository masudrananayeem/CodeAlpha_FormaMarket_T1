export interface Product { _id: string; name: string; slug: string; description: string; category: string; price: number; image: string; stock: number; featured: boolean; artist?: string; edition?: string; }
export interface User { id: string; name: string; email: string; role: string; }
export interface CartItem { product: Product; quantity: number; }
export interface Order { _id: string; items: { name: string; image: string; price: number; quantity: number }[]; total: number; status: string; createdAt: string; }
export interface AdminStats { products: number; orders: number; customers: number; revenue: number; }
export interface AdminOrder extends Order { shippingAddress?: { fullName?: string }; user?: { name: string; email: string }; }
