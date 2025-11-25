"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface EventFormProps {
  event?: any
  isEditing?: boolean
}

export function EventForm({ event, isEditing = false }: EventFormProps) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: event?.name || "",
    description: event?.description || "",
    event_date: event?.event_date || "",
    location: event?.location || "",
    entry_fee: event?.entry_fee || "",
    max_participants: event?.max_participants || "",
    registration_start_date: event?.registration_start_date || "",
    registration_end_date: event?.registration_end_date || "",
    status: event?.status || "upcoming",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const eventData = {
        ...formData,
        entry_fee: Number.parseFloat(formData.entry_fee),
        max_participants: Number.parseInt(formData.max_participants),
      }

      if (isEditing && event) {
        const { error } = await supabase.from("events").update(eventData).eq("id", event.id)

        if (error) throw error
      } else {
        const { error } = await supabase.from("events").insert([eventData])

        if (error) throw error
      }

      router.push("/admin/eventos")
      router.refresh()
    } catch (error) {
      console.error("Erro ao salvar evento:", error)
      alert("Erro ao salvar evento. Tente novamente.")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Nome do Evento *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Ex: CIJJ Championship 2024"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select value={formData.status} onValueChange={(value) => handleChange("status", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="upcoming">Em Breve</SelectItem>
              <SelectItem value="registration_open">Inscrições Abertas</SelectItem>
              <SelectItem value="registration_closed">Inscrições Encerradas</SelectItem>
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
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
          placeholder="Descrição detalhada do evento..."
          rows={3}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="event_date">Data do Evento *</Label>
          <Input
            id="event_date"
            type="datetime-local"
            value={formData.event_date}
            onChange={(e) => handleChange("event_date", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">Local *</Label>
          <Input
            id="location"
            value={formData.location}
            onChange={(e) => handleChange("location", e.target.value)}
            placeholder="Ex: Ginásio Municipal de São Paulo"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="entry_fee">Taxa de Inscrição (R$) *</Label>
          <Input
            id="entry_fee"
            type="number"
            step="0.01"
            min="0"
            value={formData.entry_fee}
            onChange={(e) => handleChange("entry_fee", e.target.value)}
            placeholder="0.00"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="max_participants">Máximo de Participantes</Label>
          <Input
            id="max_participants"
            type="number"
            min="1"
            value={formData.max_participants}
            onChange={(e) => handleChange("max_participants", e.target.value)}
            placeholder="Ex: 200"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="registration_start_date">Início das Inscrições *</Label>
          <Input
            id="registration_start_date"
            type="datetime-local"
            value={formData.registration_start_date}
            onChange={(e) => handleChange("registration_start_date", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="registration_end_date">Fim das Inscrições *</Label>
          <Input
            id="registration_end_date"
            type="datetime-local"
            value={formData.registration_end_date}
            onChange={(e) => handleChange("registration_end_date", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="flex items-center justify-end space-x-4 pt-6 border-t">
        <Button type="button" variant="outline" onClick={() => router.back()} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Salvando..." : isEditing ? "Atualizar Evento" : "Criar Evento"}
        </Button>
      </div>
    </form>
  )
}
