"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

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

const estadosColores: Record<string, string> = {
  pendiente: "bg-yellow-500",
  en_proceso: "bg-blue-500",
  lista: "bg-green-500",
  entregada: "bg-purple-500",
  cancelada: "bg-red-500",
}

export default function OrdenesPage() {
  const [ordenes, setOrdenes] = useState<Orden[]>([])
  const [loading, setLoading] = useState(true)

  const loadOrdenes = () => {
    fetch("/api/ordenes")
      .then((res) => res.json())
      .then((data) => {
        setOrdenes(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("[v0] Error loading ordenes:", error)
        setLoading(false)
      })
  }

  useEffect(() => {
    loadOrdenes()
  }, [])

  const handleEstadoChange = async (ordenId: number, nuevoEstado: string) => {
    try {
      await fetch("/api/ordenes", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: ordenId, estado: nuevoEstado }),
      })
      loadOrdenes()
    } catch (error) {
      console.error("[v0] Error updating orden:", error)
    }
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="mt-4 text-sm text-muted-foreground">Cargando órdenes...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Órdenes</h1>
        <p className="text-muted-foreground mt-1">Gestiona y da seguimiento a todas las órdenes</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Todas las Órdenes ({ordenes.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {ordenes.map((orden) => (
              <div
                key={orden.id}
                className="flex flex-col gap-4 rounded-lg border p-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">Orden #{orden.id}</p>
                    <Badge variant="secondary" className={estadosColores[orden.estado]}>
                      {orden.estado.replace("_", " ")}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Cliente: {orden.usuario_nombre} • {orden.usuario_telefono}
                  </p>
                  <p className="text-sm">
                    {orden.platillo_nombre} x{orden.cantidad}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(orden.creado_en).toLocaleDateString("es-MX", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-lg font-bold">${Number.parseFloat(orden.total).toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">Total</p>
                  </div>
                  <Select value={orden.estado} onValueChange={(value) => handleEstadoChange(orden.id, value)}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pendiente">Pendiente</SelectItem>
                      <SelectItem value="en_proceso">En Proceso</SelectItem>
                      <SelectItem value="lista">Lista</SelectItem>
                      <SelectItem value="entregada">Entregada</SelectItem>
                      <SelectItem value="cancelada">Cancelada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ))}
            {ordenes.length === 0 && (
              <p className="text-center text-muted-foreground py-8">No hay órdenes registradas</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
