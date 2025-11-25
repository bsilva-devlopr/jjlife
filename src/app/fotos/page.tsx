import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Camera, Download, Eye } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

export default async function FotosPage() {
  const supabase = await createClient()

  // Fetch photos with event information
  const { data: photos } = await supabase
    .from("photos")
    .select(`
      *,
      events (name, event_date)
    `)
    .order("created_at", { ascending: false })

  // Group photos by event
  const photosByEvent = photos?.reduce((acc: any, photo: any) => {
    const eventName = photo.events?.name || "Galeria Geral"
    if (!acc[eventName]) {
      acc[eventName] = []
    }
    acc[eventName].push(photo)
    return acc
  }, {})

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Galeria de Fotos</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Reviva os melhores momentos das competições do Circuito Interior de Jiu Jitsu através das nossas fotos
            oficiais.
          </p>
        </div>

        {/* Photo Galleries by Event */}
        <div className="space-y-12">
          {photosByEvent &&
            Object.keys(photosByEvent).map((eventName) => (
              <div key={eventName}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-foreground">{eventName}</h2>
                  <Badge variant="outline">
                    {photosByEvent[eventName].length} foto{photosByEvent[eventName].length !== 1 ? "s" : ""}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {photosByEvent[eventName].map((photo: any) => (
                    <Card key={photo.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="aspect-square relative overflow-hidden">
                        <img
                          src={photo.url || "/placeholder.svg?height=300&width=300&query=jiu-jitsu-competition"}
                          alt={photo.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="flex space-x-2">
                            <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        {photo.category === "featured" && (
                          <Badge className="absolute top-2 left-2 bg-secondary text-secondary-foreground">
                            Destaque
                          </Badge>
                        )}
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-medium text-foreground mb-1 line-clamp-2">{photo.title}</h3>
                        {photo.description && (
                          <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{photo.description}</p>
                        )}
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span className="capitalize">{photo.category}</span>
                          <span>{new Date(photo.created_at).toLocaleDateString("pt-BR")}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}

          {!photos || photos.length === 0 ? (
            <div className="text-center py-12">
              <Camera className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Galeria em construção</h3>
              <p className="text-muted-foreground">As fotos dos eventos serão publicadas aqui após cada competição.</p>
            </div>
          ) : null}
        </div>

        {/* Photo Guidelines */}
        <Card className="mt-12 border-green-200 bg-green-50">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <Camera className="h-6 w-6 text-green-600 mt-1" />
              <div>
                <h3 className="font-semibold text-green-800 mb-2">Sobre as Fotos</h3>
                <div className="text-green-700 space-y-1 text-sm">
                  <p>• Todas as fotos são de propriedade do CIJJ e dos fotógrafos credenciados</p>
                  <p>• Para uso comercial das imagens, entre em contato conosco</p>
                  <p>• Atletas podem solicitar fotos específicas através do nosso contato</p>
                  <p>• Novas fotos são adicionadas regularmente após cada evento</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
