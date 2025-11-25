import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Target, Users, Trophy, Heart } from "lucide-react"

export default function QuemSomosPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Quem Somos</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            O Circuito Interior de Jiu Jitsu nasceu da paixão pelo esporte e do desejo de promover competições de alto
            nível no interior do Brasil.
          </p>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="text-center">
            <CardHeader>
              <Target className="h-12 w-12 mx-auto mb-4 text-secondary" />
              <CardTitle>Nossa Missão</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Promover o desenvolvimento do Jiu-Jitsu através de competições organizadas, seguras e acessíveis para
                atletas de todas as idades e níveis.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Trophy className="h-12 w-12 mx-auto mb-4 text-secondary" />
              <CardTitle>Nossa Visão</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Ser reconhecido como o principal circuito de competições de Jiu-Jitsu do interior brasileiro, formando
                campeões e promovendo valores.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Heart className="h-12 w-12 mx-auto mb-4 text-secondary" />
              <CardTitle>Nossos Valores</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Respeito, disciplina, fair play e excelência. Acreditamos que o esporte transforma vidas e constrói
                caráter.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* History */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Nossa História</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-6">
              Fundado em 2020, o Circuito Interior de Jiu Jitsu (CIJJ) surgiu da necessidade de criar um espaço dedicado
              às competições de Jiu-Jitsu no interior do Brasil. Nossos fundadores, praticantes apaixonados pela arte
              suave, identificaram a carência de eventos organizados e de qualidade fora dos grandes centros urbanos.
            </p>
            <p className="text-muted-foreground mb-6">
              Começamos com um pequeno torneio local que reuniu 50 atletas. Hoje, nossos eventos atraem mais de 500
              competidores de diversas cidades, consolidando-nos como uma referência no cenário nacional do Jiu-Jitsu.
            </p>
            <p className="text-muted-foreground">
              Ao longo desses anos, já realizamos mais de 50 eventos, revelamos talentos que hoje competem em nível
              internacional e, mais importante, contribuímos para o crescimento e fortalecimento da comunidade do
              Jiu-Jitsu brasileiro.
            </p>
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Nossa Equipe</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-24 h-24 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-muted-foreground" />
                </div>
                <CardTitle>João Silva</CardTitle>
                <Badge variant="secondary">Diretor Geral</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Faixa preta 3º grau, 20 anos de experiência em competições e organização de eventos.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-24 h-24 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-muted-foreground" />
                </div>
                <CardTitle>Maria Santos</CardTitle>
                <Badge variant="secondary">Coordenadora Técnica</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Faixa preta 2º grau, especialista em regulamentação e arbitragem de competições.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-24 h-24 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-muted-foreground" />
                </div>
                <CardTitle>Carlos Oliveira</CardTitle>
                <Badge variant="secondary">Diretor de Marketing</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Especialista em comunicação esportiva e desenvolvimento de parcerias estratégicas.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Achievements */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-8">Nossos Números</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">500+</div>
              <div className="text-muted-foreground">Atletas Cadastrados</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">50+</div>
              <div className="text-muted-foreground">Eventos Realizados</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">15+</div>
              <div className="text-muted-foreground">Cidades Atendidas</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">5</div>
              <div className="text-muted-foreground">Anos de Experiência</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
