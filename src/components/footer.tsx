import Link from "next/link"
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                <span className="text-secondary-foreground font-bold text-lg">CIJJ</span>
              </div>
              <span className="font-bold text-xl">Circuito Interior de Jiu Jitsu</span>
            </div>
            <p className="text-primary-foreground/80 mb-4 max-w-md">
              O maior circuito de competições de Jiu-Jitsu do interior, promovendo o crescimento e desenvolvimento dos
              atletas em todas as categorias.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                <Facebook className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                <Instagram className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                <Youtube className="h-6 w-6" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/eventos" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Próximos Eventos
                </Link>
              </li>
              <li>
                <Link href="/ranking" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Ranking Atual
                </Link>
              </li>
              <li>
                <Link href="/resultados" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Resultados
                </Link>
              </li>
              <li>
                <Link href="/regulamento" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Regulamento
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contato</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span className="text-primary-foreground/80">contato@cijj.com.br</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span className="text-primary-foreground/80">(11) 99999-9999</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span className="text-primary-foreground/80">São Paulo, SP</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © 2025 Circuito Interior de Jiu Jitsu. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
