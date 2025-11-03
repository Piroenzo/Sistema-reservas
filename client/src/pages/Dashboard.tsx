import { useEffect, useState } from 'react';
import { api } from '../lib/api';

type Reserva = { id: number; fecha: string; hora: string; servicio: { nombre: string } };

export default function Dashboard() {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reservas').then(res => setReservas(res.data)).finally(()=>setLoading(false));
  }, []);

  return (
    <main className="min-h-screen pt-20 max-w-5xl mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-4">Mis reservas</h2>
      {loading ? (
        <p>Cargando...</p>
      ) : (
        <div className="grid gap-3">
          {reservas.map(r => (
            <div key={r.id} className="bg-white rounded-lg border p-4">
              <div className="font-medium">{r.servicio?.nombre}</div>
              <div className="text-sm text-slate-600">{new Date(r.fecha).toLocaleDateString()} {r.hora}</div>
            </div>
          ))}
          {reservas.length === 0 && <p className="text-slate-600">Aún no tienes reservas.</p>}
        </div>
      )}
    </main>
  );
}


