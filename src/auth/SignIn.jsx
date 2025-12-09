import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false); // State to toggle password visibility

  const { login, authLoading } = useAuth();
  const navigate = useNavigate();

  // Check if user credentials are in localStorage on initial load
  useEffect(() => {
    const savedEmail = localStorage.getItem('email');
    const savedPassword = localStorage.getItem('password');
    if (savedEmail && savedPassword) {
      setEmail(savedEmail);
      setPassword(savedPassword);
      setRememberMe(true); // If credentials exist, assume remember me was checked
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(email, password);
      
      if (result.success) {
        if (rememberMe) {
          // Save credentials to localStorage if "Remember me" is checked
          localStorage.setItem('email', email);
          localStorage.setItem('password', password);
        } else {
          // Clear credentials from localStorage if "Remember me" is unchecked
          localStorage.removeItem('email');
          localStorage.removeItem('password');
        }
        navigate('/dashboard');
      } else {
        setError(result.message || 'Invalid email or password');
      }
    } catch (err) {
      setError(err.message || 'An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  const handleRememberMeChange = (e) => {
    setRememberMe(e.target.checked);
  };

  const isLoading = loading || authLoading;

  const togglePasswordVisibility = () => {
    setPasswordVisible((prevState) => !prevState); // Toggle password visibility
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
                    <h3>Sign In</h3>
                    <h4>Access the Dreamspos panel using your email and passcode.</h4>
                  </div>
                  
                  {error && (
                    <div className="alert alert-danger alert-dismissible fade show" role="alert">
                      {error}
                      <button type="button" className="btn-close" onClick={() => setError('')}></button>
                    </div>
                  )}
                  
                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <div className="input-group">
                      <input
                        type="email"
                        className="form-control border-end-0"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isLoading}
                      />
                      <span className="input-group-text border-start-0">
                        <i className="ti ti-mail" />
                      </span>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <div className="pass-group">
                      <input
                        type={passwordVisible ? "text" : "password"} // Conditionally show/hide password
                        className="pass-input form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={isLoading}
                      />
                      <span 
                        className={`ti toggle-password ${passwordVisible ? 'ti-eye' : 'ti-eye-off'} text-gray-9`} 
                        onClick={togglePasswordVisibility} // Toggle visibility on click
                      />
                    </div>
                  </div>
                  
                  <div className="form-login authentication-check">
                    <div className="row">
                      <div className="col-6">
                        <div className="custom-control custom-checkbox">
                          <label className="checkboxs ps-4 mb-0 pb-0 line-height-1">
                            <input
                              type="checkbox"
                              checked={rememberMe}
                              onChange={handleRememberMeChange}
                              disabled={isLoading}
                            />
                            <span className="checkmarks" />
                            Remember me
                          </label>
                        </div>
                      </div>
                      <div className="col-6 text-end">
                        <Link to="/forgot-password" className="forgot-link">
                          Forgot Password?
                        </Link>
                      </div>
                    </div>
                  </div>
                  
                  <div className="form-login">
                    <button 
                      type="submit" 
                      className="btn btn-login"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Signing In...
                        </>
                      ) : 'Sign In'}
                    </button>
                  </div>
                  
                  <div className="signinform">
                    <h4>
                      New on our platform?
                      <Link to="/register" className="hover-a"> Create an account</Link>
                    </h4>
                  </div>
                  
             
                  
                  <div className="form-sociallink">
                   
                    <div className="my-4 d-flex justify-content-center align-items-center copyright-text">
                      <p>Copyright © 2025 DreamsPOS</p>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
          
          <div className="col-lg-6 p-0">
            <div className="login-img">
              <img
                src="assets/img/authentication/authentication-01.svg"
                alt="img"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
