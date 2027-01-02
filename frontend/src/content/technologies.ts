import type { Lang } from '../lib/urls.ts'
import type { LogoId } from './logos.ts'

// Catálogo de tecnologías. Los proyectos las citan por su identificador y la
// página Stack saca de aquí lo que muestra cada tarjeta.

/** Un texto que cambia según el idioma. */
type Localized = Record<Lang, string>

export type Technology = {
  name: string
  /** El propio, o el del lenguaje del que depende. */
  logo: LogoId
  area: Localized
  /** Qué hizo el autor con ella. */
  summary: Localized
  /** Solo si hace falta aclararlo. */
  level?: Localized
}

const languageArea: Localized = { es: 'Lenguaje', en: 'Language' }

const pendingSummary: Localized = {
  es: '[PENDIENTE: qué hiciste con ella]',
  en: '[PENDING: what you did with it]',
}

const entries = {
  python: {
    name: 'Python',
    logo: 'python',
    area: languageArea,
    summary: {
      es: 'El motor que lee las normas y las evalúa sobre el modelo.',
      en: 'The engine that reads the rules and evaluates them on the model.',
    },
  },
  ifcopenshell: {
    name: 'IfcOpenShell',
    logo: 'python',
    area: { es: 'Modelos BIM', en: 'BIM models' },
    summary: {
      es: 'Lee los modelos de las viviendas en formato IFC.',
      en: 'Reads the house models in IFC format.',
    },
  },
  numpy: {
    name: 'NumPy',
    logo: 'python',
    area: { es: 'Cálculo', en: 'Computation' },
    summary: {
      es: 'Los cálculos geométricos sobre los elementos del modelo.',
      en: 'The geometric calculations on the model’s elements.',
    },
  },
  plotly: {
    name: 'Plotly',
    logo: 'python',
    area: { es: 'Visualización', en: 'Visualisation' },
    summary: {
      es: 'Muestra los elementos que incumplen una regla.',
      en: 'Shows the elements that break a rule.',
    },
  },
  react: {
    name: 'React',
    logo: 'react',
    area: { es: 'Frontend', en: 'Frontend' },
    summary: {
      es: 'Las páginas de este sitio, generadas al compilar.',
      en: 'The pages of this site, generated at build time.',
    },
    level: { es: 'Lo estoy aprendiendo', en: 'I am learning it' },
  },
  typescript: {
    name: 'TypeScript',
    logo: 'typescript',
    area: languageArea,
    summary: {
      es: 'El código de este sitio, con los textos de cada idioma revisados al compilar.',
      en: 'The code of this site, with each language’s texts checked at build time.',
    },
  },
  tailwind: {
    name: 'Tailwind CSS',
    logo: 'tailwind',
    area: { es: 'Estilos', en: 'Styling' },
    summary: {
      es: 'Los estilos de este sitio, con los colores y medidas definidos en un solo archivo.',
      en: 'The styles of this site, with colours and sizes defined in a single file.',
    },
  },
  go: {
    name: 'Go',
    logo: 'go',
    area: languageArea,
    summary: pendingSummary,
  },
  fastapi: {
    name: 'FastAPI',
    logo: 'python',
    area: { es: 'Backend', en: 'Backend' },
    summary: pendingSummary,
  },
  'scikit-learn': {
    name: 'scikit-learn',
    logo: 'python',
    area: { es: 'Aprendizaje automático', en: 'Machine learning' },
    summary: pendingSummary,
  },
  postgresql: {
    name: 'PostgreSQL',
    logo: 'postgresql',
    area: { es: 'Datos', en: 'Data' },
    summary: pendingSummary,
  },
} satisfies Record<string, Technology>

/** Los identificadores salen de las claves del catálogo: no hay otra lista. */
export type TechnologyId = keyof typeof entries

export const technologies: Record<TechnologyId, Technology> = entries

/** Los .mdx no pasan por TypeScript: sus identificadores se revisan al compilar. */
export function isTechnologyId(value: string): value is TechnologyId {
  return Object.hasOwn(technologies, value)
}
