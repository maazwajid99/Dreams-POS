export const API_CONFIG = {
  BASE_URL: 'http://10.10.35.190:5000/api',
  ENDPOINTS: {
    LOGIN: '/Auth/login'
  },
  TOKEN_EXPIRY_DAYS: 7
};

export const setAuthToken = (token) => {
  if (token) {
    // Set token expiration for 7 days
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + API_CONFIG.TOKEN_EXPIRY_DAYS);
    
    // Store token with expiration
    const authData = {
      token,
      expiresAt: expiryDate.getTime()
    };
    localStorage.setItem('authToken', JSON.stringify(authData));
  } else {
    localStorage.removeItem('authToken');
  }
};

export const getAuthToken = () => {
  const authData = localStorage.getItem('authToken');
  if (!authData) return null;
  
  try {
    const { token, expiresAt } = JSON.parse(authData);
    
    // Check if token is expired
    if (Date.now() > expiresAt) {
      localStorage.removeItem('authToken');
      return null;
    }
    
    return token;
  } catch (error) {
    localStorage.removeItem('authToken');
    return null;
  }
};

export const isTokenValid = () => {
  return getAuthToken() !== null;
};