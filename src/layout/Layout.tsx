import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { DemoNotice } from '../core/demo/DemoNotice'
import { ctaClick, EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { Logo, Spectrum } from '../components/brand'
import { ORG } from '../data/content'

const navClass = 'nav-link text-[0.98rem]'

/** Scroll reveals: positions come only from IntersectionObserver entries (speed rule). */
function useReveal(pathname: string) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('#main [data-reveal]:not(.is-in)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
}

export function Layout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  const { pathname } = useLocation()
  useReveal(pathname)
  const year = 2026

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <SkipLink>Siirry sisältöön</SkipLink>
      <header ref={header} className="sticky top-0 z-40 border-b border-line/80 bg-paper/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
          <HomeLink className="-my-1 block shrink-0 rounded-md py-1">
            <Logo width={136} eager className="h-auto w-[100px] sm:w-[118px] xl:w-[136px]" />
          </HomeLink>
          <nav aria-label="Päävalikko" data-nav="main" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-7">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={navClass} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/jasenyys#hae" className="btn btn-primary hidden !min-h-11 !px-5 text-[0.95rem] sm:inline-flex" onClick={ctaClick('header', 'liity_jaseneksi')}>
              Liity jäseneksi
            </Link>
            <button
              {...menu.buttonProps}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/70 px-4 text-[0.95rem] font-medium lg:hidden"
            >
              {menu.open ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
              {menu.open ? 'Sulje' : 'Valikko'}
            </button>
          </div>
        </div>
        <nav {...menu.panelProps} aria-label="Mobiilivalikko" data-nav="mobile" className="border-t border-line bg-paper lg:hidden">
          <ul className="mx-auto grid max-w-7xl gap-1 px-5 py-4 sm:px-8">
            {nav.map((item) => (
              <li key={item.to}>
                <NavItemLink item={item} className="nav-link w-full font-display text-[1.6rem]" />
              </li>
            ))}
            <li className="pt-3 sm:hidden">
              <Link to="/jasenyys#hae" className="btn btn-primary w-full" onClick={ctaClick('mobile_menu', 'liity_jaseneksi')}>
                Liity jäseneksi
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      <Main className="flex-1 focus:outline-none">
        <Outlet />
      </Main>

      <footer className="mt-24 border-t border-line bg-paper-deep">
        <Spectrum className="mx-auto -mt-1 max-w-7xl px-5 sm:px-8" />
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.1fr_1fr_1fr]">
          <div>
            <Logo width={200} className="h-auto w-[180px]" />
            <p className="mt-5 max-w-sm text-ink-soft">
              Kuvataiteesta kiinnostuneiden kuopiolaisten yhteenliittymä vuodesta {ORG.founded}. Avoin kaikille kuvataiteen tekijöille ja seuraajille.
            </p>
          </div>
          <div>
            <h2 className="kicker text-ink-soft">Yhteystiedot</h2>
            <address className="mt-4 space-y-1 not-italic">
              <p className="font-medium">{ORG.name}</p>
              <p>{ORG.venue}</p>
              <p>
                {ORG.street}, {ORG.postalCode} {ORG.city}
              </p>
              <p className="pt-2">
                <EmailLink email={ORG.email} location="footer" className="wash-link break-all" />
              </p>
              <p>
                <PhoneLink phone={ORG.phone} location="footer" className="wash-link" />
              </p>
            </address>
          </div>
          <div>
            <h2 className="kicker text-ink-soft">Seuraa ja tule mukaan</h2>
            <ul className="mt-4 space-y-2">
              <li>
                <ExternalLink href={ORG.facebook} className="wash-link">
                  Facebook
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={ORG.instagram} className="wash-link">
                  Instagram
                </ExternalLink>
              </li>
              <li>
                <Link to="/jasenyys" className="wash-link">
                  Jäsenyys ja jäsenmaksu
                </Link>
              </li>
              <li>
                <Link to="/nayttelyt" className="wash-link">
                  Näyttelyt ja tapahtumat
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-line">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-ink-soft sm:px-8 md:flex-row md:items-center md:justify-between">
            <p>
              © {year} {ORG.name}
            </p>
            <PrivacyLink className="wash-link" />
            <DemoNotice className="text-ink-soft">
              – Hades Designin uudistusehdotus, ei yhdistyksen virallinen verkkosivusto.
            </DemoNotice>
          </div>
        </div>
      </footer>
    </div>
  )
}
