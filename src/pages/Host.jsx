import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, DollarSign, Shield, Star, CheckCircle, ChevronRight, TrendingUp, Users, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Host.css';

const earningsData = {
  'Sahel': { villa: { min: 12000, max: 25000 }, chalet: { min: 5000, max: 12000 }, apartment: { min: 3000, max: 7000 } },
  'Cairo': { villa: { min: 8000, max: 18000 }, chalet: { min: 3000, max: 8000 }, apartment: { min: 2000, max: 5000 } },
  'Gouna': { villa: { min: 10000, max: 22000 }, chalet: { min: 6000, max: 14000 }, apartment: { min: 3500, max: 8000 } },
  'Sokhna': { villa: { min: 7000, max: 15000 }, chalet: { min: 4000, max: 10000 }, apartment: { min: 2500, max: 6000 } },
};

const Host = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [location, setLocation] = useState('Sahel');
  const [propertyType, setPropertyType] = useState('villa');

  const earnings = earningsData[location]?.[propertyType] || { min: 5000, max: 15000 };
  const avgEarnings = Math.round((earnings.min + earnings.max) / 2);

  return (
    <div className="host-page animate-slide-up">
      <section className="host-hero">
        <div className="host-hero-overlay"></div>
        <div className="container host-hero-content">
          <div className="host-hero-text">
            <h1>Turn your property into<br /><span className="accent-text">passive income</span></h1>
            <p>List on Livora and reach premium buyers and renters across Egypt.</p>
            <div className="host-hero-stats">
              <div className="hh-stat"><strong>500+</strong><span>Active Hosts</span></div>
              <div className="hh-stat"><strong>4.9★</strong><span>Host Rating</span></div>
              <div className="hh-stat"><strong>98%</strong><span>Occupancy</span></div>
            </div>
          </div>

          <div className="host-cta-box">
            <div className="verification-promo-banner">
              <CheckCircle size={18} color="#10b981" />
              <div className="promo-text">
                <strong>Verification required</strong>
                <p>Get verified to list properties and accept bookings.</p>
              </div>
              <Link to="/verify" className="promo-link">Verify Now <ChevronRight size={14} /></Link>
            </div>

            <h3>Estimate your earnings</h3>
            <div className="earnings-estimator">
              <div className="estimator-field">
                <label>Location</label>
                <select value={location} onChange={(e) => setLocation(e.target.value)}>
                  <option value="Sahel">North Coast (Sahel)</option>
                  <option value="Cairo">Cairo</option>
                  <option value="Gouna">El Gouna</option>
                  <option value="Sokhna">Ain Sokhna</option>
                </select>
              </div>
              <div className="estimator-field">
                <label>Property Type</label>
                <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
                  <option value="villa">Villa</option>
                  <option value="chalet">Chalet</option>
                  <option value="apartment">Apartment</option>
                </select>
              </div>
              <div className="estimated-amount">
                <div className="earnings-range">
                  <span className="amount">{earnings.min.toLocaleString()} – {earnings.max.toLocaleString()} EGP</span>
                  <span className="period">/ month estimated</span>
                </div>
                <p className="earnings-note">Based on avg. {location} {propertyType} rental data with ~70% occupancy</p>
              </div>
            </div>
            <button 
              className="btn btn-primary btn-block host-btn-large" 
              onClick={() => navigate(isAuthenticated ? '/dashboard' : '/login')}
            >
              Get Started
            </button>
          </div>
        </div>
      </section>

      <section className="host-benefits container">
        <div className="section-title">
          <h2>Why host with Livora?</h2>
          <p>We provide everything you need to succeed as a host.</p>
        </div>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="icon-wrapper"><DollarSign size={28} /></div>
            <h3>Maximum Earnings</h3>
            <p>Our competitive commission structure means you keep more of what you earn compared to traditional agencies.</p>
          </div>
          <div className="benefit-card">
            <div className="icon-wrapper"><Shield size={28} /></div>
            <h3>Secure Bookings</h3>
            <p>Every booking is verified and secure. We handle the payments so you don't have to worry.</p>
          </div>
          <div className="benefit-card">
            <div className="icon-wrapper"><Star size={28} /></div>
            <h3>Premium Audience</h3>
            <p>Get access to a curated audience looking for high-quality stays in Egypt's top destinations.</p>
          </div>
        </div>
      </section>

      <section className="host-steps">
        <div className="container">
          <div className="section-title"><h2>Hosting is easy</h2></div>
          <div className="steps-container">
            <div className="step"><div className="step-number">1</div><h3>Create a listing</h3><p>Fill out a description, take some photos, and set your price. It's completely free to list.</p></div>
            <div className="step"><div className="step-number">2</div><h3>Welcome guests</h3><p>Get to know your guests through our secure messaging system before they arrive.</p></div>
            <div className="step"><div className="step-number">3</div><h3>Get paid safely</h3><p>Our secure payment system means you always get paid on time directly to your bank.</p></div>
          </div>
        </div>
      </section>

      <section className="host-final-cta container">
        <div className="cta-content">
          <h2>Ready to start your hosting journey?</h2>
          <p>Create your listing in just a few minutes and join our community of successful hosts.</p>
          <button className="btn btn-primary btn-large" onClick={() => navigate(isAuthenticated ? '/dashboard' : '/login')}>Create Your Listing</button>
        </div>
      </section>
    </div>
  );
};

export default Host;
