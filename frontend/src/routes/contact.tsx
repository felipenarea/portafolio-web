import { useLocation } from 'react-router'
import Seo from '../components/Seo.tsx'
import { texts } from '../content/texts.ts'
import ContactForm from '../features/contact/ContactForm.tsx'
import { contactEmail, linkedIn } from '../lib/links.ts'
import { langFromUrl } from '../lib/urls.ts'

export default function Contact() {
  const lang = langFromUrl(useLocation().pathname)
  const { brand, pages, contactPage: t } = texts[lang]

  return (
    <div className="mx-auto grid max-w-page items-start gap-10 px-6 py-10 md:grid-cols-2">
      <Seo title={`${pages.contact} · ${brand}`} description={t.lead} />

      <div>
        <h1>{t.title}</h1>
        <p className="mt-4 text-reading">{t.lead}</p>
        <dl className="mt-10 flex flex-col gap-4">
          <div>
            <dt className="text-muted-foreground">{t.emailLabel}</dt>
            <dd className="break-words">
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t.linkedInLabel}</dt>
            <dd>
              <a href={linkedIn}>{t.linkedInAction}</a>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t.locationLabel}</dt>
            <dd>{t.location}</dd>
          </div>
        </dl>
      </div>

      <ContactForm key={lang} />
    </div>
  )
}
