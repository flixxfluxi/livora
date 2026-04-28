import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, MapPin, Star, ShieldCheck, Award, 
  ArrowRight, Compass, TrendingUp, Eye, Clock,
  CheckCircle, Sparkles
} from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { mockProperties, featuredLocations } from '../data/mockData';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useState({ location: '', type: '', price: '' });
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());

  useEffect(() => {
    setTimeout(() => setHeroLoaded(true), 100);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisibleSections(prev => new Set([...prev, entry.target.id]));
        }
      });
    }, { threshold: 0.15 });
    const sections = document.querySelectorAll('.observe-section');
    sections.forEach(s => observer.observe(s));
    return () => sections.forEach(s => observer.unobserve(s));
  }, []);

  const featuredProperties = mockProperties.filter(p => p.topListing || p.verified).slice(0, 6);
  const trendingProperties = mockProperties.filter(p => p.viewsCount > 800).slice(0, 4);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = new URLSearchParams(searchParams).toString();
    navigate(`/search?${query}`);
  };

  const anim = (id, delay = '') => ({
    className: visibleSections.has(id) ? 'animate-slide-up' : 'pre-animate',
    style: delay ? { animationDelay: delay } : undefined
  });

  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero-section">
        <div className="hero-bg">
          <img src="https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Luxury Villa" />
          <div className="hero-overlay"></div>
        </div>
        <div className={`container hero-container ${heroLoaded ? 'visible' : ''}`}>
          <div className="hero-badge"><ShieldCheck size={14} /><span>Egypt's #1 Luxury Property Platform</span></div>
          <div className="hero-content">
            <h1 className="hero-title">Discover Egypt's Most<br /><span className="accent-text">Exclusive</span> Homes</h1>
            <p className="hero-subtitle">Luxury villas, chalets, and estates curated for premium living.<br className="desktop-only" />Every property verified. Every experience exceptional.</p>
          </div>
          <div className="hero-search-wrapper">
            <form className="hero-search-form" onSubmit={handleSearch}>
              <div className="search-group">
                <label>Location</label>
                <select value={searchParams.location} onChange={(e) => setSearchParams({...searchParams, location: e.target.value})}>
                  <option value="">Where to?</option>
                  <option value="Sahel">North Coast (Sahel)</option>
                  <option value="Gouna">El Gouna</option>
                  <option value="Cairo">Cairo</option>
                  <option value="Sokhna">Ain Sokhna</option>
                </select>
              </div>
              <div className="search-divider"></div>
              <div className="search-group">
                <label>Property Type</label>
                <select value={searchParams.type} onChange={(e) => setSearchParams({...searchParams, type: e.target.value})}>
                  <option value="">Any Type</option>
                  <option value="villa">Villa</option>
                  <option value="chalet">Chalet</option>
                  <option value="penthouse">Penthouse</option>
                </select>
              </div>
              <div className="search-divider"></div>
              <div className="search-group">
                <label>Price Range</label>
                <select value={searchParams.price} onChange={(e) => setSearchParams({...searchParams, price: e.target.value})}>
                  <option value="">Any Price</option>
                  <option value="10000000">Up to 10M EGP</option>
                  <option value="30000000">Up to 30M EGP</option>
                  <option value="50000000">Above 50M EGP</option>
                </select>
              </div>
              <button type="submit" className="hero-search-btn"><Search size={20} /><span>Explore</span></button>
            </form>
          </div>
          <div className="hero-stats">
            {[
              { v: '500+', l: 'Premium Listings' },
              { v: '2,400+', l: 'Verified Users' },
              { v: '98%', l: 'Satisfaction' },
              { v: '24/7', l: 'Support' }
            ].map((s, i) => (
              <div key={i} className="hero-stat-item"><strong>{s.v}</strong><span>{s.l}</span></div>
            ))}
          </div>
        </div>
        <div className="hero-scroll-indicator"><div className="scroll-line"></div></div>
      </section>

      {/* FEATURED */}
      <section className="section featured-section observe-section" id="featured">
        <div className="container">
          <div {...anim('featured')} className={`section-header flex-between ${anim('featured').className}`}>
            <div>
              <div className="section-label"><Sparkles size={14} /><span>Curated Collection</span></div>
              <h2 className="section-title">Featured Properties</h2>
              <p className="section-subtitle">Handpicked luxury stays and investments verified by our team.</p>
            </div>
            <button className="btn btn-outline desktop-only" onClick={() => navigate('/search')}>View All <ArrowRight size={16} /></button>
          </div>
          <div className={`property-grid ${anim('featured', '0.2s').className}`} style={anim('featured', '0.2s').style}>
            {featuredProperties.map(property => (<PropertyCard key={property.id} property={property} />))}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="social-proof-bar">
        <div className="container">
          <div className="proof-content">
            <div className="proof-item"><TrendingUp size={18} /><span><strong>2,847</strong> properties viewed this week</span></div>
            <div className="proof-divider"></div>
            <div className="proof-item"><Eye size={18} /><span><strong>156</strong> users browsing now</span></div>
            <div className="proof-divider"></div>
            <div className="proof-item"><CheckCircle size={18} /><span><strong>12</strong> deals closed this month</span></div>
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="section locations-section observe-section" id="locations">
        <div className="container">
          <div className={`section-header text-center ${anim('locations').className}`}>
            <div className="section-label centered"><MapPin size={14} /><span>Top Destinations</span></div>
            <h2 className="section-title">Iconic Locations</h2>
            <p className="section-subtitle">Explore Egypt's most sought-after neighborhoods.</p>
          </div>
          <div className={`locations-grid ${anim('locations', '0.2s').className}`} style={anim('locations', '0.2s').style}>
            {featuredLocations.map((loc, idx) => (
              <div key={idx} className="location-card" onClick={() => navigate(`/search?location=${loc.locationQuery}`)}>
                <img src={loc.image} alt={loc.name} loading="lazy" />
                <div className="location-overlay">
                  <div><h3>{loc.name}</h3><p>{loc.count} Properties</p></div>
                  <ArrowRight size={20} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY LIVORA */}
      <section className="section trust-section observe-section" id="trust">
        <div className="container">
          <div className={`section-header text-center ${anim('trust').className}`}>
            <div className="section-label centered"><Award size={14} /><span>The Livora Difference</span></div>
            <h2 className="section-title">Why Livora?</h2>
            <p className="section-subtitle">Built for trust, quality, and premium experiences.</p>
          </div>
          <div className={`trust-grid ${anim('trust', '0.2s').className}`} style={anim('trust', '0.2s').style}>
            <div className="trust-card">
              <div className="trust-icon-wrapper"><ShieldCheck size={28} /></div>
              <h3>Verified Listings</h3>
              <p>Every property undergoes rigorous verification — ownership, photos, and amenities checked.</p>
              <div className="trust-metric"><CheckCircle size={14} /><span>100% verified</span></div>
            </div>
            <div className="trust-card featured">
              <div className="trust-badge-top">Most Popular</div>
              <div className="trust-icon-wrapper"><Award size={28} /></div>
              <h3>Premium Only</h3>
              <p>We hand-select only top-tier properties meeting strict luxury standards.</p>
              <div className="trust-metric"><Star size={14} /><span>Avg rating 4.9/5</span></div>
            </div>
            <div className="trust-card">
              <div className="trust-icon-wrapper"><Compass size={28} /></div>
              <h3>Secure Platform</h3>
              <p>In-platform messaging with deal context, lead tracking, and real-time chat.</p>
              <div className="trust-metric"><Clock size={14} /><span>Avg response: 8 min</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRENDING */}
      <section className="section trending-section observe-section" id="trending">
        <div className="container">
          <div className={`section-header ${anim('trending').className}`}>
            <div>
              <div className="section-label"><TrendingUp size={14} /><span>Hot Right Now</span></div>
              <h2 className="section-title">Trending Properties</h2>
            </div>
          </div>
          <div className={`horizontal-scroll ${anim('trending', '0.2s').className}`} style={anim('trending', '0.2s').style}>
            {trendingProperties.map(property => (
              <div key={property.id} className="scroll-card"><PropertyCard property={property} /></div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section observe-section" id="cta">
        <div className="container">
          <div className={`cta-card ${anim('cta').className}`}>
            <div className="cta-bg">
              <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80" alt="" />
            </div>
            <div className="cta-overlay"></div>
            <div className="cta-content">
              <h2>Ready to find your<br /><span className="accent-text">perfect home?</span></h2>
              <p>Join thousands of discerning buyers who found their dream property through Livora.</p>
              <div className="cta-buttons">
                <button className="btn btn-accent btn-large" onClick={() => navigate('/search')}>Explore Properties <ArrowRight size={18} /></button>
                <button className="btn btn-outline-light btn-large" onClick={() => navigate('/host')}>List Your Property</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
