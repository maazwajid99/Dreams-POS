import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="main-wrapper">
      <div className="error-box">
        <div className="error-box-img">
          <img src="assets/img/error-01.png" alt="img" />
        </div>
        <h3 className="h2 mb-3">Oops! Page not found</h3>
        <p className="h4 font-weight-normal">
          The page you requested was not found.
        </p>
        <div className="back-button">
          <Link to="/dashboard" className="btn btn-primary">
            Back to Dashboard
          </Link>
          <Link to="/login" className="btn ms-2 btn-outline-primary">
            Go to Login
          </Link>
        </div>
      </div>
    </div>
  );
}