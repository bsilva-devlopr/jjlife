import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

export default async function ResultadosPage() {
  const supabase = await createClient()

  // Fetch completed events with matches
  const { data: events } = await supabase
    .from("events")
    .select(`
      *,
      matches (
        *,
        competitor1:competitor1_id (
          profiles (full_name, team)
        ),
        competitor2:competitor2_id (
          profiles (full_name, team)
        ),
        winner:winner_id (
          profiles (full_name, team)
        )
      )
    `)
    .eq("status", "completed")
    .order("event_date", { ascending: false })

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Resultados</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Confira os resultados dos eventos já realizados no Circuito Interior de Jiu Jitsu.
          </p>
        </div>

        {/* Results */}
        <div className="space-y-8">
          {events?.map((event) => (
            <Card key={event.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">{event.name}</CardTitle>
                    <p className="text-muted-foreground">
                      {new Date(event.event_date).toLocaleDateString("pt-BR")} • {event.location}
                    </p>
                  </div>
                  <Badge className="bg-green-600 text-white">Finalizado</Badge>
                </div>
              </CardHeader>
              <CardContent>
                {event.matches && event.matches.length > 0 ? (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg mb-4">Finais</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {event.matches
                        .filter((match: any) => match.round_type === "final")
                        .map((match: any) => (
                          <div key={match.id} className="border rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <Badge variant="outline">
                                {match.belt_color} - {match.weight_category}
                              </Badge>
                              <Trophy className="h-5 w-5 text-yellow-600" />
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span
                                  className={
                                    match.winner_id === match.competitor1_id ? "font-semibold text-secondary" : ""
                                  }
                                >
                                  {match.competitor1?.profiles?.full_name || "Atleta 1"}
                                  {match.competitor1?.profiles?.team && ` (${match.competitor1.profiles.team})`}
                                </span>
                                {match.winner_id === match.competitor1_id && (
                                  <Medal className="h-4 w-4 text-yellow-600" />
                                )}
                              </div>
                              <div className="text-center text-muted-foreground text-sm">vs</div>
                              <div className="flex items-center justify-between">
                                <span
                                  className={
                                    match.winner_id === match.competitor2_id ? "font-semibold text-secondary" : ""
                                  }
                                >
                                  {match.competitor2?.profiles?.full_name || "Atleta 2"}
                                  {match.competitor2?.profiles?.team && ` (${match.competitor2.profiles.team})`}
                                </span>
                                {match.winner_id === match.competitor2_id && (
                                  <Medal className="h-4 w-4 text-yellow-600" />
                                )}
                              </div>
                              {match.result_details && (
                                <p className="text-sm text-muted-foreground mt-2">{match.result_details}</p>
                              )}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Award className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">Resultados em processamento</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )) || (
            <div className="text-center py-12">
              <Trophy className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Nenhum resultado disponível</h3>
              <p className="text-muted-foreground">Os resultados serão publicados após os eventos.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
