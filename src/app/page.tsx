import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Calendar, MapPin, Users, Trophy, ArrowRight } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

export default async function HomePage() {
  const supabase = await createClient()

  // Fetch upcoming events
  const { data: events } = await supabase
    .from("events")
    .select("*")
    .eq("status", "registration_open")
    .order("event_date", { ascending: true })
    .limit(3)

  // Fetch featured photos
  const { data: photos } = await supabase.from("photos").select("*").eq("is_featured", true).limit(4)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Circuito Interior de <span className="text-secondary">Jiu Jitsu</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
              O maior circuito de competições de Jiu-Jitsu do interior brasileiro. Junte-se a nós e teste suas
              habilidades contra os melhores atletas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                <Link href="/eventos" className="flex items-center">
                  Ver Próximos Eventos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                <Link href="/quem-somos">Saiba Mais</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Atletas Registrados</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Eventos Realizados</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">15+</div>
              <div className="text-muted-foreground">Cidades Participantes</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">5</div>
              <div className="text-muted-foreground">Anos de História</div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Próximos Eventos</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Não perca as próximas competições. Inscreva-se agora e garante sua vaga!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {events?.map((event) => (
              <Card key={event.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge className="bg-secondary text-secondary-foreground">
                      {event.status === "registration_open" ? "Inscrições Abertas" : "Em Breve"}
                    </Badge>
                    <span className="text-sm text-muted-foreground">R$ {event.entry_fee}</span>
                  </div>
                  <CardTitle className="text-xl">{event.name}</CardTitle>
                  <CardDescription>{event.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-2" />
                      {new Date(event.event_date).toLocaleDateString("pt-BR")}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-2" />
                      {event.location}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="h-4 w-4 mr-2" />
                      Máximo {event.max_participants} participantes
                    </div>
                  </div>
                  <Button className="w-full" asChild>
                    <Link href={`/eventos/${event.id}`}>Ver Detalhes</Link>
                  </Button>
                </CardContent>
              </Card>
            )) ||
              // Placeholder cards if no events
              Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <Badge className="bg-secondary text-secondary-foreground w-fit">Em Breve</Badge>
                    <CardTitle className="text-xl">Evento em Preparação</CardTitle>
                    <CardDescription>Novos eventos serão anunciados em breve</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-2" />
                        Data a definir
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-2" />
                        Local a definir
                      </div>
                    </div>
                    <Button className="w-full" disabled>
                      Aguarde Novidades
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>

          <div className="text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/eventos">Ver Todos os Eventos</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Photos */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Momentos Especiais</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Reviva os melhores momentos das nossas competições
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {photos?.map((photo) => (
              <div key={photo.id} className="group cursor-pointer">
                <div className="aspect-square overflow-hidden rounded-lg bg-card">
                  <img
                    src={photo.image_url || "/placeholder.svg"}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="mt-2">
                  <h3 className="font-medium text-foreground">{photo.title}</h3>
                  <p className="text-sm text-muted-foreground">{photo.photographer}</p>
                </div>
              </div>
            )) ||
              // Placeholder photos if none exist
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="aspect-square overflow-hidden rounded-lg bg-card">
                    <img
                      src={`/jiu-jitsu-competition-.jpg?height=300&width=300&query=jiu-jitsu-competition-${i + 1}`}
                      alt={`Competição CIJJ ${i + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="mt-2">
                    <h3 className="font-medium text-foreground">Competição CIJJ</h3>
                    <p className="text-sm text-muted-foreground">Fotógrafo Oficial</p>
                  </div>
                </div>
              ))}
          </div>

          <div className="text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/fotos">Ver Todas as Fotos</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary text-secondary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Trophy className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Pronto para Competir?</h2>
          <p className="text-xl mb-8 text-secondary-foreground/90">
            Cadastre-se agora e participe do maior circuito de Jiu-Jitsu do interior
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/auth/sign-up">Criar Conta</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
