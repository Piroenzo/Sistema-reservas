import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { routerConfig } from './router';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={routerConfig} />
    </AuthProvider>
  );
}


