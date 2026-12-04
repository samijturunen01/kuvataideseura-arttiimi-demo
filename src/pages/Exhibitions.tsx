import type { CSSProperties } from 'react'
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'
import { CtaLink, Dab, PageHero, SectionHead, SPECTRUM, SPECTRUM_INK } from '../components/brand'
import { ctaClick, ExternalLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { archive, events2026, ORG, venues, type ArttiimiEvent } from '../data/content'

const kindColor: Record<ArttiimiEvent['kind'], number> = { Näyttely: 6, Tapahtuma: 3, Jäsenille: 0, Ilta: 8, Ryhmä: 2 }

function EventRow({ e }: { e: ArttiimiEvent }) {
  return (
    <li className="grid gap-3 py-7 md:grid-cols-[13rem_1fr] md:gap-10" data-reveal="">
      <div>
        <p className="font-display text-2xl tabular-nums">{e.date}</p>
        <p className="kicker mt-2 flex items-center gap-2 text-ink-soft">
          <Dab color={kindColor[e.kind]} /> {e.kind}
        </p>
      </div>
      <div>
        <h3 className="text-[1.8rem]">{e.title}</h3>
        <p className="mt-1 inline-flex items-start gap-2 text-ink-soft">
          <MapPin size={18} className="mt-1 flex-none" aria-hidden="true" /> {e.place}
        </p>
        <p className="mt-3 max-w-3xl">{e.text}</p>
        {e.details?.map((d) => (
          <p key={d} className="mt-2 max-w-3xl text-ink-soft">
            {d}
          </p>
        ))}
      </div>
    </li>
  )
}

export function ExhibitionsPage() {
  const now = events2026.find((e) => e.status === 'now')
  const next = events2026.filter((e) => e.status === 'next')
  const past = events2026.filter((e) => e.status === 'past')

  return (
    <>
      <PageHero
        kicker="Näyttelyt ja tapahtumat"
        color={6}
        title={
          <>
            Taidetta siellä, <span className="italic">missä kuopiolaiset kulkevat</span>
          </>
        }
        lead={
          <p>
            Arttiimi tuo jäsentensä teokset esille museon aittoihin, pääkirjastoon ja sairaalan galleriakäytävälle. Vuonna 2026 kirjaston ja Pappilan
            kivinavetan näyttelyihin oli vapaa pääsy; Korttelimuseon alueella peritään museon pääsymaksu.
          </p>
        }
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <ResponsiveImage
            name="nayttely-kirjasto"
            alt="Kuopio taiteen silmin -näyttely Kuopion kaupunginkirjaston näyttelytilassa marraskuussa 2025: maalauksia seinillä ja näyttelytelineissä."
            fill
            priority
            sizes="(min-width: 1024px) 30rem, calc(100vw - 2.5rem)"
            imgClassName="h-full w-full object-cover"
          />
        </div>
      </PageHero>

      {now ? (
        <section aria-labelledby="nyt" className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
          <div className="on-night grid gap-8 rounded-[2rem] bg-night p-8 text-paper sm:p-12 md:grid-cols-[1fr_auto] md:items-end" data-reveal="">
            <div>
              <p className="kicker flex items-center gap-3 text-paper/80">
                <Dab color={3} /> Nyt esillä
              </p>
              <h2 id="nyt" className="mt-4 text-[clamp(2.6rem,6vw,4.8rem)]">
                {now.title}
              </h2>
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-paper/85">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays size={18} aria-hidden="true" /> {now.date}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={18} aria-hidden="true" /> {now.place}
                </span>
              </p>
              <p className="mt-5 max-w-2xl text-lg text-paper/90">{now.text}</p>
              {now.details?.map((d) => (
                <p key={d} className="mt-2 max-w-2xl text-paper/80">
                  {d}
                </p>
              ))}
            </div>
            <ExternalLink href={ORG.facebook} className="btn btn-ghost">
              Kuvia Facebookissa
            </ExternalLink>
          </div>
        </section>
      ) : null}

      {next.length ? (
        <section aria-labelledby="tulossa" className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
          <SectionHead kicker="Tulossa" id="tulossa" title="Seuraavaksi" color={0} />
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {next.map((e) => (
              <EventRow key={e.title} e={e} />
            ))}
          </ul>
          <p className="mt-5 max-w-2xl text-ink-soft">
            Vuoden 2027 näyttelyistä ja tapahtumista kerrotaan näillä sivuilla ja Arttiimin{' '}
            <ExternalLink href={ORG.facebook} className="wash-link">
              Facebook-sivulla
            </ExternalLink>
            .
          </p>
        </section>
      ) : null}

      <section aria-labelledby="paikat" className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <SectionHead kicker="Näyttelypaikat" id="paikat" title="Tutut paikat vuodesta toiseen" color={2}>
          <p>Arttiimin näyttelyt palaavat samoihin paikkoihin vuosittain, joten kävijät tietävät, mistä jäsenten uusimmat työt löytää.</p>
        </SectionHead>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
            {venues.map((v, i) => (
              <li key={v.name} className="bg-paper p-7" data-reveal="">
                <span className="dab" style={{ '--c': SPECTRUM[(i * 2 + 1) % SPECTRUM.length] } as CSSProperties} aria-hidden="true" />
                <h3 className="mt-4 text-[1.55rem]">{v.name}</h3>
                <p className="mt-2 text-ink-soft">{v.place}</p>
                <p className="mt-1 text-[0.95rem] text-ink-mute">{v.address}</p>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-4">
            <figure className="col-span-2" data-reveal="">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                <ResponsiveImage
                  name="avajaiset-korttelimuseo"
                  alt="Näyttelyn avajaisvieraita Kuopion Korttelimuseon hirsiaitassa veistosten ja maalausten keskellä."
                  fill
                  sizes="(min-width: 1024px) 34rem, calc(100vw - 2.5rem)"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 text-[0.95rem] text-ink-mute">Avajaiset Korttelimuseon aitassa.</figcaption>
            </figure>
            <figure data-reveal="">
              <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
                <ResponsiveImage name="nayttely-veistokset" alt="Veistoksia jalustoilla ja maalauksia aitan hirsiseinällä." fill sizes="(min-width: 1024px) 17rem, calc(50vw - 2rem)" imgClassName="h-full w-full object-cover" />
              </div>
            </figure>
            <figure data-reveal="">
              <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
                <ResponsiveImage name="nayttely-kirjasto-maisemat" alt="Kolme maisemamaalausta Kuopio taiteen silmin -näyttelyssä pääkirjastossa 2025." fill sizes="(min-width: 1024px) 17rem, calc(50vw - 2rem)" imgClassName="h-full w-full object-cover" />
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section aria-labelledby="vuosi2026" className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <SectionHead kicker="Vuosi 2026" id="vuosi2026" title="Näin vuosi on mennyt" color={4} />
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {past.map((e) => (
            <EventRow key={e.title} e={e} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="arkisto" className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <SectionHead kicker="Arkisto" id="arkisto" title="Näyttelyt 2022–2025" color={8} />
        <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">
          {archive.map((y, i) => (
            <div key={y.year} data-reveal="">
              <p className="outline-type font-display text-7xl leading-none" style={{ color: SPECTRUM_INK[i % SPECTRUM_INK.length] }} aria-hidden="true">
                {y.year}
              </p>
              <h3 className="sr-only">Vuosi {y.year}</h3>
              <ul className="mt-5 space-y-3">
                {y.items.map((item) => (
                  <li key={item} className="flex gap-3 text-ink-soft">
                    <span className="mt-2.5 h-px w-4 flex-none bg-ink-mute" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 rounded-3xl border border-line bg-paper-deep p-8 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(1.9rem,3.5vw,2.8rem)]">Haluatko omat työsi näyttelyyn?</h2>
            <p className="mt-3 text-ink-soft">
              Jäsenillä on mahdollisuus osallistua Arttiimin yhteisnäyttelyihin. Näyttelyihin voi kuulua osallistumismaksu, esimerkiksi kesällä 2026 jyrytys- ja
              osallistumismaksu oli 20 € ja mukaan sai tuoda 1–3 teosta.
            </p>
          </div>
          <CtaLink to="/jasenyys#hae" onClick={ctaClick('exhibitions', 'liity_jaseneksi')}>
            Liity jäseneksi <ArrowRight size={18} aria-hidden="true" />
          </CtaLink>
        </div>
      </section>
    </>
  )
}
