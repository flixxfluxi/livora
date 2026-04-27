import React from 'react';
import { Link } from 'react-router-dom';
import { Home, DollarSign, Shield, Star, CheckCircle, ChevronRight } from 'lucide-react';
import AutoText from '../components/AutoText';
import './Host.css';

const Host = () => {
  return (
    <div className="host-page animate-slide-up">
      {/* Hero Section */}
      <section className="host-hero">
        <div className="host-hero-overlay"></div>
        <div className="container host-hero-content">
          <div className="host-cta-box">
            {/* Trust Banner */}
            <div className="verification-promo-banner">
              <CheckCircle size={18} color="#10b981" />
              <div className="promo-text">
                <strong><AutoText>Verification required</AutoText></strong>
                <p><AutoText>Get verified to list properties and accept bookings.</AutoText></p>
              </div>
              <Link to="/verify" className="promo-link"><AutoText>Verify Now</AutoText> <ChevronRight size={14} /></Link>
            </div>

            <h3><AutoText>Find out what you could earn</AutoText></h3>
            <div className="earnings-estimator">
              <div className="estimator-field">
                <label><AutoText>Location</AutoText></label>
                <select>
                  <option><AutoText>North Coast (Sahel)</AutoText></option>
                  <option><AutoText>Cairo</AutoText></option>
                  <option><AutoText>El Gouna</AutoText></option>
                  <option><AutoText>Ain Sokhna</AutoText></option>
                </select>
              </div>
              <div className="estimator-field">
                <label><AutoText>Property Type</AutoText></label>
                <select>
                  <option><AutoText>Entire place</AutoText></option>
                  <option><AutoText>Private room</AutoText></option>
                </select>
              </div>
              <div className="estimated-amount">
                <span className="amount">35,000 EGP</span>
                <span className="period"><AutoText>/ month estimated</AutoText></span>
              </div>
            </div>
            <Link to="/dashboard" className="btn btn-primary btn-block host-btn-large"><AutoText>Get Started</AutoText></Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="host-benefits container">
        <div className="section-title">
          <h2><AutoText>Why host with Hawlen Masr?</AutoText></h2>
          <p><AutoText>We provide everything you need to succeed as a host.</AutoText></p>
        </div>
        
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="icon-wrapper">
              <DollarSign size={28} />
            </div>
            <h3><AutoText>Maximum Earnings</AutoText></h3>
            <p><AutoText>Our competitive commission structure means you keep more of what you earn compared to traditional agencies.</AutoText></p>
          </div>
          <div className="benefit-card">
            <div className="icon-wrapper">
              <Shield size={28} />
            </div>
            <h3><AutoText>Secure Bookings</AutoText></h3>
            <p><AutoText>Every booking is verified and secure. We handle the payments so you don't have to worry.</AutoText></p>
          </div>
          <div className="benefit-card">
            <div className="icon-wrapper">
              <Star size={28} />
            </div>
            <h3><AutoText>Premium Audience</AutoText></h3>
            <p><AutoText>Get access to a curated audience looking for high-quality stays in Egypt's top destinations.</AutoText></p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="host-steps bg-light">
        <div className="container">
          <div className="section-title">
            <h2><AutoText>Hosting is easy</AutoText></h2>
          </div>
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <h3><AutoText>Create a listing</AutoText></h3>
              <p><AutoText>Fill out a description, take some photos, and set your price. It’s completely free to list your space.</AutoText></p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3><AutoText>Welcome guests</AutoText></h3>
              <p><AutoText>Get to know your guests through our secure messaging system before they arrive.</AutoText></p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3><AutoText>Get paid safely</AutoText></h3>
              <p><AutoText>Our secure payment system means you always get paid on time directly to your bank account.</AutoText></p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="host-final-cta container">
        <div className="cta-content">
          <h2><AutoText>Ready to start your hosting journey?</AutoText></h2>
          <p><AutoText>Create your listing in just a few minutes and join our community of successful hosts.</AutoText></p>
          <Link to="/dashboard" className="btn btn-primary btn-large"><AutoText>Create Your Listing</AutoText></Link>
        </div>
      </section>
    </div>
  );
};

export default Host;
