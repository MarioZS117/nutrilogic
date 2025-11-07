import { sql } from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const usuarios = await sql`
      SELECT * FROM usuarios 
      ORDER BY creado_en DESC
    `
    return NextResponse.json(usuarios)
  } catch (error) {
    console.error("[v0] Error fetching usuarios:", error)
    return NextResponse.json({ error: "Error al obtener usuarios" }, { status: 500 })
  }
}
