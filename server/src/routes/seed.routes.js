import { Router } from 'express';
import { seedServicios } from '../controllers/seed.controller.js';
const router = Router();
router.post('/servicios', seedServicios);
export default router;


