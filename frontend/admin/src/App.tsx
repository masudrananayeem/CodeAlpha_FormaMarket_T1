import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Customers from './pages/Customers';
import Reviews from './pages/Reviews';
import Subscribers from './pages/Subscribers';
import { adminApi, TOKEN_KEY } from './services/api';
import type { AdminUser } from './types';
import './styles.css';
function AdminApp(){const [user,setUser]=useState<AdminUser|null>(null);const [checking,setChecking]=useState(true);useEffect(()=>{if(!localStorage.getItem(TOKEN_KEY)){setChecking(false);return;}adminApi.me().then(({user:u})=>{if(u.role==='admin')setUser(u);else localStorage.removeItem(TOKEN_KEY);}).catch(()=>localStorage.removeItem(TOKEN_KEY)).finally(()=>setChecking(false));},[]);if(checking)return <div className="app-loading">FORMA <span>MARKET</span><small>Checking secure session…</small></div>;return <BrowserRouter><Routes><Route path="/login" element={user?<Navigate to="/" replace/>:<Login onLogin={setUser}/>}/><Route path="/" element={user?<AdminLayout user={user} onLogout={()=>setUser(null)}/>:<Navigate to="/login" replace/>}><Route index element={<Dashboard/>}/><Route path="products" element={<Products/>}/><Route path="orders" element={<Orders/>}/><Route path="customers" element={<Customers/>}/><Route path="reviews" element={<Reviews/>}/><Route path="subscribers" element={<Subscribers/>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes></BrowserRouter>}
export default AdminApp;
