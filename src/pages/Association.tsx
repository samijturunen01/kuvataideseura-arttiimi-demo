import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import { CtaLink, Dab, PageHero, SectionHead, SPECTRUM, SPECTRUM_INK } from '../components/brand'
import { ctaClick } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { board2026, history, partners } from '../data/content'

const posaku = [
  'Iisalmen Seudun Kuvataideseura',
  'Koillis-Savon Taideseura',
  'Kuvataideseura Arttiimi',
  'PiKeMa',
  'Siilinjärven Kuvataideyhdistys',
  'Suonenjoen Taideseura',
  'Varkauden Kuvataideyhdistys',
  'Taideniitty-taiteilijatalo',
  'Pieksämäen Kuvataideseura',
  'Taideyhdistys Harha',
]

export function AssociationPage() {
  return (
    <>
      <PageHero
        kicker="Yhdistys"
        color={8}
        title={
          <>
            Kuvataiteen ystävien <span className="italic">yhteinen paletti</span>
          </>
        }
        lead={
          <p>
            Kuvataideseura Arttiimi ry on kuvataiteesta kiinnostuneiden, Kuopion kaupunki- ja maaseutualueilla asuvien ihmisten yhteenliittymä. Se lisää
            kiinnostusta kuvataiteeseen, tarjoaa puitteet taiteen tekemiseen ja tukee sen harrastamista.
          </p>
        }
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <ResponsiveImage
            name="nayttely-veistokset"
            alt="Arttiimin jäsenten maalauksia ja veistoksia hirsiaitan näyttelyssä."
            fill
            priority
            sizes="(min-width: 1024px) 30rem, calc(100vw - 2.5rem)"
            imgClassName="h-full w-full object-cover"
          />
        </div>
      </PageHero>

      <section aria-labelledby="tarina" className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
        <SectionHead kicker="Historiikki" id="tarina" title="Luolasta Tullimakasiiniin ja Maria Jotunin koululle" color={6}>
          <p>Kuvataiteen Harrastajat ry:nä aloittanut yhdistys on järjestänyt kursseja ja näyttelyitä vilkkaasti alusta asti.</p>
        </SectionHead>
        <ol className="relative mt-14 space-y-0 border-l-2 border-line pl-8 md:ml-[9rem] md:pl-12">
          {history.map((h, i) => (
            <li key={h.year} className="relative pb-12 last:pb-0" data-reveal="">
              <span
                className="dab absolute top-3 -left-[2.62rem] size-5 md:-left-[3.62rem]"
                style={{ '--c': SPECTRUM[(i * 3) % SPECTRUM.length] } as CSSProperties}
                aria-hidden="true"
              />
              <p className="outline-type font-display text-5xl leading-none md:absolute md:top-0 md:-left-[13rem] md:w-[8.5rem] md:text-right" style={{ color: SPECTRUM_INK[i % SPECTRUM_INK.length] }}>
                {h.year}
              </p>
              <h3 className="mt-3 text-[1.8rem] md:mt-0">{h.title}</h3>
              <p className="mt-2 max-w-2xl text-lg text-ink-soft">{h.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 max-w-3xl text-ink-soft">
          Yhdistyksen sisällä on vuosien varrella syntynyt pienempiä ryhmiä, kuten Ars Marras, Mustat näpit, Q-ryhmä ja Art-8. Näyttelyiden ja kurssien
          opettajina ja juryttäjinä ovat toimineet muun muassa Ars Fennica -palkittu Pauno Pohjolainen, Pentti Meklin, Jaakko Rönkkö ja Tuija Suutari.
        </p>
      </section>

      <section aria-labelledby="hallitus" className="on-night mt-24 bg-night text-paper">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <p className="kicker flex items-center gap-3 text-paper/80">
            <Dab color={3} /> Hallitus 2026
          </p>
          <h2 id="hallitus" className="mt-4 text-[clamp(2.1rem,4.2vw,3.5rem)]">
            Toimintaa pyörittävät vapaaehtoiset
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {board2026.map((g) => (
              <div key={g.title}>
                <h3 className="kicker text-logo-yellow">{g.title}</h3>
                <ul className="mt-5 space-y-5">
                  {g.people.map((p) => (
                    <li key={p.name}>
                      <p className="font-display text-2xl">{p.name}</p>
                      {p.role !== 'varajäsen' ? <p className="text-paper/80">{p.role}</p> : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="verkosto" className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHead kicker="Verkosto" id="verkosto" title="Pohjois-Savon Kuvataideseurat" color={2}>
              <p>
                Arttiimi kuuluu vuonna 1997 perustettuun Pohjois-Savon Kuvataideseurat PoSaKu -yhteisöön. Se on Itä-Suomen kymmenen taideyhteisön kattojärjestö,
                joka edistää kuvataiteen asemaa ja tarjoaa taiteelle esittelyn ja kokemisen paikkoja.
              </p>
            </SectionHead>
            <ul className="mt-8 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {posaku.map((p, i) => (
                <li key={p} className={`flex items-center gap-3 ${p === 'Kuvataideseura Arttiimi' ? 'font-semibold' : 'text-ink-soft'}`}>
                  <Dab color={i} /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead kicker="Yhteistyössä" title="Kumppanit" color={5}>
              <p>Arttiimi tekee yhteistyötä kaupungin, kulttuurikentän ja paikallisten yritysten kanssa.</p>
            </SectionHead>
            <ul className="mt-8 flex flex-wrap gap-3">
              {partners.map((p) => (
                <li key={p} className="rounded-full border border-line bg-paper-deep px-5 py-2.5 font-medium">
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-12 flex flex-wrap gap-3">
              <CtaLink to="/jasenyys#hae" onClick={ctaClick('association', 'liity_jaseneksi')}>
                Liity jäseneksi <ArrowRight size={18} aria-hidden="true" />
              </CtaLink>
              <CtaLink to="/yhteystiedot" variant="ghost">
                Ota yhteyttä
              </CtaLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
