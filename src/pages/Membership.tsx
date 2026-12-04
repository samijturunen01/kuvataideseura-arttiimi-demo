import { Check } from 'lucide-react'
import { ContactForm } from '../components/ContactForm'
import { Dab, PageHero, SectionHead, Spectrum } from '../components/brand'
import { EmailLink, PhoneLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { contacts, FEES, ORG } from '../data/content'
import { membershipFaq } from '../data/faq'

const benefits = [
  'Mahdollisuus osallistua Arttiimin yhteisnäyttelyihin Kuopion alueella ja muualla',
  'Viikoittaiset maalausryhmät, kurssit, maalauspäivät ja teemaillat',
  'Kritiikki- ja palauteillat omien töiden kehittämiseen',
  'Mahdollisuus työskennellä Arttiimin toimitiloissa kohtuullista korvausta vastaan',
  'Jäsenillat, vierailut ja vuoden päättävät pikkujoulut',
  'Osa Pohjois-Savon Kuvataideseurat -yhteisöä',
]

export function MembershipPage() {
  const chair = contacts.chair
  return (
    <>
      <PageHero
        kicker="Jäsenyys"
        color={0}
        title={
          <>
            Liity jäseneksi – <span className="italic">tervetuloa joukkoon</span>
          </>
        }
        lead={<p>Arttiimi on avoin kaikille kuvataiteen tekijöille ja seuraajille. Liittyminen on helppoa: lähetä vapaamuotoinen jäsenhakemus.</p>}
      >
        <div className="grid grid-cols-2 gap-4">
          <div className="disc grid aspect-square place-items-center bg-[radial-gradient(circle_at_40%_35%,#fffbe0,color-mix(in_oklab,var(--color-logo-yellow)_70%,white)_55%,var(--color-logo-amber))] p-4 text-center">
            <p>
              <span className="block font-display text-[clamp(3rem,7vw,4.6rem)] leading-none">{FEES.member} €</span>
              <span className="mt-2 block text-[0.95rem]">jäsenmaksu {FEES.year}</span>
            </p>
          </div>
          <div className="blot grid aspect-square place-items-center bg-[radial-gradient(circle_at_40%_35%,#f1eaff,color-mix(in_oklab,var(--color-logo-violet)_70%,white)_55%,var(--color-logo-violet))] p-4 text-center">
            <p>
              <span className="block font-display text-[clamp(3rem,7vw,4.6rem)] leading-none">{FEES.student} €</span>
              <span className="mt-2 block text-[0.95rem]">opiskelijat</span>
            </p>
          </div>
        </div>
      </PageHero>

      <section aria-labelledby="jasenelle" className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <SectionHead kicker="Mitä saat" id="jasenelle" title="Jäsenenä pääset tekemään, näyttämään ja oppimaan" color={2} />
            <ul className="mt-8 space-y-4">
              {benefits.map((b) => (
                <li key={b} className="flex gap-4 text-lg" data-reveal="">
                  <span className="mt-1 grid size-7 flex-none place-items-center rounded-full bg-logo-deep text-paper" aria-hidden="true">
                    <Check size={16} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <figure data-reveal="">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <ResponsiveImage
                name="taiteiden-yo-lahikuva"
                alt="Lähikuva yhteismaalauksesta: värikkäitä kukkia, sydämiä ja vesimeloni maalausalustalla."
                fill
                sizes="(min-width: 1024px) 32rem, calc(100vw - 2.5rem)"
                imgClassName="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[0.95rem] text-ink-mute">Yksityiskohta Taiteiden Yön yhteismaalauksesta 2026.</figcaption>
          </figure>
        </div>
      </section>

      <section id="hae" aria-labelledby="hae-title" className="mx-auto mt-24 max-w-7xl scroll-mt-28 px-5 sm:px-8">
        <div className="grid gap-10 overflow-hidden rounded-[2.5rem] border border-line bg-paper-deep p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:p-14">
          <div>
            <p className="kicker flex items-center gap-3 text-ink-soft">
              <Dab color={3} /> Jäsenhakemus
            </p>
            <h2 id="hae-title" className="mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)]">
              Lähetä hakemus
            </h2>
            <ol className="mt-8 space-y-5">
              {[
                'Täytä lomake tai lähetä vapaamuotoinen hakemus sähköpostilla.',
                'Saat paluupostissa tiedon jäseneksi hyväksymisestä.',
                'Samassa viestissä tulevat tilinumero ja muut tiedot jäsenmaksua varten.',
              ].map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="grid size-9 flex-none place-items-center rounded-full bg-ink font-display text-lg text-paper">{i + 1}</span>
                  <span className="pt-1">{s}</span>
                </li>
              ))}
            </ol>
            <div className="mt-10 rounded-2xl bg-paper p-6">
              <p className="font-medium">Hakemuksen voi lähettää myös suoraan</p>
              <p className="mt-2">
                <EmailLink email={ORG.email} location="membership" className="wash-link break-all" />
              </p>
              <p className="mt-4 text-ink-soft">
                Kysyttävää? {chair.name}, {chair.role},{' '}
                <PhoneLink phone={chair.phone!} location="membership" className="wash-link whitespace-nowrap" />
              </p>
            </div>
          </div>
          <div className="rounded-[2rem] bg-paper p-6 sm:p-9">
            <ContactForm topic="jasenyys" submitLabel="Lähetä jäsenhakemus" />
          </div>
        </div>
      </section>

      <section aria-labelledby="ukk" className="mx-auto mt-24 max-w-4xl px-5 sm:px-8">
        <SectionHead kicker="Usein kysyttyä" id="ukk" title="Kysymyksiä jäsenyydestä" color={7} />
        <div className="mt-10 divide-y divide-line border-y border-line">
          {membershipFaq.map((f) => (
            <details key={f.question} className="group py-2">
              <summary className="flex min-h-14 items-center justify-between gap-6 py-3 text-xl font-medium [&::-webkit-details-marker]:hidden">
                {f.question}
                <span className="grid size-9 flex-none place-items-center rounded-full border border-ink/40 transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pb-5 text-lg text-ink-soft">{f.answer}</p>
            </details>
          ))}
        </div>
        <Spectrum className="mt-16" />
      </section>
    </>
  )
}
