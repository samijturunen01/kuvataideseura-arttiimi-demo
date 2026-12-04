import { useEffect, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'
import { CtaLink, Dab, SectionHead, Spectrum, SPECTRUM } from '../components/brand'
import { ArtworkWall } from '../components/Gallery'
import { endIntro } from '../core/intro'
import { ctaClick, EmailLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { asset } from '../core/runtime'
import { artworks, events2026, FEES, ORG, weekly } from '../data/content'

/** Small watercolour drops that fall around the disc during the intro (decorative). */
const drops = [
  { c: 3, top: '6%', left: '4%', size: '1.5rem', delay: '0.55s' },
  { c: 7, top: '84%', left: '9%', size: '1.05rem', delay: '0.75s' },
  { c: 2, top: '12%', left: '90%', size: '0.9rem', delay: '0.9s' },
  { c: 8, top: '88%', left: '82%', size: '1.3rem', delay: '1s' },
]

function Hero() {
  // The bloom plays once on a fresh load (html.intro); the class is removed when it ends.
  useEffect(() => {
    const t = window.setTimeout(endIntro, 1800)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-10 pb-16 sm:px-8 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pt-16 lg:pb-24">
        <div className="relative z-10">
          <p className="kicker text-ink-soft">
            Kuvataideseura · Kuopio · vuodesta {ORG.founded}
          </p>
          <h1 id="hero-title" className="mt-5 text-[clamp(2.9rem,7.4vw,6.2rem)] leading-[0.98]">
            Tee ja koe <span className="italic">kuvataidetta</span> Kuopiossa
          </h1>
          <p className="mt-7 max-w-xl text-lg text-ink-soft md:text-xl">
            Arttiimi on avoin kaikille kuvataiteen tekijöille ja seuraajille. Jäsenenä pääset mukaan maalausryhmiin, kursseille ja yhteisnäyttelyihin
            – ja voit työskennellä yhdistyksen omassa työtilassa Maria Jotunin koululla.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <CtaLink to="/jasenyys#hae" onClick={ctaClick('hero', 'liity_jaseneksi')}>
              Liity jäseneksi <ArrowRight size={18} aria-hidden="true" />
            </CtaLink>
            <CtaLink to="/nayttelyt" variant="ghost" onClick={ctaClick('hero', 'nayttelyt')}>
              Katso näyttelyt
            </CtaLink>
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.98rem] text-ink-soft">
            <Dab color={3} />
            Jäsenmaksu {FEES.member} € vuodessa, opiskelijat {FEES.student} €
          </p>
        </div>

        {/* Signature moment: the logo's watercolour disc blooms around a real Arttiimi moment */}
        <figure className="relative mx-auto w-full max-w-[36rem]">
          <div className="relative aspect-square">
            <img
              src={asset('brand/akvarellikukinto-640.webp')}
              srcSet={`${asset('brand/akvarellikukinto-640.webp')} 640w, ${asset('brand/akvarellikukinto-1000.webp')} 1000w`}
              sizes="(min-width: 1024px) 36rem, calc(100vw - 2.5rem)"
              width={1000}
              height={1000}
              alt=""
              aria-hidden="true"
              decoding="async"
              className="hero-bloom pointer-events-none absolute inset-0 h-full w-full select-none"
            />
            <div className="disc absolute inset-[18%] overflow-hidden bg-paper-deep shadow-[0_30px_60px_-35px_rgba(16,22,52,.6)]">
              <ResponsiveImage
                name="hero-taiteiden-yo"
                alt="Arttiimilaiset ja kuopiolaiset maalaavat yhteistä teosta kadulle levitetylle maalausalustalle Kauppakadulla."
                priority
                fill
                sizes="(min-width: 1024px) 23rem, (min-width: 640px) 22rem, calc(64vw - 1.6rem)"
                imgClassName="h-full w-full object-cover"
              />
            </div>
            {drops.map((d) => (
              <span
                key={d.c}
                aria-hidden="true"
                className="hero-dab dab absolute"
                style={{ '--c': SPECTRUM[d.c], top: d.top, left: d.left, width: d.size, height: d.size, animationDelay: d.delay } as CSSProperties}
              />
            ))}
          </div>
          <figcaption className="mx-auto -mt-2 max-w-sm text-center text-[0.95rem] text-ink-soft">
            Katumaalaustyöpaja Taiteiden Yössä 2025: mukaan pääsivät kaikki lapsista isovanhempiin, myös rollaattorin ja pyörätuolin kanssa.
          </figcaption>
        </figure>
      </div>
      <Spectrum className="mx-auto max-w-7xl px-5 sm:px-8" />
    </section>
  )
}

function NowShowing() {
  const now = events2026.find((e) => e.status === 'now')
  const next = events2026.find((e) => e.status === 'next')
  if (!now) return null
  return (
    <section aria-labelledby="nyt-title" className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
      <div className="grid overflow-hidden rounded-3xl border border-line bg-paper-deep md:grid-cols-[0.9fr_1.1fr]" data-reveal="">
        <div className="relative min-h-64 md:min-h-full">
          <ResponsiveImage
            name="teos-makelainen"
            alt="Susanna Mäkeläisen maalaus valoisasta keittiöstä Kertomuksia-näyttelyn ilmoituksessa."
            fill
            sizes="(min-width: 768px) 40vw, calc(100vw - 2.5rem)"
            imgClassName="h-full w-full object-cover"
          />
        </div>
        <div className="p-7 sm:p-10">
          <p className="kicker flex items-center gap-3 text-ink-soft">
            <Dab color={6} /> Nyt esillä
          </p>
          <h2 id="nyt-title" className="mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)]">
            {now.title}
          </h2>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-ink-soft">
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={18} aria-hidden="true" /> {now.date}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={18} aria-hidden="true" /> {now.place}
            </span>
          </p>
          <p className="mt-5 text-lg">{now.text}</p>
          {next ? (
            <p className="mt-6 border-t border-line pt-5 text-ink-soft">
              <span className="font-medium text-ink">Seuraavaksi {next.date}:</span> {next.title.toLowerCase()} – {next.text.charAt(0).toLowerCase() + next.text.slice(1)}
            </p>
          ) : null}
          <Link to="/nayttelyt" className="wash-link mt-6 inline-flex items-center gap-2 font-medium">
            Koko näyttely- ja tapahtumakalenteri <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

const offers = [
  {
    n: '01',
    title: 'Näyttelyt',
    text: 'Jäsenet pääsevät mukaan yhteisnäyttelyihin Kuopion Korttelimuseon aitoissa, pääkirjastossa, KYS:n Galleriakäytävällä ja Pohjois-Savon kuvataideseurojen kesänäyttelyssä.',
    to: '/nayttelyt',
    link: 'Näyttelyt ja tapahtumat',
  },
  {
    n: '02',
    title: 'Ryhmät ja kurssit',
    text: 'Akvarelliryhmä maanantai-iltaisin, Vapaat maalarit keskiviikkoisin, maalauspäiviä, kritiikki-iltoja ja teemailtoja taiteen historiasta.',
    to: '/toiminta',
    link: 'Toiminta',
  },
  {
    n: '03',
    title: 'Oma työtila',
    text: 'Toimitiloissa voi työskennellä omatoimisesti: kerran viikossa 17 € ja useammin 25 € kuukaudessa.',
    to: '/tilat',
    link: 'Työtila ja hinnat',
  },
  {
    n: '04',
    title: 'Taideyhteisö',
    text: 'Palautetta omista töistä, kollegoiden seuraa, vierailuja ja yhteisiä juhlia. Arttiimi kuuluu Pohjois-Savon Kuvataideseurat -yhteisöön.',
    to: '/yhdistys',
    link: 'Yhdistys ja historia',
  },
]

function Membership() {
  return (
    <section aria-labelledby="jasenena-title" className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
      <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead kicker="Jäsenenä Arttiimissa" id="jasenena-title" title="Paikka tehdä, näyttää ja oppia" color={0}>
            <p>Harrastat sitten akvarellia, öljyvärejä tai grafiikkaa, Arttiimissa taidetta tehdään ja katsotaan yhdessä. Taustalla tai taitotasolla ei ole väliä.</p>
          </SectionHead>
          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[2rem]" data-reveal="">
            <ResponsiveImage
              name="nayttely-aitta"
              alt="Jäsenten maalauksia hirsiseinällä Kuopion Korttelimuseon aitassa."
              fill
              sizes="(min-width: 1024px) 36rem, calc(100vw - 2.5rem)"
              imgClassName="h-full w-full object-cover"
            />
          </div>
          <p className="mt-3 text-[0.95rem] text-ink-mute">Arttiimin kesänäyttely Kuopion Korttelimuseon aitassa.</p>
        </div>
        <ol className="divide-y divide-line border-y border-line">
          {offers.map((o, i) => (
            <li key={o.n} className="grid grid-cols-[auto_1fr] gap-6 py-9" data-reveal="">
              <span className="outline-type font-display text-[3.4rem] leading-none" style={{ color: SPECTRUM[(i * 2) % SPECTRUM.length] }} aria-hidden="true">
                {o.n}
              </span>
              <div>
                <h3 className="text-[1.9rem]">{o.title}</h3>
                <p className="mt-3 text-ink-soft">{o.text}</p>
                <Link to={o.to} className="wash-link mt-4 inline-flex items-center gap-2 font-medium" style={{ '--wash': SPECTRUM[(i * 2 + 3) % SPECTRUM.length] } as CSSProperties}>
                  {o.link} <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Week() {
  return (
    <section aria-labelledby="viikko-title" className="on-night mt-28 bg-night text-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <p className="kicker flex items-center gap-3 text-paper/80">
            <Dab color={3} /> Viikko Arttiimissa
          </p>
          <h2 id="viikko-title" className="mt-4 text-[clamp(2.1rem,4.2vw,3.5rem)]">
            Siveltimet esiin joka viikko
          </h2>
          <p className="mt-5 max-w-lg text-lg text-paper/85">
            Toimitiloissa Maria Jotunin koululla kokoontuu kaksi viikoittaista ryhmää. Lisäksi pitkin vuotta järjestetään maalauspäiviä, kritiikki-iltoja ja
            teemailtoja.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink to="/toiminta" onClick={ctaClick('week', 'toiminta')}>
              Tutustu toimintaan
            </CtaLink>
          </div>
        </div>
        <ul className="grid min-w-0 gap-4">
          {weekly.map((w, i) => (
            <li key={w.name} className="grid min-w-0 grid-cols-1 items-center gap-3 rounded-2xl border border-paper/15 bg-night-soft p-6 sm:grid-cols-[10.5rem_1fr] sm:gap-5" data-reveal="">
              <div>
                <p className="kicker text-paper/75">{w.day}</p>
                <p className="mt-1 text-3xl font-medium tabular-nums" style={{ color: i === 0 ? 'var(--color-logo-yellow)' : 'var(--color-logo-violet)' }}>
                  {w.time.replace('klo ', '')}
                </p>
              </div>
              <div>
                <h3 className="text-[1.7rem]">{w.name}</h3>
                <p className="mt-1 text-paper/80">{w.text}</p>
              </div>
            </li>
          ))}
          <li className="rounded-2xl border border-dashed border-paper/25 p-6 text-paper/85" data-reveal="">
            <span className="font-medium text-paper">Ikinuoret-kuvataideryhmä</span> ikäihmisille aloitti syksyllä 2026. Kysy tulevista ryhmistä ja kursseista
            puheenjohtajalta.
          </li>
        </ul>
      </div>
    </section>
  )
}

function Works() {
  return (
    <section aria-labelledby="teokset-title" className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead kicker="Jäsenten teoksia" id="teokset-title" title="Monta tekniikkaa, monta tapaa katsoa" color={5}>
          <p>Arttiimin jäsenet maalaavat öljyväreillä, akvarelleilla ja akryyleillä, tekevät kollaaseja ja sekatekniikkaa. Avaa teos suuremmaksi.</p>
        </SectionHead>
      </div>
      <ArtworkWall works={artworks} className="mt-12" />
    </section>
  )
}

const facts = [
  { value: '50+', text: 'kuvataiteen ystävää oli paikalla perustavassa kokouksessa 4.5.1979.' },
  { value: '70+', text: 'teosta esillä jäsenten Kertomuksia-näyttelyssä pääkirjastossa 2026.' },
  { value: '200+', text: 'osallistujaa yhteisessä maalaustapahtumassa Taiteiden Yössä 2026.' },
  { value: '10', text: 'taideyhteisöä kuuluu Pohjois-Savon Kuvataideseuroihin, myös Arttiimi.' },
]

function Trust() {
  return (
    <section aria-labelledby="historia-title" className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div className="relative">
          <p className="outline-type font-display text-[clamp(6rem,20vw,15rem)] leading-[0.85] text-logo-deep" aria-hidden="true">
            1979
          </p>
          <div className="mt-6">
            <SectionHead kicker="Kuopiolaista kuvataidetta" id="historia-title" title="Lähes viisi vuosikymmentä yhdessä" color={6}>
              <p>
                Kuvataiteen Harrastajina vuonna 1979 aloittanut yhdistys on järjestänyt kesänäyttelyn joka kesä ensimmäisestä vuodesta lähtien. Vuodesta 2008 nimi on
                ollut Kuvataideseura Arttiimi.
              </p>
            </SectionHead>
            <Link to="/yhdistys" className="wash-link mt-6 inline-flex items-center gap-2 font-medium">
              Lue Arttiimin tarina <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <dl className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
          {facts.map((f, i) => (
            <div key={f.value} className="bg-paper p-7" data-reveal="">
              <dt className="font-display text-5xl" style={{ color: ['var(--color-logo-deep)', 'var(--color-red-ink)', 'var(--color-green-ink)', 'var(--color-violet-ink)'][i] }}>
                {f.value}
              </dt>
              <dd className="mt-3 text-ink-soft">{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Join() {
  return (
    <section aria-labelledby="liity-title" className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-paper-deep px-6 py-14 sm:px-12 md:py-20">
        <img
          src={asset('brand/akvarellikukinto-640.webp')}
          alt=""
          aria-hidden="true"
          width={640}
          height={640}
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute -right-48 -bottom-72 w-[30rem] max-w-none opacity-45 select-none md:-right-24 md:-bottom-40 md:w-[34rem] md:opacity-70"
        />
        <div className="relative max-w-2xl">
          <p className="kicker flex items-center gap-3 text-ink-soft">
            <Dab color={4} /> Lämpimästi tervetuloa
          </p>
          <h2 id="liity-title" className="mt-4 text-[clamp(2.3rem,5vw,4.2rem)]">
            Tule mukaan Arttiimiin
          </h2>
          <ol className="mt-8 space-y-4 text-lg">
            {[
              'Lähetä vapaamuotoinen jäsenhakemus lomakkeella tai sähköpostilla.',
              'Saat paluupostissa tiedon jäseneksi hyväksymisestä sekä tilinumeron ja muut tarvittavat tiedot.',
              `Maksa jäsenmaksu: ${FEES.member} € vuodessa, opiskelijat ${FEES.student} €.`,
            ].map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="grid size-9 flex-none place-items-center rounded-full bg-ink font-display text-lg text-paper">{i + 1}</span>
                <span className="pt-1">{s}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <CtaLink to="/jasenyys#hae" onClick={ctaClick('closing', 'liity_jaseneksi')}>
              Lähetä jäsenhakemus <ArrowRight size={18} aria-hidden="true" />
            </CtaLink>
            <EmailLink email={ORG.email} location="closing" className="wash-link break-all font-medium" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <Hero />
      <NowShowing />
      <Membership />
      <Week />
      <Works />
      <Trust />
      <Join />
    </>
  )
}
