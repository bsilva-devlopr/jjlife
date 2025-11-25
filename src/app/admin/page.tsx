import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, Trophy, Camera, Plus, UserCheck, Swords } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import Link from "next/link"
import { checkAdminAccess } from "@/components/admin/admin-check"

export default async function AdminDashboard() {
  const { user, admin } = await checkAdminAccess()

  const supabase = await createClient()

  // Check if user is authenticated and is admin
  if (!user || !admin) {
    redirect("/auth/login")
  }

  // Fetch dashboard statistics
  const { count: eventsCount } = await supabase.from("events").select("*", { count: "exact", head: true })
  const { count: registrationsCount } = await supabase
    .from("event_registrations")
    .select("*", { count: "exact", head: true })
  const { count: photosCount } = await supabase.from("photos").select("*", { count: "exact", head: true })
  const { count: usersCount } = await supabase.from("profiles").select("*", { count: "exact", head: true })
  const { count: matchesCount } = await supabase.from("matches").select("*", { count: "exact", head: true })
  const { count: rankingCount } = await supabase.from("rankings").select("*", { count: "exact", head: true })

  const { data: recentEvents } = await supabase
    .from("events")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5)

  const { data: recentRegistrations } = await supabase
    .from("event_registrations")
    .select(`
      *,
      events(name),
      profiles(full_name)
    `)
    .order("created_at", { ascending: false })
    .limit(5)

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Painel Administrativo</h1>
          <p className="text-lg sm:text-xl text-muted-foreground">Gerencie eventos, inscrições e conteúdo do CIJJ</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground">Eventos</p>
                  <p className="text-2xl sm:text-3xl font-bold text-foreground">{eventsCount || 0}</p>
                </div>
                <Calendar className="h-6 w-6 sm:h-8 sm:w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground">Inscrições</p>
                  <p className="text-2xl sm:text-3xl font-bold text-foreground">{registrationsCount || 0}</p>
                </div>
                <Users className="h-6 w-6 sm:h-8 sm:w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground">Usuários</p>
                  <p className="text-2xl sm:text-3xl font-bold text-foreground">{usersCount || 0}</p>
                </div>
                <UserCheck className="h-6 w-6 sm:h-8 sm:w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground">Lutas</p>
                  <p className="text-2xl sm:text-3xl font-bold text-foreground">{matchesCount || 0}</p>
                </div>
                <Swords className="h-6 w-6 sm:h-8 sm:w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground">Ranking</p>
                  <p className="text-2xl sm:text-3xl font-bold text-foreground">{rankingCount || 0}</p>
                </div>
                <Trophy className="h-6 w-6 sm:h-8 sm:w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground">Fotos</p>
                  <p className="text-2xl sm:text-3xl font-bold text-foreground">{photosCount || 0}</p>
                </div>
                <Camera className="h-6 w-6 sm:h-8 sm:w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Ações Rápidas</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
            <Link
              href="/admin/eventos/novo"
              className="flex flex-col items-center justify-center p-4 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors text-center"
            >
              <Plus className="h-5 w-5 mb-2" />
              <span className="text-sm font-medium">Novo Evento</span>
            </Link>

            <Link
              href="/admin/eventos"
              className="flex flex-col items-center justify-center p-4 border border-border rounded-lg hover:bg-muted transition-colors text-center"
            >
              <Calendar className="h-5 w-5 mb-2" />
              <span className="text-sm font-medium">Eventos</span>
            </Link>

            <Link
              href="/admin/usuarios"
              className="flex flex-col items-center justify-center p-4 border border-border rounded-lg hover:bg-muted transition-colors text-center"
            >
              <UserCheck className="h-5 w-5 mb-2" />
              <span className="text-sm font-medium">Usuários</span>
            </Link>

            <Link
              href="/admin/competicoes"
              className="flex flex-col items-center justify-center p-4 border border-border rounded-lg hover:bg-muted transition-colors text-center"
            >
              <Swords className="h-5 w-5 mb-2" />
              <span className="text-sm font-medium">Competições</span>
            </Link>

            <Link
              href="/admin/ranking"
              className="flex flex-col items-center justify-center p-4 border border-border rounded-lg hover:bg-muted transition-colors text-center"
            >
              <Trophy className="h-5 w-5 mb-2" />
              <span className="text-sm font-medium">Ranking</span>
            </Link>

            <Link
              href="/admin/fotos"
              className="flex flex-col items-center justify-center p-4 border border-border rounded-lg hover:bg-muted transition-colors text-center"
            >
              <Camera className="h-5 w-5 mb-2" />
              <span className="text-sm font-medium">Fotos</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Recent Events */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Eventos Recentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 sm:space-y-4">
                {recentEvents?.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium truncate">{event.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(event.event_date).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                    <Badge
                      variant={
                        event.status === "registration_open"
                          ? "default"
                          : event.status === "completed"
                            ? "secondary"
                            : "outline"
                      }
                      className="ml-2 flex-shrink-0"
                    >
                      {event.status === "registration_open"
                        ? "Aberto"
                        : event.status === "completed"
                          ? "Finalizado"
                          : "Em Breve"}
                    </Badge>
                  </div>
                ))}
                {(!recentEvents || recentEvents.length === 0) && (
                  <p className="text-muted-foreground text-center py-8">Nenhum evento encontrado</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Registrations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Inscrições Recentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 sm:space-y-4">
                {recentRegistrations?.map((registration) => (
                  <div
                    key={registration.id}
                    className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium truncate">{registration.profiles?.full_name}</p>
                      <p className="text-sm text-muted-foreground truncate">{registration.events?.name}</p>
                    </div>
                    <Badge
                      variant={registration.status === "confirmed" ? "default" : "outline"}
                      className="ml-2 flex-shrink-0"
                    >
                      {registration.status === "confirmed" ? "Confirmado" : "Pendente"}
                    </Badge>
                  </div>
                ))}
                {(!recentRegistrations || recentRegistrations.length === 0) && (
                  <p className="text-muted-foreground text-center py-8">Nenhuma inscrição encontrada</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
