import { useRef, useState } from 'react'
import { useLocation } from 'react-router'
import ContactBand from '../components/ContactBand.tsx'
import EmptyState from '../components/EmptyState.tsx'
import Seo from '../components/Seo.tsx'
import StackCard from '../components/StackCard.tsx'
import StackSearch from '../components/StackSearch.tsx'
import { cases } from '../content/cases/cases.ts'
import { technologies, type TechnologyId } from '../content/technologies.ts'
import { texts } from '../content/texts.ts'
import { langFromUrl, urlFor, type Lang } from '../lib/urls.ts'

// Las tarjetas salen de lo que declara cada proyecto: no hay una segunda lista que
// mantener. Siguen el orden del catálogo, y una tecnología sin proyectos no aparece.
function usedTechnologies(lang: Lang) {
  return (Object.keys(technologies) as TechnologyId[])
    .map((id) => ({
      id,
      projects: cases[lang]
        .filter(({ meta }) => meta.technologies.includes(id))
        .map(({ meta }) => ({ to: urlFor(meta.page, lang), title: texts[lang].pages[meta.page] })),
    }))
    .filter(({ projects }) => projects.length > 0)
}

// Sin mayúsculas, tildes ni espacios en los extremos: «visualizacion» encuentra «Visualización».
function normalize(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').trim()
}

export default function Stack() {
  const lang = langFromUrl(useLocation().pathname)
  const { brand, pages, stackPage } = texts[lang]
  const [query, setQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)
  // Un solo valor para toda la lista: abrir una tarjeta cierra la anterior.
  const [openId, setOpenId] = useState<TechnologyId | null>(null)

  // Se busca por nombre y por área. Con la búsqueda vacía coinciden todas.
  const wanted = normalize(query)
  const cards = usedTechnologies(lang).map(({ id, projects }) => {
    const { name, logo, area, summary, level } = technologies[id]
    const matches = normalize(`${name} ${area[lang]}`).includes(wanted)
    return { id, projects, name, logo, area: area[lang], summary: summary[lang], level: level?.[lang], matches }
  })
  const found = cards.filter((card) => card.matches).length

  function clearSearch() {
    setQuery('')
    searchRef.current?.focus()
  }

  return (
    <>
      <Seo title={`${pages.stack} · ${brand}`} description={stackPage.lead} />

      <header className="veil mx-auto max-w-reading py-10 min-[1200px]:net-header">
        <h1>{pages.stack}</h1>
        <p className="mt-4 text-reading">{stackPage.lead}</p>
        <div className="mt-6">
          <StackSearch
            ref={searchRef}
            label={stackPage.searchLabel}
            placeholder={stackPage.searchPlaceholder}
            value={query}
            onChange={setQuery}
            count={found === 1 ? stackPage.countOne : stackPage.countMany.replace('{count}', String(found))}
          />
        </div>
      </header>

      {/* Las que no coinciden se ocultan sin quitarlas: una tarjeta abierta sigue abierta. */}
      {/* relative: las tarjetas quedan por encima del velo del encabezado. */}
      <ul className="relative mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" hidden={found === 0}>
        {cards.map(({ id, matches, ...card }, index) => (
          // Entran una tras otra. Al volver a aparecer tras una búsqueda, entran de nuevo.
          <li key={id} hidden={!matches} className="motion-safe:animate-rise" style={{ animationDelay: `calc(var(--stagger) * ${index})` }}>
            <StackCard {...card} open={openId === id} onOpenChange={(open) => setOpenId(open ? id : null)} />
          </li>
        ))}
      </ul>

      {found === 0 && (
        <EmptyState
          title={stackPage.emptyTitle}
          // Con una función, un «$» en lo buscado se muestra tal cual.
          text={stackPage.emptyText.replace('{query}', () => query.trim())}
          action={stackPage.showAll}
          onAction={clearSearch}
        />
      )}

      <div className="mx-auto max-w-reading">
        <ContactBand />
      </div>
    </>
  )
}
