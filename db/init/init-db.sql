CREATE TABLE IF NOT EXISTS estudiantes (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(200),
  expediente VARCHAR(100),
  correo VARCHAR(200)
);

INSERT INTO estudiantes (nombre, expediente, correo)
VALUES
  ('Kelyn Marcela Cruz Alvarado', '25753', 'kelyn@example.com')
ON CONFLICT DO NOTHING;
