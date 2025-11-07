import { sql } from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const [totalUsuarios] = await sql`SELECT COUNT(*) as count FROM usuarios`
    const [totalOrdenes] = await sql`SELECT COUNT(*) as count FROM ordenes`
    const [totalCitas] = await sql`SELECT COUNT(*) as count FROM citas`
    const [ingresosTotal] = await sql`SELECT COALESCE(SUM(total), 0) as total FROM ordenes WHERE estado != 'cancelada'`
    const [ordenesPendientes] = await sql`SELECT COUNT(*) as count FROM ordenes WHERE estado = 'pendiente'`
    const [citasPendientes] = await sql`SELECT COUNT(*) as count FROM citas WHERE estado = 'pendiente'`

    return NextResponse.json({
      totalUsuarios: Number.parseInt(totalUsuarios.count),
      totalOrdenes: Number.parseInt(totalOrdenes.count),
      totalCitas: Number.parseInt(totalCitas.count),
      ingresosTotal: Number.parseFloat(ingresosTotal.total),
      ordenesPendientes: Number.parseInt(ordenesPendientes.count),
      citasPendientes: Number.parseInt(citasPendientes.count),
    })
  } catch (error) {
    console.error("[v0] Error fetching stats:", error)
    return NextResponse.json({ error: "Error al obtener estadísticas" }, { status: 500 })
  }
}
