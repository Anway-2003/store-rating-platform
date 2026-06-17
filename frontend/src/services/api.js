import axios from 'axios';

// 1. Create a centralized Axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // No more typing this out everywhere!
});

// 2. Add a Request Interceptor
api.interceptors.request.use(
  (config) => {
    // Check if we have a token stored from when the user logged in
    const token = localStorage.getItem('token');
    
    // If a token exists, automatically attach it to the Authorization header
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;