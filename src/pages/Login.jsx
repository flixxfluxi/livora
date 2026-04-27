import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AutoText from '../components/AutoText';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    login(email, password);
    setTimeout(() => {
      navigate('/');
    }, 500);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
          <span><AutoText>Back</AutoText></span>
        </button>
        
        <div className="login-header">
          <h1><AutoText>Welcome Back</AutoText></h1>
          <p><AutoText>Sign in to unlock full features, or continue browsing.</AutoText></p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label><AutoText>Email Address</AutoText></label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon" />
              <input 
                type="email" 
                placeholder="hello@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label><AutoText>Password</AutoText></label>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon" />
              <input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" />
              <span><AutoText>Remember me</AutoText></span>
            </label>
            <a href="#" className="forgot-password"><AutoText>Forgot password?</AutoText></a>
          </div>

          <button type="submit" className="btn btn-primary login-btn"><AutoText>Sign In</AutoText></button>
        </form>

        <div className="login-footer">
          <p><AutoText>Don't have an account?</AutoText> <Link to="/login" className="signup-link"><AutoText>Sign up</AutoText></Link></p>
          <div className="continue-browsing">
            <Link to="/"><AutoText>Continue browsing without logging in</AutoText></Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
