import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav className="fixed top-0 inset-x-0 bg-white/80 backdrop-blur border-b border-slate-200 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="font-semibold text-slate-800">Reservas</Link>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link to="/reservas/nueva" className="text-slate-700 hover:text-slate-900">Nueva</Link>
              <Link to="/" className="text-slate-700 hover:text-slate-900">Mis reservas</Link>
              {user.rol === 'ADMIN' && (
                <Link to="/admin" className="text-slate-700 hover:text-slate-900">Admin</Link>
              )}
              <button onClick={logout} className="ml-2 px-3 py-1.5 rounded-md bg-slate-900 text-white">Salir</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-slate-700 hover:text-slate-900">Login</Link>
              <Link to="/register" className="px-3 py-1.5 rounded-md bg-slate-900 text-white">Registrarse</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}


