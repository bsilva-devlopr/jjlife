import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle } from "lucide-react"
import Link from "next/link"

interface AuthErrorPageProps {
  searchParams: Promise<{ error?: string }>
}

export default async function AuthErrorPage({ searchParams }: AuthErrorPageProps) {
  const params = await searchParams
  const error = params?.error

  const getErrorMessage = (errorCode?: string) => {
    switch (errorCode) {
      case "access_denied":
        return "Acesso negado. Verifique suas credenciais."
      case "server_error":
        return "Erro interno do servidor. Tente novamente mais tarde."
      case "temporarily_unavailable":
        return "Serviço temporariamente indisponível."
      default:
        return "Ocorreu um erro durante a autenticação."
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">CIJJ</span>
            </div>
            <span className="font-bold text-2xl text-foreground">Circuito Interior</span>
          </Link>
        </div>

        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <CardTitle className="text-2xl">Erro de Autenticação</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center space-y-4">
              <p className="text-muted-foreground">{getErrorMessage(error)}</p>
              {error && <p className="text-sm text-muted-foreground bg-muted p-2 rounded">Código do erro: {error}</p>}
              <div className="space-y-2">
                <Button asChild className="w-full">
                  <Link href="/auth/login">Tentar Novamente</Link>
                </Button>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/">Voltar ao Início</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
