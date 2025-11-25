import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award, TrendingUp } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

export default async function RankingPage() {
  const supabase = await createClient()

  // Fetch rankings with user profiles
  const { data: rankings } = await supabase
    .from("rankings")
    .select(`
      *,
      profiles (full_name, team)
    `)
    .order("total_points", { ascending: false })

  // Group rankings by belt color
  const rankingsByBelt = rankings?.reduce((acc: any, ranking: any) => {
    if (!acc[ranking.belt_color]) {
      acc[ranking.belt_color] = []
    }
    acc[ranking.belt_color].push(ranking)
    return acc
  }, {})

  const beltColors = ["preta", "marrom", "roxa", "azul", "branca"]
  const beltLabels = {
    preta: "Faixa Preta",
    marrom: "Faixa Marrom",
    roxa: "Faixa Roxa",
    azul: "Faixa Azul",
    branca: "Faixa Branca",
  }

  const getRankIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-600" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return <span className="text-muted-foreground font-semibold">{position}º</span>
    }
  }

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Ranking</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Acompanhe a classificação dos atletas no Circuito Interior de Jiu Jitsu por categoria de faixa.
          </p>
        </div>

        {/* Ranking by Belt */}
        <div className="space-y-8">
          {beltColors.map((beltColor) => {
            const beltRankings = rankingsByBelt?.[beltColor] || []
            if (beltRankings.length === 0) return null

            return (
              <Card key={beltColor}>
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center">
                    <TrendingUp className="h-6 w-6 mr-2 text-secondary" />
                    {beltLabels[beltColor as keyof typeof beltLabels]}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {beltRankings.map((ranking: any, index: number) => (
                      <div
                        key={ranking.id}
                        className={`flex items-center justify-between p-4 rounded-lg border ${
                          index < 3 ? "bg-muted/50" : ""
                        }`}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center justify-center w-10 h-10">{getRankIcon(index + 1)}</div>
                          <div>
                            <h3 className="font-semibold text-foreground">{ranking.profiles?.full_name || "Atleta"}</h3>
                            {ranking.profiles?.team && (
                              <p className="text-sm text-muted-foreground">{ranking.profiles.team}</p>
                            )}
                            <Badge variant="outline" className="mt-1">
                              {ranking.weight_category}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-secondary">{ranking.total_points}</div>
                          <div className="text-sm text-muted-foreground">pontos</div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {ranking.wins}V - {ranking.losses}D
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}

          {!rankings || rankings.length === 0 ? (
            <div className="text-center py-12">
              <Trophy className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Ranking em construção</h3>
              <p className="text-muted-foreground">O ranking será atualizado após os primeiros eventos da temporada.</p>
            </div>
          ) : null}
        </div>

        {/* Ranking Info */}
        <Card className="mt-8 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-xl text-blue-800">Como funciona o Ranking</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-blue-700 space-y-2">
              <p>
                • <strong>Vitória:</strong> 3 pontos
              </p>
              <p>
                • <strong>Derrota:</strong> 1 ponto (por participação)
              </p>
              <p>
                • <strong>Finalização:</strong> +1 ponto bônus
              </p>
              <p>
                • <strong>Campeão do evento:</strong> +5 pontos bônus
              </p>
              <p className="text-sm mt-4">
                O ranking é atualizado após cada evento e considera apenas os resultados da temporada atual.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
