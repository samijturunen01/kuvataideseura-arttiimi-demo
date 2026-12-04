import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router'
import { asset } from '../core/runtime'

/** The logo's colours in the order they run around the watercolour disc. */
export const SPECTRUM = [
  'var(--color-logo-blue)',
  'var(--color-logo-teal)',
  'var(--color-logo-green)',
  'var(--color-logo-yellow)',
  'var(--color-logo-amber)',
  'var(--color-logo-orange)',
  'var(--color-logo-red)',
  'var(--color-logo-rose)',
  'var(--color-logo-violet)',
] as const

/** Text-safe variants of the logo colours (AA on paper) for numerals that carry information. */
export const SPECTRUM_INK = [
  'var(--color-logo-deep)',
  'var(--color-red-ink)',
  'var(--color-green-ink)',
  'var(--color-violet-ink)',
  'var(--color-teal-ink)',
  'var(--color-orange-ink)',
  'var(--color-rose-ink)',
] as const

/** The authentic logo (original artwork, white background removed). Light backgrounds only. */
export function Logo({ width, className, eager }: { width: number; className?: string; eager?: boolean }) {
  const height = Math.round((width * 488) / 675)
  return (
    <img
      src={asset(width > 240 ? 'brand/arttiimi-logo-480.webp' : 'brand/arttiimi-logo-240.webp')}
      srcSet={`${asset('brand/arttiimi-logo-240.webp')} 240w, ${asset('brand/arttiimi-logo-480.webp')} 480w`}
      sizes={`${width}px`}
      width={width}
      height={height}
      alt="Kuvataideseura Arttiimi ry, Kuopio"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  )
}

/** Row of watercolour dabs in the logo's spectrum – the recurring section divider. */
export function Spectrum({ className = '', count = SPECTRUM.length }: { className?: string; count?: number }) {
  return (
    <div className={`spectrum ${className}`} aria-hidden="true">
      {SPECTRUM.slice(0, count).map((c) => (
        <span key={c} style={{ '--c': c } as CSSProperties} />
      ))}
    </div>
  )
}

export function Dab({ color = 0, className = '' }: { color?: number; className?: string }) {
  return <span className={`dab ${className}`} style={{ '--c': SPECTRUM[color % SPECTRUM.length] } as CSSProperties} aria-hidden="true" />
}

/** Section heading block: letter-spaced kicker + display heading. */
export function SectionHead({
  kicker,
  title,
  children,
  id,
  as: Tag = 'h2',
  className = '',
  color = 0,
}: {
  kicker: string
  title: ReactNode
  children?: ReactNode
  id?: string
  as?: 'h1' | 'h2'
  className?: string
  color?: number
}) {
  return (
    <div className={className}>
      <p className="kicker flex items-center gap-3 text-ink-soft">
        <Dab color={color} />
        {kicker}
      </p>
      <Tag id={id} className={Tag === 'h1' ? 'mt-4 text-[clamp(2.6rem,6vw,5rem)]' : 'mt-4 text-[clamp(2.1rem,4.2vw,3.5rem)]'}>
        {title}
      </Tag>
      {children ? <div className="mt-5 max-w-2xl text-lg text-ink-soft">{children}</div> : null}
    </div>
  )
}

/** Internal call-to-action link styled as a button (CTAs keep their normal scroll behaviour). */
export function CtaLink({
  to,
  children,
  variant = 'primary',
  className = '',
  onClick,
}: {
  to: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  className?: string
  onClick?: () => void
}) {
  return (
    <Link to={to} className={`btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} ${className}`} onClick={onClick}>
      {children}
    </Link>
  )
}

/** Page header used by every subpage: kicker, H1, lead, spectrum. */
export function PageHero({ kicker, title, lead, color = 0, children }: { kicker: string; title: ReactNode; lead: ReactNode; color?: number; children?: ReactNode }) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-14 pb-14 sm:px-8 md:pt-20 lg:grid-cols-[1.25fr_1fr] lg:items-end">
        <div>
          <p className="kicker flex items-center gap-3 text-ink-soft">
            <Dab color={color} />
            {kicker}
          </p>
          <h1 className="mt-5 text-[clamp(2.7rem,6.4vw,5.4rem)]">{title}</h1>
          <div className="mt-6 max-w-2xl text-lg text-ink-soft md:text-xl">{lead}</div>
        </div>
        {children ? <div>{children}</div> : null}
      </div>
      <Spectrum className="mx-auto max-w-7xl px-5 pb-1 sm:px-8" />
    </header>
  )
}
