import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { 
  Share, Heart, Star, User, MapPin, CheckCircle, ShieldCheck, X, 
  ChevronLeft, ChevronRight, TrendingUp, TrendingDown, BarChart3, Eye, MessageSquare, 
  Award, Clock, Lock, Calendar, Video, PhoneCall, Info, DollarSign, ArrowLeft
} from 'lucide-react';
import { mockProperties } from '../data/mockData';
import { useTranslation } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import AutoText from '../components/AutoText';
import './ListingDetails.css';

// Fix leaflet icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const ListingDetails = () => {
  const { t, formatPrice, currencySymbols, currency } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [negotiationPrice, setNegotiationPrice] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    
    const prop = mockProperties.find(p => p.id === id);
    if (prop) {
      setProperty(prop);
    }
    setLoading(false);
  }, [id]);

  if (loading) return <div className="loading-screen">Loading Livora Experience...</div>;
  if (!property) return <div className="container not-found"><h2>Property not found.</h2><Link to="/">Go Home</Link></div>;

  const handleMessageOwner = () => {
    if (!isAuthenticated) return setShowLoginPrompt(true);
    navigate(`/messages?propertyId=${property.id}&title=${encodeURIComponent(property.title)}&hostName=${encodeURIComponent(property.type + ' Owner')}`);
  };

  const handleSendOffer = () => {
    if (!isAuthenticated) return setShowLoginPrompt(true);
    
    const feeMultiplier = property.purpose === 'rent' ? 0.1 : 0.01;
    const totalMultiplier = property.purpose === 'rent' ? 1.1 : 1.01;

    const offerDetails = negotiationPrice 
      ? `I would like to offer ${formatPrice(negotiationPrice)} for this property. (Total with fees: ${formatPrice(negotiationPrice * totalMultiplier)})`
      : `I am interested in this property. Can we discuss more details?`;
      
    navigate(`/messages?propertyId=${property.id}&title=${encodeURIComponent(property.title)}&hostName=${encodeURIComponent(property.type + ' Owner')}&initialMessage=${encodeURIComponent(offerDetails)}`);
  };

  const feeMultiplier = property.purpose === 'rent' ? 0.1 : 0.01;
  const totalMultiplier = property.purpose === 'rent' ? 1.1 : 1.01;

  return (
    <div className="listing-page animate-fade-in">
      <div className="listing-nav">
        <div className="container flex-between">
          <button className="back-link" onClick={() => navigate(-1)}>
            <ArrowLeft size={20} /> Back
          </button>
          <div className="nav-actions">
            <button className="action-btn"><Share size={18} /></button>
            <button className="action-btn"><Heart size={18} /></button>
          </div>
        </div>
      </div>

      <div className="container">
        {/* IMAGE GALLERY */}
        <div className="luxury-gallery">
          <div className="main-image-container">
            <img src={property.images[activeImage]} alt={property.title} className="main-image" />
            <div className="gallery-controls">
              <button onClick={() => setActiveImage(prev => prev > 0 ? prev - 1 : property.images.length - 1)}><ChevronLeft /></button>
              <button onClick={() => setActiveImage(prev => prev < property.images.length - 1 ? prev + 1 : 0)}><ChevronRight /></button>
            </div>
            <div className="image-counter">{activeImage + 1} / {property.images.length}</div>
          </div>
          <div className="thumbnails-container">
            {property.images.map((img, idx) => (
              <div 
                key={idx} 
                className={`thumbnail ${activeImage === idx ? 'active' : ''}`}
                onClick={() => setActiveImage(idx)}
              >
                <img src={img} alt={`Thumb ${idx}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="listing-grid">
          {/* MAIN CONTENT */}
          <div className="listing-main-content">
            <div className="listing-header-info">
              <div className="property-type-badge">{property.type} in {property.location}</div>
              <h1 className="property-title">{property.title}</h1>
              <div className="location-info">
                <MapPin size={18} /> <span>{property.compound}, {property.location}</span>
              </div>
              <div className="quick-stats">
                <div className="stat"><strong>{property.bedrooms}</strong> Bedrooms</div>
                <div className="stat"><strong>{property.bathrooms}</strong> Bathrooms</div>
                <div className="stat"><strong>{property.maxGuests}</strong> Guests</div>
              </div>
            </div>

            <div className="divider"></div>

            <div className="section-block">
              <h3><AutoText>Description</AutoText></h3>
              <p className="property-description"><AutoText>{property.description}</AutoText></p>
            </div>

            <div className="section-block">
              <h3><AutoText>Amenities</AutoText></h3>
              <div className="amenities-grid">
                {property.amenities.map((item, idx) => (
                  <div key={idx} className="amenity-item">
                    <CheckCircle size={18} color="var(--accent)" />
                    <span><AutoText>{item}</AutoText></span>
                  </div>
                ))}
              </div>
            </div>

            <div className="section-block">
              <h3><AutoText>Location</AutoText></h3>
              <div className="map-wrapper">
                <MapContainer center={property.coords} zoom={14} style={{ height: "400px", width: "100%", borderRadius: '24px' }}>
                  <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
                  <Marker position={property.coords} />
                </MapContainer>
              </div>
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="listing-sidebar">
            <div className="booking-card luxury-shadow">
              <div className="price-breakdown-section">
                <div className="price-row main">
                  <span><AutoText>Property Price</AutoText></span>
                  <span>{formatPrice(property.price)}</span>
                </div>
                <div className="price-row fee">
                  <span><AutoText>Platform Fee</AutoText> ({property.purpose === 'rent' ? '10%' : '1%'})</span>
                  <span>{formatPrice(property.price * (property.purpose === 'rent' ? 0.1 : 0.01))}</span>
                </div>
                <div className="divider-sm"></div>
                <div className="price-row total">
                  <span><AutoText>Total Price</AutoText></span>
                  <span className="price-amount">{formatPrice(property.price * (property.purpose === 'rent' ? 1.1 : 1.01))}</span>
                </div>
                {property.purpose === 'rent' && <div className="price-period"><AutoText>per night</AutoText></div>}
              </div>
              
              <div className="rating-summary">
                <Star size={16} fill="var(--accent)" color="var(--accent)" />
                <span className="rating-val">{property.rating}</span>
                <span className="reviews">({property.reviews} <AutoText>Reviews</AutoText>)</span>
              </div>

              <div className="negotiation-box">
                <h4><AutoText>Negotiate Your Deal</AutoText></h4>
                <div className="offer-input-wrapper">
                  <span className="currency-label">{currencySymbols[currency] || currency}</span>
                  <input 
                    type="number" 
                    placeholder="Enter your offer" 
                    className="offer-input"
                    value={negotiationPrice}
                    onChange={(e) => setNegotiationPrice(e.target.value)}
                  />
                </div>
                {negotiationPrice && (
                  <div className="negotiation-preview animate-fade-in">
                    <div className="price-row">
                      <span><AutoText>Your Offer</AutoText></span>
                      <span>{formatPrice(negotiationPrice)}</span>
                    </div>
                    <div className="price-row">
                      <span><AutoText>Fee</AutoText> ({property.purpose === 'rent' ? '10%' : '1%'})</span>
                      <span>{formatPrice(negotiationPrice * feeMultiplier)}</span>
                    </div>
                    <div className="price-row total-offer">
                      <span><AutoText>Total Deal</AutoText></span>
                      <span>{formatPrice(negotiationPrice * totalMultiplier)}</span>
                    </div>
                  </div>
                )}
                <button className="btn btn-primary w-100" onClick={handleSendOffer}>
                   <AutoText>{negotiationPrice ? 'Send This Offer' : 'Contact Owner'}</AutoText>
                </button>
              </div>

              <div className="secondary-action-text"><AutoText>OR</AutoText></div>
              <button className="btn btn-outline w-100" onClick={handleMessageOwner}>
                 <MessageSquare size={18} style={{marginRight: '8px'}} />
                 <AutoText>Message via Platform Chat</AutoText>
              </button>

              <div className="trust-badges">
                <div className="badge">
                  <ShieldCheck size={16} /> <AutoText>Verified by Livora</AutoText>
                </div>
                <div className="badge">
                  <Award size={16} /> <AutoText>Top Listing</AutoText>
                </div>
              </div>
            </div>

            <div className="host-card-small mt-4">
              <div className="host-avatar">
                <User size={24} />
              </div>
              <div className="host-info">
                <div className="host-name">Hosted by {property.type} Owner</div>
                <div className="host-joined">Member since 2023</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showLoginPrompt && (
        <div className="modal-overlay" onClick={() => setShowLoginPrompt(false)}>
          <div className="modal-content text-center">
            <h2>Sign in to continue</h2>
            <p>Please log in to contact owners and message through the platform.</p>
            <div className="modal-btns">
              <button className="btn btn-primary" onClick={() => navigate('/login')}>Login</button>
              <button className="btn btn-outline" onClick={() => setShowLoginPrompt(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListingDetails;
