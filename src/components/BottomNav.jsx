import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Search, Heart, User, MessageSquare } from 'lucide-react';
import './BottomNav.css';

const BottomNav = () => {
  const location = useLocation();
  // Hide on login and dashboard
  const hide = ['/login', '/register'].includes(location.pathname) || location.pathname.startsWith('/dashboard');
  if (hide) return null;

  return (
    <nav className="bottom-nav">
      <NavLink to="/" end className={({ isActive }) => isActive ? 'bnav-item active' : 'bnav-item'}>
        <Home size={22} />
        <span>Home</span>
      </NavLink>
      <NavLink to="/search" className={({ isActive }) => isActive ? 'bnav-item active' : 'bnav-item'}>
        <Search size={22} />
        <span>Explore</span>
      </NavLink>
      <NavLink to="/messages" className={({ isActive }) => isActive ? 'bnav-item active' : 'bnav-item'}>
        <MessageSquare size={22} />
        <span>Inbox</span>
      </NavLink>
      <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'bnav-item active' : 'bnav-item'}>
        <User size={22} />
        <span>Profile</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;
