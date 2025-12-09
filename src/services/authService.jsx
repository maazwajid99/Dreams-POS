import { API_CONFIG, setAuthToken } from '../config/apiConfig';

export const authService = {
  login: async (username, password) => {
    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LOGIN}`, {
        method: 'POST',
        headers: {
          'accept': '*/*',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          Username: username,
          Password: password
        })
      });

      if (!response.ok) {
        throw new Error(`Login failed with status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.Success && data.Data) {
        // Save token with 7 days expiry
        setAuthToken(data.Data);
        return {
          success: true,
          token: data.Data,
          message: data.Message
        };
      } else {
        throw new Error(data.Message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        message: error.message || 'An error occurred during login'
      };
    }
  },

  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },

  getCurrentToken: () => {
    const authData = localStorage.getItem('authToken');
    if (!authData) return null;
    
    try {
      const { token, expiresAt } = JSON.parse(authData);
      if (Date.now() > expiresAt) {
        localStorage.removeItem('authToken');
        return null;
      }
      return token;
    } catch {
      return null;
    }
  },

  // Helper function to add authorization header to requests
  getAuthHeader: () => {
    const token = authService.getCurrentToken();
    return token ? { 'Authorization': `Bearer ${token}` } : {};
  }
};