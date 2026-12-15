import { Header, Weave } from '../Brand'
import { SocialLink } from '../Link'
import { socialMetadata } from '../meta'
import { Calculator } from './Calculator'
import { ArrowRight } from 'lucide-react'

export const metadata = socialMetadata('/agencias', 'whaapy para agencias | Costo por cliente',
  'Calcula cuánto cuesta ofrecer atención por WhatsApp con IA a los clientes de tu agencia. Precios mensuales en pesos mexicanos.')

const questions = [
  ['¿Cómo se calcula el precio?', 'Contamos un negocio por cliente. Mini Agencia cuesta $5,000 MXN al mes para hasta cinco negocios. A partir del sexto, Agencia cuesta $9,500 MXN al mes e incluye 20 negocios. Del 21 al 50 sumas $250 por cada uno y desde el 51 sumas $200 por cada nuevo negocio. Son precios antes de IVA.'],
  ['¿Qué cuenta como conversación de IA?', 'La primera respuesta que envía el agente abre una ventana de 24 horas para ese contacto en ese negocio. Las demás respuestas de IA en ese periodo cuentan dentro de la misma conversación. Todos tus clientes comparten las conversaciones del plan.'],
  ['¿Qué se paga por separado?', 'Meta cobra los mensajes de WhatsApp directamente al negocio, según su tarifa. whaapy no agrega comisión. La calculadora solo considera la plataforma. Tú defines cuánto cobrar por la implementación y la atención de cada cuenta.'],
  ['¿Mi cliente puede seguir usando su celular?', 'Sí. Con la opción de coexistencia de Meta, tu cliente conserva su número y puede seguir usando la app de WhatsApp Business mientras su equipo atiende desde whaapy.'],
]

export default function Agencies() {
  return (
    <>
      <Header />
      <main>
        <div className="tl-agency">
          <div className="tl-wrap tl-columns">
            <div className="tl-pitch">
              <h1>Un agente de IA para cada cliente de tu agencia<span>.</span></h1>
              <p>Cada negocio tiene su número de WhatsApp, su bandeja y sus propias reglas. Tú administras todas las cuentas desde whaapy y pagas en pesos.</p>
              <Weave />
            </div>
            <Calculator />
          </div>
        </div>
        <section className="tl-wrap tl-faq">
          <h2>Antes de cotizar.</h2>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
            <SocialLink href="/academia" className="tl-more">Ver cómo funciona <ArrowRight size={18} /></SocialLink>
          </div>
        </section>
      </main>
    </>
  )
}
