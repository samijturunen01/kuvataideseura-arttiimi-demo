import { MapPin, Navigation } from 'lucide-react'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { ExternalLink } from '../core/media/links'
import { track } from '../core/analytics'
import { directionsUrl, mapsEmbedUrl, mapsLinkUrl, ORG } from '../data/content'
import { Spectrum } from './brand'

/** Privacy-conscious Google Maps embed: nothing is loaded from Google before the visitor asks. */
export function MapCard({ className = '' }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-paper-deep ${className}`}>
      <ClickToLoadEmbed
        title={`Kartta: ${ORG.name}, ${ORG.street}, ${ORG.city}`}
        src={mapsEmbedUrl}
        buttonLabel="Näytä kartta"
        className="relative flex aspect-[4/3] w-full flex-col items-center justify-center gap-4 p-6 text-center sm:aspect-[16/10]"
        frameClassName="absolute inset-0 h-full w-full border-0"
        buttonClassName="btn btn-ghost bg-paper"
      >
        <span className="disc grid size-16 place-items-center bg-[radial-gradient(circle_at_40%_35%,#fff7c8,var(--color-logo-amber))]" aria-hidden="true">
          <MapPin size={28} />
        </span>
        <p className="max-w-sm text-ink-soft">
          {ORG.venue}, {ORG.street}, {ORG.postalCode} {ORG.city}. Kartta ladataan Google Mapsista vasta, kun avaat sen.
        </p>
      </ClickToLoadEmbed>
      <Spectrum />
      <div className="flex flex-wrap gap-3 p-4">
        <ExternalLink href={directionsUrl} className="btn btn-primary !min-h-11" onClick={() => track('directions_click')}>
          <Navigation size={17} aria-hidden="true" /> Katso reittiohjeet
        </ExternalLink>
        <ExternalLink href={mapsLinkUrl} className="btn btn-ghost !min-h-11">
          Avaa Google Mapsissa
        </ExternalLink>
      </div>
    </div>
  )
}
