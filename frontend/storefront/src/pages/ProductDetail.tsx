import { ArrowLeft, ArrowUpRight, Heart, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../services/api';
import { useStore } from '../context/StoreContext';
import type { Product, ProductReview } from '../types';

export default function ProductDetail() {
  const { slug = '' } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [ratingSummary, setRatingSummary] = useState({ average: 0, count: 0 });
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewMessage, setReviewMessage] = useState('');
  const [reviewBusy, setReviewBusy] = useState(false);
  const { addToCart, toggleWishlist, isWishlisted, user } = useStore();

  useEffect(() => {
    setError('');
    api.product(slug).then(({ product: item }) => { setProduct(item); setSelectedImage(item.image); }).catch((e: Error) => setError(e.message));
  }, [slug]);
  useEffect(() => {
    if (!product?._id) return;
    api.reviews(product._id).then((data) => { setReviews(data.reviews); setRatingSummary(data.summary); }).catch(() => { setReviews([]); setRatingSummary({ average: 0, count: 0 }); });
  }, [product?._id]);
  const submitReview = async (event: FormEvent) => {
    event.preventDefault();
    if (!product) return;
    setReviewBusy(true); setReviewMessage('');
    try {
      const result = await api.submitReview({ productId: product._id, rating: reviewRating, title: reviewTitle, comment: reviewComment });
      setReviewMessage(result.message); setReviewTitle(''); setReviewComment('');
    } catch (e) { setReviewMessage((e as Error).message); }
    finally { setReviewBusy(false); }
  };
  if (error) return <div className="page-message"><h2>Piece not found.</h2><Link to="/shop" className="text-link">BACK TO COLLECTION <ArrowUpRight size={15}/></Link></div>;
  if (!product) return <div className="loading detail-loading">Loading the piece...</div>;
  return <>
    <section className="detail-page section-pad"><Link to="/shop" className="back-link"><ArrowLeft size={15}/> BACK TO COLLECTION</Link><div className="detail-layout"><div className="detail-gallery"><div className="detail-image"><img src={selectedImage || product.image} alt={product.name}/><span>FORMA / OBJECT NO. {product._id.slice(-4).toUpperCase()}</span></div>{(product.images?.length ? [product.image, ...product.images] : []).length > 1 && <div className="detail-thumbnails">{[product.image, ...(product.images || [])].map((image, index) => <button className={selectedImage === image ? 'active' : ''} key={`${image}-${index}`} onClick={() => setSelectedImage(image)} aria-label={`View product image ${index + 1}`}><img src={image} alt={`${product.name} view ${index + 1}`}/></button>)}</div>}</div><div className="detail-copy"><span className="eyebrow">{product.category.toUpperCase()} · {product.artist || 'FORMA STUDIO'}</span><h1>{product.name.split(' ').slice(0, -1).join(' ')} <em>{product.name.split(' ').slice(-1)}</em></h1><div className="detail-price-row"><div className="detail-price">৳{product.price.toLocaleString('en-BD')}</div><button className={`detail-save ${isWishlisted(product._id) ? 'is-saved' : ''}`} onClick={() => toggleWishlist(product)}><Heart size={16} fill={isWishlisted(product._id) ? 'currentColor' : 'none'}/>{isWishlisted(product._id) ? 'SAVED TO WISHLIST' : 'SAVE FOR LATER'}</button></div><div className="detail-rating"><span>{Array.from({ length: 5 }, (_, i) => <Star key={i} size={13} fill={i < Math.round(ratingSummary.average) ? 'currentColor' : 'none'}/>)}</span><small>{ratingSummary.count ? `${ratingSummary.average} / 5 · ${ratingSummary.count} reviews` : 'No reviews yet'}</small></div><p className="detail-description">{product.description}</p><div className="detail-rule"/><div className="detail-meta"><span>EDITION</span><strong>{product.edition || 'Studio edition'}</strong></div><div className="detail-meta"><span>ARTIST / MAKER</span><strong><Link to={`/artists/${encodeURIComponent(product.artist || 'FORMA Studio')}`}>{product.artist || 'FORMA Studio'} ↗</Link></strong></div><div className="detail-meta"><span>AVAILABILITY</span><strong>{product.stock > 0 ? `${product.stock} IN STOCK` : 'SOLD OUT'}</strong></div><div className="detail-buy"><div className="quantity-control"><button disabled={quantity <= 1} onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={14}/></button><span>{quantity}</span><button disabled={quantity >= product.stock} onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}><Plus size={14}/></button></div><button className="button-dark add-cart" disabled={product.stock < 1} onClick={() => { addToCart(product, quantity); setAdded(true); window.setTimeout(() => setAdded(false), 2200); }}><ShoppingBag size={16}/>{added ? 'ADDED TO YOUR BAG' : 'ADD TO BAG'} <ArrowUpRight size={15}/></button></div><p className="detail-note">A piece made to live with. Carefully packed and delivered with care.</p></div></div>
      <section className="reviews-section"><div className="reviews-heading"><div><span className="eyebrow">COLLECTOR NOTES</span><h2>Words from the <em>community.</em></h2></div><span className="review-average">{ratingSummary.average ? ratingSummary.average.toFixed(1) : '—'} <small>/ 5</small></span></div><div className="reviews-layout"><div className="review-list">{reviews.length ? reviews.map((review) => <article className="review-card" key={review._id}><div className="review-stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={13} fill={i < review.rating ? 'currentColor' : 'none'}/>)}</div><h3>{review.title}</h3><p>{review.comment}</p><small>{review.user?.name || 'FORMA collector'} · {new Date(review.createdAt).toLocaleDateString()}</small></article>) : <p className="review-empty">No published reviews yet. Be the first to share your experience.</p>}</div><div className="review-form-card"><span className="eyebrow">SHARE YOUR EXPERIENCE</span><h3>Leave a review.</h3>{user ? <form onSubmit={submitReview}><label>Your rating<select value={reviewRating} onChange={(e) => setReviewRating(Number(e.target.value))}><option value={5}>5 — Excellent</option><option value={4}>4 — Very good</option><option value={3}>3 — Good</option><option value={2}>2 — Fair</option><option value={1}>1 — Not for me</option></select></label><label>Review title<input required maxLength={100} value={reviewTitle} onChange={(e) => setReviewTitle(e.target.value)} placeholder="A thoughtful addition"/></label><label>Your note<textarea required maxLength={1200} rows={4} value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} placeholder="Tell other collectors what you think..."/></label><button className="button-dark" disabled={reviewBusy}>{reviewBusy ? 'SUBMITTING…' : 'SUBMIT FOR REVIEW'} <ArrowUpRight size={15}/></button>{reviewMessage && <p className="review-feedback">{reviewMessage}</p>}</form> : <p className="review-signin">Please <Link to="/login">sign in</Link> to share a review. Reviews are checked by our studio team before publishing.</p>}</div></div></section>
    </section>
  </>;
}
