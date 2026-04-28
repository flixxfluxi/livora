import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  getAuth, onAuthStateChanged, 
  createUserWithEmailAndPassword, signInWithEmailAndPassword, 
  signOut, updateProfile 
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Listen to Firebase auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Fetch user profile from Firestore
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUser({
              uid: firebaseUser.uid,
              id: firebaseUser.uid,
              email: firebaseUser.email,
              name: userData.name || firebaseUser.displayName || firebaseUser.email.split('@')[0],
              role: userData.role || 'buyer',
              verified: userData.verified || false,
              createdAt: userData.createdAt,
            });
          } else {
            // Firestore doc doesn't exist yet (edge case) — create it
            const fallbackData = {
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
              role: 'buyer',
              verified: false,
              createdAt: serverTimestamp(),
            };
            await setDoc(doc(db, 'users', firebaseUser.uid), fallbackData);
            setUser({ ...fallbackData, id: firebaseUser.uid });
          }
        } catch (err) {
          console.error('Error fetching user data:', err);
          // Fallback to basic auth data if Firestore fails
          setUser({
            uid: firebaseUser.uid,
            id: firebaseUser.uid,
            email: firebaseUser.email,
            name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
            role: 'buyer',
            verified: false,
          });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Register new user
  const register = async (name, email, password, role = 'buyer') => {
    setAuthError(null);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: name });

      // Create user document in Firestore
      const userData = {
        uid: cred.user.uid,
        name,
        email,
        role,
        verified: false,
        createdAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'users', cred.user.uid), userData);
      return { success: true };
    } catch (err) {
      console.error('Registration error:', err);
      const msg = err.code === 'auth/email-already-in-use' 
        ? 'This email is already registered.'
        : err.code === 'auth/weak-password'
        ? 'Password must be at least 6 characters.'
        : err.code === 'auth/invalid-email'
        ? 'Please enter a valid email address.'
        : 'Registration failed. Please try again.';
      setAuthError(msg);
      return { success: false, error: msg };
    }
  };

  // Login
  const login = async (email, password) => {
    setAuthError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { success: true };
    } catch (err) {
      console.error('Login error:', err);
      const msg = err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential'
        ? 'Invalid email or password.'
        : 'Login failed. Please try again.';
      setAuthError(msg);
      return { success: false, error: msg };
    }
  };

  // Logout
  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  // Saved properties (per-user via localStorage keyed by uid)
  const getSavedKey = () => user ? `livora_saved_${user.uid}` : 'livora_saved_guest';
  
  const [savedProperties, setSavedProperties] = useState([]);

  useEffect(() => {
    if (user) {
      try {
        const saved = localStorage.getItem(getSavedKey());
        setSavedProperties(saved ? JSON.parse(saved) : []);
      } catch { setSavedProperties([]); }
    } else {
      setSavedProperties([]);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(getSavedKey(), JSON.stringify(savedProperties));
    }
  }, [savedProperties, user]);

  const toggleSavedProperty = (propertyId) => {
    setSavedProperties(prev => 
      prev.includes(propertyId) ? prev.filter(id => id !== propertyId) : [...prev, propertyId]
    );
  };

  const isSaved = (propertyId) => savedProperties.includes(propertyId);

  const role = user?.role || 'guest';

  return (
    <AuthContext.Provider value={{ 
      user, login, logout, register, loading, authError, setAuthError,
      savedProperties, toggleSavedProperty, isSaved,
      isAuthenticated: !!user,
      role,
      isBuyer: role === 'buyer',
      isHost: role === 'host',
      isAgent: role === 'agent',
      isAdmin: role === 'admin'
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
