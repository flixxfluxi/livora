import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Phone, ShieldCheck, User, Camera, Upload, CheckCircle2, 
  ChevronRight, ArrowLeft, Smartphone, Fingerprint, Lock
} from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import AutoText from '../components/AutoText';
import './Verification.css';

const Verification = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [role, setRole] = useState('seller'); // 'seller' or 'buyer'
  const [step, setStep] = useState(1); // 1: Phone, 2: ID, 3: Success
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  const [idFront, setIdFront] = useState(null);
  const [selfie, setSelfie] = useState(null);

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Auto-focus next
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const startPhoneVerification = () => {
    if (phoneNumber.length < 10) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
    }, 1500);
  };

  const verifyOtp = () => {
    if (otp.some(v => v === '')) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1500);
  };

  const handleFileUpload = (type) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (type === 'id') setIdFront(true);
      if (type === 'selfie') setSelfie(true);
    }, 2000);
  };

  const completeVerification = () => {
    if (!idFront || !selfie) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(3);
    }, 2000);
  };

  return (
    <div className="verification-page">
      <div className="container verification-container">
        {/* Progress Header */}
        <div className="verification-card animate-slide-up">
          <div className="card-header">
            <button className="back-btn" onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)}>
              <ArrowLeft size={20} />
            </button>
            <div className="progress-indicator">
              <div className={`progress-dot ${step >= 1 ? 'active' : ''}`}>1</div>
              <div className={`progress-line ${step >= 2 ? 'active' : ''}`}></div>
              <div className={`progress-dot ${step >= 2 ? 'active' : ''}`}>2</div>
              <div className={`progress-line ${step >= 3 ? 'active' : ''}`}></div>
              <div className={`progress-dot ${step >= 3 ? 'active' : ''}`}>3</div>
            </div>
            <div className="header-spacer"></div>
          </div>

          {step < 3 && (
            <div className="role-toggle-wrapper">
              <p className="toggle-label"><AutoText>I am verifying as a:</AutoText></p>
              <div className="role-toggle">
                <button 
                  className={role === 'seller' ? 'active' : ''} 
                  onClick={() => setRole('seller')}
                  disabled={step > 1}
                >
                  <AutoText>Seller</AutoText>
                </button>
                <button 
                  className={role === 'buyer' ? 'active' : ''} 
                  onClick={() => setRole('buyer')}
                  disabled={step > 1}
                >
                  <AutoText>Buyer</AutoText>
                </button>
              </div>
            </div>
          )}

          {/* STEP 1: PHONE */}
          {step === 1 && (
            <div className="step-content animate-fade-in">
              <div className="step-icon-main">
                <Smartphone size={48} color="var(--primary)" />
              </div>
              <h2><AutoText>Verify your phone</AutoText></h2>
              <p><AutoText>We'll send a 6-digit code to verify your account.</AutoText></p>

              {!otpSent ? (
                <div className="input-group-verify">
                  <div className="phone-input-wrapper">
                    <span className="country-code">+20</span>
                    <input 
                      type="tel" 
                      placeholder="01X XXXX XXXX" 
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                  </div>
                  <button 
                    className={`btn btn-primary verify-next-btn ${loading ? 'loading' : ''}`}
                    onClick={startPhoneVerification}
                    disabled={phoneNumber.length < 10 || loading}
                  >
                    {loading ? <span className="spinner"></span> : <AutoText>Send Code</AutoText>}
                  </button>
                </div>
              ) : (
                <div className="otp-container">
                  <div className="otp-inputs">
                    {otp.map((digit, i) => (
                      <input 
                        key={i}
                        id={`otp-${i}`}
                        type="number"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Backspace' && !digit && i > 0) {
                            document.getElementById(`otp-${i-1}`).focus();
                          }
                        }}
                      />
                    ))}
                  </div>
                  <button 
                    className={`btn btn-primary verify-next-btn ${loading ? 'loading' : ''}`}
                    onClick={verifyOtp}
                    disabled={otp.some(v => v === '') || loading}
                  >
                    {loading ? <span className="spinner"></span> : <AutoText>Verify OTP</AutoText>}
                  </button>
                  <button className="resend-link" onClick={() => setOtpSent(false)}>
                    <AutoText>Change number</AutoText>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: IDENTITY */}
          {step === 2 && (
            <div className="step-content animate-fade-in">
              <div className="step-icon-main">
                <Fingerprint size={48} color="var(--primary)" />
              </div>
              <h2><AutoText>Identity Verification</AutoText></h2>
              <p><AutoText>Please upload your National ID and a selfie to confirm your identity.</AutoText></p>

              <div className="upload-grid">
                <div className={`upload-card ${idFront ? 'success' : ''}`} onClick={() => !idFront && handleFileUpload('id')}>
                  {idFront ? <CheckCircle2 color="#10b981" /> : <Upload />}
                  <span>{idFront ? <AutoText>ID Uploaded</AutoText> : <AutoText>National ID (Front)</AutoText>}</span>
                </div>
                <div className={`upload-card ${selfie ? 'success' : ''}`} onClick={() => !selfie && handleFileUpload('selfie')}>
                  {selfie ? <CheckCircle2 color="#10b981" /> : <Camera />}
                  <span>{selfie ? <AutoText>Selfie Taken</AutoText> : <AutoText>Live Selfie</AutoText>}</span>
                </div>
              </div>

              <div className="trust-info-banner">
                <Lock size={16} />
                <span><AutoText>Your data is encrypted and used only for verification.</AutoText></span>
              </div>

              <button 
                className={`btn btn-primary verify-next-btn ${loading ? 'loading' : ''}`}
                onClick={completeVerification}
                disabled={!idFront || !selfie || loading}
              >
                {loading ? <span className="spinner"></span> : <AutoText>Complete Verification</AutoText>}
              </button>
            </div>
          )}

          {/* STEP 3: SUCCESS */}
          {step === 3 && (
            <div className="step-content animate-fade-in success-step">
              <div className="success-badge-wrapper">
                <div className="badge-outer">
                  <div className="badge-inner">
                    <ShieldCheck size={64} color="white" fill="white" />
                  </div>
                </div>
                <div className="confetti-effect"></div>
              </div>

              <h2><AutoText>{role === 'seller' ? 'Verified Seller unlocked!' : 'Trusted Buyer unlocked!'}</AutoText></h2>
              <p>
                <AutoText>
                  {role === 'seller' 
                    ? 'You can now post listings and receive bookings. Your listings will have the verified badge.' 
                    : 'You can now book properties safely. Hosts see you as a trusted community member.'}
                </AutoText>
              </p>

              <div className="success-features">
                <div className="feature-item">
                  <CheckCircle2 size={18} color="#10b981" />
                  <span><AutoText>Enhanced search visibility</AutoText></span>
                </div>
                <div className="feature-item">
                  <CheckCircle2 size={18} color="#10b981" />
                  <span><AutoText>Direct WhatsApp communication</AutoText></span>
                </div>
                <div className="feature-item">
                  <CheckCircle2 size={18} color="#10b981" />
                  <span><AutoText>Priority support access</AutoText></span>
                </div>
              </div>

              <button className="btn btn-primary verify-next-btn" onClick={() => navigate(role === 'seller' ? '/host' : '/')}>
                <AutoText>Go to Dashboard</AutoText>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Verification;
