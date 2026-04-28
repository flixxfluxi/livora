import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, User, Globe, MessageSquare } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const { language, setLanguage, currency, setCurrency, currencies } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setShowSettings(false);
    setShowUserMenu(false);
  }, [location.pathname]);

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
            <button className="icon-btn" onClick={() => { setShowSettings(!showSettings); setShowUserMenu(false); }}>
              <div className="current-selection-badge">
                <Globe size={16} />
                <span>{language.toUpperCase()} · {currency}</span>
              </div>
            </button>
            {showSettings && (
              <div className="dropdown-menu-premium glass animate-slide-up" onClick={e => e.stopPropagation()}>
                <div className="dropdown-section">
                  <h4>Language</h4>
                  <div className="options-grid">
                    <button className={language === 'en' ? 'active' : ''} onClick={() => {setLanguage('en'); setShowSettings(false)}}>English</button>
                    <button className={language === 'ar' ? 'active' : ''} onClick={() => {setLanguage('ar'); setShowSettings(false)}}>العربية</button>
                    <button className={language === 'ru' ? 'active' : ''} onClick={() => {setLanguage('ru'); setShowSettings(false)}}>Русский</button>
                  </div>
                </div>
                <div className="divider-sm"></div>
                <div className="dropdown-section">
                  <h4>Currency</h4>
                  <div className="options-grid">
                    {currencies.map(curr => (
                      <button key={curr} className={currency === curr ? 'active' : ''} onClick={() => {setCurrency(curr); setShowSettings(false)}}>{curr}</button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link to="/messages" className="icon-btn nav-msg-btn" title="Messages">
            <MessageSquare size={20} />
          </Link>
          
          <Link to="/host" className="host-link desktop-only">List Property</Link>

          <div className="user-menu-wrapper">
            <div 
              className={`user-menu ${isTransparent ? 'glass' : ''}`} 
              onClick={() => { setShowUserMenu(!showUserMenu); setShowSettings(false); }}
            >
              <Menu size={16} />
              <div className="user-avatar">
                {isAuthenticated ? user.name?.charAt(0).toUpperCase() : <User size={16} />}
              </div>
            </div>
            {showUserMenu && (
              <div className="user-dropdown animate-slide-up" onClick={e => e.stopPropagation()}>
                {isAuthenticated ? (
                  <>
                    <div className="user-dropdown-header">
                      <div className="ud-avatar">{user.name?.charAt(0).toUpperCase()}</div>
                      <div>
                        <strong>{user.name}</strong>
                        <span className="ud-role">{user.role?.toUpperCase()}</span>
                      </div>
                    </div>
                    <div className="divider-sm"></div>
                    <button onClick={() => { navigate('/dashboard'); setShowUserMenu(false); }}>Dashboard</button>
                    <button onClick={() => { navigate('/messages'); setShowUserMenu(false); }}>Messages</button>
                    <button onClick={() => { navigate('/verify'); setShowUserMenu(false); }}>Verification</button>
                    <div className="divider-sm"></div>
                    <button className="logout-option" onClick={() => { logout(); navigate('/'); setShowUserMenu(false); }}>Log Out</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => { navigate('/login'); setShowUserMenu(false); }}>Sign In</button>
                    <button onClick={() => { navigate('/login'); setShowUserMenu(false); }}>Create Account</button>
                    <div className="divider-sm"></div>
                    <button onClick={() => { navigate('/host'); setShowUserMenu(false); }}>List Property</button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
