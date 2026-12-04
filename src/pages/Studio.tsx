import { ContactForm } from '../components/ContactForm'
import { Dab, PageHero, SectionHead } from '../components/brand'
import { MapCard } from '../components/MapCard'
import { EmailLink, PhoneLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { contacts, ORG, studioPrices } from '../data/content'

export function StudioPage() {
  const { spaces, longLease } = contacts
  return (
    <>
      <PageHero
        kicker="Työtila ja tilavuokra"
        color={4}
        title={
          <>
            Tila maalata, <span className="italic">kun kotona ei mahdu</span>
          </>
        }
        lead={
          <p>
            Arttiimin toimitilat ovat Maria Jotunin koululla, {ORG.street}, Kuopion keskustassa. Jäsenet voivat työskennellä tiloissa omatoimisesti, ja tiloja
            vuokrataan myös ulkopuolisille ryhmille.
          </p>
        }
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem]">
          <ResponsiveImage
            name="piha-maria-jotunin-koulu"
            alt="Maria Jotunin koulun piha ja puurakennukset avoimen portin takaa Vuorikadulla."
            fill
            priority
            sizes="(min-width: 1024px) 30rem, calc(100vw - 2.5rem)"
            imgClassName="h-full w-full object-cover"
          />
        </div>
      </PageHero>

      <section aria-labelledby="hinnat" className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <SectionHead kicker="Hinnat" id="hinnat" title="Kohtuullinen korvaus, oma rytmi" color={4}>
              <p>Työtilan käytöstä peritään kohtuullinen korvaus. Hinnat ovat Arttiimin ilmoittamia.</p>
            </SectionHead>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[2rem]" data-reveal="">
              <ResponsiveImage
                name="pikkujoulut-tyotilassa"
                alt="Arttiimin jäseniä pitkän pöydän ääressä toimitiloissa, seinillä maalauksia."
                fill
                sizes="(min-width: 1024px) 34rem, calc(100vw - 2.5rem)"
                imgClassName="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 text-[0.95rem] text-ink-mute">Jäsenilta Arttiimin toimitiloissa.</p>
          </div>
          <div>
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Arttiimin työtilan hinnat</caption>
              <thead>
                <tr className="border-b-2 border-ink">
                  <th scope="col" className="kicker py-3 pr-4 font-medium text-ink-soft">
                    Käyttö
                  </th>
                  <th scope="col" className="kicker py-3 text-right font-medium text-ink-soft">
                    Hinta
                  </th>
                </tr>
              </thead>
              <tbody>
                {studioPrices.map((p, i) => (
                  <tr key={p.label} className="border-b border-line">
                    <th scope="row" className="py-6 pr-4 text-left align-top text-lg font-normal">
                      <span className="flex gap-3">
                        <Dab color={i * 2} className="mt-2" />
                        {p.label}
                      </span>
                    </th>
                    <td className="py-6 text-right align-top whitespace-nowrap">
                      <span className={p.unit ? 'font-display text-3xl' : 'text-lg font-medium'}>{p.price}</span>
                      {p.unit ? <span className="block text-[0.95rem] text-ink-soft">/ {p.unit}</span> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {[spaces, longLease].map((p) => (
                <div key={p.name} className="rounded-2xl border border-line bg-paper-deep p-6">
                  <p className="kicker text-ink-soft">{p.topic}</p>
                  <p className="mt-3 font-medium">{p.name}</p>
                  <p className="mt-1">
                    <EmailLink email={p.email!} location="studio" className="wash-link break-all" />
                  </p>
                  {p.phone ? (
                    <p>
                      <PhoneLink phone={p.phone} location="studio" className="wash-link" />
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="sijainti" className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHead kicker="Sijainti" id="sijainti" title="Maria Jotunin koulu, Vuorikatu 9 C" color={0}>
              <p>
                Toimitilat ovat Kuopion keskustassa Maria Jotunin koulun rakennuksessa, jossa Arttiimi toimii yhteistyössä Käsillä ry:n kanssa. Vanha Kuopio
                -päivänä 16.5.2026 Arttiimi esitteli toimintaansa samassa pihapiirissä.
              </p>
            </SectionHead>
            <MapCard className="mt-10" />
          </div>
          <div id="tilakysely" className="rounded-[2rem] border border-line bg-paper p-6 sm:p-10">
            <h2 className="text-[clamp(1.9rem,3.5vw,2.7rem)]">Kysy työtilasta</h2>
            <p className="mt-3 mb-8 text-ink-soft">Kerro, kuinka usein haluaisit käyttää tilaa tai millaiselle ryhmälle tila olisi tarkoitettu.</p>
            <ContactForm topic="tilat" />
          </div>
        </div>
      </section>
    </>
  )
}
