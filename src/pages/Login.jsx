import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowLeft, User, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { login, register, authError, setAuthError, loading: authLoading } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('buyer');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setAuthError(null);

    let result;
    if (isRegister) {
      result = await register(name, email, password, role);
    } else {
      result = await login(email, password);
    }

    setSubmitting(false);
    if (result?.success) {
      navigate('/dashboard');
    }
  };

  const toggleMode = () => {
    setIsRegister(!isRegister);
    setAuthError(null);
  };

  return (
    <div className="login-page">
      <div className="login-visual">
        <div className="login-visual-content">
          <div className="lv-logo">LIVORA</div>
          <h2>Egypt's Premier Luxury<br />Real Estate Platform</h2>
          <p>Verified listings. Premium experiences. Secure communication.</p>
          <div className="lv-stats">
            <div><strong>500+</strong><span>Properties</span></div>
            <div><strong>2,400+</strong><span>Users</span></div>
            <div><strong>98%</strong><span>Satisfaction</span></div>
          </div>
        </div>
      </div>
      <div className="login-form-side">
        <div className="login-container">
          <button className="back-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={20} />
            <span>Back</span>
          </button>
          
          <div className="login-header">
            <h1>{isRegister ? 'Create Account' : 'Welcome Back'}</h1>
            <p>{isRegister ? 'Join Livora to access exclusive properties.' : 'Sign in to your Livora account.'}</p>
          </div>

          {authError && (
            <div className="auth-error animate-slide-up">
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            {isRegister && (
              <div className="form-group">
                <label>Full Name</label>
                <div className="input-with-icon">
                  <User size={18} className="input-icon" />
                  <input type="text" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
              </div>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <input type="email" placeholder="hello@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
                <button type="button" className="toggle-pw" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {isRegister && (
              <div className="form-group">
                <label>I am a</label>
                <div className="role-selector">
                  {[
                    { val: 'buyer', label: 'Buyer', desc: 'Looking for properties' },
                    { val: 'host', label: 'Host', desc: 'Listing my property' },
                    { val: 'agent', label: 'Agent', desc: 'Managing listings' },
                  ].map(r => (
                    <button key={r.val} type="button" className={`role-option ${role === r.val ? 'active' : ''}`} onClick={() => setRole(r.val)}>
                      <strong>{r.label}</strong>
                      <span>{r.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button type="submit" className="btn btn-primary login-btn" disabled={submitting}>
              {submitting ? <span className="spinner"></span> : (isRegister ? 'Create Account' : 'Sign In')}
            </button>
          </form>

          <div className="login-footer">
            <p>
              {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button className="switch-link" onClick={toggleMode}>
                {isRegister ? 'Sign In' : 'Create Account'}
              </button>
            </p>
            <div className="continue-browsing">
              <Link to="/">Continue browsing without account</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
