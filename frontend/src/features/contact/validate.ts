export type ContactValues = {
  reason: string
  name: string
  email: string
  company: string
  message: string
  consent: string
}

// La empresa es opcional: nunca es inválida.
export type ContactField = Exclude<keyof ContactValues, 'company'>

/** Campos con error, en el orden en que aparecen: el primero recibe el foco. */
export function validate(values: ContactValues): ContactField[] {
  const invalid: ContactField[] = []
  if (values.reason === '') invalid.push('reason')
  if (values.name.trim() === '') invalid.push('name')
  // Regla amplia a propósito: una muy estricta rechaza direcciones válidas.
  if (!/^\S+@\S+\.\S+$/.test(values.email)) invalid.push('email')
  if (values.message.trim().length < 20) invalid.push('message')
  // Una casilla sin marcar no viaja en el formulario.
  if (values.consent === '') invalid.push('consent')
  return invalid
}
