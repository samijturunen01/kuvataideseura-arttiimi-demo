import { useCallback, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import type { Artwork } from '../data/content'

const credit = (a: Artwork) => [a.artist, a.title, a.year].filter(Boolean).join(', ')

/**
 * Members' artworks: an editorial wall of works; each opens in an accessible dialog
 * (native <dialog>: focus trap, Escape, focus returns to the work).
 */
export function ArtworkWall({ works, className = '' }: { works: Artwork[]; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const open = useCallback((i: number) => {
    setIndex(i)
    dialog.current?.showModal()
  }, [])
  const step = (d: number) => setIndex((i) => (i + d + works.length) % works.length)
  const current = works[index]

  return (
    <>
      <ul className={`columns-1 gap-6 sm:columns-2 lg:columns-3 ${className}`}>
        {works.map((w, i) => (
          <li key={w.image} className="mb-6 break-inside-avoid" data-reveal="">
            <figure>
              <button
                type="button"
                onClick={() => open(i)}
                className="group block w-full overflow-hidden rounded-sm bg-paper-deep shadow-[0_1px_0_var(--color-line),0_18px_40px_-28px_rgba(23,23,43,.55)]"
                aria-label={`Avaa suurempana: ${credit(w)}`}
              >
                <span className="relative block" style={{ aspectRatio: String(w.ratio) }}>
                  <ResponsiveImage
                    name={w.image}
                    alt={w.alt}
                    fill
                    sizes="(min-width: 1024px) 24rem, (min-width: 640px) calc(50vw - 3rem), calc(100vw - 2.5rem)"
                    imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </span>
              </button>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-[0.95rem]">
                <span>
                  <span className="font-medium">{w.artist}</span>
                  {w.title ? <em className="font-display text-ink-soft not-italic">{` · ${w.title}`}</em> : null}
                  {w.note ? <span className="text-ink-soft">{` · ${w.note}`}</span> : null}
                </span>
                {w.year ? <span className="text-ink-mute tabular-nums">{w.year}</span> : null}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className="artwork-dialog" aria-label="Jäsenten teoksia suurempana" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <div className="flex flex-col items-center gap-4 p-3">
          <div className="flex w-full items-center justify-end">
            <button type="button" onClick={() => dialog.current?.close()} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/60 px-4 text-paper">
              <X size={18} aria-hidden="true" /> Sulje
            </button>
          </div>
          {current ? (
            <figure className="flex flex-col items-center">
              <ResponsiveImage
                key={current.image}
                name={current.image}
                alt={current.alt}
                sizes="min(94vw, 1100px)"
                imgClassName="max-h-[74vh] w-auto max-w-full object-contain"
              />
              <figcaption className="mt-4 text-center text-paper">
                <span className="font-medium">{current.artist}</span>
                {current.title ? <span className="font-display italic">{` – ${current.title}`}</span> : null}
                {current.year ? <span>{`, ${current.year}`}</span> : null}
                {current.note ? <span className="text-paper/80">{` (${current.note})`}</span> : null}
              </figcaption>
            </figure>
          ) : null}
          <div className="flex gap-3">
            <button type="button" onClick={() => step(-1)} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-paper/60 px-4 text-paper">
              <ChevronLeft size={18} aria-hidden="true" /> Edellinen
            </button>
            <button type="button" onClick={() => step(1)} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-paper/60 px-4 text-paper">
              Seuraava <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            {current ? `Teos ${index + 1} / ${works.length}: ${credit(current)}` : ''}
          </p>
        </div>
      </dialog>
    </>
  )
}
