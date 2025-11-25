import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Users, DollarSign, Clock, FileText } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"

interface EventPageProps {
  params: Promise<{ id: string }>
}

export default async function EventPage({ params }: EventPageProps) {
  const { id } = await params
  const supabase = await createClient()

  // Fetch event details
  const { data: event } = await supabase.from("events").select("*").eq("id", id).single()

  if (!event) {
    notFound()
  }

  // Fetch registrations count
  const { count: registrationsCount } = await supabase
    .from("event_registrations")
    .select("*", { count: "exact", head: true })
    .eq("event_id", id)

  // Check if user is authenticated and registered
  const { data: userData } = await supabase.auth.getUser()
  let userRegistration = null
  if (userData?.user) {
    const { data: registration } = await supabase
      .from("event_registrations")
      .select("*")
      .eq("event_id", id)
      .eq("user_id", userData.user.id)
      .single()
    userRegistration = registration
  }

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

  const isRegistrationOpen = event.status === "registration_open"
  const registrationEndDate = new Date(event.registration_end_date)
  const eventDate = new Date(event.event_date)
  const today = new Date()

  const isFull = registrationsCount && event.max_participants && registrationsCount >= event.max_participants

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">{event.name}</h1>
            {getStatusBadge(event.status)}
          </div>
          <p className="text-xl text-muted-foreground">{event.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Event Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Informações do Evento
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Data do Evento</p>
                      <p className="text-muted-foreground">
                        {eventDate.toLocaleDateString("pt-BR", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Local</p>
                      <p className="text-muted-foreground">{event.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <DollarSign className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Taxa de Inscrição</p>
                      <p className="text-muted-foreground">R$ {event.entry_fee}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Participantes</p>
                      <p className="text-muted-foreground">
                        {registrationsCount || 0} / {event.max_participants}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Cronograma de Inscrições
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span>Início das Inscrições</span>
                  <span className="font-medium">
                    {new Date(event.registration_start_date).toLocaleDateString("pt-BR")}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span>Fim das Inscrições</span>
                  <span className="font-medium">{registrationEndDate.toLocaleDateString("pt-BR")}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span>Data do Evento</span>
                  <span className="font-medium">{eventDate.toLocaleDateString("pt-BR")}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Informações Importantes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="prose prose-sm max-w-none text-muted-foreground">
                  <ul className="space-y-2">
                    <li>Apresentar-se no local com 1 hora de antecedência</li>
                    <li>Trazer documento de identidade com foto</li>
                    <li>Atestado médico válido (máximo 30 dias)</li>
                    <li>Kimono limpo e em boas condições</li>
                    <li>Unhas cortadas e sem joias/piercings</li>
                    <li>Consultar o regulamento oficial antes da competição</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Registration Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{userRegistration ? "Sua Inscrição" : "Inscrição"}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">R$ {event.entry_fee}</div>
                  <p className="text-muted-foreground">Taxa de inscrição</p>
                </div>

                {userRegistration ? (
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-green-800 font-medium text-center">✓ Você está inscrito neste evento</p>
                    </div>
                    <div className="text-sm space-y-1">
                      <p>
                        <span className="font-medium">Status:</span>{" "}
                        {userRegistration.status === "confirmed" ? "Confirmado" : "Pendente"}
                      </p>
                      <p>
                        <span className="font-medium">Categoria:</span> {userRegistration.weight_category}
                      </p>
                      <p>
                        <span className="font-medium">Faixa:</span> {userRegistration.belt_rank}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {isRegistrationOpen && !isFull && today <= registrationEndDate ? (
                      <a
                        href={`/eventos/${id}/inscricao`}
                        className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-medium py-3 px-4 rounded-lg transition-colors text-center block"
                      >
                        Inscrever-se Agora
                      </a>
                    ) : (
                      <div className="w-full bg-muted text-muted-foreground font-medium py-3 px-4 rounded-lg text-center">
                        {isFull
                          ? "Evento Lotado"
                          : today > registrationEndDate
                            ? "Inscrições Encerradas"
                            : "Inscrições em Breve"}
                      </div>
                    )}

                    {!userData?.user && (
                      <p className="text-sm text-muted-foreground text-center">
                        <a href="/auth/login" className="text-secondary hover:underline">
                          Faça login
                        </a>{" "}
                        para se inscrever
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Participantes Inscritos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-2xl font-bold mb-2">{registrationsCount || 0}</div>
                  <p className="text-muted-foreground">atletas confirmados</p>
                  {event.max_participants && (
                    <div className="mt-3">
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-secondary h-2 rounded-full transition-all duration-300"
                          style={{
                            width: `${Math.min(((registrationsCount || 0) / event.max_participants) * 100, 100)}%`,
                          }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {event.max_participants - (registrationsCount || 0)} vagas restantes
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
