export interface AdminUser { id: string; name: string; email: string; role: 'admin' | 'customer'; isActive?: boolean; createdAt?: string; }
export interface Product { _id: string; name: string; slug: string; description: string; category: string; price: number; compareAtPrice?: number; image: string; images?: string[]; tags?: string[]; stock: number; featured: boolean; artist?: string; edition?: string; }
export interface Order { _id: string; total: number; status: string; createdAt: string; items: {name:string;quantity:number;price:number}[]; shippingAddress?: {fullName?:string;phone?:string;city?:string}; user?: {name:string;email:string}; }
export interface PageData<T> { items: T[]; pagination: {page:number;limit:number;total:number;pages:number}; }
export interface Dashboard { stats: {products:number;orders:number;customers:number;revenue:number;pendingReviews?:number;subscribers?:number}; recentOrders:Order[]; lowStock:Product[]; }

export interface Review { _id: string; rating: number; title: string; comment: string; status: string; createdAt: string; user?: { name: string; email: string }; product?: { name: string; image: string; slug: string }; }
export interface NewsletterSubscriber { _id: string; email: string; source: string; status: string; createdAt: string; }
