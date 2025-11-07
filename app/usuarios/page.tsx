"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MessageCircle } from "lucide-react"

interface Usuario {
  id: number
  nombre: string
  correo: string
  telefono: string
  chat_id: string
  creado_en: string
}

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/usuarios")
      .then((res) => res.json())
      .then((data) => {
        setUsuarios(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("[v0] Error loading usuarios:", error)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="mt-4 text-sm text-muted-foreground">Cargando usuarios...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Usuarios</h1>
        <p className="text-muted-foreground mt-1">Directorio de todos tus clientes</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Todos los Usuarios ({usuarios.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {usuarios.map((usuario) => (
              <div key={usuario.id} className="rounded-lg border p-4 space-y-3 hover:bg-muted/50 transition-colors">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{usuario.nombre}</h3>
                  <span className="text-xs text-muted-foreground">#{usuario.id}</span>
                </div>

                <div className="space-y-2 text-sm">
                  {usuario.correo && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span className="truncate">{usuario.correo}</span>
                    </div>
                  )}
                  {usuario.telefono && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      <span>{usuario.telefono}</span>
                    </div>
                  )}
                  {usuario.chat_id && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MessageCircle className="h-4 w-4" />
                      <span className="truncate text-xs">{usuario.chat_id}</span>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t">
                  <p className="text-xs text-muted-foreground">
                    Registrado: {new Date(usuario.creado_en).toLocaleDateString("es-MX")}
                  </p>
                </div>
              </div>
            ))}
            {usuarios.length === 0 && (
              <div className="col-span-full text-center text-muted-foreground py-8">No hay usuarios registrados</div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
