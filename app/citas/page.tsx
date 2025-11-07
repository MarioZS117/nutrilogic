"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Calendar, Phone, Mail } from "lucide-react"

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

const estadosColores: Record<string, string> = {
  pendiente: "bg-yellow-500",
  confirmada: "bg-green-500",
  en_consulta: "bg-blue-500",
  completada: "bg-purple-500",
  cancelada: "bg-red-500",
}

export default function CitasPage() {
  const [citas, setCitas] = useState<Cita[]>([])
  const [loading, setLoading] = useState(true)

  const loadCitas = () => {
    fetch("/api/citas")
      .then((res) => res.json())
      .then((data) => {
        setCitas(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("[v0] Error loading citas:", error)
        setLoading(false)
      })
  }

  useEffect(() => {
    loadCitas()
  }, [])

  const handleEstadoChange = async (citaId: number, nuevoEstado: string) => {
    try {
      await fetch("/api/citas", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: citaId, estado: nuevoEstado }),
      })
      loadCitas()
    } catch (error) {
      console.error("[v0] Error updating cita:", error)
    }
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="mt-4 text-sm text-muted-foreground">Cargando citas...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Citas</h1>
        <p className="text-muted-foreground mt-1">Gestiona todas las citas de tus clientes</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Todas las Citas ({citas.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {citas.map((cita) => (
              <div
                key={cita.id}
                className="flex flex-col gap-4 rounded-lg border p-4 md:flex-row md:items-start md:justify-between"
              >
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">Cita #{cita.id}</p>
                    <Badge variant="secondary" className={estadosColores[cita.estado]}>
                      {cita.estado.replace("_", " ")}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-medium">{cita.usuario_nombre}</p>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      {cita.usuario_telefono && (
                        <div className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {cita.usuario_telefono}
                        </div>
                      )}
                      {cita.usuario_correo && (
                        <div className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {cita.usuario_correo}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="font-medium">
                      {new Date(cita.fecha).toLocaleDateString("es-MX", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  {cita.asunto && (
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">Asunto:</span> {cita.asunto}
                    </p>
                  )}
                </div>

                <Select value={cita.estado} onValueChange={(value) => handleEstadoChange(cita.id, value)}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pendiente">Pendiente</SelectItem>
                    <SelectItem value="confirmada">Confirmada</SelectItem>
                    <SelectItem value="en_consulta">En Consulta</SelectItem>
                    <SelectItem value="completada">Completada</SelectItem>
                    <SelectItem value="cancelada">Cancelada</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            ))}
            {citas.length === 0 && <p className="text-center text-muted-foreground py-8">No hay citas registradas</p>}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
