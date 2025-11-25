import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, CheckCircle, XCircle, Clock } from "lucide-react"

export default function RegulamentoPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Regulamento</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Conheça as regras e regulamentações que regem as competições do Circuito Interior de Jiu Jitsu.
          </p>
        </div>

        {/* General Rules */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center">
              <CheckCircle className="h-6 w-6 mr-2 text-green-600" />
              Regras Gerais
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2">1. Inscrições</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>As inscrições devem ser feitas exclusivamente através do site oficial</li>
                <li>É obrigatório o preenchimento completo do perfil do atleta</li>
                <li>O pagamento da taxa de inscrição deve ser realizado até a data limite</li>
                <li>Não serão aceitas inscrições após o prazo estabelecido</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">2. Documentação</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>Documento de identidade com foto (RG, CNH ou Passaporte)</li>
                <li>Atestado médico válido (máximo 30 dias)</li>
                <li>Comprovante de graduação (faixa) emitido por professor credenciado</li>
                <li>Termo de responsabilidade assinado (menores precisam de responsável)</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Categories */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Categorias de Competição</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-foreground mb-3">Por Faixa</h3>
                <div className="space-y-2">
                  <Badge variant="outline">Branca</Badge>
                  <Badge variant="outline">Azul</Badge>
                  <Badge variant="outline">Roxa</Badge>
                  <Badge variant="outline">Marrom</Badge>
                  <Badge variant="outline">Preta</Badge>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-3">Por Peso (Masculino)</h3>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div>Galo: até 57,5kg</div>
                  <div>Pluma: 57,6kg a 64kg</div>
                  <div>Pena: 64,1kg a 70kg</div>
                  <div>Leve: 70,1kg a 76kg</div>
                  <div>Meio-médio: 76,1kg a 82,3kg</div>
                  <div>Médio: 82,4kg a 88,3kg</div>
                  <div>Meio-pesado: 88,4kg a 94,3kg</div>
                  <div>Pesado: 94,4kg a 100,5kg</div>
                  <div>Super-pesado: 100,6kg a 107kg</div>
                  <div>Pesadíssimo: acima de 107kg</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Competition Rules */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center">
              <Clock className="h-6 w-6 mr-2 text-blue-600" />
              Regras de Competição
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Tempo de Luta</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>Faixa Branca e Azul: 5 minutos</li>
                <li>Faixa Roxa e Marrom: 6 minutos</li>
                <li>Faixa Preta: 8 minutos</li>
                <li>Finais: tempo estendido em 2 minutos</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Sistema de Pontuação</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>Raspagem: 2 pontos</li>
                <li>Joelhada na barriga: 2 pontos</li>
                <li>Passagem de guarda: 3 pontos</li>
                <li>Montada: 4 pontos</li>
                <li>Pegada nas costas: 4 pontos</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Vantagens</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>Tentativa de finalização bem executada</li>
                <li>Quase passagem de guarda</li>
                <li>Quase raspagem</li>
                <li>Quase montada ou pegada nas costas</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Prohibited Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center">
              <XCircle className="h-6 w-6 mr-2 text-red-600" />
              Ações Proibidas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-foreground mb-3">Faltas Graves</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                  <li>Golpes de punho, cotovelo, joelho ou cabeça</li>
                  <li>Puxar cabelo, orelha ou genitais</li>
                  <li>Colocar dedos em orifícios do corpo</li>
                  <li>Morder ou arranhar</li>
                  <li>Aplicar pressão nos olhos</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-3">Faltas Leves</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                  <li>Sair da área de luta propositalmente</li>
                  <li>Evitar o combate (passividade)</li>
                  <li>Segurar a roupa do oponente</li>
                  <li>Falar durante a luta</li>
                  <li>Desrespeitar o árbitro</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Uniform */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Uniforme e Equipamentos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Kimono (Gi)</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>Cores permitidas: branco, azul ou preto</li>
                <li>Kimono deve estar limpo e em boas condições</li>
                <li>Mangas devem chegar até o punho</li>
                <li>Calça deve chegar até o tornozelo</li>
                <li>Faixa deve estar amarrada corretamente</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Itens Obrigatórios</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                <li>Protetor bucal (recomendado)</li>
                <li>Unhas cortadas</li>
                <li>Cabelo preso (se longo)</li>
                <li>Remoção de joias e piercings</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Important Notice */}
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="text-xl flex items-center text-orange-800">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Aviso Importante
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-orange-700">
              Este regulamento pode ser atualizado a qualquer momento. É responsabilidade do atleta manter-se informado
              sobre as regras vigentes. Dúvidas devem ser esclarecidas com a organização antes do evento.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
