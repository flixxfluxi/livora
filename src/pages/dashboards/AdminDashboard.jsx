import React from 'react';
import { 
  Shield, Users, Home, MessageSquare, AlertTriangle, 
  Activity, CheckCircle, XCircle, Search, Eye, Filter
} from 'lucide-react';
import AutoText from '../../components/AutoText';
import './Dashboards.css';

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <div className="flex-between">
          <div>
            <h1><AutoText>Platform Control Panel</AutoText></h1>
            <p className="text-light"><AutoText>Global oversight of the Livora ecosystem.</AutoText></p>
          </div>
          <div className="admin-badge">
            <Shield size={18} />
            <AutoText>System Administrator</AutoText>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card luxury-shadow">
          <div className="stat-icon users"><Users size={20} /></div>
          <div className="stat-info">
            <h3>1,420</h3>
            <p><AutoText>Total Users</AutoText></p>
          </div>
        </div>
        <div className="stat-card luxury-shadow">
          <div className="stat-icon listings"><Home size={20} /></div>
          <div className="stat-info">
            <h3>450</h3>
            <p><AutoText>Total Listings</AutoText></p>
          </div>
        </div>
        <div className="stat-card luxury-shadow">
          <div className="stat-icon messages"><MessageSquare size={20} /></div>
          <div className="stat-info">
            <h3>8,240</h3>
            <p><AutoText>Total Chats</AutoText></p>
          </div>
        </div>
        <div className="stat-card luxury-shadow">
          <div className="stat-icon conversion"><Activity size={20} /></div>
          <div className="stat-info">
            <h3>3.2%</h3>
            <p><AutoText>Conversion Rate</AutoText></p>
          </div>
        </div>
      </div>

      <div className="dashboard-content-grid">
        {/* LISTINGS CONTROL */}
        <div className="dashboard-main luxury-shadow">
          <div className="section-header-flex">
            <h2><AutoText>Pending Approvals</AutoText></h2>
            <div className="search-mini">
              <Search size={14} />
              <input type="text" placeholder="Search listings..." />
            </div>
          </div>
          
          <div className="approval-list">
            {[1, 2, 3].map(i => (
              <div key={i} className="approval-item">
                <div className="approval-info">
                  <div className="approval-img"></div>
                  <div className="approval-text">
                    <h4><AutoText>Luxury Villa in Sahel</AutoText></h4>
                    <p><AutoText>Submitted by Host</AutoText> {i}</p>
                  </div>
                </div>
                <div className="approval-actions">
                  <button className="btn-icon approve" title="Approve"><CheckCircle size={20} /></button>
                  <button className="btn-icon reject" title="Reject"><XCircle size={20} /></button>
                  <button className="btn-icon view" title="View"><Eye size={20} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ALERTS & MONITORING */}
        <div className="dashboard-sidebar-panels">
          <div className="sidebar-panel luxury-shadow panel-warning">
            <div className="flex-between">
              <h3><AutoText>System Alerts</AutoText></h3>
              <AlertTriangle size={18} />
            </div>
            <div className="alert-list">
              <div className="alert-item high">
                <p><strong><AutoText>Suspicious Activity</AutoText></strong></p>
                <span><AutoText>Multiple login attempts from IP 192.168.1.1</AutoText></span>
              </div>
              <div className="alert-item med">
                <p><strong><AutoText>Bypass Detected</AutoText></strong></p>
                <span><AutoText>Agent 4 shared external contact info in chat</AutoText></span>
              </div>
              <div className="alert-item low">
                <p><strong><AutoText>Inactive Listing</AutoText></strong></p>
                <span><AutoText>Sahel Chalet has no views for 7 days</AutoText></span>
              </div>
            </div>
          </div>

          <div className="sidebar-panel luxury-shadow mt-4">
            <h3><AutoText>Global Chat Monitor</AutoText></h3>
            <div className="monitor-stats">
              <div className="m-stat">
                <span className="label"><AutoText>Active Chats</AutoText></span>
                <span className="val">124</span>
              </div>
              <div className="m-stat">
                <span className="label"><AutoText>Avg Response</AutoText></span>
                <span className="val">8m</span>
              </div>
            </div>
            <button className="btn btn-outline w-100 mt-3"><AutoText>Enter Chat Watchtower</AutoText></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
