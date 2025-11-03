import prisma from '../prisma.client.js';

export async function seedServicios(_req, res) {
  const count = await prisma.servicio.count();
  if (count === 0) {
    await prisma.servicio.createMany({
      data: [
        { nombre: 'Corte de pelo', duracion: 60 },
        { nombre: 'Manicura', duracion: 45 },
        { nombre: 'Masaje', duracion: 60 },
      ],
    });
  }
  res.json({ ok: true });
}


