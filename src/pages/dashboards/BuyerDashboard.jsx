import React from 'react';
import { 
  Heart, MessageSquare, Search, Clock, 
  MapPin, ArrowRight, User 
} from 'lucide-react';
import { mockProperties } from '../../data/mockData';
import { useTranslation } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import AutoText from '../../components/AutoText';
import './Dashboards.css';

const BuyerDashboard = () => {
  const { formatPrice } = useTranslation();
  const { user, savedProperties: savedIds } = useAuth();
  const favorites = mockProperties.filter(p => savedIds.includes(p.id)).slice(0, 4);
  const userName = user?.name || 'Buyer';

  return (
    <div className="buyer-dashboard">
      <div className="dashboard-header">
        <h1><AutoText>Welcome back, {userName}</AutoText></h1>
        <p className="text-light"><AutoText>Your luxury home search starts here.</AutoText></p>
      </div>

      <div className="dashboard-content-grid">
        <div className="dashboard-main">
          {/* SAVED PROPERTIES */}
          <div className="section-block-luxury luxury-shadow mb-6">
            <div className="section-header-flex">
              <h2><AutoText>Saved Properties</AutoText></h2>
              <button className="btn-text"><AutoText>Manage All</AutoText></button>
            </div>
            
            <div className="favorites-mini-grid">
              {favorites.map(prop => (
                <div key={prop.id} className="favorite-item-card">
                  <img src={prop.images[0]} alt={prop.title} />
                  <div className="fav-details">
                    <h4><AutoText>{prop.title}</AutoText></h4>
                    <p>{formatPrice(prop.price)}</p>
                  </div>
                  <button className="fav-remove"><X size={16} /></button>
                </div>
              ))}
            </div>
            {favorites.length === 0 && (
              <div className="empty-state text-center py-6">
                <Heart size={40} className="text-light mb-2" />
                <p><AutoText>No saved properties yet.</AutoText></p>
              </div>
            )}
          </div>

          {/* RECENT INQUIRIES */}
          <div className="section-block-luxury luxury-shadow">
            <div className="section-header-flex">
              <h2><AutoText>My Inquiries</AutoText></h2>
            </div>
            
            <div className="inquiry-list">
              {[1, 2].map(i => (
                <div key={i} className="inquiry-card">
                  <div className="inquiry-status">
                    <div className="status-indicator hot"></div>
                    <span><AutoText>Active Negotiation</AutoText></span>
                  </div>
                  <h3><AutoText>Offer sent for Sahel Mansion</AutoText></h3>
                  <div className="inquiry-meta">
                    <span><Clock size={14} /> 2 <AutoText>days ago</AutoText></span>
                    <span><User size={14} /> <AutoText>Host</AutoText> Ahmed</span>
                  </div>
                  <button className="btn btn-outline-sm mt-3"><AutoText>View Chat</AutoText></button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="dashboard-sidebar-panels">
          <div className="sidebar-panel luxury-shadow panel-accent">
            <h3><AutoText>Recommended for You</AutoText></h3>
            <p className="text-sm opacity-80 mb-4"><AutoText>Based on your recent views in Sahel.</AutoText></p>
            <div className="rec-card">
              <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Rec" />
              <div className="rec-info">
                <h4>Azure Bay Chalet</h4>
                <p>12,500,000 EGP</p>
              </div>
            </div>
            <button className="btn btn-primary w-100 mt-4"><AutoText>Explore Similar</AutoText></button>
          </div>

          <div className="sidebar-panel luxury-shadow mt-4">
            <h3><AutoText>Need Assistance?</AutoText></h3>
            <p className="text-sm text-light mb-4"><AutoText>Our luxury concierge is available 24/7 to help with your search.</AutoText></p>
            <button className="btn btn-outline w-100"><AutoText>Chat with Concierge</AutoText></button>
          </div>
        </div>
      </div>
    </div>
  );
};

const X = ({size}) => <span style={{fontSize: size}}>×</span>;

export default BuyerDashboard;
