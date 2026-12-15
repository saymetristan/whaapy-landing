import { Header, WhatsApp } from '../Brand'
import { socialMetadata } from '../meta'
import { Lessons } from './Lessons'

export const metadata = socialMetadata('/academia', 'Academia de whaapy | Tutoriales en video',
  'Aprende a conectar WhatsApp, configurar tu agente de IA y atender con tu equipo en whaapy.')

export default function Academy() {
  return (
    <>
      <Header />
      <main className="tl-wrap tl-academy">
        <h1>whaapy, paso a paso.</h1>
        <Lessons />
        <div className="tl-help">
          <h2>¿Lo probamos con tu negocio?</h2>
          <WhatsApp>Probar por WhatsApp</WhatsApp>
        </div>
      </main>
    </>
  )
}
