import { useEffect, useState } from 'react';
import { api } from '../lib/api';

type Servicio = { id: number; nombre: string };

export default function NewReserva() {
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [servicioId, setServicioId] = useState<number | ''>('');
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [disponibles, setDisponibles] = useState<string[]>([]);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    // cargar servicios reales; si no hay, semillar y reintentar
    async function loadServicios() {
      try {
        const r = await api.get('/servicios');
        const list = (r.data || []) as Servicio[];
        if (list.length === 0) {
          try {
            await api.post('/seed/servicios');
            const r2 = await api.get('/servicios');
            setServicios((r2.data || []) as Servicio[]);
          } catch {
            setServicios([]);
          }
        } else {
          setServicios(list);
        }
      } catch {
        setServicios([]);
      }
    }
    loadServicios();
  }, []);

  useEffect(() => {
    if (!fecha) return setDisponibles([]);
    const fallback = ['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00'];
    api.get('/reservas/disponibles', { params: { fecha } })
      .then(res => {
        const list = res.data?.disponibles || [];
        setDisponibles(list.length > 0 ? list : fallback);
      })
      .catch(()=> setDisponibles(fallback));
  }, [fecha]);

  async function crear(e: React.FormEvent) {
    e.preventDefault();
    setMsg('');
    setErr('');
    if (!fecha || !hora || !servicioId) {
      setErr('Completa todos los campos');
      return;
    }
    try {
      const { data } = await api.post('/reservas', { fecha, hora, servicioId: Number(servicioId) });
      setMsg('Reserva confirmada');
    } catch (e: any) {
      setErr(e?.response?.data?.message || 'No se pudo crear la reserva');
    }
  }

  return (
    <main className="min-h-screen pt-20 max-w-md mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-4">Nueva reserva</h2>
      {msg && <div className="mb-3 text-green-700">{msg}</div>}
      {err && <div className="mb-3 text-red-700">{err}</div>}
      <form onSubmit={crear} className="space-y-3">
        <input type="date" value={fecha} onChange={e=>setFecha(e.target.value)} className="w-full border rounded-md px-3 py-2" required />
        <select value={hora} onChange={e=>setHora(e.target.value)} className="w-full border rounded-md px-3 py-2" required>
          <option value="">Selecciona hora</option>
          {disponibles.map(h => <option key={h} value={h}>{h}</option>)}
        </select>
        <select value={servicioId} onChange={e=>setServicioId(Number(e.target.value))} className="w-full border rounded-md px-3 py-2" required>
          <option value="">Servicio</option>
          {servicios.map(s => (
            <option key={s.id} value={s.id}>{s.nombre}</option>
          ))}
        </select>
        <button className="w-full bg-slate-900 text-white rounded-md py-2">Reservar</button>
      </form>
    </main>
  );
}


