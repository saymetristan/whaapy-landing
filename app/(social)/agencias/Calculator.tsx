'use client'

import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { WhatsApp } from '../Brand'
import { agencyQuote } from './pricing'

const numbers = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 2 })
const format = numbers.format

export function Calculator() {
  const [clients, setClients] = useState(20)
  const quote = agencyQuote(clients)
  return (
    <section className="tl-quote" aria-label="Calculadora para agencias">
      <div className="tl-count">
        <label htmlFor="clients">¿Cuántos clientes tienes?</label>
        <div>
          <button aria-label="Quitar un cliente" disabled={clients === 1} onClick={() => setClients(clients - 1)}><Minus /></button>
          <output htmlFor="clients">{clients}</output>
          <button aria-label="Agregar un cliente" disabled={clients === 100} onClick={() => setClients(clients + 1)}><Plus /></button>
        </div>
      </div>
      <input id="clients" type="range" min="1" max="100" value={clients}
        onChange={event => setClients(event.target.valueAsNumber)} />
      <div aria-live="polite" aria-atomic="true">
        <p className="tl-price">${format(quote.perClient)}</p>
        <p>MXN por cliente al mes, antes de IVA</p>
        <dl>
          <div><dt>Plan {quote.plan}</dt><dd>${format(quote.subtotal)} al mes</dd></div>
          <div><dt>IVA (16 %)</dt><dd>${format(quote.total - quote.subtotal)}</dd></div>
          <div><dt>Total con IVA</dt><dd>${format(quote.total)} MXN</dd></div>
          <div><dt>Negocios incluidos</dt><dd>{quote.capacity}</dd></div>
          <div><dt>Conversaciones de IA al mes</dt><dd>{format(quote.conversations)}</dd></div>
        </dl>
      </div>
      <WhatsApp clients={clients}>Hablar de mi agencia</WhatsApp>
    </section>
  )
}
