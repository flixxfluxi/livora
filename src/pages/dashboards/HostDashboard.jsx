import React, { useState } from 'react';
import { 
  BarChart3, Home, MessageSquare, TrendingUp, 
  Users, Plus, Edit, Trash2, PauseCircle, PlayCircle, Eye 
} from 'lucide-react';
import { mockProperties } from '../../data/mockData';
import { useTranslation } from '../../context/LanguageContext';
import AutoText from '../../components/AutoText';
import './Dashboards.css';

const HostDashboard = () => {
  const { formatPrice } = useTranslation();
  const [properties, setProperties] = useState(mockProperties.slice(0, 3)); // Mocking host's properties

  const stats = [
    { label: 'Total Properties', value: properties.length, icon: <Home size={20} />, color: '#0B1F3A' },
    { label: 'Total Views', value: '1.2k', icon: <Eye size={20} />, color: '#C8A45D' },
    { label: 'Total Inquiries', value: '24', icon: <MessageSquare size={20} />, color: '#10b981' },
    { label: 'Active Leads', value: '8', icon: <TrendingUp size={20} />, color: '#3b82f6' },
  ];

  return (
    <div className="host-dashboard">
      <div className="dashboard-header flex-between">
        <div>
          <h1><AutoText>Host Dashboard</AutoText></h1>
          <p className="text-light"><AutoText>Manage your luxury portfolio and track performance.</AutoText></p>
        </div>
        <button className="btn btn-primary">
          <Plus size={18} style={{marginRight: '8px'}} />
          <AutoText>Add Property</AutoText>
        </button>
      </div>

      {/* STATS GRID */}
      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card luxury-shadow">
            <div className="stat-icon" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-info">
              <h3>{stat.value}</h3>
              <p><AutoText>{stat.label}</AutoText></p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content-grid">
        {/* MY PROPERTIES */}
        <div className="dashboard-main luxury-shadow">
          <div className="section-header-flex">
            <h2><AutoText>My Properties</AutoText></h2>
            <button className="btn-text"><AutoText>View All</AutoText></button>
          </div>
          
          <div className="host-properties-list">
            {properties.map(property => (
              <div key={property.id} className="host-property-card">
                <div className="prop-img">
                  <img src={property.images[0]} alt={property.title} />
                  <div className={`status-tag ${property.verified ? 'active' : 'paused'}`}>
                    {property.verified ? 'Active' : 'Paused'}
                  </div>
                </div>
                <div className="prop-details">
                  <h4><AutoText>{property.title}</AutoText></h4>
                  <p className="prop-loc"><AutoText>{property.location}</AutoText> • {formatPrice(property.price)}</p>
                  <div className="prop-metrics">
                    <span><Eye size={14} /> 120 <AutoText>Views</AutoText></span>
                    <span><MessageSquare size={14} /> 5 <AutoText>Chats</AutoText></span>
                  </div>
                </div>
                <div className="prop-actions">
                  <button className="action-btn" title="Edit"><Edit size={16} /></button>
                  <button className="action-btn" title="Pause"><PauseCircle size={16} /></button>
                  <button className="action-btn delete" title="Delete"><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PERFORMANCE SECTION */}
        <div className="dashboard-sidebar-panels">
          <div className="sidebar-panel luxury-shadow">
            <h3><AutoText>Performance Insights</AutoText></h3>
            <div className="insight-item">
              <div className="insight-label"><AutoText>Most Viewed</AutoText></div>
              <div className="insight-value"><AutoText>Azure Heights Villa</AutoText></div>
              <div className="insight-metric">340 views <TrendingUp size={12} color="#10b981" /></div>
            </div>
            <div className="insight-item">
              <div className="insight-label"><AutoText>Fastest Response</AutoText></div>
              <div className="insight-value">12 <AutoText>minutes</AutoText></div>
              <div className="insight-metric"><AutoText>Top 5% of hosts</AutoText></div>
            </div>
          </div>

          <div className="sidebar-panel luxury-shadow mt-4">
            <h3><AutoText>Active Leads</AutoText></h3>
            <div className="lead-list-mini">
              {[1, 2, 3].map(i => (
                <div key={i} className="lead-item-mini">
                  <div className="lead-avatar">B</div>
                  <div className="lead-info">
                    <div className="lead-name">Buyer {i}</div>
                    <div className="lead-property">Intersted in Sahel Villa</div>
                  </div>
                  <div className="lead-status-dot hot"></div>
                </div>
              ))}
            </div>
            <button className="btn btn-outline w-100 mt-4"><AutoText>Go to Lead Inbox</AutoText></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HostDashboard;
