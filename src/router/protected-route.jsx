import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  // Mengecek keberadaan token di localStorage
  const isAuthenticated = localStorage.getItem("token") !== null;

  // Jika tidak terautentikasi, arahkan ke halaman login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Jika terautentikasi, tampilkan konten yang diinginkan
  return children;
};

export default ProtectedRoute;