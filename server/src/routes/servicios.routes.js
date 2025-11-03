import { Router } from 'express';
import { listarServicios } from '../controllers/servicios.controller.js';
const router = Router();
router.get('/', listarServicios);
export default router;


