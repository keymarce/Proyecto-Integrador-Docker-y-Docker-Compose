const express = require('express');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.API_PORT || 3000;

const pool = new Pool({
  host: process.env.POSTGRES_HOST || 'localhost',
  user: process.env.POSTGRES_USER || 'admin',
  password: process.env.POSTGRES_PASSWORD || '12345',
  database: process.env.POSTGRES_DB || 'parcial_db',
  port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
});

app.get('/', (req, res) => {
  res.json({
    nombre: "Kelyn Marcela Cruz Alvarado",
    expediente: "25753",
    codigo: "Ca22i04001",
    curso: "Implantación de Sistemas",
    ejercicio: "Parcial Docker Integrado"
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.get('/db-status', async (req, res) => {
  try {
    const result = await pool.query('SELECT 1 as ok');
    res.json({ db: 'connected', rows: result.rows });
  } catch (err) {
    console.error('DB connection error:', err.message);
    res.status(500).json({ db: 'error', error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`API escuchando en el puerto ${PORT}`);
});
