"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trophy } from "lucide-react"
import { toast } from "sonner"

interface Match {
  id: string
  event_id: string
  competitor1_id: string
  competitor2_id: string
  weight_category: string
  belt_category: string
  match_type: string
  result: string
  winner_id: string | null
  match_date: string
  competitor1?: { full_name: string }
  competitor2?: { full_name: string }
  winner?: { full_name: string }
}

interface Event {
  id: string
  name: string
  date: string
  status: string
}

export default function AdminCompetitionsPage() {
  const [matches, setMatches] = useState<Match[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [profiles, setProfiles] = useState<any[]>([])
  const [selectedEvent, setSelectedEvent] = useState("")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const supabase = createClientComponentClient()

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    if (selectedEvent) {
      fetchMatches()
    }
  }, [selectedEvent])

  const fetchData = async () => {
    try {
      const [eventsData, profilesData] = await Promise.all([
        supabase.from("events").select("*").order("date", { ascending: false }),
        supabase.from("profiles").select("id, full_name, belt, weight_category"),
      ])

      if (eventsData.error) throw eventsData.error
      if (profilesData.error) throw profilesData.error

      setEvents(eventsData.data || [])
      setProfiles(profilesData.data || [])
    } catch (error) {
      console.error("Erro ao buscar dados:", error)
      toast.error("Erro ao carregar dados")
    } finally {
      setLoading(false)
    }
  }

  const fetchMatches = async () => {
    if (!selectedEvent) return

    try {
      const { data, error } = await supabase
        .from("matches")
        .select(`
          *,
          competitor1:profiles!competitor1_id(full_name),
          competitor2:profiles!competitor2_id(full_name),
          winner:profiles!winner_id(full_name)
        `)
        .eq("event_id", selectedEvent)
        .order("match_date", { ascending: true })

      if (error) throw error
      setMatches(data || [])
    } catch (error) {
      console.error("Erro ao buscar lutas:", error)
      toast.error("Erro ao carregar lutas")
    }
  }

  const handleCreateMatch = async (matchData: any) => {
    try {
      const { error } = await supabase.from("matches").insert([matchData])

      if (error) throw error

      toast.success("Luta criada com sucesso!")
      setIsCreateDialogOpen(false)
      fetchMatches()
    } catch (error) {
      console.error("Erro ao criar luta:", error)
      toast.error("Erro ao criar luta")
    }
  }

  const handleUpdateResult = async (matchId: string, result: string, winnerId: string | null) => {
    try {
      const { error } = await supabase.from("matches").update({ result, winner_id: winnerId }).eq("id", matchId)

      if (error) throw error

      toast.success("Resultado atualizado com sucesso!")
      fetchMatches()
    } catch (error) {
      console.error("Erro ao atualizar resultado:", error)
      toast.error("Erro ao atualizar resultado")
    }
  }

  const getResultBadge = (result: string) => {
    const variants = {
      pending: "bg-yellow-100 text-yellow-800",
      finished: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
    }
    return variants[result as keyof typeof variants] || "bg-gray-100 text-gray-800"
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Gerenciar Competições</h1>
          <p className="text-muted-foreground">Crie e gerencie lutas e resultados</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Nova Luta
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Criar Nova Luta</DialogTitle>
              <DialogDescription>Configure uma nova luta entre competidores</DialogDescription>
            </DialogHeader>
            <CreateMatchForm
              events={events}
              profiles={profiles}
              onSave={handleCreateMatch}
              onCancel={() => setIsCreateDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Event Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            Selecionar Evento
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedEvent} onValueChange={setSelectedEvent}>
            <SelectTrigger className="max-w-md">
              <SelectValue placeholder="Selecione um evento para gerenciar" />
            </SelectTrigger>
            <SelectContent>
              {events.map((event) => (
                <SelectItem key={event.id} value={event.id}>
                  {event.name} - {new Date(event.date).toLocaleDateString("pt-BR")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Matches List */}
      {selectedEvent && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Lutas do Evento</h2>
            <Badge variant="secondary">{matches.length} lutas</Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {matches.map((match) => (
              <Card key={match.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">
                        {match.competitor1?.full_name} vs {match.competitor2?.full_name}
                      </CardTitle>
                      <CardDescription>
                        {match.weight_category} • {match.belt_category}
                      </CardDescription>
                    </div>
                    <Badge className={getResultBadge(match.result)}>
                      {match.result === "pending"
                        ? "Pendente"
                        : match.result === "finished"
                          ? "Finalizada"
                          : "Cancelada"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm text-muted-foreground">
                    <strong>Tipo:</strong> {match.match_type}
                  </div>
                  {match.winner && (
                    <div className="text-sm">
                      <strong className="text-green-600">Vencedor:</strong> {match.winner.full_name}
                    </div>
                  )}
                  <div className="text-xs text-muted-foreground">
                    Data: {new Date(match.match_date).toLocaleString("pt-BR")}
                  </div>
                  {match.result === "pending" && (
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" onClick={() => handleUpdateResult(match.id, "finished", match.competitor1_id)}>
                        {match.competitor1?.full_name} Venceu
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleUpdateResult(match.id, "finished", match.competitor2_id)}
                      >
                        {match.competitor2?.full_name} Venceu
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {matches.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhuma luta encontrada para este evento</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function CreateMatchForm({
  events,
  profiles,
  onSave,
  onCancel,
}: {
  events: Event[]
  profiles: any[]
  onSave: (data: any) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState({
    event_id: "",
    competitor1_id: "",
    competitor2_id: "",
    weight_category: "",
    belt_category: "",
    match_type: "eliminatoria",
    match_date: new Date().toISOString().slice(0, 16),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.competitor1_id === formData.competitor2_id) {
      toast.error("Selecione competidores diferentes")
      return
    }
    onSave({ ...formData, result: "pending" })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="event_id">Evento</Label>
          <Select value={formData.event_id} onValueChange={(value) => setFormData({ ...formData, event_id: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione o evento" />
            </SelectTrigger>
            <SelectContent>
              {events.map((event) => (
                <SelectItem key={event.id} value={event.id}>
                  {event.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="match_type">Tipo de Luta</Label>
          <Select
            value={formData.match_type}
            onValueChange={(value) => setFormData({ ...formData, match_type: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="eliminatoria">Eliminatória</SelectItem>
              <SelectItem value="semifinal">Semifinal</SelectItem>
              <SelectItem value="final">Final</SelectItem>
              <SelectItem value="disputa_terceiro">Disputa 3º Lugar</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="competitor1_id">Competidor 1</Label>
          <Select
            value={formData.competitor1_id}
            onValueChange={(value) => setFormData({ ...formData, competitor1_id: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione o primeiro competidor" />
            </SelectTrigger>
            <SelectContent>
              {profiles.map((profile) => (
                <SelectItem key={profile.id} value={profile.id}>
                  {profile.full_name} ({profile.belt} - {profile.weight_category})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="competitor2_id">Competidor 2</Label>
          <Select
            value={formData.competitor2_id}
            onValueChange={(value) => setFormData({ ...formData, competitor2_id: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione o segundo competidor" />
            </SelectTrigger>
            <SelectContent>
              {profiles.map((profile) => (
                <SelectItem key={profile.id} value={profile.id}>
                  {profile.full_name} ({profile.belt} - {profile.weight_category})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="weight_category">Categoria de Peso</Label>
          <Input
            id="weight_category"
            value={formData.weight_category}
            onChange={(e) => setFormData({ ...formData, weight_category: e.target.value })}
            placeholder="Ex: Meio-pesado"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="belt_category">Categoria de Faixa</Label>
          <Select
            value={formData.belt_category}
            onValueChange={(value) => setFormData({ ...formData, belt_category: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione a faixa" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="branca">Branca</SelectItem>
              <SelectItem value="azul">Azul</SelectItem>
              <SelectItem value="roxa">Roxa</SelectItem>
              <SelectItem value="marrom">Marrom</SelectItem>
              <SelectItem value="preta">Preta</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="md:col-span-2 space-y-2">
          <Label htmlFor="match_date">Data e Hora da Luta</Label>
          <Input
            id="match_date"
            type="datetime-local"
            value={formData.match_date}
            onChange={(e) => setFormData({ ...formData, match_date: e.target.value })}
          />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">Criar Luta</Button>
      </div>
    </form>
  )
}
