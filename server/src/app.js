import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import reservasRoutes from './routes/reservas.routes.js';
import usuariosRoutes from './routes/usuarios.routes.js';
import seedRoutes from './routes/seed.routes.js';
import serviciosRoutes from './routes/servicios.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/auth', authRoutes);
app.use('/reservas', reservasRoutes);
app.use('/usuarios', usuariosRoutes);
app.use('/seed', seedRoutes);
app.use('/servicios', serviciosRoutes);

export default app;


