import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EventForm } from "@/components/admin/event-form"
import { checkAdminAccess } from "@/components/admin/admin-check"

export default async function NewEvent() {
  await checkAdminAccess()

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Criar Novo Evento</h1>
          <p className="text-xl text-muted-foreground">Adicione um novo evento ao circuito CIJJ</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informações do Evento</CardTitle>
          </CardHeader>
          <CardContent>
            <EventForm />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
