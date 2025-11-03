import { validationResult } from 'express-validator';
import prisma from '../prisma.client.js';

export async function listarReservas(req, res) {
  const reservas = await prisma.reserva.findMany({ include: { servicio: true, usuario: true } });
  res.json(reservas);
}

export async function obtenerReserva(req, res) {
  const id = Number(req.params.id);
  const reserva = await prisma.reserva.findUnique({ where: { id }, include: { servicio: true, usuario: true } });
  if (!reserva) return res.status(404).json({ message: 'No encontrada' });
  res.json(reserva);
}

export async function crearReserva(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { fecha, hora, servicioId } = req.body;
  const usuarioId = req.user.id;
  try {
    // Normalizar fecha (DateTime a medianoche UTC)
    const fechaStart = new Date(`${fecha}T00:00:00.000Z`);
    if (isNaN(fechaStart.getTime())) return res.status(400).json({ message: 'Fecha inválida' });

    const conflict = await prisma.reserva.findFirst({ where: { fecha: fechaStart, hora, servicioId } });
    if (conflict) return res.status(409).json({ message: 'Horario no disponible' });

    const reserva = await prisma.reserva.create({ data: { fecha: fechaStart, hora, servicioId, usuarioId } });
    res.status(201).json(reserva);
  } catch (e) {
    console.error('CREAR RESERVA ERROR:', e);
    res.status(500).json({ message: 'Error de servidor' });
  }
}

export async function actualizarReserva(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const id = Number(req.params.id);
  const { fecha, hora, servicioId } = req.body;
  const data = {};
  if (fecha) data.fecha = fecha;
  if (hora) data.hora = hora;
  if (servicioId) data.servicioId = servicioId;
  try {
    const updated = await prisma.reserva.update({ where: { id }, data });
    res.json(updated);
  } catch {
    res.status(404).json({ message: 'No encontrada' });
  }
}

export async function eliminarReserva(req, res) {
  const id = Number(req.params.id);
  try {
    await prisma.reserva.delete({ where: { id } });
    res.status(204).send();
  } catch {
    res.status(404).json({ message: 'No encontrada' });
  }
}

export async function horariosDisponibles(req, res) {
  const { fecha } = req.query;
  // Horarios fijos de 09:00 a 17:00 cada hora
  const slots = ['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00'];
  try {
    const start = new Date(`${fecha}T00:00:00.000Z`);
    if (isNaN(start.getTime())) return res.status(400).json({ message: 'Fecha inválida' });
    const end = new Date(start.getTime() + 24*60*60*1000);
    const reservas = await prisma.reserva.findMany({ where: { fecha: { gte: start, lt: end } } });
    const ocupados = new Set(reservas.map(r => `${r.hora}`));
    const disponibles = slots.filter(h => !ocupados.has(h));
    res.json({ fecha, disponibles });
  } catch (e) {
    console.error('DISPONIBLES ERROR:', e);
    res.status(500).json({ message: 'Error de servidor' });
  }
}


