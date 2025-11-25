"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Search, Edit, Trash2 } from "lucide-react"
import { toast } from "sonner"

interface Profile {
  id: string
  email: string
  full_name: string
  belt: string
  team: string
  weight_category: string
  phone: string
  birth_date: string
  bio: string
  created_at: string
}

export default function AdminUsersPage() {
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [filteredProfiles, setFilteredProfiles] = useState<Profile[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const supabase = createClientComponentClient()

  useEffect(() => {
    fetchProfiles()
  }, [])

  useEffect(() => {
    const filtered = profiles.filter(
      (profile) =>
        profile.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        profile.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        profile.team?.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredProfiles(filtered)
  }, [profiles, searchTerm])

  const fetchProfiles = async () => {
    try {
      const { data, error } = await supabase.from("profiles").select("*").order("created_at", { ascending: false })

      if (error) throw error
      setProfiles(data || [])
    } catch (error) {
      console.error("Erro ao buscar perfis:", error)
      toast.error("Erro ao carregar usuários")
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateProfile = async (profileData: Partial<Profile>) => {
    if (!selectedProfile) return

    try {
      const { error } = await supabase.from("profiles").update(profileData).eq("id", selectedProfile.id)

      if (error) throw error

      toast.success("Perfil atualizado com sucesso!")
      setIsEditDialogOpen(false)
      fetchProfiles()
    } catch (error) {
      console.error("Erro ao atualizar perfil:", error)
      toast.error("Erro ao atualizar perfil")
    }
  }

  const handleDeleteProfile = async (profileId: string) => {
    if (!confirm("Tem certeza que deseja excluir este usuário?")) return

    try {
      const { error } = await supabase.from("profiles").delete().eq("id", profileId)

      if (error) throw error

      toast.success("Usuário excluído com sucesso!")
      fetchProfiles()
    } catch (error) {
      console.error("Erro ao excluir perfil:", error)
      toast.error("Erro ao excluir usuário")
    }
  }

  const getBeltColor = (belt: string) => {
    const colors = {
      branca: "bg-gray-100 text-gray-800",
      azul: "bg-blue-100 text-blue-800",
      roxa: "bg-purple-100 text-purple-800",
      marrom: "bg-amber-100 text-amber-800",
      preta: "bg-gray-900 text-white",
      coral: "bg-red-100 text-red-800",
    }
    return colors[belt as keyof typeof colors] || "bg-gray-100 text-gray-800"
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
          <h1 className="text-3xl font-bold">Gerenciar Usuários</h1>
          <p className="text-muted-foreground">Visualize e edite perfis de usuários</p>
        </div>
        <Badge variant="secondary" className="text-sm">
          {profiles.length} usuários cadastrados
        </Badge>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Buscar por nome, email ou equipe..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProfiles.map((profile) => (
          <Card key={profile.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{profile.full_name || "Nome não informado"}</CardTitle>
                  <CardDescription className="text-sm">{profile.email}</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      setSelectedProfile(profile)
                      setIsEditDialogOpen(true)
                    }}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => handleDeleteProfile(profile.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {profile.belt && <Badge className={getBeltColor(profile.belt)}>{profile.belt}</Badge>}
                {profile.weight_category && <Badge variant="outline">{profile.weight_category}</Badge>}
              </div>
              {profile.team && (
                <p className="text-sm text-muted-foreground">
                  <strong>Equipe:</strong> {profile.team}
                </p>
              )}
              {profile.phone && (
                <p className="text-sm text-muted-foreground">
                  <strong>Telefone:</strong> {profile.phone}
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                Cadastrado em: {new Date(profile.created_at).toLocaleDateString("pt-BR")}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProfiles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Nenhum usuário encontrado</p>
        </div>
      )}

      {/* Edit Profile Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Editar Perfil</DialogTitle>
            <DialogDescription>Atualize as informações do usuário</DialogDescription>
          </DialogHeader>
          {selectedProfile && (
            <EditProfileForm
              profile={selectedProfile}
              onSave={handleUpdateProfile}
              onCancel={() => setIsEditDialogOpen(false)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function EditProfileForm({
  profile,
  onSave,
  onCancel,
}: {
  profile: Profile
  onSave: (data: Partial<Profile>) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState({
    full_name: profile.full_name || "",
    belt: profile.belt || "",
    team: profile.team || "",
    weight_category: profile.weight_category || "",
    phone: profile.phone || "",
    birth_date: profile.birth_date || "",
    bio: profile.bio || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="full_name">Nome Completo</Label>
          <Input
            id="full_name"
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Telefone</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="belt">Faixa</Label>
          <Select value={formData.belt} onValueChange={(value) => setFormData({ ...formData, belt: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione a faixa" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="branca">Branca</SelectItem>
              <SelectItem value="azul">Azul</SelectItem>
              <SelectItem value="roxa">Roxa</SelectItem>
              <SelectItem value="marrom">Marrom</SelectItem>
              <SelectItem value="preta">Preta</SelectItem>
              <SelectItem value="coral">Coral</SelectItem>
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
          <Label htmlFor="team">Equipe</Label>
          <Input id="team" value={formData.team} onChange={(e) => setFormData({ ...formData, team: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="birth_date">Data de Nascimento</Label>
          <Input
            id="birth_date"
            type="date"
            value={formData.birth_date}
            onChange={(e) => setFormData({ ...formData, birth_date: e.target.value })}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="bio">Biografia</Label>
        <Textarea
          id="bio"
          value={formData.bio}
          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
          rows={3}
        />
      </div>
      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">Salvar Alterações</Button>
      </div>
    </form>
  )
}
