import { ArrowRight, ArrowUpRight, Building2, CodeXml, PlayCircle } from 'lucide-react'
import { Logo, Weave, WhatsApp } from '../Brand'
import { SocialLink } from '../Link'
import { socialMetadata } from '../meta'

export const metadata = socialMetadata('/hola', 'Prueba whaapy por WhatsApp',
  'Habla con el agente de IA, calcula el costo para tu agencia o aprende a usar whaapy.')

const links = [
  { href: '/agencias', title: 'Tengo una agencia', detail: 'Calcula el costo por cliente', icon: Building2 },
  { href: '/academia', title: 'Ver cómo funciona', detail: 'Tutoriales paso a paso', icon: PlayCircle },
  { href: 'https://docs.whaapy.com', title: 'Documentación de la API', detail: 'Conecta tus herramientas', icon: CodeXml },
]

export default function Welcome() {
  return (
    <main className="tl-bio">
      <header className="tl-poster">
        <Logo light />
        <h1>Tu negocio,<br />al alcance de<br />un mensaje.</h1>
        <Weave />
      </header>
      <div className="tl-links">
        <section className="tl-example" aria-label="Ejemplo de una conversación en una clínica">
          <p>Hola, ¿tienen cita para mañana?</p>
          <p><strong>Agente de IA</strong>Sí, tengo a las 10:00 y a las 12:30. ¿Cuál te queda mejor?</p>
        </section>
        <WhatsApp>Probar por WhatsApp</WhatsApp>
        <nav aria-label="Explora whaapy">
          {links.map(({ href, title, detail, icon: Icon }) => (
            <SocialLink href={href} key={href} className="tl-row">
              <Icon size={25} strokeWidth={1.7} />
              <span><b>{title}</b><small>{detail}</small></span>
              {href.startsWith('/') ? <ArrowRight size={21} /> : <ArrowUpRight size={21} />}
            </SocialLink>
          ))}
        </nav>
      </div>
    </main>
  )
}
