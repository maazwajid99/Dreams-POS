import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);

  // Check for existing auth token on initial load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = authService.getCurrentToken();
        if (token) {
          // You can fetch user data here if needed
          const storedUser = localStorage.getItem('user');
          if (storedUser) {
            setUser(JSON.parse(storedUser));
          } else {
            // If no user data stored, set basic user info
            setUser({ isAuthenticated: true });
          }
        }
      } catch (error) {
        console.error('Auth check error:', error);
        authService.logout();
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = useCallback(async (email, password) => {
    setAuthLoading(true);
    try {
      const result = await authService.login(email, password);
      
      if (result.success) {
        const userData = { 
          email, 
          name: email.split('@')[0],
          role: 'Admin',
          token: result.token,
          isAuthenticated: true
        };
        
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        return { success: true, data: userData };
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        message: error.message || 'Login failed. Please check your credentials.' 
      };
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
    localStorage.removeItem('user');
  }, []);

  const initiateForgotPassword = (email) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem('resetEmail', email);
        localStorage.setItem('resetOTP', '1234');
        resolve(true);
      }, 1000);
    });
  };

  const verifyOTP = (otp) => {
    const storedOTP = localStorage.getItem('resetOTP');
    return otp === storedOTP;
  };

  const resetPassword = (newPassword) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.removeItem('resetOTP');
        localStorage.removeItem('resetEmail');
        resolve(true);
      }, 1000);
    });
  };

  const value = {
    user,
    login,
    logout,
    loading,
    authLoading,
    isAuthenticated: !!user?.isAuthenticated,
    initiateForgotPassword,
    verifyOTP,
    resetPassword,
    getAuthHeader: authService.getAuthHeader,
    getToken: authService.getCurrentToken
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};