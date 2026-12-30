import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal, flushSync } from 'react-dom'
import Reveal from './Reveal'

const YOUTUBE_ID = 'hB-DCbqUgkw'
const YOUTUBE_EMBED = `https://www.youtube.com/embed/${YOUTUBE_ID}?si=OMzmIBbEad0FJEL4&autoplay=1`

function PlayIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="12"
      height="12"
      fill="currentColor"
      aria-hidden="true"
      className="size-3"
    >
      <path d="M8 5.14v13.72L19.5 12 8 5.14z" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

function AliveWordmark() {
  return (
    <p className="font-display text-[clamp(3.25rem,14vw,9.5rem)] font-black leading-none tracking-[-0.04em] text-cream">
      AL
      <span className="text-gold">I</span>
      VE
      <span className="font-anton font-normal text-gold">.</span>
    </p>
  )
}

type FilmDialogProps = {
  titleId: string
  onClose: () => void
}

function FilmDialog({ titleId, onClose }: FilmDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      if (!dialog) return

      const focusable = dialog.querySelectorAll<HTMLElement>(
        'button, iframe, [href], [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus()
      }
    }
  }, [onClose])

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
      <button
        type="button"
        aria-label="Close film"
        className="absolute inset-0 bg-ink/80"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 w-full max-w-[1100px]"
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2
            id={titleId}
            className="font-display text-sm font-bold uppercase tracking-[0.18em] text-cream"
          >
            ALIVE 2026 film
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close film"
            className="inline-flex size-11 items-center justify-center text-cream transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="relative aspect-video w-full overflow-hidden bg-ink">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={YOUTUBE_EMBED}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function AliveFilm() {
  const [open, setOpen] = useState(false)
  const titleId = useId()
  const closeFilm = useCallback(() => setOpen(false), [])

  function openFilm() {
    // Render the iframe in this click so YouTube autoplay keeps the user gesture.
    flushSync(() => setOpen(true))
  }

  return (
    <div id="film">
      <Reveal className="mx-auto w-full max-w-[1400px] px-6 pb-12 md:px-10 lg:px-14 lg:pb-16">
        <button
          type="button"
          onClick={openFilm}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Watch the ALIVE film"
          className="group relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown"
        >
          <img
            src={`${import.meta.env.BASE_URL}alive-group-gathering.jpg`}
            alt=""
            width={1920}
            height={1280}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover object-[50%_62%] sm:aspect-[16/10] lg:aspect-[16/9]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/15 to-ink/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4"
          >
            <AliveWordmark />
            <span className="mt-1 font-display text-[clamp(1.15rem,3.4vw,2.15rem)] font-bold tracking-[0.18em] text-cream">
              2026
            </span>
          </span>
          <span className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 font-display text-xs font-bold text-cream transition-colors group-hover:bg-brown sm:bottom-6 sm:left-6 sm:px-5 sm:py-3 sm:text-sm">
            <PlayIcon />
            Watch the film
          </span>
        </button>
        <p className="mt-[11px] text-right text-[13px] leading-[1.5] text-[#655e4f] max-[600px]:text-xs">
          Videography by{' '}
          <a
            href="https://www.instagram.com/ryantongmedia?lqvp=MTR5bWcxbGxqaG9tdg=="
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink underline underline-offset-[3px]"
          >
            Ryan Tong Media ↗
          </a>
        </p>
        {open ? <FilmDialog titleId={titleId} onClose={closeFilm} /> : null}
      </Reveal>
    </div>
  )
}
