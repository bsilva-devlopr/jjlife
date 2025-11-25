"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Save, Trash2 } from "lucide-react"
import { toast } from "sonner"
import Link from "next/link"

interface Event {
  id: string
  name: string
  description: string
  event_date: string
  location: string
  registration_start: string
  registration_end: string
  max_participants: number
  entry_fee: number
  status: string
  rules: string
}

export default function EditEventPage() {
  const params = useParams()
  const router = useRouter()
  const [event, setEvent] = useState<Event | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const supabase = createClientComponentClient()

  useEffect(() => {
    checkAdminAndFetchEvent()
  }, [params.id])

  const checkAdminAndFetchEvent = async () => {
    try {
      const { data: userData } = await supabase.auth.getUser()
      if (!userData?.user) {
        router.push("/auth/login")
        return
      }

      const { data: adminData } = await supabase.from("admin_users").select("*").eq("id", userData.user.id).single()

      if (!adminData) {
        router.push("/dashboard")
        return
      }

      setIsAdmin(true)
      await fetchEvent()
    } catch (error) {
      console.error("Erro na verificação de admin:", error)
      router.push("/dashboard")
    }
  }

  const fetchEvent = async () => {
    try {
      const { data, error } = await supabase.from("events").select("*").eq("id", params.id).single()

      if (error) throw error

      const formattedEvent = {
        ...data,
        event_date: new Date(data.event_date).toISOString().slice(0, 16),
        registration_start: new Date(data.registration_start).toISOString().slice(0, 16),
        registration_end: new Date(data.registration_end).toISOString().slice(0, 16),
      }

      setEvent(formattedEvent)
    } catch (error) {
      console.error("Erro ao buscar evento:", error)
      toast.error("Erro ao carregar evento")
      router.push("/admin/eventos")
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!event) return

    setSaving(true)
    try {
      const { error } = await supabase
        .from("events")
        .update({
          name: event.name,
          description: event.description,
          event_date: event.event_date,
          location: event.location,
          registration_start: event.registration_start,
          registration_end: event.registration_end,
          max_participants: event.max_participants,
          entry_fee: event.entry_fee,
          status: event.status,
          rules: event.rules,
        })
        .eq("id", event.id)

      if (error) throw error

      toast.success("Evento atualizado com sucesso!")
      router.push("/admin/eventos")
    } catch (error) {
      console.error("Erro ao atualizar evento:", error)
      toast.error("Erro ao atualizar evento")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!event) return

    if (!confirm("Tem certeza que deseja excluir este evento? Esta ação não pode ser desfeita.")) {
      return
    }

    try {
      const { error } = await supabase.from("events").delete().eq("id", event.id)

      if (error) throw error

      toast.success("Evento excluído com sucesso!")
      router.push("/admin/eventos")
    } catch (error) {
      console.error("Erro ao excluir evento:", error)
      toast.error("Erro ao excluir evento")
    }
  }

  if (loading || !isAdmin) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-muted-foreground">Evento não encontrado</p>
          <Button asChild className="mt-4">
            <Link href="/admin/eventos">Voltar para Eventos</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="icon" asChild>
          <Link href="/admin/eventos">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Editar Evento</h1>
          <p className="text-muted-foreground">Atualize as informações do evento</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informações do Evento</CardTitle>
          <CardDescription>Edite os detalhes do evento abaixo</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nome do Evento *</Label>
                <Input
                  id="name"
                  value={event.name}
                  onChange={(e) => setEvent({ ...event, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={event.status} onValueChange={(value) => setEvent({ ...event, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="upcoming">Em Breve</SelectItem>
                    <SelectItem value="registration_open">Inscrições Abertas</SelectItem>
                    <SelectItem value="registration_closed">Inscrições Fechadas</SelectItem>
                    <SelectItem value="in_progress">Em Andamento</SelectItem>
                    <SelectItem value="completed">Finalizado</SelectItem>
                    <SelectItem value="cancelled">Cancelado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descrição</Label>
              <Textarea
                id="description"
                value={event.description}
                onChange={(e) => setEvent({ ...event, description: e.target.value })}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="event_date">Data e Hora do Evento *</Label>
                <Input
                  id="event_date"
                  type="datetime-local"
                  value={event.event_date}
                  onChange={(e) => setEvent({ ...event, event_date: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Local *</Label>
                <Input
                  id="location"
                  value={event.location}
                  onChange={(e) => setEvent({ ...event, location: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="registration_start">Início das Inscrições *</Label>
                <Input
                  id="registration_start"
                  type="datetime-local"
                  value={event.registration_start}
                  onChange={(e) => setEvent({ ...event, registration_start: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="registration_end">Fim das Inscrições *</Label>
                <Input
                  id="registration_end"
                  type="datetime-local"
                  value={event.registration_end}
                  onChange={(e) => setEvent({ ...event, registration_end: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="max_participants">Máximo de Participantes</Label>
                <Input
                  id="max_participants"
                  type="number"
                  value={event.max_participants}
                  onChange={(e) => setEvent({ ...event, max_participants: Number.parseInt(e.target.value) || 0 })}
                  min="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="entry_fee">Taxa de Inscrição (R$)</Label>
                <Input
                  id="entry_fee"
                  type="number"
                  step="0.01"
                  value={event.entry_fee}
                  onChange={(e) => setEvent({ ...event, entry_fee: Number.parseFloat(e.target.value) || 0 })}
                  min="0"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rules">Regulamento</Label>
              <Textarea
                id="rules"
                value={event.rules}
                onChange={(e) => setEvent({ ...event, rules: e.target.value })}
                rows={5}
                placeholder="Descreva as regras e regulamentos do evento..."
              />
            </div>

            <div className="flex flex-col sm:flex-row justify-between gap-4 pt-6">
              <Button type="button" variant="destructive" onClick={handleDelete} className="flex items-center gap-2">
                <Trash2 className="h-4 w-4" />
                Excluir Evento
              </Button>

              <div className="flex gap-2">
                <Button type="button" variant="outline" asChild>
                  <Link href="/admin/eventos">Cancelar</Link>
                </Button>
                <Button type="submit" disabled={saving} className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  {saving ? "Salvando..." : "Salvar Alterações"}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
