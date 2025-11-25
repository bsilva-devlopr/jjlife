import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Calendar, Trophy, User, Settings, LogOut } from "lucide-react"

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Fetch user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  // Fetch user's event registrations
  const { data: registrations } = await supabase
    .from("event_registrations")
    .select(`
      *,
      events (name, event_date, location, status)
    `)
    .eq("user_id", data.user.id)
    .order("registration_date", { ascending: false })

  // Fetch user's ranking
  const { data: ranking } = await supabase.from("rankings").select("*").eq("user_id", data.user.id).single()

  const handleSignOut = async () => {
    "use server"
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect("/")
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">Bem-vindo, {profile?.full_name || data.user.email}</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" asChild>
              <Link href="/dashboard/profile">
                <Settings className="h-4 w-4 mr-2" />
                Perfil
              </Link>
            </Button>
            <form action={handleSignOut}>
              <Button variant="outline" type="submit">
                <LogOut className="h-4 w-4 mr-2" />
                Sair
              </Button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Summary */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Meu Perfil
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium">{profile?.full_name || "Nome não informado"}</p>
                  <p className="text-sm text-muted-foreground">{data.user.email}</p>
                </div>
                {profile?.belt_color && (
                  <div>
                    <Badge variant="outline" className="capitalize">
                      Faixa {profile.belt_color}
                    </Badge>
                  </div>
                )}
                {profile?.team && (
                  <div>
                    <p className="text-sm">
                      <span className="font-medium">Equipe:</span> {profile.team}
                    </p>
                  </div>
                )}
                {profile?.weight_category && (
                  <div>
                    <p className="text-sm">
                      <span className="font-medium">Categoria:</span> {profile.weight_category}
                    </p>
                  </div>
                )}
                <Button asChild className="w-full bg-transparent" variant="outline">
                  <Link href="/dashboard/profile">Editar Perfil</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Ranking */}
            {ranking && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Trophy className="h-5 w-5 mr-2" />
                    Meu Ranking
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-secondary mb-2">{ranking.total_points}</div>
                    <p className="text-muted-foreground mb-4">pontos totais</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="font-semibold text-green-600">{ranking.wins}</div>
                        <div className="text-muted-foreground">Vitórias</div>
                      </div>
                      <div>
                        <div className="font-semibold text-red-600">{ranking.losses}</div>
                        <div className="text-muted-foreground">Derrotas</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Event Registrations */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    Minhas Inscrições
                  </CardTitle>
                  <Button asChild>
                    <Link href="/eventos">Ver Eventos</Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {registrations && registrations.length > 0 ? (
                  <div className="space-y-4">
                    {registrations.map((registration: any) => (
                      <div key={registration.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">{registration.events?.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {new Date(registration.events?.event_date).toLocaleDateString("pt-BR")} •{" "}
                            {registration.events?.location}
                          </p>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge variant="outline">{registration.belt_color}</Badge>
                            <Badge variant="outline">{registration.weight_category}</Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge
                            className={
                              registration.payment_status === "paid"
                                ? "bg-green-600 text-white"
                                : registration.payment_status === "pending"
                                  ? "bg-yellow-600 text-white"
                                  : "bg-red-600 text-white"
                            }
                          >
                            {registration.payment_status === "paid"
                              ? "Pago"
                              : registration.payment_status === "pending"
                                ? "Pendente"
                                : "Cancelado"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">Você ainda não se inscreveu em nenhum evento</p>
                    <Button asChild className="mt-4">
                      <Link href="/eventos">Ver Eventos Disponíveis</Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Ações Rápidas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button asChild variant="outline" className="h-20 flex-col bg-transparent">
                    <Link href="/eventos">
                      <Calendar className="h-6 w-6 mb-2" />
                      Ver Eventos
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-20 flex-col bg-transparent">
                    <Link href="/ranking">
                      <Trophy className="h-6 w-6 mb-2" />
                      Ranking
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-20 flex-col bg-transparent">
                    <Link href="/dashboard/profile">
                      <User className="h-6 w-6 mb-2" />
                      Meu Perfil
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
