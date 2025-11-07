"use client"

import { useEffect, useState } from "react"
import { StatCard } from "@/components/stat-card"
import { Users, ShoppingBag, Calendar, DollarSign, Clock, AlertCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty"

interface Stats {
  totalUsuarios: number
  totalOrdenes: number
  totalCitas: number
  ingresosTotal: number
  ordenesPendientes: number
  citasPendientes: number
}

interface Orden {
  id: number
  cantidad: number
  total: string
  estado: string
  creado_en: string
  usuario_nombre: string
  usuario_telefono: string
  platillo_nombre: string
  platillo_precio: string
}

interface Cita {
  id: number
  fecha: string
  asunto: string
  estado: string
  creado_en: string
  usuario_nombre: string
  usuario_telefono: string
  usuario_correo: string
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [ordenes, setOrdenes] = useState<Orden[]>([])
  const [citas, setCitas] = useState<Cita[]>([])

  useEffect(() => {
    fetch("/api/stats")
      .then((res) => res.json())
      .then((data) => {
        setStats(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("[v0] Error loading stats:", error)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    // Cargar actividad reciente (órdenes)
    fetch("/api/ordenes")
      .then((res) => res.json())
      .then((data: Orden[]) => {
        setOrdenes(Array.isArray(data) ? data : [])
      })
      .catch((error) => {
        console.error("[v0] Error loading ordenes:", error)
      })

    // Cargar próximas citas
    fetch("/api/citas")
      .then((res) => res.json())
      .then((data: Cita[]) => {
        setCitas(Array.isArray(data) ? data : [])
      })
      .catch((error) => {
        console.error("[v0] Error loading citas:", error)
      })
  }, [])

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="mt-4 text-sm text-muted-foreground">Cargando dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Resumen general de tu negocio</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <StatCard title="Total Usuarios" value={stats?.totalUsuarios || 0} icon={Users} />
        <StatCard title="Total Órdenes" value={stats?.totalOrdenes || 0} icon={ShoppingBag} />
        <StatCard title="Total Citas" value={stats?.totalCitas || 0} icon={Calendar} />
        <StatCard title="Ingresos Totales" value={`$${stats?.ingresosTotal?.toFixed(2) || "0.00"}`} icon={DollarSign} />
        <StatCard title="Órdenes Pendientes" value={stats?.ordenesPendientes || 0} icon={Clock} />
        <StatCard title="Citas Pendientes" value={stats?.citasPendientes || 0} icon={AlertCircle} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Actividad Reciente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {ordenes.slice(0, 5).map((orden) => (
                <div key={orden.id} className="flex items-start gap-4">
                  <div className="rounded-full bg-green-500/10 p-2">
                    <ShoppingBag className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      Nueva orden #{orden.id} de {orden.usuario_nombre}: {orden.platillo_nombre} x{orden.cantidad}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(orden.creado_en).toLocaleDateString("es-MX", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ))}
              {ordenes.length === 0 && (
                <Empty className="border">
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <ShoppingBag />
                    </EmptyMedia>
                    <EmptyTitle>Sin actividad reciente</EmptyTitle>
                    <EmptyDescription>Cuando existan órdenes, las verás aquí.</EmptyDescription>
                  </EmptyHeader>
                </Empty>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Próximas Citas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Tienes {stats?.citasPendientes || 0} citas pendientes de confirmación
              </p>
              {citas
                .filter((c) => {
                  const ahora = new Date()
                  const fecha = new Date(c.fecha)
                  return fecha >= ahora && c.estado !== "cancelada" && c.estado !== "completada"
                })
                .sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime())
                .slice(0, 5)
                .map((cita) => (
                  <div key={cita.id} className="flex items-start gap-4">
                    <div className="rounded-full bg-blue-500/10 p-2">
                      <Calendar className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        Cita #{cita.id} con {cita.usuario_nombre}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(cita.fecha).toLocaleDateString("es-MX", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              {citas.length === 0 && (
                <Empty className="border">
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <Calendar />
                    </EmptyMedia>
                    <EmptyTitle>Sin próximas citas</EmptyTitle>
                    <EmptyDescription>Agenda nuevas citas para verlas aquí.</EmptyDescription>
                  </EmptyHeader>
                </Empty>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
