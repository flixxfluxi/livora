import React, { useState } from 'react';
import { 
  Users, Briefcase, CheckCircle2, TrendingUp, 
  MessageCircle, Plus, Filter, DollarSign, 
  Clock, ArrowUpRight, Search
} from 'lucide-react';
import { useTranslation } from '../../context/LanguageContext';
import AutoText from '../../components/AutoText';
import './Dashboards.css';

const AgentDashboard = () => {
  const { formatPrice } = useTranslation();
  
  const leads = [
    { id: 1, name: 'Ahmed Hassan', property: 'Sahel Palace', status: 'Hot', budget: '45,000,000 EGP' },
    { id: 2, name: 'Yulia Petrova', property: 'Gouna Lagoon', status: 'Negotiating', budget: '12,000,000 EGP' },
    { id: 3, name: 'John Smith', property: 'Cairo Penthouse', status: 'New', budget: '28,000,000 EGP' },
  ];

  return (
    <div className="agent-dashboard">
      <div className="dashboard-header flex-between">
        <div>
          <h1><AutoText>Agent Command Center</AutoText></h1>
          <p className="text-light"><AutoText>Manage your portfolio and track high-value leads.</AutoText></p>
        </div>
        <div className="agent-status-badge">
          <div className="status-indicator online"></div>
          <AutoText>Active Now</AutoText>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card luxury-shadow">
          <div className="stat-icon commission"><DollarSign size={20} /></div>
          <div className="stat-info">
            <h3>{formatPrice(850000)}</h3>
            <p><AutoText>Potential Commission</AutoText></p>
          </div>
        </div>
        <div className="stat-card luxury-shadow">
          <div className="stat-icon listings"><Briefcase size={20} /></div>
          <div className="stat-info">
            <h3>12</h3>
            <p><AutoText>Listings Managed</AutoText></p>
          </div>
        </div>
        <div className="stat-card luxury-shadow">
          <div className="stat-icon leads"><TrendingUp size={20} /></div>
          <div className="stat-info">
            <h3>42</h3>
            <p><AutoText>Active Leads</AutoText></p>
          </div>
        </div>
        <div className="stat-card luxury-shadow">
          <div className="stat-icon deals"><CheckCircle2 size={20} /></div>
          <div className="stat-info">
            <h3>5</h3>
            <p><AutoText>Closed Deals (This Month)</AutoText></p>
          </div>
        </div>
      </div>

      <div className="dashboard-content-grid">
        {/* LEAD INBOX */}
        <div className="dashboard-main luxury-shadow">
          <div className="section-header-flex">
            <h2><AutoText>Lead Inbox</AutoText></h2>
            <div className="filter-actions">
              <button className="filter-btn"><Filter size={16} /> <AutoText>Filter</AutoText></button>
              <button className="btn-text"><AutoText>View All</AutoText></button>
            </div>
          </div>
          
          <div className="leads-table-wrapper">
            <table className="leads-table">
              <thead>
                <tr>
                  <th><AutoText>Buyer</AutoText></th>
                  <th><AutoText>Property</AutoText></th>
                  <th><AutoText>Budget</AutoText></th>
                  <th><AutoText>Status</AutoText></th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {leads.map(lead => (
                  <tr key={lead.id}>
                    <td>
                      <div className="lead-user">
                        <div className="user-avatar-sm">{lead.name.charAt(0)}</div>
                        <span>{lead.name}</span>
                      </div>
                    </td>
                    <td><AutoText>{lead.property}</AutoText></td>
                    <td>{lead.budget}</td>
                    <td>
                      <span className={`status-pill ${lead.status.toLowerCase().replace(' ', '-')}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td>
                      <button className="action-btn"><MessageCircle size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* DEALS TRACKER */}
        <div className="dashboard-sidebar-panels">
          <div className="sidebar-panel luxury-shadow">
            <h3><AutoText>Deals Tracker</AutoText></h3>
            <div className="deals-progress">
              <div className="deal-stage">
                <div className="stage-info">
                  <span><AutoText>Contacted</AutoText></span>
                  <span>18</span>
                </div>
                <div className="progress-bar"><div className="progress" style={{width: '70%'}}></div></div>
              </div>
              <div className="deal-stage mt-3">
                <div className="stage-info">
                  <span><AutoText>Negotiating</AutoText></span>
                  <span>6</span>
                </div>
                <div className="progress-bar"><div className="progress" style={{width: '30%'}}></div></div>
              </div>
              <div className="deal-stage mt-3">
                <div className="stage-info">
                  <span><AutoText>Closed</AutoText></span>
                  <span>5</span>
                </div>
                <div className="progress-bar"><div className="progress" style={{width: '100%', backgroundColor: '#10b981'}}></div></div>
              </div>
            </div>
          </div>

          <div className="sidebar-panel luxury-shadow mt-4">
            <div className="flex-between mb-3">
              <h3><AutoText>Recent Activity</AutoText></h3>
              <Clock size={16} className="text-light" />
            </div>
            <div className="activity-list">
              <div className="activity-item">
                <p><strong><AutoText>New Message</AutoText></strong> from Ahmed Hassan</p>
                <span>2 <AutoText>mins ago</AutoText></span>
              </div>
              <div className="activity-item">
                <p><strong><AutoText>Deal Closed</AutoText></strong>: Gouna Chalet</p>
                <span>4 <AutoText>hours ago</AutoText></span>
              </div>
              <div className="activity-item">
                <p><strong><AutoText>Property Assigned</AutoText></strong>: Sokhna Heights</p>
                <span>Yesterday</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentDashboard;
