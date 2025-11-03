import prisma from '../prisma.client.js';

export async function listarUsuarios(_req, res) {
  const usuarios = await prisma.usuario.findMany({ select: { id: true, nombre: true, email: true, rol: true } });
  res.json(usuarios);
}

export async function perfilActual(req, res) {
  const me = await prisma.usuario.findUnique({ where: { id: req.user.id }, select: { id: true, nombre: true, email: true, rol: true } });
  res.json(me);
}


