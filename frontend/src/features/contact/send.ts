import type { ContactValues } from './validate.ts'

export type SendFailure = 'network' | 'limit' | 'unavailable'
export type SendResult = 'sent' | SendFailure

// Envío simulado: no guarda ni manda nada. Cuando exista la API, solo cambia este archivo.
export async function sendMessage(values: ContactValues): Promise<SendResult> {
  // En el sitio publicado no se finge un envío: se perderían mensajes reales.
  if (!import.meta.env.DEV) return 'unavailable'

  console.info('Envío simulado', values)
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // En desarrollo, ?simular=network o ?simular=limit muestra cada error.
  const simulated = new URLSearchParams(window.location.search).get('simular')
  return simulated === 'network' || simulated === 'limit' ? simulated : 'sent'
}
