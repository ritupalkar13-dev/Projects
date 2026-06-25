import React from 'react';
import { Route, Routes } from 'react-router-dom';  
import Login from '../pages/Login';
import PublicRoute from './PublicRoute';
import ProtectedRoute from './ProtectedRoute';
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/profile.jsx';
import Assets from '../pages/Assets_List';
import Maintainces from '../pages/Maintainces';
import NotFound from '../pages/NotFound';

const AppRoutes = () => {
  return (
    <Routes> 
      <Route path='/' element={<PublicRoute />}>
        <Route index element={<Login />} />
      </Route>
      <Route path='/' element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/assets-list" element={<Assets />} />
        <Route path="/maintainces" element={<Maintainces />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
