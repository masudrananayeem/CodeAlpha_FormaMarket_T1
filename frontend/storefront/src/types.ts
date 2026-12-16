export interface Product { _id: string; name: string; slug: string; description: string; category: string; price: number; image: string; images?: string[]; stock: number; featured: boolean; artist?: string; edition?: string; }
export interface User { id: string; name: string; email: string; role: string; }
export interface CartItem { product: Product; quantity: number; }
export interface Order { _id: string; items: { name: string; image: string; price: number; quantity: number }[]; total: number; status: string; createdAt: string; }
