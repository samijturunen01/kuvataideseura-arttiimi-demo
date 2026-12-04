import { Mail, Phone } from 'lucide-react'
import { ContactForm } from '../components/ContactForm'
import { Dab, PageHero, SectionHead } from '../components/brand'
import { MapCard } from '../components/MapCard'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { contacts, ORG } from '../data/content'

export function ContactPage() {
  const people = [contacts.chair, contacts.spaces, contacts.longLease, contacts.paintingDays]
  return (
    <>
      <PageHero
        kicker="Yhteystiedot"
        color={0}
        title={
          <>
            Kysy, ehdota <span className="italic">tai tule käymään</span>
          </>
        }
        lead={<p>Vastaamme yhdistyksen yhteisestä sähköpostista ja puhelimesta. Erityisasioissa voit olla suoraan yhteydessä vastuuhenkilöön.</p>}
      >
        <div className="grid gap-3">
          <EmailLink email={ORG.email} location="contact_hero" className="group flex items-center gap-4 rounded-2xl border border-line bg-paper-deep p-5">
            <span className="disc grid size-12 flex-none place-items-center bg-logo-deep text-paper" aria-hidden="true">
              <Mail size={20} />
            </span>
            <span className="min-w-0">
              <span className="kicker block text-ink-soft">Sähköposti</span>
              <span className="block break-all text-lg font-medium group-hover:underline">{ORG.email}</span>
            </span>
          </EmailLink>
          <PhoneLink phone={ORG.phone} location="contact_hero" className="group flex items-center gap-4 rounded-2xl border border-line bg-paper-deep p-5">
            <span className="blot grid size-12 flex-none place-items-center bg-logo-yellow text-ink" aria-hidden="true">
              <Phone size={20} />
            </span>
            <span>
              <span className="kicker block text-ink-soft">Puhelin</span>
              <span className="block text-lg font-medium group-hover:underline">{ORG.phone}</span>
            </span>
          </PhoneLink>
        </div>
      </PageHero>

      <section aria-labelledby="lomake-title" className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div id="lomake" className="scroll-mt-28 rounded-[2rem] border border-line bg-paper p-6 sm:p-10">
            <h2 id="lomake-title" className="text-[clamp(2rem,3.8vw,3rem)]">
              Lähetä viesti
            </h2>
            <p className="mt-3 mb-8 text-ink-soft">Valitse aihe, niin viesti löytää oikean henkilön.</p>
            <ContactForm />
          </div>
          <div className="space-y-10">
            <div>
              <SectionHead kicker="Toimitilat" title={ORG.venue} color={4} />
              <address className="mt-4 text-lg not-italic">
                {ORG.name}
                <br />
                {ORG.street}, {ORG.postalCode} {ORG.city}
              </address>
              <MapCard className="mt-6" />
            </div>
            <div>
              <h2 className="kicker flex items-center gap-3 text-ink-soft">
                <Dab color={6} /> Vastuuhenkilöt
              </h2>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {people.map((p) => (
                  <li key={p.name} className="py-5">
                    <p className="text-[0.95rem] text-ink-soft">{p.topic}</p>
                    <p className="mt-1 font-display text-2xl">
                      {p.name}
                      <span className="font-sans text-base text-ink-soft">, {p.role}</span>
                    </p>
                    <p className="mt-1 flex flex-wrap gap-x-5">
                      {p.email ? <EmailLink email={p.email} location="contact_people" className="wash-link break-all" /> : null}
                      {p.phone ? <PhoneLink phone={p.phone} location="contact_people" className="wash-link" /> : null}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <ExternalLink href={ORG.facebook} className="btn btn-ghost">
                Facebook
              </ExternalLink>
              <ExternalLink href={ORG.instagram} className="btn btn-ghost">
                Instagram
              </ExternalLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
