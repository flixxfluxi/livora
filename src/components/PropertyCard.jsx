import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Heart, ShieldCheck, Eye, TrendingUp, Clock } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import './PropertyCard.css';

const PropertyCard = ({ property, viewMode = 'grid' }) => {
  const { formatPrice } = useTranslation();
  const { toggleSavedProperty, isSaved } = useAuth();
  const saved = isSaved(property.id);

  const handleToggleFav = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSavedProperty(property.id);
  };

  const isHotProperty = property.viewsCount > 1000;
  const isScarcity = property.unitsLeft && property.unitsLeft <= 3;

  return (
    <div className={`property-card-luxury ${viewMode} animate-slide-up`}>
      <Link to={`/listing/${property.id}`} className="card-image-link">
        <div className="card-image-wrapper">
          <img src={property.images[0]} alt={property.title} className="card-image" loading="lazy" />
          
          <div className="card-badges-top">
            {property.verified && (
              <span className="verified-badge"><ShieldCheck size={12} /> Verified</span>
            )}
            {property.topListing && (
              <span className="premium-badge">Premium</span>
            )}
          </div>

          {/* Urgency signals */}
          <div className="card-badges-bottom">
            {isHotProperty && (
              <span className="demand-badge"><Eye size={11} /> High Demand</span>
            )}
            {isScarcity && (
              <span className="scarcity-badge">Only {property.unitsLeft} left</span>
            )}
            {property.priceDropped && (
              <span className="price-drop-badge"><TrendingUp size={11} /> Price Drop</span>
            )}
          </div>
          
          <button className={`favorite-btn-luxury ${saved ? 'active' : ''}`} onClick={handleToggleFav}>
            <Heart size={18} fill={saved ? 'var(--accent)' : 'none'} color={saved ? 'var(--accent)' : 'white'} />
          </button>
        </div>
      </Link>
      
      <div className="card-content-luxury">
        <div className="card-top-row">
          <div className="card-location-luxury">
            <MapPin size={14} color="var(--accent)" />
            <span>{property.compound || property.location}</span>
          </div>
          {property.rating && (
            <div className="card-rating">
              <span>★ {property.rating}</span>
            </div>
          )}
        </div>

        <h3 className="card-title-text">{property.title}</h3>
        
        <div className="card-price-luxury">
          <span className="price-val">{formatPrice(property.price)}</span>
          {property.purpose === 'rent' && <span className="price-per">/ night</span>}
        </div>

        <div className="card-footer-row">
          <div className="card-specs">
            <span>{property.bedrooms} bed</span>
            <span className="spec-dot">·</span>
            <span>{property.bathrooms} bath</span>
            <span className="spec-dot">·</span>
            <span>{property.maxGuests} guests</span>
          </div>
          {property.viewsCount > 0 && (
            <div className="card-views">
              <Eye size={12} />
              <span>{property.viewsCount > 999 ? `${(property.viewsCount/1000).toFixed(1)}k` : property.viewsCount}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
