-- Crear tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  correo VARCHAR(255),
  telefono VARCHAR(50),
  chat_id VARCHAR(255) UNIQUE,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de platillos
CREATE TABLE IF NOT EXISTS platillos (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  precio DECIMAL(10, 2) NOT NULL,
  descripcion TEXT,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de ordenes
CREATE TABLE IF NOT EXISTS ordenes (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  platillo_id INTEGER NOT NULL REFERENCES platillos(id) ON DELETE CASCADE,
  cantidad INTEGER NOT NULL DEFAULT 1,
  total DECIMAL(10, 2) NOT NULL,
  estado VARCHAR(50) DEFAULT 'pendiente',
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de citas
CREATE TABLE IF NOT EXISTS citas (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  fecha TIMESTAMP NOT NULL,
  asunto TEXT,
  estado VARCHAR(50) DEFAULT 'pendiente',
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_ordenes_usuario_id ON ordenes(usuario_id);
CREATE INDEX IF NOT EXISTS idx_ordenes_estado ON ordenes(estado);
CREATE INDEX IF NOT EXISTS idx_citas_usuario_id ON citas(usuario_id);
CREATE INDEX IF NOT EXISTS idx_citas_estado ON citas(estado);
CREATE INDEX IF NOT EXISTS idx_citas_fecha ON citas(fecha);

-- Insertar datos de ejemplo
INSERT INTO usuarios (nombre, correo, telefono, chat_id) VALUES
  ('Juan Pérez', 'juan@example.com', '5551234567', 'chat_123'),
  ('María García', 'maria@example.com', '5559876543', 'chat_456'),
  ('Carlos López', 'carlos@example.com', '5555555555', 'chat_789')
ON CONFLICT (chat_id) DO NOTHING;

INSERT INTO platillos (nombre, precio, descripcion) VALUES
  ('Ensalada César con Pollo', 12.99, 'Ensalada fresca con pollo a la parrilla, lechuga romana y aderezo césar'),
  ('Bowl de Quinoa y Vegetales', 10.50, 'Quinoa orgánica con vegetales asados y aguacate'),
  ('Wrap de Pavo Integral', 9.99, 'Tortilla integral con pavo, vegetales y hummus'),
  ('Smoothie Proteico Verde', 7.50, 'Espinaca, plátano, proteína vegetal y leche de almendras');

-- Insertar órdenes de ejemplo (usando IDs de los datos insertados)
INSERT INTO ordenes (usuario_id, platillo_id, cantidad, total, estado) VALUES
  (1, 1, 2, 25.98, 'pendiente'),
  (2, 2, 1, 10.50, 'en_proceso'),
  (1, 3, 1, 9.99, 'entregada'),
  (3, 4, 3, 22.50, 'pendiente');

-- Insertar citas de ejemplo
INSERT INTO citas (usuario_id, fecha, asunto, estado) VALUES
  (1, CURRENT_TIMESTAMP + INTERVAL '2 days', 'Consulta nutricional inicial', 'confirmada'),
  (2, CURRENT_TIMESTAMP + INTERVAL '5 days', 'Seguimiento mensual', 'pendiente'),
  (3, CURRENT_TIMESTAMP + INTERVAL '1 day', 'Revisión de plan alimenticio', 'confirmada');
