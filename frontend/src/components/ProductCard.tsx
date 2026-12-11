import { ArrowUpRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useStore } from '../context/StoreContext';
export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addToCart } = useStore();
  return <article className="product-card" style={{ animationDelay: `${index * 70}ms` }}><Link to={`/product/${product.slug}`} className="product-image"><img src={product.image} alt={product.name} loading="lazy"/><span className="image-index">{String(index + 1).padStart(2, '0')}</span><span className="quick-view">VIEW PIECE <ArrowUpRight size={14}/></span></Link><div className="product-info"><div><span className="product-category">{product.category} · {product.artist || 'Forma Studio'}</span><Link to={`/product/${product.slug}`} className="product-name">{product.name}</Link><span className="product-edition">{product.edition || 'FORMA EDITION'}</span></div><div className="product-buy"><strong>৳{product.price.toLocaleString('en-BD')}</strong><button onClick={() => addToCart(product)} aria-label={`Add ${product.name} to bag`} disabled={product.stock < 1}><Plus size={17}/></button></div></div></article>;
}
export function ProductGrid({ products }: { products: Product[] }) { return <div className="product-grid">{products.map((product, index) => <ProductCard key={product._id} product={product} index={index}/>)}</div>; }
