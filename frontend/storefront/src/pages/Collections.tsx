import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const collections = [
  { name: 'Art & Prints', note: 'Images, editions and original perspectives.', number: '01', image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=1000&q=85' },
  { name: 'Objects', note: 'Sculptural forms for considered spaces.', number: '02', image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=1000&q=85' },
  { name: 'Apparel', note: 'Wearable ideas for everyday expression.', number: '03', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1000&q=85' },
  { name: 'Accessories', note: 'Small details with a point of view.', number: '04', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=1000&q=85' }
];
export default function Collections() {
  return <section className="editorial-page section-pad"><span className="eyebrow">THE FORMA INDEX · 2026</span><h1>Explore by<br/><em>perspective.</em></h1><p className="editorial-lead">A collection of creative worlds, each with its own material, mood and point of view.</p><div className="collection-grid">{collections.map((item) => <Link className="collection-card" key={item.name} to={`/shop?category=${encodeURIComponent(item.name)}`}><div className="collection-image"><img src={item.image} alt={item.name}/><span>{item.number} / 04</span></div><div className="collection-card-copy"><div><h2>{item.name}</h2><p>{item.note}</p></div><ArrowUpRight size={20}/></div></Link>)}</div></section>;
}
