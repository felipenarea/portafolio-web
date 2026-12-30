import type { LanguageRegistration } from 'shiki'

// Cómo colorear el lenguaje de normas: qué es cada palabra. Shiki no lo conoce.
export const reglas: LanguageRegistration = {
  name: 'reglas',
  scopeName: 'source.reglas',
  repository: {},
  patterns: [
    { match: '\\b(REGLA|TODO|EN|TERMINAR)\\b', name: 'keyword.control' },
    { match: '\\b(AND|OR)\\b', name: 'keyword.operator.logical' },
    { match: '\\b[A-Z_]+(?=\\()', name: 'entity.name.function' },
    { match: '\\b(TRUE|FALSE)\\b', name: 'constant.language' },
    { match: '\\b\\d+(\\.\\d+)?\\b', name: 'constant.numeric' },
  ],
}
