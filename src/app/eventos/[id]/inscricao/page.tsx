import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { EventRegistrationForm } from "@/components/event-registration-form"

interface EventRegistrationPageProps {
  params: Promise<{ id: string }>
}

export default async function EventRegistrationPage({ params }: EventRegistrationPageProps) {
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

  // Check if registration is open
  if (event.status !== "registration_open") {
    redirect(`/eventos/${id}`)
  }

  // Fetch user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  // Check if user is already registered
  const { data: existingRegistration } = await supabase
    .from("event_registrations")
    .select("*")
    .eq("event_id", id)
    .eq("user_id", data.user.id)
    .single()

  if (existingRegistration) {
    redirect(`/eventos/${id}/inscricao/confirmacao`)
  }

  // Check if event is full
  const { count: registrationsCount } = await supabase
    .from("event_registrations")
    .select("*", { count: "exact", head: true })
    .eq("event_id", id)

  const isFull = registrationsCount && event.max_participants && registrationsCount >= event.max_participants

  if (isFull) {
    redirect(`/eventos/${id}`)
  }

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Inscrição no Evento</h1>
          <h2 className="text-xl text-muted-foreground">{event.name}</h2>
          <p className="text-muted-foreground">
            {new Date(event.event_date).toLocaleDateString("pt-BR")} • {event.location}
          </p>
        </div>

        <EventRegistrationForm event={event} user={data.user} profile={profile} />
      </div>
    </div>
  )
}
