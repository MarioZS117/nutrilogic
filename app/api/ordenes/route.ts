import { sql } from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const ordenes = await sql`
      SELECT 
        o.id,
        o.cantidad,
        o.total,
        o.estado,
        o.creado_en,
        u.nombre as usuario_nombre,
        u.telefono as usuario_telefono,
        p.nombre as platillo_nombre,
        p.precio as platillo_precio
      FROM ordenes o
      JOIN usuarios u ON o.usuario_id = u.id
      JOIN platillos p ON o.platillo_id = p.id
      ORDER BY o.creado_en DESC
    `
    return NextResponse.json(ordenes)
  } catch (error) {
    console.error("[v0] Error fetching ordenes:", error)
    return NextResponse.json({ error: "Error al obtener órdenes" }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, estado } = await request.json()

    await sql`
      UPDATE ordenes 
      SET estado = ${estado}
      WHERE id = ${id}
    `

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error updating orden:", error)
    return NextResponse.json({ error: "Error al actualizar orden" }, { status: 500 })
  }
}
