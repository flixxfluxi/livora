import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Search from './pages/Search';
import ListingDetails from './pages/ListingDetails';
import Messages from './pages/Messages';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Host from './pages/Host';
import Verification from './pages/Verification';
import './App.css';

const AppLayout = () => {
  const location = useLocation();
  const hideNavFooter = ['/login'].includes(location.pathname);
  const hideDashboardNav = location.pathname.startsWith('/dashboard');

  return (
    <div className="app-container">
      {!hideNavFooter && <Navbar />}
      <main className="main-content">
        <Routes>
          {/* PUBLIC MARKETPLACE */}
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Search />} />
          <Route path="/search" element={<Search />} />
          <Route path="/listing/:id" element={<ListingDetails />} />
          <Route path="/property/:id" element={<ListingDetails />} />
          
          {/* AUTH */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Login />} />
          
          {/* PLATFORM */}
          <Route path="/messages" element={<Messages />} />
          <Route path="/host" element={<Host />} />
          <Route path="/verify" element={<Verification />} />
          
          {/* ROLE DASHBOARDS */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/*" element={<Dashboard />} />
        </Routes>
      </main>
      {!hideNavFooter && !hideDashboardNav && <Footer />}
      {!hideNavFooter && <BottomNav />}
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
