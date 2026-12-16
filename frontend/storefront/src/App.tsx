import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { StoreProvider } from './context/StoreContext';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Auth from './pages/Auth';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders, { OrderSuccess } from './pages/Orders';
import Wishlist from './pages/Wishlist';
import Collections from './pages/Collections';
import Artists from './pages/Artists';
import './styles.css';
function App() {
  return <StoreProvider><BrowserRouter><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="shop" element={<Shop/>}/><Route path="collections" element={<Collections/>}/><Route path="artists" element={<Artists/>}/><Route path="artists/:artistName" element={<Artists/>}/><Route path="product/:slug" element={<ProductDetail/>}/><Route path="login" element={<Auth mode="login"/>}/><Route path="register" element={<Auth mode="register"/>}/><Route path="cart" element={<Cart/>}/><Route path="wishlist" element={<Wishlist/>}/><Route path="checkout" element={<Checkout/>}/><Route path="orders" element={<Orders/>}/><Route path="order-success" element={<OrderSuccess/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Route></Routes></BrowserRouter></StoreProvider>;
}
export default App;
