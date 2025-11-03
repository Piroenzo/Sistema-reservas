import 'dotenv/config';
import app from './app.js';
import { ensureServiciosSeed } from './seed.js';
import { exec as _exec } from 'child_process';
import { promisify } from 'util';

const exec = promisify(_exec);

// Valor por defecto para DB si no existe .env
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'file:./dev.db';
}

const port = process.env.PORT || 4000;

app.listen(port, async () => {
  console.log(`Server running on http://localhost:${port}`);
  try {
    // Asegura que el esquema exista (crea la DB si no existe, en SQLite)
    await exec('npx prisma db push');
    await ensureServiciosSeed();
    console.log('Seed de servicios verificado.');
  } catch (e) {
    console.error('Error ejecutando seed:', e?.message || e);
  }
});


