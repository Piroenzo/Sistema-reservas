import prisma from '../prisma.client.js';

export async function listarServicios(_req, res) {
  const servicios = await prisma.servicio.findMany({ orderBy: { id: 'asc' } });
  res.json(servicios);
}


