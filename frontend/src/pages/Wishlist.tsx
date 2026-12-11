import { ArrowUpRight, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useStore();
  return <section className="wishlist-page section-pad"><div className="wishlist-heading"><span className="eyebrow">YOUR PERSONAL EDIT · SAVED PIECES</span><h1>A collection<br/>of <em>possibilities.</em></h1><p>Keep the pieces that speak to you. Your wishlist stays saved on this device.</p><span className="wishlist-count">{String(wishlist.length).padStart(2, '0')} SAVED PIECES</span></div>{wishlist.length ? <><div className="wishlist-toolbar"><span>YOUR CONSIDERED SELECTION</span><button onClick={() => wishlist.forEach((product) => toggleWishlist(product))}><Trash2 size={14}/> CLEAR WISHLIST</button></div><div className="product-grid">{wishlist.map((product, index) => <ProductCard key={product._id} product={product} index={index}/>)}</div></> : <div className="wishlist-empty"><div className="wishlist-empty-icon"><Heart size={27}/></div><h2>Nothing saved. <em>Yet.</em></h2><p>When a piece catches your eye, save it here and come back whenever you like.</p><Link className="button-dark" to="/shop">EXPLORE THE COLLECTION <ArrowUpRight size={15}/></Link></div>}</section>;
}
