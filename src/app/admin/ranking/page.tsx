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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trophy, Medal, Award, Plus, RefreshCw } from "lucide-react"
import { toast } from "sonner"

interface RankingEntry {
  id: string
  profile_id: string
  points: number
  wins: number
  losses: number
  belt_category: string
  weight_category: string
  last_updated: string
  profile?: {
    full_name: string
    team: string
    belt: string
  }
}

export default function AdminRankingPage() {
  const [rankings, setRankings] = useState<RankingEntry[]>([])
  const [profiles, setProfiles] = useState<any[]>([])
  const [selectedBelt, setSelectedBelt] = useState("all")
  const [selectedWeight, setSelectedWeight] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const supabase = createClientComponentClient()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [rankingsData, profilesData] = await Promise.all([
        supabase
          .from("rankings")
          .select(`
            *,
            profile:profiles(full_name, team, belt)
          `)
          .order("points", { ascending: false }),
        supabase.from("profiles").select("id, full_name, belt, weight_category, team"),
      ])

      if (rankingsData.error) throw rankingsData.error
      if (profilesData.error) throw profilesData.error

      setRankings(rankingsData.data || [])
      setProfiles(profilesData.data || [])
    } catch (error) {
      console.error("Erro ao buscar dados:", error)
      toast.error("Erro ao carregar ranking")
    } finally {
      setLoading(false)
    }
  }

  const handleRecalculateRanking = async () => {
    try {
      // Buscar todas as lutas finalizadas
      const { data: matches, error } = await supabase.from("matches").select("*").eq("result", "finished")

      if (error) throw error

      // Calcular pontos por competidor
      const pointsMap = new Map()

      matches?.forEach((match) => {
        const winnerId = match.winner_id
        const loserId = match.competitor1_id === winnerId ? match.competitor2_id : match.competitor1_id

        // Adicionar pontos para o vencedor
        if (winnerId) {
          const current = pointsMap.get(winnerId) || { wins: 0, losses: 0, points: 0 }
          pointsMap.set(winnerId, {
            ...current,
            wins: current.wins + 1,
            points: current.points + getPointsForWin(match.match_type),
          })
        }

        // Adicionar derrota para o perdedor
        if (loserId) {
          const current = pointsMap.get(loserId) || { wins: 0, losses: 0, points: 0 }
          pointsMap.set(loserId, {
            ...current,
            losses: current.losses + 1,
          })
        }
      })

      // Atualizar ranking no banco
      for (const [profileId, stats] of pointsMap.entries()) {
        const profile = profiles.find((p) => p.id === profileId)
        if (profile) {
          await supabase.from("rankings").upsert({
            profile_id: profileId,
            points: stats.points,
            wins: stats.wins,
            losses: stats.losses,
            belt_category: profile.belt,
            weight_category: profile.weight_category,
            last_updated: new Date().toISOString(),
          })
        }
      }

      toast.success("Ranking recalculado com sucesso!")
      fetchData()
    } catch (error) {
      console.error("Erro ao recalcular ranking:", error)
      toast.error("Erro ao recalcular ranking")
    }
  }

  const getPointsForWin = (matchType: string) => {
    const points = {
      eliminatoria: 3,
      semifinal: 5,
      final: 10,
      disputa_terceiro: 7,
    }
    return points[matchType as keyof typeof points] || 3
  }

  const handleAddRankingEntry = async (entryData: any) => {
    try {
      const { error } = await supabase.from("rankings").upsert([entryData])

      if (error) throw error

      toast.success("Entrada de ranking adicionada com sucesso!")
      setIsAddDialogOpen(false)
      fetchData()
    } catch (error) {
      console.error("Erro ao adicionar entrada:", error)
      toast.error("Erro ao adicionar entrada de ranking")
    }
  }

  const filteredRankings = rankings.filter((entry) => {
    const beltMatch = selectedBelt === "all" || entry.belt_category === selectedBelt
    const weightMatch = selectedWeight === "all" || entry.weight_category === selectedWeight
    return beltMatch && weightMatch
  })

  const getRankIcon = (position: number) => {
    if (position === 1) return <Trophy className="h-5 w-5 text-yellow-500" />
    if (position === 2) return <Medal className="h-5 w-5 text-gray-400" />
    if (position === 3) return <Award className="h-5 w-5 text-amber-600" />
    return <span className="text-lg font-bold text-muted-foreground">#{position}</span>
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
          <h1 className="text-3xl font-bold">Gerenciar Ranking</h1>
          <p className="text-muted-foreground">Visualize e atualize o ranking dos competidores</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleRecalculateRanking}
            className="flex items-center gap-2 bg-transparent"
          >
            <RefreshCw className="h-4 w-4" />
            Recalcular
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Adicionar Entrada
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Adicionar Entrada de Ranking</DialogTitle>
                <DialogDescription>Adicione ou atualize uma entrada no ranking</DialogDescription>
              </DialogHeader>
              <AddRankingForm
                profiles={profiles}
                onSave={handleAddRankingEntry}
                onCancel={() => setIsAddDialogOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="space-y-2">
          <Label>Filtrar por Faixa</Label>
          <Select value={selectedBelt} onValueChange={setSelectedBelt}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as Faixas</SelectItem>
              <SelectItem value="branca">Branca</SelectItem>
              <SelectItem value="azul">Azul</SelectItem>
              <SelectItem value="roxa">Roxa</SelectItem>
              <SelectItem value="marrom">Marrom</SelectItem>
              <SelectItem value="preta">Preta</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Filtrar por Peso</Label>
          <Select value={selectedWeight} onValueChange={setSelectedWeight}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as Categorias</SelectItem>
              <SelectItem value="Galo">Galo</SelectItem>
              <SelectItem value="Pluma">Pluma</SelectItem>
              <SelectItem value="Pena">Pena</SelectItem>
              <SelectItem value="Leve">Leve</SelectItem>
              <SelectItem value="Meio-médio">Meio-médio</SelectItem>
              <SelectItem value="Médio">Médio</SelectItem>
              <SelectItem value="Meio-pesado">Meio-pesado</SelectItem>
              <SelectItem value="Pesado">Pesado</SelectItem>
              <SelectItem value="Super-pesado">Super-pesado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Ranking Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            Ranking Atual
          </CardTitle>
          <CardDescription>{filteredRankings.length} competidores no ranking</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">Pos.</TableHead>
                  <TableHead>Competidor</TableHead>
                  <TableHead>Equipe</TableHead>
                  <TableHead>Faixa</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead className="text-center">Pontos</TableHead>
                  <TableHead className="text-center">V</TableHead>
                  <TableHead className="text-center">D</TableHead>
                  <TableHead className="text-center">%</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRankings.map((entry, index) => {
                  const winRate =
                    entry.wins + entry.losses > 0
                      ? ((entry.wins / (entry.wins + entry.losses)) * 100).toFixed(1)
                      : "0.0"

                  return (
                    <TableRow key={entry.id}>
                      <TableCell className="font-medium">{getRankIcon(index + 1)}</TableCell>
                      <TableCell className="font-medium">{entry.profile?.full_name || "Nome não informado"}</TableCell>
                      <TableCell>{entry.profile?.team || "-"}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{entry.belt_category}</Badge>
                      </TableCell>
                      <TableCell>{entry.weight_category}</TableCell>
                      <TableCell className="text-center font-bold text-primary">{entry.points}</TableCell>
                      <TableCell className="text-center text-green-600">{entry.wins}</TableCell>
                      <TableCell className="text-center text-red-600">{entry.losses}</TableCell>
                      <TableCell className="text-center">{winRate}%</TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>

          {filteredRankings.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhuma entrada encontrada no ranking</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function AddRankingForm({
  profiles,
  onSave,
  onCancel,
}: {
  profiles: any[]
  onSave: (data: any) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState({
    profile_id: "",
    points: 0,
    wins: 0,
    losses: 0,
    belt_category: "",
    weight_category: "",
  })

  const selectedProfile = profiles.find((p) => p.id === formData.profile_id)

  useEffect(() => {
    if (selectedProfile) {
      setFormData((prev) => ({
        ...prev,
        belt_category: selectedProfile.belt || "",
        weight_category: selectedProfile.weight_category || "",
      }))
    }
  }, [selectedProfile])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      ...formData,
      last_updated: new Date().toISOString(),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="profile_id">Competidor</Label>
        <Select value={formData.profile_id} onValueChange={(value) => setFormData({ ...formData, profile_id: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o competidor" />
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
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="points">Pontos</Label>
          <Input
            id="points"
            type="number"
            value={formData.points}
            onChange={(e) => setFormData({ ...formData, points: Number.parseInt(e.target.value) || 0 })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="wins">Vitórias</Label>
          <Input
            id="wins"
            type="number"
            value={formData.wins}
            onChange={(e) => setFormData({ ...formData, wins: Number.parseInt(e.target.value) || 0 })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="losses">Derrotas</Label>
          <Input
            id="losses"
            type="number"
            value={formData.losses}
            onChange={(e) => setFormData({ ...formData, losses: Number.parseInt(e.target.value) || 0 })}
          />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">Salvar</Button>
      </div>
    </form>
  )
}
