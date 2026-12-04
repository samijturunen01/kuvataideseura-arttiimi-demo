import { ArrowRight } from 'lucide-react'
import { CtaLink, Dab, PageHero, SectionHead, Spectrum } from '../components/brand'
import { ctaClick, EmailLink, PhoneLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { contacts, courseTopics, weekly } from '../data/content'

export function ActivitiesPage() {
  const chair = contacts.chair
  const painting = contacts.paintingDays
  return (
    <>
      <PageHero
        kicker="Toiminta"
        color={2}
        title={
          <>
            Maalausryhmiä, kursseja <span className="italic">ja hyvää seuraa</span>
          </>
        }
        lead={<p>Arttiimin toiminta pyörii Maria Jotunin koulun toimitiloissa Kuopion keskustassa: viikoittaiset ryhmät, kurssit, kritiikki-illat ja teemaillat.</p>}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem]">
          <ResponsiveImage
            name="teoslahjoitus-2026"
            alt="Arttiimilaisia esittelemässä teoksia, jotka yhdistys lahjoitti Pohjois-Savon hyvinvointialueen taidekokoelmiin helmikuussa 2026."
            fill
            priority
            sizes="(min-width: 1024px) 30rem, calc(100vw - 2.5rem)"
            imgClassName="h-full w-full object-cover"
          />
        </div>
      </PageHero>

      <section aria-labelledby="viikoittain" className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
        <SectionHead kicker="Joka viikko" id="viikoittain" title="Viikoittaiset ryhmät" color={0}>
          <p>Ryhmät kokoontuvat Arttiimin toimitiloissa osoitteessa Vuorikatu 9 C.</p>
        </SectionHead>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {weekly.map((w, i) => (
            <article key={w.name} className="relative overflow-hidden rounded-3xl border border-line bg-paper-deep p-8" data-reveal="">
              <p className="kicker text-ink-soft">{w.day}</p>
              <p className="mt-2 text-4xl font-medium tabular-nums" style={{ color: i === 0 ? 'var(--color-logo-deep)' : 'var(--color-violet-ink)' }}>
                {w.time}
              </p>
              <h3 className="mt-6 text-[2rem]">{w.name}</h3>
              <p className="mt-2 text-ink-soft">{w.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="ikinuoret" className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-line">
          <div className="relative aspect-[1080/330]">
            <ResponsiveImage
              name="teos-heloaho"
              alt="Arja Heloahon maalaus, jossa oranssi aurinko hehkuu sinisen ja vihreän maiseman yllä."
              fill
              sizes="(min-width: 1280px) 78rem, calc(100vw - 2.5rem)"
              imgClassName="h-full w-full object-cover"
            />
          </div>
          <div className="grid gap-10 bg-paper-deep p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="kicker flex items-center gap-3 text-ink-soft">
                <Dab color={5} /> Ikäihmisille
              </p>
              <h2 id="ikinuoret" className="mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)]">
                Ikinuoret-kuvataideryhmä
              </h2>
              <p className="mt-5 text-lg">
                Kokeilevaa, matalan kynnyksen taidetoimintaa ikääntyneille. Syyskaudella 2026 tutustuttiin akryylimaalaukseen eri menetelmillä. Aiempaa kuvataiteen
                kokemusta ei tarvita – mukaan riittävät maalaamiseen sopivat vaatteet ja kokeilunhaluinen mieli.
              </p>
              <p className="mt-4 text-ink-soft">Ohjaajina toimivat Arja Heloaho ja Mia Sotkasiira. Kuva: Arja Heloaho.</p>
            </div>
            <div className="rounded-2xl bg-paper p-7">
              <dl className="space-y-4">
                <div>
                  <dt className="kicker text-ink-soft">Kurssimaksu syksyllä 2026</dt>
                  <dd className="mt-1 font-display text-3xl">20 € / kk</dd>
                  <dd className="text-ink-soft">koko syyskausi 80 €, sisältää osallistumis- ja materiaalimaksun</dd>
                </div>
                <div>
                  <dt className="kicker text-ink-soft">Maksutapa</dt>
                  <dd className="mt-1">Tilisiirto tai MobilePay ennen kurssin alkua, ohjeet ilmoittautumisen yhteydessä</dd>
                </div>
                <div>
                  <dt className="kicker text-ink-soft">Tiedustelut ja ilmoittautumiset</dt>
                  <dd className="mt-1 font-medium">
                    {chair.name}, {chair.role}
                  </dd>
                  <dd>
                    <EmailLink email={chair.email!} location="ikinuoret" className="wash-link break-all" />
                  </dd>
                  <dd>
                    <PhoneLink phone={chair.phone!} location="ikinuoret" className="wash-link" />
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="illat" className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHead kicker="Pitkin vuotta" id="illat" title="Maalauspäivät, kritiikki-illat ja teemaillat" color={8} />
            <ul className="mt-8 space-y-7">
              <li className="flex gap-4" data-reveal="">
                <Dab color={3} className="mt-2" />
                <div>
                  <h3 className="text-2xl">Maalauspäivät</h3>
                  <p className="mt-1 text-ink-soft">
                    Ohjattuja maalauspäiviä on järjestetty keväällä, kesällä, syksyllä ja talvella. Esimerkiksi talven maalauspäivä 8.11.2025 kesti klo 10–15, ja
                    ohjaajana oli kuvataiteilija Mia Sotkasiira. Maalauspäivän toteutuminen vaatii vähintään viisi osallistujaa.
                  </p>
                  <p className="mt-2 text-ink-soft">
                    Tiedustelut ja ennakkoilmoittautumiset: {painting.name}, <EmailLink email={painting.email!} location="maalauspaivat" className="wash-link break-all" />
                  </p>
                </div>
              </li>
              <li className="flex gap-4" data-reveal="">
                <Dab color={7} className="mt-2" />
                <div>
                  <h3 className="text-2xl">Kritiikki- ja palauteillat</h3>
                  <p className="mt-1 text-ink-soft">
                    Keskeneräinen työ – miten jatkaa? Syksyllä 2026 palautetta antoi Kuopion Kansalaisopiston kuvataiteen suunnitteluopettaja Juha-Pekka Pohjolainen.
                  </p>
                </div>
              </li>
              <li className="flex gap-4" data-reveal="">
                <Dab color={0} className="mt-2" />
                <div>
                  <h3 className="text-2xl">Teemaillat</h3>
                  <p className="mt-1 text-ink-soft">
                    Katsauksia taiteen historiaan ja keskusteluja taiteen tekemisestä, kuten Klassinen taide -ilta 2026 ja kulttuuritapahtumien tuottamista käsitellyt
                    avoin keskustelutilaisuus 2025.
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div className="lg:pt-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]" data-reveal="">
              <ResponsiveImage
                name="taiteiden-yo-maalaajat"
                alt="Kaksi maalaajaa kastaa siveltimiä maalipurkkeihin yhteismaalauksen äärellä."
                fill
                sizes="(min-width: 1024px) 36rem, calc(100vw - 2.5rem)"
                imgClassName="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 text-[0.95rem] text-ink-mute">Katumaalaustyöpaja Taiteiden Yössä 2025.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="kurssit" className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <SectionHead kicker="Kurssit vuosien varrella" id="kurssit" title="Tekniikoita laidasta laitaan" color={6}>
          <p>Arttiimi on järjestänyt kursseja koko historiansa ajan yhteistyössä paikallisten taiteen ammattilaisten kanssa. Kursseilla on opiskeltu muun muassa:</p>
        </SectionHead>
        <ul className="mt-8 flex flex-wrap gap-3">
          {courseTopics.map((t, i) => (
            <li key={t} className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-deep px-4 py-2" data-reveal="">
              <Dab color={i} /> {t}
            </li>
          ))}
        </ul>
        <Spectrum className="mt-16" />
        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-lg">Kysy tulevista ryhmistä ja kursseista – tai liity jäseneksi, niin kuulet uutiset ensimmäisten joukossa.</p>
          <div className="flex flex-wrap gap-3">
            <CtaLink to="/jasenyys#hae" onClick={ctaClick('activities', 'liity_jaseneksi')}>
              Liity jäseneksi <ArrowRight size={18} aria-hidden="true" />
            </CtaLink>
            <CtaLink to="/yhteystiedot#lomake" variant="ghost" onClick={ctaClick('activities', 'kysy')}>
              Kysy ryhmistä
            </CtaLink>
          </div>
        </div>
      </section>
    </>
  )
}
