import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Calendar, MapPin, Users } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

export default async function EventosPage() {
  const supabase = await createClient()

  // Fetch all events
  const { data: events } = await supabase.from("events").select("*").order("event_date", { ascending: true })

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
    <div className="min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Eventos</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Confira todos os eventos do Circuito Interior de Jiu Jitsu. Inscreva-se e participe das melhores
            competições.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events?.map((event) => (
            <Card key={event.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  {getStatusBadge(event.status)}
                  <span className="text-sm font-semibold text-secondary">R$ {event.entry_fee}</span>
                </div>
                <CardTitle className="text-xl">{event.name}</CardTitle>
                <CardDescription>{event.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-2" />
                    {new Date(event.event_date).toLocaleDateString("pt-BR", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-2" />
                    {event.location}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="h-4 w-4 mr-2" />
                    Máximo {event.max_participants} participantes
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-2" />
                    Inscrições até: {new Date(event.registration_end_date).toLocaleDateString("pt-BR")}
                  </div>
                </div>
                <Button
                  className="w-full"
                  asChild
                  disabled={event.status === "completed" || event.status === "cancelled"}
                >
                  <Link href={`/eventos/${event.id}`}>
                    {event.status === "registration_open" ? "Inscrever-se" : "Ver Detalhes"}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )) || (
            // Placeholder if no events
            <div className="col-span-full text-center py-12">
              <Calendar className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Nenhum evento disponível</h3>
              <p className="text-muted-foreground">Novos eventos serão anunciados em breve.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
