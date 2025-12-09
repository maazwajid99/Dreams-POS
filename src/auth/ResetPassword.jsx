import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ResetPassword() {
  const [passwords, setPasswords] = useState({
    newPassword: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswords(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (passwords.newPassword !== passwords.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (passwords.newPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);

    try {
      await resetPassword(passwords.newPassword);
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err) {
      setError('Failed to reset password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="main-wrapper">
        <div className="account-content">
          <div className="row login-wrapper m-0">
            <div className="col-lg-6 p-0">
              <div className="login-content">
                <div className="login-userset">
                  <div className="login-logo logo-normal">
                    <img src="assets/img/logo.svg" alt="img" />
                  </div>
                  
                  <div className="login-userheading text-center">
                    <div className="success-animation mb-4">
                      <i className="ti ti-circle-check text-success" style={{ fontSize: '4rem' }}></i>
                    </div>
                    <h3>Password Reset Successful!</h3>
                    <h4>
                      Your password has been successfully reset. Redirecting to login page...
                    </h4>
                  </div>
                  
                  <div className="signinform text-center mt-4">
                    <h4>
                      Go to{' '}
                      <Link to="/login" className="hover-a"> Login </Link>
                    </h4>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-6 p-0">
              <div className="login-img">
                <img
                  src="assets/img/authentication/authentication-05.svg"
                  alt="img"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
                    <h3>Reset password?</h3>
                    <h4>
                      Enter New Password & Confirm Password to get inside
                    </h4>
                  </div>
                  
                  {error && (
                    <div className="alert alert-danger alert-dismissible fade show" role="alert">
                      {error}
                      <button type="button" className="btn-close" onClick={() => setError('')}></button>
                    </div>
                  )}
                  
                  <div className="mb-3">
                    <label className="form-label">
                      New Password <span className="text-danger"> *</span>
                    </label>
                    <div className="pass-group">
                      <input
                        type="password"
                        name="newPassword"
                        className="pass-inputs form-control"
                        value={passwords.newPassword}
                        onChange={handleChange}
                        required
                      />
                      <span className="ti toggle-passwords ti-eye-off text-gray-9" />
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">
                      Confirm Password <span className="text-danger"> *</span>
                    </label>
                    <div className="pass-group">
                      <input
                        type="password"
                        name="confirmPassword"
                        className="pass-inputa form-control"
                        value={passwords.confirmPassword}
                        onChange={handleChange}
                        required
                      />
                      <span className="ti toggle-passworda ti-eye-off text-gray-9" />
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
                          Resetting...
                        </>
                      ) : 'Reset Password'}
                    </button>
                  </div>
                  
                  <div className="signinform text-center">
                    <h4>
                      Return to{' '}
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
                src="assets/img/authentication/authentication-05.svg"
                alt="img"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}