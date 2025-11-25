import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Users, Plus, Edit, Trash2 } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import { checkAdminAccess } from "@/components/admin/admin-check"

export default async function AdminEvents() {
  await checkAdminAccess()

  const supabase = await createClient()

  // Fetch all events
  const { data: events } = await supabase
    .from("events")
    .select(`
      *,
      event_registrations(count)
    `)
    .order("event_date", { ascending: false })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "registration_open":
        return <Badge className="bg-green-600 text-white">Inscrições Abertas</Badge>
      case "registration_closed":
        return <Badge className="bg-yellow-600 text-white">Inscrições Encerradas</Badge>
      case "completed":
        return <Badge className="bg-gray-600 text-white">Finalizado</Badge>
      case "cancelled":
        return <Badge className="bg-red-600 text-white">Cancelado</Badge>
      default:
        return <Badge variant="outline">Em Breve</Badge>
    }
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Gerenciar Eventos</h1>
            <p className="text-lg sm:text-xl text-muted-foreground">Administre todos os eventos do CIJJ</p>
          </div>
          <Button asChild className="flex items-center gap-2">
            <Link href="/admin/eventos/novo">
              <Plus className="h-5 w-5" />
              Novo Evento
            </Link>
          </Button>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {events?.map((event) => (
            <Card key={event.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg leading-tight">{event.name}</CardTitle>
                  {getStatusBadge(event.status)}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm line-clamp-2">{event.description}</p>

                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <Calendar className="h-4 w-4 mr-2 text-muted-foreground flex-shrink-0" />
                    <span className="truncate">{new Date(event.event_date).toLocaleDateString("pt-BR")}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <MapPin className="h-4 w-4 mr-2 text-muted-foreground flex-shrink-0" />
                    <span className="truncate">{event.location}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Users className="h-4 w-4 mr-2 text-muted-foreground flex-shrink-0" />
                    <span>
                      {event.event_registrations?.length || 0} / {event.max_participants} inscritos
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <span className="text-lg font-bold text-secondary">R$ {event.entry_fee}</span>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="icon" asChild>
                      <Link href={`/admin/eventos/${event.id}/editar`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="hover:bg-destructive hover:text-destructive-foreground bg-transparent"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {(!events || events.length === 0) && (
          <Card>
            <CardContent className="text-center py-12">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Nenhum evento encontrado</h3>
              <p className="text-muted-foreground mb-4">Comece criando seu primeiro evento</p>
              <Button asChild className="flex items-center gap-2">
                <Link href="/admin/eventos/novo">
                  <Plus className="h-5 w-5" />
                  Criar Primeiro Evento
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
