import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Empêche un utilisateur connecté d'accéder à Login / Register
export default function PublicRoute() {
  const user = useSelector((s) => s.auth.currentUser);
  if (user) return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}
