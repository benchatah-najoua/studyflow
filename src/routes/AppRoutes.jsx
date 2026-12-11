
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Components
import ProtectedRoute from '../components/ProtectedRoute';
import PublicRoute from '../components/PublicRoute';
import Layout from '../components/Layout';

// Pages
import Login from '../pages/Login';
import Register from '../pages/Register';
import ForgotPassword from '../pages/ForgotPassword';

import Dashboard from '../pages/Dashboard';
import Subjects from '../pages/Subjects';
import Tasks from '../pages/Tasks';
import Notes from '../pages/Notes';
import About from '../pages/About';

export default function AppRoutes() {

  return (

    <Routes>

      {/* Routes publiques */}
      <Route element={<PublicRoute />}>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

      </Route>

      {/* Routes protégées */}
      <Route element={<ProtectedRoute />}>

        <Route element={<Layout />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/matieres"
            element={<Subjects />}
          />

          <Route
            path="/taches"
            element={<Tasks />}
          />

          <Route
            path="/notes"
            element={<Notes />}
          />

          <Route
            path="/about"
            element={<About />}
          />

        </Route>

      </Route>

      {/* Page par défaut */}
      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />

      {/* Page inconnue */}
      <Route
        path="*"
        element={<Navigate to="/dashboard" replace />}
      />

    </Routes>

  );

}
