import { sql } from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const citas = await sql`
      SELECT 
        c.id,
        c.fecha,
        c.asunto,
        c.estado,
        c.creado_en,
        u.nombre as usuario_nombre,
        u.telefono as usuario_telefono,
        u.correo as usuario_correo
      FROM citas c
      JOIN usuarios u ON c.usuario_id = u.id
      ORDER BY c.fecha ASC
    `
    return NextResponse.json(citas)
  } catch (error) {
    console.error("[v0] Error fetching citas:", error)
    return NextResponse.json({ error: "Error al obtener citas" }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, estado } = await request.json()

    await sql`
      UPDATE citas 
      SET estado = ${estado}
      WHERE id = ${id}
    `

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error updating cita:", error)
    return NextResponse.json({ error: "Error al actualizar cita" }, { status: 500 })
  }
}
