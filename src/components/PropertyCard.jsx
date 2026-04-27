import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Heart } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import AutoText from './AutoText';
import './PropertyCard.css';

const PropertyCard = ({ property, viewMode = 'grid' }) => {
  const { formatPrice } = useTranslation();
  const { toggleSavedProperty, isSaved } = useAuth();
  const saved = isSaved(property.id);

  const handleToggleFav = (e) => {
    e.preventDefault();
    toggleSavedProperty(property.id);
  };

  return (
    <div className={`property-card-luxury ${viewMode} animate-slide-up`}>
      <Link to={`/listing/${property.id}`} className="card-image-link">
        <div className="card-image-wrapper">
          <img src={property.images[0]} alt={property.title} className="card-image" loading="lazy" />
          
          <div className="card-badges-top">
            {property.verified && <span className="glass-badge-luxury">VERIFIED</span>}
            <span className="glass-badge-luxury">{property.location.toUpperCase()}</span>
          </div>
          
          <button className={`favorite-btn-luxury ${saved ? 'active' : ''}`} onClick={handleToggleFav}>
            <Heart size={18} fill={saved ? 'var(--accent)' : 'none'} color={saved ? 'var(--accent)' : 'white'} />
          </button>
        </div>
      </Link>
      
      <div className="card-content-luxury">
        <div className="card-price-luxury">
          <span className="price-val">{formatPrice(property.price)}</span>
          {property.purpose === 'rent' && <span className="price-per"><AutoText>/ night</AutoText></span>}
        </div>
        
        <div className="card-location-luxury">
          <MapPin size={16} color="var(--accent)" />
          <span><AutoText>{property.compound || property.location}</AutoText></span>
        </div>
        
        <div className="card-cta-wrapper">
          <Link to={`/listing/${property.id}`} className="btn btn-primary w-100 btn-view-details">
            <AutoText>View Details</AutoText>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
