"use client"

import type React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import type { User } from "@supabase/supabase-js"

interface ProfileFormProps {
  user: User
  profile: any
}

export function ProfileForm({ user, profile }: ProfileFormProps) {
  const [formData, setFormData] = useState({
    fullName: profile?.full_name || "",
    phone: profile?.phone || "",
    birthDate: profile?.birth_date || "",
    beltColor: profile?.belt_color || "",
    team: profile?.team || "",
    weightCategory: profile?.weight_category || "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const router = useRouter()

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    const supabase = createClient()

    try {
      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: formData.fullName,
          phone: formData.phone,
          birth_date: formData.birthDate || null,
          belt_color: formData.beltColor,
          team: formData.team,
          weight_category: formData.weightCategory,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id)

      if (error) throw error

      setMessage({ type: "success", text: "Perfil atualizado com sucesso!" })
      router.refresh()
    } catch (error: unknown) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Erro ao atualizar perfil",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Informações Pessoais</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fullName">Nome Completo</Label>
                <Input
                  id="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={user.email} disabled />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(11) 99999-9999"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="birthDate">Data de Nascimento</Label>
                <Input
                  id="birthDate"
                  type="date"
                  value={formData.birthDate}
                  onChange={(e) => handleInputChange("birthDate", e.target.value)}
                />
              </div>
            </div>

            {/* Jiu-Jitsu Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="beltColor">Faixa</Label>
                <Select value={formData.beltColor} onValueChange={(value) => handleInputChange("beltColor", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione sua faixa" />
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
              <div>
                <Label htmlFor="team">Equipe/Academia</Label>
                <Input
                  id="team"
                  type="text"
                  placeholder="Nome da sua equipe"
                  value={formData.team}
                  onChange={(e) => handleInputChange("team", e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="weightCategory">Categoria de Peso</Label>
              <Select
                value={formData.weightCategory}
                onValueChange={(value) => handleInputChange("weightCategory", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione sua categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="galo">Galo (até 57,5kg)</SelectItem>
                  <SelectItem value="pluma">Pluma (57,6kg - 64kg)</SelectItem>
                  <SelectItem value="pena">Pena (64,1kg - 70kg)</SelectItem>
                  <SelectItem value="leve">Leve (70,1kg - 76kg)</SelectItem>
                  <SelectItem value="meio-medio">Meio-médio (76,1kg - 82,3kg)</SelectItem>
                  <SelectItem value="medio">Médio (82,4kg - 88,3kg)</SelectItem>
                  <SelectItem value="meio-pesado">Meio-pesado (88,4kg - 94,3kg)</SelectItem>
                  <SelectItem value="pesado">Pesado (94,4kg - 100,5kg)</SelectItem>
                  <SelectItem value="super-pesado">Super-pesado (100,6kg - 107kg)</SelectItem>
                  <SelectItem value="pesadissimo">Pesadíssimo (acima de 107kg)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {message && (
              <div
                className={`p-3 rounded-lg text-sm ${
                  message.type === "success"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {message.text}
              </div>
            )}

            <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90" disabled={isLoading}>
              {isLoading ? "Salvando..." : "Salvar Alterações"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
