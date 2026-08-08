// src/utils/axiosConfig.js
import axios from 'axios';

// Instance utama
const axiosInstancePrimary = axios.create({
  baseURL: 'https://api.rsudrtnotopuro.co.id', // API endpoint rsud & Login SSO
});

// Interceptor request untuk axiosInstancePrimary
axiosInstancePrimary.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Instance sekunder
export const axiosInstanceSecondary = axios.create({
  baseURL: 'https://helpdesk-it.rsudrtnotopuro.co.id/rest/api', // API endpoint production
  // baseURL: 'http://localhost/rest/api', // API endpoint   staging
});

export default axiosInstancePrimary;
