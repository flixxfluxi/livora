import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../context/LanguageContext';
import AutoText from './AutoText';
import './Footer.css';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section brand-section">
          <h3>LIVORA</h3>
          <p><AutoText>Find Egypt’s Most Exclusive Homes. Curated luxury real estate for the discerning buyer.</AutoText></p>
        </div>
        <div className="footer-section">
          <h4><AutoText>Explore</AutoText></h4>
          <ul>
            <li><Link to="/search?location=Sahel"><AutoText>North Coast (Sahel)</AutoText></Link></li>
            <li><Link to="/search?location=Cairo"><AutoText>Cairo</AutoText></Link></li>
            <li><Link to="/search?location=Gouna"><AutoText>El Gouna</AutoText></Link></li>
            <li><Link to="/search?location=Sokhna"><AutoText>Ain Sokhna</AutoText></Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4><AutoText>Platform</AutoText></h4>
          <ul>
            <li><Link to="/host"><AutoText>List Your Property</AutoText></Link></li>
            <li><Link to="/messages"><AutoText>Messaging Service</AutoText></Link></li>
            <li><Link to="/verify"><AutoText>Verification Program</AutoText></Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4><AutoText>Legal</AutoText></h4>
          <ul>
            <li><Link to="/privacy"><AutoText>Privacy Policy</AutoText></Link></li>
            <li><Link to="/terms"><AutoText>Terms of Service</AutoText></Link></li>
            <li><Link to="/cookies"><AutoText>Cookie Policy</AutoText></Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} <AutoText>LIVORA Luxury Real Estate. All rights reserved.</AutoText></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
