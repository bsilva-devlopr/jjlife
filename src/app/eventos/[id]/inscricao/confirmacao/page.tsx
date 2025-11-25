import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { CheckCircle, Calendar, MapPin, CreditCard, FileText } from "lucide-react"

interface RegistrationConfirmationPageProps {
  params: Promise<{ id: string }>
}

export default async function RegistrationConfirmationPage({ params }: RegistrationConfirmationPageProps) {
  const { id } = await params
  const supabase = await createClient()

  // Check if user is authenticated
  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Fetch event details
  const { data: event } = await supabase.from("events").select("*").eq("id", id).single()

  if (!event) {
    notFound()
  }

  // Fetch user registration
  const { data: registration } = await supabase
    .from("event_registrations")
    .select("*")
    .eq("event_id", id)
    .eq("user_id", data.user.id)
    .single()

  if (!registration) {
    redirect(`/eventos/${id}`)
  }

  // Fetch user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  const getPaymentStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge className="bg-green-600 text-white">Pago</Badge>
      case "pending":
        return <Badge className="bg-yellow-600 text-white">Pagamento Pendente</Badge>
      case "cancelled":
        return <Badge className="bg-red-600 text-white">Cancelado</Badge>
      default:
        return <Badge variant="outline">Desconhecido</Badge>
    }
  }

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Inscrição Realizada!</h1>
          <p className="text-muted-foreground">Sua inscrição foi registrada com sucesso</p>
        </div>

        {/* Registration Details */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Detalhes da Inscrição</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">{event.name}</h3>
              <p className="text-muted-foreground">{event.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{new Date(event.event_date).toLocaleDateString("pt-BR")}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{event.location}</span>
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="font-medium mb-2">Dados do Competidor</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Nome:</span>
                  <span className="ml-2 font-medium">{profile?.full_name}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Email:</span>
                  <span className="ml-2 font-medium">{data.user.email}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Faixa:</span>
                  <span className="ml-2 font-medium capitalize">{registration.belt_color}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Categoria:</span>
                  <span className="ml-2 font-medium">{registration.weight_category}</span>
                </div>
                {registration.team && (
                  <div className="md:col-span-2">
                    <span className="text-muted-foreground">Equipe:</span>
                    <span className="ml-2 font-medium">{registration.team}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex items-center justify-between">
                <span className="font-medium">Status do Pagamento:</span>
                {getPaymentStatusBadge(registration.payment_status)}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Information */}
        {registration.payment_status === "pending" && (
          <Card className="mb-6 border-yellow-200 bg-yellow-50">
            <CardHeader>
              <CardTitle className="flex items-center text-yellow-800">
                <CreditCard className="h-5 w-5 mr-2" />
                Pagamento Pendente
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-yellow-700 space-y-3">
                <div className="flex items-center justify-between">
                  <span>Taxa de Inscrição:</span>
                  <span className="font-bold text-lg">R$ {event.entry_fee}</span>
                </div>
                <p className="text-sm">
                  Para confirmar sua inscrição, realize o pagamento através de uma das opções abaixo:
                </p>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>PIX:</strong> contato@cijj.com.br
                  </p>
                  <p>
                    <strong>Transferência:</strong> Banco 001 - Ag: 1234 - CC: 12345-6
                  </p>
                  <p>
                    <strong>Boleto:</strong> Solicite por email ou WhatsApp
                  </p>
                </div>
                <p className="text-sm font-medium">
                  Após o pagamento, envie o comprovante para nosso WhatsApp: (11) 99999-9999
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Next Steps */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Próximos Passos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                  1
                </div>
                <div>
                  <p className="font-medium">Realize o pagamento</p>
                  <p className="text-muted-foreground">
                    {registration.payment_status === "paid"
                      ? "✓ Pagamento confirmado"
                      : "Efetue o pagamento da taxa de inscrição"}
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                  2
                </div>
                <div>
                  <p className="font-medium">Prepare a documentação</p>
                  <p className="text-muted-foreground">RG, atestado médico válido (máximo 30 dias)</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                  3
                </div>
                <div>
                  <p className="font-medium">Compareça no dia do evento</p>
                  <p className="text-muted-foreground">Chegue com 1 hora de antecedência para credenciamento</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild className="flex-1">
            <Link href="/dashboard">Ir para Dashboard</Link>
          </Button>
          <Button asChild variant="outline" className="flex-1 bg-transparent">
            <Link href={`/eventos/${id}`}>Voltar ao Evento</Link>
          </Button>
        </div>

        {/* Contact Information */}
        <Card className="mt-6 border-blue-200 bg-blue-50">
          <CardContent className="pt-6">
            <div className="text-center text-blue-700">
              <p className="font-medium mb-2">Dúvidas sobre sua inscrição?</p>
              <p className="text-sm">WhatsApp: (11) 99999-9999 | Email: contato@cijj.com.br</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
