import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ForgetPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  
  const { initiateForgotPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      await initiateForgotPassword(email);
      setMessage('OTP has been sent to your email');
      setTimeout(() => {
        navigate('/two-step-verification');
      }, 2000);
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-wrapper">
      <div className="account-content">
        <div className="row login-wrapper m-0">
          <div className="col-lg-6 p-0">
            <div className="login-content">
              <form onSubmit={handleSubmit}>
                <div className="login-userset">
                  <div className="login-logo logo-normal">
                    <img src="assets/img/logo.svg" alt="img" />
                  </div>
                  <Link to="/" className="login-logo logo-white">
                    <img src="assets/img/logo-white.svg" alt="Img" />
                  </Link>
                  
                  <div className="login-userheading">
                    <h3>Forgot password?</h3>
                    <h4>
                      If you forgot your password, well, then we'll email you
                      instructions to reset your password.
                    </h4>
                  </div>
                  
                  {message && (
                    <div className="alert alert-success alert-dismissible fade show" role="alert">
                      {message}
                    </div>
                  )}
                  
                  {error && (
                    <div className="alert alert-danger alert-dismissible fade show" role="alert">
                      {error}
                      <button type="button" className="btn-close" onClick={() => setError('')}></button>
                    </div>
                  )}
                  
                  <div className="mb-3">
                    <label className="form-label">
                      Email <span className="text-danger"> *</span>
                    </label>
                    <div className="input-group">
                      <input
                        type="email"
                        className="form-control border-end-0"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      <span className="input-group-text border-start-0">
                        <i className="ti ti-mail" />
                      </span>
                    </div>
                  </div>
                  
                  <div className="form-login">
                    <button 
                      type="submit" 
                      className="btn btn-login"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Sending...
                        </>
                      ) : 'Send OTP'}
                    </button>
                  </div>
                  
                  <div className="signinform text-center">
                    <h4>
                      Return to
                      <Link to="/login" className="hover-a"> login </Link>
                    </h4>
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
                src="assets/img/authentication/authentication-03.svg"
                alt="img"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}