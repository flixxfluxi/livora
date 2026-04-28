import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section brand-section">
          <h3>LIVORA</h3>
          <p>Discover Egypt's most exclusive homes. Curated luxury real estate for the discerning buyer.</p>
          <div className="footer-social">
            <span className="social-dot"></span>
            <span className="social-text">Live on the market</span>
          </div>
        </div>
        <div className="footer-section">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/search?location=Sahel">North Coast (Sahel)</Link></li>
            <li><Link to="/search?location=Cairo">Cairo</Link></li>
            <li><Link to="/search?location=Gouna">El Gouna</Link></li>
            <li><Link to="/search?location=Sokhna">Ain Sokhna</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Platform</h4>
          <ul>
            <li><Link to="/host">List Your Property</Link></li>
            <li><Link to="/messages">Messaging</Link></li>
            <li><Link to="/verify">Verification</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Legal</h4>
          <ul>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms of Service</Link></li>
            <li><Link to="/cookies">Cookie Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} LIVORA Luxury Real Estate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
