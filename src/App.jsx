import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import '../public/assets/css/bootstrap.min.css';
import '../public/assets/css/style.css';
import '../public/assets/css/feather.css';
import '../public/assets/css/animate.css';
import '../public/assets/css/plyr.css';

import SignIn from "./auth/SignIn";
import TwoStepVerification from "./auth/TwoStepVarification";
import ForgetPassword from "./auth/ForgetPassword";
import ResetPassword from "./auth/ResetPassword";
import Dashboard from "./pages/Dashboard/Dashboard";
import NotFound from "./auth/NotFound";
import ProtectedRoute from "./auth/ProtectedRoute";

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={!user ? <SignIn /> : <Navigate to="/dashboard" />} />
      <Route path="/forgot-password" element={<ForgetPassword />} />
      <Route path="/two-step-verification" element={<TwoStepVerification />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      
      {/* Protected Routes */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      
      {/* Default Route */}
      <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
      
      {/* 404 Route - Must be last */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;