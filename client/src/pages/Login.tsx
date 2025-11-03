import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      nav('/');
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold">Iniciar sesión</h2>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        <form onSubmit={onSubmit} className="mt-4 space-y-3">
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="Email" className="w-full border rounded-md px-3 py-2" />
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Contraseña" className="w-full border rounded-md px-3 py-2" />
          <button disabled={loading} className="w-full bg-slate-900 text-white rounded-md py-2">
            {loading ? 'Ingresando...' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  );
}


