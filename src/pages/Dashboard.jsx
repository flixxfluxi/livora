import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BuyerDashboard from './dashboards/BuyerDashboard';
import HostDashboard from './dashboards/HostDashboard';
import AgentDashboard from './dashboards/AgentDashboard';
import AdminDashboard from './dashboards/AdminDashboard';
import DashboardSidebar from '../components/DashboardSidebar';
import './Dashboard.css';

const Dashboard = () => {
  const { user, isAuthenticated, role, loading } = useAuth();

  if (loading) return <div className="loading-screen">Loading your Livora dashboard...</div>;
  if (!isAuthenticated) return <Navigate to="/login" />;

  const renderDashboard = () => {
    switch (role) {
      case 'buyer':
        return <BuyerDashboard />;
      case 'host':
        return <HostDashboard />;
      case 'agent':
        return <AgentDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <Navigate to="/" />;
    }
  };

  return (
    <div className="dashboard-root animate-fade-in">
      <DashboardSidebar />
      <main className="dashboard-main-area">
        <div className="dashboard-container">
          {renderDashboard()}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
