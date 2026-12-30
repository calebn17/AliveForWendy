import { useState } from 'react'
import { GOFUNDME_URL } from '../gofundme'

const navLinks = [
  { label: 'Our Story', href: `${import.meta.env.BASE_URL}#story` },
  { label: 'Our Mission', href: `${import.meta.env.BASE_URL}#mission` },
  { label: 'Our Impact', href: `${import.meta.env.BASE_URL}#impact` },
  { label: 'ALIVE', href: `${import.meta.env.BASE_URL}#alive` },
  { label: 'Get Involved', href: `${import.meta.env.BASE_URL}#getinvolved` },
] as const

const giveClassName =
  'inline-flex items-center bg-ink px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.18em] text-cream transition-colors hover:bg-brown focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown'

function MenuIcon() {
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
      className="lucide lucide-menu size-5"
      aria-hidden="true"
    >
      <path d="M4 5h16" />
      <path d="M4 12h16" />
      <path d="M4 19h16" />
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
      className="lucide lucide-x size-5"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-background">
      <div className="mx-auto flex h-[81px] w-full max-w-[1400px] items-center justify-between gap-6 px-6 md:px-10 lg:px-14">
        <a
          aria-label="ALIVE for Wendy — home"
          className="shrink-0 text-ink"
          href={import.meta.env.BASE_URL}
        >
          <span className="inline-flex flex-col">
            <span className="font-display text-[26px] font-black leading-none">
              ALIVE
              <span className="text-gold">.</span>
            </span>
            <span className="mt-2 text-[12px] uppercase tracking-[0.28em]">
              for Wendy
            </span>
          </span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-[34px] lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className="font-sans text-base text-ink underline-offset-8 decoration-gold decoration-2 hover:underline"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
          <a
            className="group inline-flex items-center justify-center gap-3 px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.16em] bg-ink text-cream transition-colors hover:bg-brown focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown"
            href={GOFUNDME_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Give
          </a>
        </nav>
        <div className="flex items-center gap-3 lg:hidden">
          <a
            className={giveClassName}
            href={GOFUNDME_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Give
          </a>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-11 items-center justify-center border border-ink/25 text-ink"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="border-t border-ink/10 bg-background px-6 pb-8 pt-2 md:px-10 lg:hidden"
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-ink/10">
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-5 font-display text-2xl font-bold text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
