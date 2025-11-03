import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import NewReserva from './pages/NewReserva';
import Admin from './pages/Admin';
import { useAuth } from './context/AuthContext';
import RootLayout from './layouts/RootLayout';

function Private({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="pt-20 p-4">Cargando...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function AdminOnly({ children }: { children: JSX.Element }) {
  const { user } = useAuth();
  if (user?.rol !== 'ADMIN') return <Navigate to="/" replace />;
  return children;
}

export const routerConfig = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <Private><Dashboard /></Private> },
      { path: '/login', element: <Login /> },
      { path: '/register', element: <Register /> },
      { path: '/reservas/nueva', element: <Private><NewReserva /></Private> },
      { path: '/admin', element: <Private><AdminOnly><Admin /></AdminOnly></Private> },
    ],
  },
]);


