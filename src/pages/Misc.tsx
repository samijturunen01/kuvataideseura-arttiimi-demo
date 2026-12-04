import { ArrowRight } from 'lucide-react'
import { CtaLink, Dab, Spectrum } from '../components/brand'
import { PrivacyNotice, usePrivacyNotice } from '../core/privacy/PrivacyNotice'
import { asset } from '../core/runtime'
import { forms } from '../forms'

const allForms = Object.values(forms)
const fieldNames = ['yhteydenoton aihe', 'tieto opiskelijuudesta (jäsenmaksua varten)', 'nimi', 'sähköpostiosoite', 'puhelinnumero', 'viestin tai esittelyn sisältö']

export function PrivacyPage() {
  const notice = usePrivacyNotice(allForms, fieldNames)
  return (
    <article className="mx-auto max-w-3xl px-5 pt-16 sm:px-8 md:pt-20">
      <p className="kicker flex items-center gap-3 text-ink-soft">
        <Dab color={0} /> Kuvataideseura Arttiimi ry
      </p>
      <h1 className="mt-5 text-[clamp(2.1rem,9vw,4.4rem)]">{notice.title}</h1>
      <Spectrum className="mt-8" />
      <PrivacyNotice
        forms={allForms}
        fieldNames={fieldNames}
        className="mt-10 space-y-4 text-lg [overflow-wrap:anywhere] [&_h2]:font-display"
        headingClassName="pt-6 text-[1.9rem]"
        listClassName="list-disc space-y-1 pl-6"
        linkClassName="wash-link"
      />
    </article>
  )
}

export function NotFoundPage() {
  return (
    <section className="relative mx-auto grid max-w-7xl items-center gap-10 overflow-hidden px-5 pt-16 sm:px-8 md:grid-cols-2 md:pt-24">
      <div>
        <p className="kicker flex items-center gap-3 text-ink-soft">
          <Dab color={6} /> Virhe 404
        </p>
        <h1 className="mt-5 text-[clamp(2.8rem,6.5vw,5.4rem)]">
          Tämä sivu <span className="italic">valui kankaalta</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg text-ink-soft">Hakemaasi sivua ei löytynyt. Se on ehkä siirtynyt tai osoitteessa on kirjoitusvirhe.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <CtaLink to="/">
            Etusivulle <ArrowRight size={18} aria-hidden="true" />
          </CtaLink>
          <CtaLink to="/nayttelyt" variant="ghost">
            Näyttelyt
          </CtaLink>
          <CtaLink to="/jasenyys" variant="ghost">
            Jäsenyys
          </CtaLink>
        </div>
      </div>
      <img
        src={asset('brand/akvarellikukinto-640.webp')}
        alt=""
        aria-hidden="true"
        width={640}
        height={640}
        className="mx-auto w-full max-w-md rotate-12 opacity-80 select-none"
      />
    </section>
  )
}
