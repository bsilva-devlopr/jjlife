"use client"

import type React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { useRouter } from "next/navigation"
import { Calendar, MapPin, DollarSign, AlertTriangle } from "lucide-react"
import type { User } from "@supabase/supabase-js"

interface EventRegistrationFormProps {
  event: any
  user: User
  profile: any
}

export function EventRegistrationForm({ event, user, profile }: EventRegistrationFormProps) {
  const [formData, setFormData] = useState({
    weightCategory: profile?.weight_category || "",
    beltColor: profile?.belt_color || "",
    team: profile?.team || "",
    emergencyContact: "",
    emergencyPhone: "",
    medicalConditions: "",
    acceptTerms: false,
    acceptWaiver: false,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    // Validation
    if (!formData.weightCategory || !formData.beltColor) {
      setError("Por favor, preencha todos os campos obrigatórios")
      setIsLoading(false)
      return
    }

    if (!formData.acceptTerms || !formData.acceptWaiver) {
      setError("Você deve aceitar os termos e condições para se inscrever")
      setIsLoading(false)
      return
    }

    const supabase = createClient()

    try {
      // Create registration
      const { error: registrationError } = await supabase.from("event_registrations").insert({
        event_id: event.id,
        user_id: user.id,
        weight_category: formData.weightCategory,
        belt_color: formData.beltColor,
        team: formData.team,
        payment_status: "pending",
      })

      if (registrationError) throw registrationError

      // Update user profile if needed
      if (
        formData.weightCategory !== profile?.weight_category ||
        formData.beltColor !== profile?.belt_color ||
        formData.team !== profile?.team
      ) {
        await supabase
          .from("profiles")
          .update({
            weight_category: formData.weightCategory,
            belt_color: formData.beltColor,
            team: formData.team,
            updated_at: new Date().toISOString(),
          })
          .eq("id", user.id)
      }

      router.push(`/eventos/${event.id}/inscricao/confirmacao`)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Erro ao processar inscrição")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Event Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Resumo do Evento</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{new Date(event.event_date).toLocaleDateString("pt-BR")}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{event.location}</span>
            </div>
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">R$ {event.entry_fee}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Registration Form */}
      <Card>
        <CardHeader>
          <CardTitle>Dados da Inscrição</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              {/* Competitor Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="beltColor">Faixa *</Label>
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
                  <Label htmlFor="weightCategory">Categoria de Peso *</Label>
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

              {/* Emergency Contact */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="emergencyContact">Contato de Emergência</Label>
                  <Input
                    id="emergencyContact"
                    type="text"
                    placeholder="Nome do contato"
                    value={formData.emergencyContact}
                    onChange={(e) => handleInputChange("emergencyContact", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="emergencyPhone">Telefone de Emergência</Label>
                  <Input
                    id="emergencyPhone"
                    type="tel"
                    placeholder="(11) 99999-9999"
                    value={formData.emergencyPhone}
                    onChange={(e) => handleInputChange("emergencyPhone", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="medicalConditions">Condições Médicas (opcional)</Label>
                <Input
                  id="medicalConditions"
                  type="text"
                  placeholder="Informe qualquer condição médica relevante"
                  value={formData.medicalConditions}
                  onChange={(e) => handleInputChange("medicalConditions", e.target.value)}
                />
              </div>

              {/* Terms and Conditions */}
              <div className="space-y-4 pt-4 border-t">
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="acceptTerms"
                    checked={formData.acceptTerms}
                    onCheckedChange={(checked) => handleInputChange("acceptTerms", checked as boolean)}
                  />
                  <Label htmlFor="acceptTerms" className="text-sm leading-relaxed">
                    Eu li e aceito os{" "}
                    <a href="/regulamento" className="text-secondary hover:underline" target="_blank" rel="noreferrer">
                      termos e condições
                    </a>{" "}
                    do evento e me comprometo a seguir todas as regras estabelecidas.
                  </Label>
                </div>
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="acceptWaiver"
                    checked={formData.acceptWaiver}
                    onCheckedChange={(checked) => handleInputChange("acceptWaiver", checked as boolean)}
                  />
                  <Label htmlFor="acceptWaiver" className="text-sm leading-relaxed">
                    Eu entendo os riscos envolvidos na prática do Jiu-Jitsu e isento os organizadores de qualquer
                    responsabilidade por lesões que possam ocorrer durante o evento.
                  </Label>
                </div>
              </div>

              {error && (
                <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90" disabled={isLoading}>
                {isLoading ? "Processando..." : `Inscrever-se - R$ ${event.entry_fee}`}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Important Information */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-blue-800">Informações Importantes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-blue-700 space-y-2 text-sm">
            <p>• Após a inscrição, você receberá instruções para pagamento</p>
            <p>• A inscrição só será confirmada após o pagamento da taxa</p>
            <p>• Apresente-se no local com 1 hora de antecedência</p>
            <p>• Traga documento de identidade e atestado médico válido</p>
            <p>• Kimono deve estar limpo e em boas condições</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
