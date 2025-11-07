import { neon } from "@neondatabase/serverless"

// Lee la URL de conexión desde variables de entorno.
// Preferimos `NEON_DATABASE_URL`, pero soportamos `DATA_BASE_URL` para compatibilidad.
const connectionString = process.env.NEON_DATABASE_URL || process.env.DATA_BASE_URL

if (!connectionString) {
  throw new Error(
    "No se encontró la URL de base de datos en .env (NEON_DATABASE_URL o DATA_BASE_URL)."
  )
}

const sql = neon(connectionString)

export { sql }
