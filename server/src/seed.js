import prisma from './prisma.client.js';

export async function ensureServiciosSeed() {
  const count = await prisma.servicio.count();
  if (count > 0) return;
  await prisma.servicio.createMany({
    data: [
      { nombre: 'Corte de pelo', duracion: 60 },
      { nombre: 'Manicura', duracion: 45 },
      { nombre: 'Masaje', duracion: 60 },
    ],
    skipDuplicates: true,
  });
}


