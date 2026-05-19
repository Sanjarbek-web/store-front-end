import React from 'react';
import { Navigate } from 'react-router-dom';

function getTokenPayload() {
  const token = localStorage.getItem('token');

  if (!token) return null;

  try {
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}

export default function ProtectedRoute({ children, adminOnly = false }) {
  const payload = getTokenPayload();

  if (!payload) {
    return <Navigate to="/" replace />;
  }

  if (adminOnly && payload.role !== 'admin') {
    return <Navigate to="/home" replace />;
  }

  return children;
}