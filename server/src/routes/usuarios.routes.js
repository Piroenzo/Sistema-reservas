import { Router } from 'express';
import { authMiddleware, adminOnly } from '../security/auth.middleware.js';
import { listarUsuarios, perfilActual } from '../controllers/usuarios.controller.js';

const router = Router();

router.get('/', authMiddleware, adminOnly, listarUsuarios);
router.get('/me', authMiddleware, perfilActual);

export default router;


