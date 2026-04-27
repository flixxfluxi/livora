import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, Heart, User, MessageSquare } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import AutoText from './AutoText';
import './BottomNav.css';

const BottomNav = () => {
  const { t } = useTranslation();

  return (
    <nav className="bottom-nav">
      <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <Home size={24} />
        <span><AutoText>Home</AutoText></span>
      </NavLink>
      <NavLink to="/search" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <Search size={24} />
        <span><AutoText>Search</AutoText></span>
      </NavLink>
      <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <Heart size={24} />
        <span><AutoText>Saved</AutoText></span>
      </NavLink>
      <NavLink to="/messages" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <MessageSquare size={24} />
        <span><AutoText>Inbox</AutoText></span>
      </NavLink>
      <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <User size={24} />
        <span><AutoText>Profile</AutoText></span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;
