'use client'

import { useState } from 'react'
import { CirclePlay, Play } from 'lucide-react'
import { captureEvent } from '@/app/lib/analytics'

// Selección del catálogo público de whaapy-frontend/lib/tutorials/catalog.json.
// Los videos ya incluyen subtítulos y tienen un póster con el mismo nombre.
const base = 'https://wixzlodmqwgedtavdkuy.supabase.co/storage/v1/object/public/tutorials/'
const lessons = [
  { title: 'Cómo responde tu agente de IA', key: '08-agente-ia/capitulos/01-como-funciona-tu-agente-ia', time: '1:52' },
  { title: 'Conserva tu app de WhatsApp', key: '01-onboarding/capitulos/03-conserva-tu-app-o-migra-tu-numero', time: '1:29' },
  { title: 'Conecta un número nuevo', key: '01-onboarding/capitulos/02-conecta-un-numero-nuevo', time: '1:22' },
  { title: 'Conoce la bandeja de entrada', key: '03-inbox/capitulos/01-conoce-tu-inbox', time: '0:46' },
  { title: 'Dale instrucciones al agente', key: '08-agente-ia/capitulos/02-instrucciones-reglas-y-datos', time: '2:16' },
  { title: 'Crea tu primera automatización', key: '10-automatizaciones/capitulos/02-crea-tu-primer-flujo', time: '1:52' },
]

export function Lessons() {
  const [lesson, setLesson] = useState(lessons[0])
  const [failed, setFailed] = useState(false)
  const [retry, setRetry] = useState(0)
  const url = base + lesson.key
  return (
    <section className="tl-lessons" aria-label="Tutoriales">
      <figure>
        <div className="tl-film">
          {failed ? (
            <div role="alert">
              <p>No pudimos cargar el video.</p>
              <button onClick={() => { setFailed(false); setRetry(retry + 1) }}>Volver a intentar</button>
              <a href={url + '.mp4'}>Abrir el video</a>
            </div>
          ) : (
            <video key={url + retry} aria-label={lesson.title} src={url + '.mp4'} poster={url + '.jpg'}
              controls playsInline preload="none" onError={() => setFailed(true)}
              onPlay={() => captureEvent('academy_video_play', { lesson: lesson.key })} />
          )}
        </div>
        <figcaption aria-live="polite">{lesson.title}</figcaption>
      </figure>
      <ol>
        {lessons.map(item => (
          <li key={item.key}>
            <button aria-pressed={item === lesson} onClick={() => {
              setLesson(item)
              setFailed(false)
            }}>
              {item === lesson ? <Play size={19} fill="currentColor" /> : <CirclePlay size={20} />}
              {item.title}<small>{item.time}</small>
            </button>
          </li>
        ))}
      </ol>
    </section>
  )
}
