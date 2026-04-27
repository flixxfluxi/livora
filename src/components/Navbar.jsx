import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Menu, User, Globe, MessageSquare, ShieldCheck, Heart } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import AutoText from './AutoText';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();
  const { t, language, setLanguage, currency, setCurrency, currencies } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isTransparent = location.pathname === '/' && !isScrolled;

  return (
    <nav className={`navbar ${isTransparent ? 'transparent' : 'scrolled'}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-text">LIVORA</span>
        </Link>

        <div className="navbar-links">
          <Link to="/search?type=villa" className="nav-link">Villas</Link>
          <Link to="/search?type=chalet" className="nav-link">Chalets</Link>
          <Link to="/search?location=Sahel" className="nav-link">Sahel</Link>
          <Link to="/search?location=Gouna" className="nav-link">Gouna</Link>
        </div>

        <div className="navbar-actions">
          <div className="language-selector">
            <button className="icon-btn" onClick={() => setShowSettings(!showSettings)}>
              <div className="current-selection-badge">
                <Globe size={18} />
                <span>{language.toUpperCase()} · {currency}</span>
              </div>
            </button>
            {showSettings && (
              <div className="dropdown-menu-premium glass animate-slide-up">
                <div className="dropdown-section">
                  <h4><AutoText>Language</AutoText></h4>
                  <div className="options-grid">
                    <button onClick={() => {setLanguage('en'); setShowSettings(false)}}>English</button>
                    <button onClick={() => {setLanguage('ar'); setShowSettings(false)}}>العربية</button>
                    <button onClick={() => {setLanguage('ru'); setShowSettings(false)}}>Русский</button>
                  </div>
                </div>
                <div className="divider-sm"></div>
                <div className="dropdown-section">
                  <h4><AutoText>Currency</AutoText></h4>
                  <div className="options-grid">
                    {currencies.map(curr => (
                      <button key={curr} onClick={() => {setCurrency(curr); setShowSettings(false)}}>{curr}</button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link to="/messages" className="icon-btn" title="Messages">
            <MessageSquare size={20} />
          </Link>
          
          <Link to="/host" className="host-link"><AutoText>List Property</AutoText></Link>

          <div className="user-menu-wrapper" onClick={() => navigate(isAuthenticated ? '/dashboard' : '/login')}>
            <div className={`user-menu ${isTransparent ? 'glass' : ''}`}>
              <Menu size={18} />
              <div className="user-avatar">
                {isAuthenticated ? user.name.charAt(0).toUpperCase() : <User size={18} />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
