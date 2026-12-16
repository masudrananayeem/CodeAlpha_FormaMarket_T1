import { MoveUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../services/api';
import type { Product } from '../types';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';

type ArtistSummary = { name: string; pieces: number; cover: string };
export default function Artists() {
  const { artistName } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [artistDirectory, setArtistDirectory] = useState<ArtistSummary[]>([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0, pages: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const artist = artistName || '';

  useEffect(() => {
    let active = true;
    setLoading(true); setError('');
    if (artist) {
      const query = new URLSearchParams({ page: String(page), limit: '12', artist });
      api.products(`?${query.toString()}`).then((result) => {
        if (!active) return;
        setProducts(result.products); setPagination(result.pagination);
      }).catch((e: Error) => { if (active) setError(e.message); }).finally(() => { if (active) setLoading(false); });
    } else {
      api.artists().then((directory) => {
        if (active) setArtistDirectory(directory.artists);
      }).catch((e: Error) => { if (active) setError(e.message); }).finally(() => { if (active) setLoading(false); });
    }
    return () => { active = false; };
  }, [artist, page]);

  if (artist) return <section className="editorial-page section-pad"><Link className="back-link" to="/artists">← ALL ARTISTS</Link><span className="eyebrow">THE PEOPLE BEHIND THE PIECES</span><h1>{artist.split(' ')[0]}<br/><em>{artist.split(' ').slice(1).join(' ') || 'Studio'}</em></h1><p className="editorial-lead">A selection of work by {artist}.</p>{loading ? <div className="loading">Gathering the work...</div> : error ? <div className="empty-state">{error}</div> : products.length ? <><div className="product-grid">{products.map((p, i) => <ProductCard key={p._id} product={p} index={i}/>)}</div><Pagination page={pagination.page} pages={pagination.pages} total={pagination.total} limit={pagination.limit} onChange={setPage}/></> : <div className="empty-state">No pieces are currently listed for this artist.</div>}</section>;
  return <section className="editorial-page section-pad"><span className="eyebrow">CREATIVE VOICES · 002</span><h1>Meet the<br/><em>makers.</em></h1><p className="editorial-lead">The independent artists, studios and makers shaping the FORMA collection.</p>{loading ? <div className="loading">Finding creative voices...</div> : error ? <div className="empty-state">{error}</div> : artistDirectory.length ? <div className="artist-grid">{artistDirectory.map((item, index) => <Link className="artist-card" key={item.name} to={`/artists/${encodeURIComponent(item.name)}`}><img src={item.cover} alt={item.name}/><div><span>ARTIST / STUDIO {String(index + 1).padStart(2, '0')}</span><h2>{item.name}</h2><p>{item.pieces} pieces in the current collection</p><MoveUpRight size={18}/></div></Link>)}</div> : <div className="empty-state">Artists will appear here as the catalogue grows.</div>}</section>;
}
