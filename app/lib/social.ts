// Public contact used by /brochure. Keep the destination and messages server-controlled.
const channels = new Map([
  ['ig', 'Instagram'], ['instagram', 'Instagram'], ['fb', 'Facebook'], ['facebook', 'Facebook'],
  ['tiktok', 'TikTok'], ['youtube', 'YouTube'], ['linkedin', 'LinkedIn'], ['x', 'X'],
])

export function whatsappUrl(clients?: number, source?: string | null) {
  const channel = channels.get(source?.trim().toLowerCase() ?? '')
  const message = clients
    ? `Hola, tengo una agencia y quiero usar whaapy con ${clients} ${clients === 1 ? 'cliente' : 'clientes'}. ¿Cómo empiezo?`
    : 'Hola, quiero probar el agente de whaapy para mi negocio.'
  return 'https://wa.me/19288000091?text=' + encodeURIComponent(channel ? message + ' Vengo de ' + channel + '.' : message)
}

export function campaignParams(search: string) {
  const source = new URLSearchParams(search)
  const result = new URLSearchParams()
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    const value = source.get(key)?.trim()
    if (value) result.set(key, value.slice(0, 120))
  }
  return result
}
