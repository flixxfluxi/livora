import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already "logged in" via localStorage
    try {
      const savedUser = localStorage.getItem('livoraUser');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.error('Failed to parse user data:', e);
      localStorage.removeItem('livoraUser');
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Simulated login success with role detection
    let role = 'buyer';
    if (email.toLowerCase().includes('admin')) role = 'admin';
    else if (email.toLowerCase().includes('agent')) role = 'agent';
    else if (email.toLowerCase().includes('host') || email.toLowerCase().includes('owner')) role = 'host';

    const userData = { 
      email, 
      name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1), 
      id: email.replace(/[^a-zA-Z0-9]/g, '_'),
      role: role
    };
    setUser(userData);
    localStorage.setItem('livoraUser', JSON.stringify(userData));
    return true;
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem('livoraUser');
  };

  const [savedProperties, setSavedProperties] = useState(() => {
    try {
      const saved = localStorage.getItem('livoraSaved');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to parse saved properties:', e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('livoraSaved', JSON.stringify(savedProperties));
  }, [savedProperties]);

  const toggleSavedProperty = (propertyId) => {
    setSavedProperties(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId) 
        : [...prev, propertyId]
    );
  };

  const isSaved = (propertyId) => savedProperties.includes(propertyId);

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      loading, 
      savedProperties,
      toggleSavedProperty,
      isSaved,
      isAuthenticated: !!user,
      role: user?.role || 'guest',
      isBuyer: user?.role === 'buyer',
      isHost: user?.role === 'host',
      isAgent: user?.role === 'agent',
      isAdmin: user?.role === 'admin'
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
