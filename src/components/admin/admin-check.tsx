import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export async function checkAdminAccess() {
  const supabase = await createClient()

  // Check if user is authenticated
  const { data: userData, error: userError } = await supabase.auth.getUser()

  if (userError || !userData?.user) {
    redirect("/auth/login")
  }

  // Check if user is admin
  const { data: adminData, error: adminError } = await supabase
    .from("admin_users")
    .select("*")
    .eq("id", userData.user.id)
    .single()

  console.log("[v0] Admin check for user:", userData.user.email)
  console.log("[v0] Admin data:", adminData)
  console.log("[v0] Admin error:", adminError)

  if (adminError || !adminData) {
    console.log("[v0] User is not admin, redirecting to dashboard")
    redirect("/dashboard")
  }

  return { user: userData.user, admin: adminData }
}
