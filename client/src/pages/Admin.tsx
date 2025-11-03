import { useEffect, useState } from 'react';
import { api } from '../lib/api';

type Reserva = { id: number; fecha: string; hora: string; usuario: { nombre: string }, servicio: { nombre: string } };

export default function Admin() {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/reservas')
      .then(res => setReservas(res.data))
      .catch(()=> setError('No autorizado o error de servidor'));
  }, []);

  return (
    <main className="min-h-screen pt-20 max-w-5xl mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-4">Admin - Reservas</h2>
      {error && <p className="text-red-600">{error}</p>}
      <div className="grid gap-3">
        {reservas.map(r => (
          <div key={r.id} className="bg-white rounded-lg border p-4">
            <div className="font-medium">{r.servicio?.nombre}</div>
            <div className="text-sm text-slate-600">{new Date(r.fecha).toLocaleDateString()} {r.hora} — {r.usuario?.nombre}</div>
          </div>
        ))}
      </div>
    </main>
  );
}


