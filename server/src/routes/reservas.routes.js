import { Router } from 'express';
import { body, param, query } from 'express-validator';
import { authMiddleware } from '../security/auth.middleware.js';
import {
  crearReserva,
  listarReservas,
  obtenerReserva,
  actualizarReserva,
  eliminarReserva,
  horariosDisponibles,
} from '../controllers/reservas.controller.js';

const router = Router();

router.get('/', authMiddleware, listarReservas);
router.get('/:id', authMiddleware, [param('id').isInt()], obtenerReserva);
router.post('/', authMiddleware, [
  body('fecha').isISO8601(),
  body('hora').matches(/^\d{2}:\d{2}$/),
  body('servicioId').isInt(),
], crearReserva);
router.put('/:id', authMiddleware, [
  param('id').isInt(),
  body('fecha').optional().isISO8601(),
  body('hora').optional().matches(/^\d{2}:\d{2}$/),
  body('servicioId').optional().isInt(),
], actualizarReserva);
router.delete('/:id', authMiddleware, [param('id').isInt()], eliminarReserva);

router.get('/disponibles', [query('fecha').isISO8601()], horariosDisponibles);

export default router;


