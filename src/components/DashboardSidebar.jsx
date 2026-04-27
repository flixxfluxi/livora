import React from 'react';
import { 
  LayoutDashboard, Home, MessageSquare, Heart, 
  Settings, LogOut, Shield, Users, BarChart3, 
  PlusCircle, CheckSquare, Search
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import './DashboardSidebar.css';

const DashboardSidebar = () => {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = {
    buyer: [
      { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
      { id: 'saved', label: 'Saved Properties', icon: <Heart size={20} />, path: '/dashboard/saved' },
      { id: 'messages', label: 'My Messages', icon: <MessageSquare size={20} />, path: '/messages' },
      { id: 'requests', label: 'My Inquiries', icon: <Search size={20} />, path: '/dashboard/requests' },
    ],
    host: [
      { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
      { id: 'properties', label: 'My Properties', icon: <Home size={20} />, path: '/dashboard/properties' },
      { id: 'messages', label: 'Messages', icon: <MessageSquare size={20} />, path: '/messages' },
      { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={20} />, path: '/dashboard/analytics' },
    ],
    agent: [
      { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
      { id: 'listings', label: 'Managed Listings', icon: <Home size={20} />, path: '/dashboard/listings' },
      { id: 'leads', label: 'Lead Inbox', icon: <Users size={20} />, path: '/dashboard/leads' },
      { id: 'deals', label: 'Deals Tracker', icon: <BarChart3 size={20} />, path: '/dashboard/deals' },
    ],
    admin: [
      { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
      { id: 'users', label: 'Manage Users', icon: <Users size={20} />, path: '/dashboard/users' },
      { id: 'listings', label: 'Listings Control', icon: <Home size={20} />, path: '/dashboard/listings' },
      { id: 'chats', label: 'Global Chat', icon: <MessageSquare size={20} />, path: '/dashboard/chats' },
      { id: 'verification', label: 'Verification', icon: <Shield size={20} />, path: '/dashboard/verification' },
    ]
  };

  const currentMenu = menuItems[role] || [];

  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-user">
        <div className="user-avatar-lg">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div className="user-info">
          <h3>{user?.name}</h3>
          <span className="role-badge">{role.toUpperCase()}</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {currentMenu.map(item => (
          <button 
            key={item.id} 
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item settings-btn">
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button className="nav-item logout-btn" onClick={() => { logout(); navigate('/'); }}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
