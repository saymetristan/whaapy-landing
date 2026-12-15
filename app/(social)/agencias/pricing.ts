// Oferta pública de diciembre de 2026, docs/product/description-ventas-kb.txt.
// Los primeros 20 cupos de Agencia están incluidos aun si quedan vacantes.
export function agencyQuote(clients: number) {
  if (!Number.isInteger(clients) || clients < 1 || clients > 9999) throw new RangeError('Invalid client count')
  const mini = clients <= 5
  const base = mini ? 5000 : 9500
  const extra = Math.max(0, Math.min(clients, 50) - 20) * 250 + Math.max(0, clients - 50) * 200
  const subtotal = base + extra
  const capacity = mini ? 5 : Math.max(20, clients)
  return {
    plan: mini ? 'Mini Agencia' : 'Agencia',
    subtotal,
    perClient: subtotal / clients,
    total: Math.round(subtotal * 1.16),
    capacity,
    conversations: capacity * 140,
  }
}
