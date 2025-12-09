import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function TwoStepVerification() {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(300); // 5 minutes
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const inputRefs = useRef([]);
  const { verifyOTP } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleChange = (index, value) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input
    if (value && index < 3) {
      inputRefs.current[index + 1].focus();
    }

    // Auto submit when last digit entered
    if (index === 3 && value) {
      const otpValue = newOtp.join('');
      if (otpValue.length === 4) {
        handleSubmit(otpValue);
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = async (otpValue = otp.join('')) => {
    if (otpValue.length !== 4) {
      setError('Please enter complete OTP');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const isValid = verifyOTP(otpValue);
      if (isValid) {
        navigate('/reset-password');
      } else {
        setError('Invalid OTP. Please try again.');
      }
    } catch (err) {
      setError('Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resendOTP = () => {
    // Implement resend OTP logic
    setTimer(300);
    setOtp(['', '', '', '']);
    inputRefs.current[0].focus();
    // Call API to resend OTP
  };

  return (
    <div className="main-wrapper">
      <div className="account-content">
        <div className="row login-wrapper m-0">
          <div className="col-lg-6 p-0">
            <div className="login-content">
              <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
                <div className="login-userset">
                  <div className="login-logo logo-normal">
                    <img src="assets/img/logo.svg" alt="img" />
                  </div>
                  <Link to="/" className="login-logo logo-white">
                    <img src="assets/img/logo-white.svg" alt="Img" />
                  </Link>
                  
                  <div>
                    <div className="login-userheading">
                      <h3>Email OTP Verification</h3>
                      <h4>
                        OTP sent to your Email Address
                      </h4>
                    </div>
                    
                    {error && (
                      <div className="alert alert-danger alert-dismissible fade show" role="alert">
                        {error}
                        <button type="button" className="btn-close" onClick={() => setError('')}></button>
                      </div>
                    )}
                    
                    <div className="text-center otp-input">
                      <div className="d-flex align-items-center mb-3 justify-content-center">
                        {[0, 1, 2, 3].map((index) => (
                          <input
                            key={index}
                            ref={(el) => (inputRefs.current[index] = el)}
                            type="text"
                            className="rounded w-15 py-sm-3 py-2 text-center fs-26 fw-bold me-3"
                            value={otp[index]}
                            onChange={(e) => handleChange(index, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            maxLength={1}
                            style={{ width: '60px', height: '60px' }}
                          />
                        ))}
                      </div>
                      
                      <div>
                        <div className="badge bg-danger-transparent mb-3">
                          <p className="d-flex align-items-center justify-content-center">
                            <i className="ti ti-clock me-1" />
                            {formatTime(timer)}
                          </p>
                        </div>
                        
                        <div className="mb-3 d-flex justify-content-center">
                          <p className="text-gray-9">
                            Didn't get the OTP?{' '}
                            <button
                              type="button"
                              className="btn btn-link text-primary p-0"
                              onClick={resendOTP}
                              disabled={timer > 0}
                            >
                              Resend OTP {timer > 0 && `(${formatTime(timer)})`}
                            </button>
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <button 
                        type="submit" 
                        className="btn btn-primary w-100"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Verifying...
                          </>
                        ) : 'Verify & Proceed'}
                      </button>
                    </div>
                  </div>
                  
                  <div className="my-4 d-flex justify-content-center align-items-center copyright-text">
                    <p>Copyright © 2025 DreamsPOS</p>
                  </div>
                </div>
              </form>
            </div>
          </div>
          
          <div className="col-lg-6 p-0">
            <div className="login-img">
              <img
                src="assets/img/authentication/authentication-06.svg"
                alt="img"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}