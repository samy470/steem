import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { store } from './redux/store';
import type { RootState } from './redux/store';
import { t } from './components/i18n';

import NavBar from './components/NavBar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Contact from './pages/Contact';
import Role from './pages/Role';
import Shop from './pages/shop/Shop';

import Layout from './pages/admin/AdminLayout';
import Overview from './pages/admin/Overview';
import AdminProfile from './pages/admin/AdminProfile';
import UserManagement from './pages/admin/Management';
import GameManagement from './pages/admin/GameManagement';
import PricingEngine from './pages/admin/Pricing';
import AuditLogs from './pages/admin/Logs';

import CustomerProfile from './pages/customer/CustomerProfile';
import History from './pages/customer/History';
import Wishlist from './pages/customer/Wishlist';

import PublisherProfile from './pages/publisher/PublisherProfile';
import PublisherSettings from './pages/publisher/PublisherSettings';
import MyGames from './pages/publisher/myGames';
import Analytics from './pages/publisher/Analytics';
import Upload from './pages/publisher/Upload';

import ProtectedRoute from './components/ProtectedRoute';

export type UserRole = 'admin' | 'publisher' | 'customer' | null;

export default function App() {
  const lang = useSelector((s: RootState) => s.language.lang);
  const [username, setUsername] = useState(localStorage.getItem('username') ?? '');
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [role, setRole] = useState<UserRole>(localStorage.getItem('role') as UserRole);

  return (
    <Provider store={store}>
      <Router>
        <NavBar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} username={username} setUsername={setUsername} role={role} setRole={setRole} />
        <div className="fixed inset-x-0 bottom-0 z-[900] flex items-center justify-center gap-4 border-t border-yellow-500/30 bg-[#171a21] px-4 py-2 text-center text-xs text-yellow-400">
          <span>{t(lang, 'demoBanner')}</span>
        </div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Login" element={<Login setIsLoggedIn={setIsLoggedIn} setUsername={setUsername} setRole={setRole} />} />
          <Route path="/Registration" element={<Register />} />
          <Route path="/Shop" element={<Shop isLoggedIn={isLoggedIn} />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Settings" element={<Role role={role} username={username} />} />

          <Route element={<ProtectedRoute isLoggedIn={isLoggedIn} role={role} allow={['admin']} />}>
            <Route path="/admin" element={<Layout username={username} />}>
              <Route index element={<Overview />} />
              <Route path="profile" element={<AdminProfile username={username} />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="games" element={<GameManagement />} />
              <Route path="pricing" element={<PricingEngine />} />
              <Route path="audit" element={<AuditLogs />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute isLoggedIn={isLoggedIn} role={role} allow={['customer']} />}>
            <Route path="/customer" element={<CustomerProfile username={username} />} />
            <Route path="/customer/purchases" element={<History />} />
            <Route path="/customer/wishlist" element={<Wishlist />} />
          </Route>

          <Route element={<ProtectedRoute isLoggedIn={isLoggedIn} role={role} allow={['publisher']} />}>
            <Route path="/publisher" element={<PublisherProfile username={username} />} />
            <Route path="/publisher/settings" element={<PublisherSettings />} />
            <Route path="/publisher/my-games" element={<MyGames />} />
            <Route path="/publisher/analytics" element={<Analytics />} />
            <Route path="/publisher/upload" element={<Upload />} />
          </Route>
        </Routes>
        <ToastContainer theme="dark" />
      </Router>
    </Provider>
  );
}