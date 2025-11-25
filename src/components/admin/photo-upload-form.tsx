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
import { Upload, X } from "lucide-react"

interface PhotoUploadFormProps {
  events: Array<{ id: string; name: string }>
}

export function PhotoUploadForm({ events }: PhotoUploadFormProps) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    event_id: "",
    category: "event",
  })

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setSelectedFiles((prev) => [...prev, ...files])
  }

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedFiles.length === 0) {
      alert("Selecione pelo menos uma foto")
      return
    }

    setLoading(true)

    try {
      for (const file of selectedFiles) {
        // Upload file to Supabase Storage (placeholder - would need actual storage setup)
        const fileName = `${Date.now()}-${file.name}`
        const photoUrl = `/placeholder.svg?height=400&width=600&query=jiu-jitsu-competition-photo`

        // Insert photo record
        const { error } = await supabase.from("photos").insert([
          {
            title: formData.title || file.name,
            description: formData.description,
            url: photoUrl,
            event_id: formData.event_id || null,
            category: formData.category,
          },
        ])

        if (error) throw error
      }

      router.push("/admin/fotos")
      router.refresh()
    } catch (error) {
      console.error("Erro ao fazer upload:", error)
      alert("Erro ao fazer upload das fotos. Tente novamente.")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="photos">Selecionar Fotos *</Label>
        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
          <input id="photos" type="file" multiple accept="image/*" onChange={handleFileSelect} className="hidden" />
          <label htmlFor="photos" className="cursor-pointer">
            <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-muted-foreground">Clique para selecionar fotos ou arraste aqui</p>
            <p className="text-sm text-muted-foreground mt-1">PNG, JPG, JPEG até 10MB cada</p>
          </label>
        </div>

        {selectedFiles.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {selectedFiles.map((file, index) => (
              <div key={index} className="relative">
                <img
                  src={URL.createObjectURL(file) || "/placeholder.svg"}
                  alt={file.name}
                  className="w-full h-24 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="title">Título</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => handleChange("title", e.target.value)}
            placeholder="Ex: Finais do CIJJ Championship"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Categoria</Label>
          <Select value={formData.category} onValueChange={(value) => handleChange("category", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="event">Evento</SelectItem>
              <SelectItem value="training">Treino</SelectItem>
              <SelectItem value="ceremony">Cerimônia</SelectItem>
              <SelectItem value="behind_scenes">Bastidores</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="event_id">Evento (Opcional)</Label>
        <Select value={formData.event_id} onValueChange={(value) => handleChange("event_id", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Selecione um evento" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Nenhum evento específico</SelectItem>
            {events.map((event) => (
              <SelectItem key={event.id} value={event.id}>
                {event.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descrição</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
          placeholder="Descrição das fotos..."
          rows={3}
        />
      </div>

      <div className="flex items-center justify-end space-x-4 pt-6 border-t">
        <Button type="button" variant="outline" onClick={() => router.back()} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading || selectedFiles.length === 0}>
          {loading
            ? "Fazendo Upload..."
            : `Upload ${selectedFiles.length} Foto${selectedFiles.length !== 1 ? "s" : ""}`}
        </Button>
      </div>
    </form>
  )
}
