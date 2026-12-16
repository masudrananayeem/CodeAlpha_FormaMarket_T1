import { ArrowUpRight, PackageCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { api } from '../services/api';
import { useStore } from '../context/StoreContext';
import type { Order } from '../types';
import Pagination from '../components/Pagination';
export function OrderSuccess() {
  const location = useLocation(); const order = location.state?.order as Order | undefined;
  return <section className="success-page"><div className="success-icon"><PackageCheck size={28}/></div><span className="eyebrow">A NEW STORY BEGINS</span><h1>Order <em>placed.</em></h1><p>Thank you for choosing FORMA Market. Your order has been received and our studio will take it from here.</p>{order && <div className="success-reference"><span>ORDER REFERENCE</span><strong>#{order._id.slice(-8).toUpperCase()}</strong><span>ORDER TOTAL</span><strong>৳{order.total.toLocaleString('en-BD')}</strong></div>}<Link to="/orders" className="button-dark">VIEW YOUR ORDERS <ArrowUpRight size={16}/></Link><Link to="/shop" className="continue-shopping">BACK TO THE COLLECTION</Link></section>;
}
export default function Orders() {
  const { user } = useStore(); const [orders, setOrders] = useState<Order[]>([]); const [page,setPage] = useState(1); const [pagination,setPagination] = useState({page:1,limit:10,total:0,pages:0}); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  useEffect(() => { if (user) { setLoading(true); api.orders(page,10).then((data) => { setOrders(data.orders); setPagination(data.pagination); }).catch((e: Error) => setError(e.message)).finally(() => setLoading(false)); } else setLoading(false); }, [user,page]);
  if (!user) return <div className="page-message"><h2>Your orders live here.</h2><Link to="/login" className="button-dark">SIGN IN <ArrowUpRight size={15}/></Link></div>;
  return <section className="orders-page section-pad"><span className="eyebrow">YOUR FORMA ACCOUNT</span><h1>Order <em>history.</em></h1>{loading ? <div className="loading">Retrieving your orders...</div> : error ? <div className="empty-state">{error}</div> : orders.length ? <><div className="orders-list">{orders.map((order) => <article className="order-card" key={order._id}><div className="order-card-head"><div><span className="eyebrow">ORDER #{order._id.slice(-8).toUpperCase()}</span><small>{new Date(order.createdAt).toLocaleDateString('en-BD', { day: '2-digit', month: 'long', year: 'numeric' })}</small></div><span className={`status status-${order.status}`}>{order.status}</span></div><div className="order-card-products">{order.items.map((item, index) => <div key={`${order._id}-${index}`}><img src={item.image} alt=""/><span>{item.name} <small>× {item.quantity}</small></span></div>)}</div><div className="order-card-total"><span>{order.items.reduce((n, item) => n + item.quantity, 0)} ITEM(S) · CASH ON DELIVERY</span><strong>৳{order.total.toLocaleString('en-BD')}</strong></div></article>)}</div><Pagination page={pagination.page} pages={pagination.pages} total={pagination.total} limit={pagination.limit} onChange={setPage}/></> : <div className="empty-state">No orders yet. Your next favourite piece is waiting.<Link to="/shop" className="text-link">EXPLORE THE COLLECTION <ArrowUpRight size={15}/></Link></div>}</section>;
}
