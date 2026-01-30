import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import LoginPage from '../pages/login/LoginPage';
import HomePage from '../pages/home/HomePage';
import RegisterUserPage from '../pages/register/RegisterUserPage';

export default function AppRoutes() {
  return (
    <Routes>
      {/* inicia SEMPRE no login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterUserPage />} />

      {/* após login */}
      <Route path="/home" element={<HomePage />} />
    </Routes>
  );
}