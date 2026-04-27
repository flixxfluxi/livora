import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, MapPin, Star, ShieldCheck, Award, 
  ArrowRight, Compass, Home as HomeIcon, Map
} from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import AutoText from '../components/AutoText';
import { mockProperties, featuredLocations } from '../data/mockData';
import { useTranslation } from '../context/LanguageContext';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchParams, setSearchParams] = useState({
    location: '',
    type: '',
    price: ''
  });

  const filteredProperties = activeCategory === 'all' 
    ? mockProperties.slice(0, 8) 
    : mockProperties.filter(p => p.category.includes(activeCategory)).slice(0, 8);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = new URLSearchParams(searchParams).toString();
    navigate(`/search?${query}`);
  };

  return (
    <div className="home-page">
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="hero-bg">
          <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Luxury Villa" />
          <div className="hero-overlay"></div>
        </div>
        
        <div className="container hero-container animate-slide-up">
          <div className="hero-content">
            <h1 className="hero-title">
              <AutoText>Find Egypt’s Most</AutoText> <br />
              <span className="accent-text"><AutoText>Exclusive</AutoText></span> <AutoText>Homes</AutoText>
            </h1>
            <p className="hero-subtitle">
              <AutoText>Luxury villas, chalets, and estates curated for premium living</AutoText>
            </p>
          </div>

          <div className="hero-search-wrapper glass">
            <form className="hero-search-form" onSubmit={handleSearch}>
              <div className="search-group">
                <label><AutoText>Location</AutoText></label>
                <select 
                  value={searchParams.location} 
                  onChange={(e) => setSearchParams({...searchParams, location: e.target.value})}
                >
                  <option value=""><AutoText>Where to?</AutoText></option>
                  <option value="Sahel"><AutoText>North Coast (Sahel)</AutoText></option>
                  <option value="Gouna"><AutoText>El Gouna</AutoText></option>
                  <option value="Cairo"><AutoText>Cairo</AutoText></option>
                  <option value="Sokhna"><AutoText>Ain Sokhna</AutoText></option>
                </select>
              </div>
              <div className="divider"></div>
              <div className="search-group">
                <label><AutoText>Property Type</AutoText></label>
                <select 
                   value={searchParams.type} 
                   onChange={(e) => setSearchParams({...searchParams, type: e.target.value})}
                >
                  <option value=""><AutoText>Any Type</AutoText></option>
                  <option value="villa"><AutoText>Villa</AutoText></option>
                  <option value="chalet"><AutoText>Chalet</AutoText></option>
                  <option value="penthouse"><AutoText>Penthouse</AutoText></option>
                </select>
              </div>
              <div className="divider"></div>
              <div className="search-group">
                <label><AutoText>Price Range</AutoText></label>
                <select
                   value={searchParams.price} 
                   onChange={(e) => setSearchParams({...searchParams, price: e.target.value})}
                >
                  <option value=""><AutoText>Any Price</AutoText></option>
                  <option value="10000000"><AutoText>Up to 10M EGP</AutoText></option>
                  <option value="30000000"><AutoText>Up to 30M EGP</AutoText></option>
                  <option value="50000000"><AutoText>Above 50M EGP</AutoText></option>
                </select>
              </div>
              <button type="submit" className="hero-search-btn btn-accent">
                <Search size={20} />
                <span><AutoText>Explore Properties</AutoText></span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 2. FEATURED PROPERTIES */}
      <section className="section featured-section">
        <div className="container">
          <div className="section-header flex-between">
            <div>
              <h2 className="section-title"><AutoText>Featured Collections</AutoText></h2>
              <p className="section-subtitle"><AutoText>Handpicked luxury stays and investments.</AutoText></p>
            </div>
            <button className="btn btn-outline" onClick={() => navigate('/search')}>
              <AutoText>View All</AutoText> <ArrowRight size={16} />
            </button>
          </div>

          <div className="horizontal-scroll">
            {filteredProperties.map(property => (
              <div key={property.id} className="scroll-card">
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LOCATIONS SECTION */}
      <section className="section locations-section bg-secondary">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title"><AutoText>Iconic Destinations</AutoText></h2>
            <p className="section-subtitle"><AutoText>Explore Egypt’s most sought-after neighborhoods.</AutoText></p>
          </div>

          <div className="locations-grid">
            {featuredLocations.map((loc, idx) => (
              <div 
                key={idx} 
                className="location-card-premium" 
                onClick={() => navigate(`/search?location=${loc.locationQuery}`)}
              >
                <img src={loc.image} alt={loc.name} />
                <div className="location-overlay">
                  <h3><AutoText>{loc.name}</AutoText></h3>
                  <p><AutoText>{loc.count}</AutoText> <AutoText>Properties</AutoText></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY LIVORA SECTION */}
      <section className="section trust-section">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-item animate-slide-up">
              <div className="trust-icon"><ShieldCheck size={32} /></div>
              <h3><AutoText>Verified Luxury Listings</AutoText></h3>
              <p><AutoText>Every property on Livora undergoes a rigorous verification process to ensure authenticity and quality.</AutoText></p>
            </div>
            <div className="trust-item animate-slide-up" style={{animationDelay: '0.1s'}}>
              <div className="trust-icon"><Award size={32} /></div>
              <h3><AutoText>Curated High-End Properties Only</AutoText></h3>
              <p><AutoText>We hand-select only the top-tier properties that meet our strict global luxury standards.</AutoText></p>
            </div>
            <div className="trust-item animate-slide-up" style={{animationDelay: '0.2s'}}>
              <div className="trust-icon"><Compass size={32} /></div>
              <h3><AutoText>Secure Platform Communication</AutoText></h3>
              <p><AutoText>Our internal messaging system keeps your data private and your transactions secure.</AutoText></p>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-card glass-dark">
            <div className="cta-content">
              <h2><AutoText>List Your Exclusive Property</AutoText></h2>
              <p><AutoText>Join Egypt's most prestigious real estate network and connect with high-net-worth individuals.</AutoText></p>
              <button className="btn btn-accent" onClick={() => navigate('/host')}><AutoText>Become a Host</AutoText></button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
