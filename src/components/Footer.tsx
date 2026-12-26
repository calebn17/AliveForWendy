import { GOFUNDME_URL } from '../gofundme'
import NewsletterForm from './NewsletterForm'

const exploreLinks = [
  { label: 'Our Story', href: `${import.meta.env.BASE_URL}#story` },
  { label: 'Our Mission', href: `${import.meta.env.BASE_URL}#mission` },
  { label: 'Our Impact', href: `${import.meta.env.BASE_URL}#impact` },
  { label: 'ALIVE', href: `${import.meta.env.BASE_URL}#alive` },
  { label: 'About Us', href: `${import.meta.env.BASE_URL}#about` },
] as const

function InstagramIcon() {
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
      className="lucide lucide-instagram size-4"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function MailIcon() {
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
      className="lucide lucide-mail size-4"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-20 md:px-10 lg:px-14 lg:py-28">
        <p className="font-display text-[clamp(2.5rem,7vw,6rem)] font-black leading-[0.95] tracking-tight">
          Live fully
          <span className="font-anton font-normal text-gold">.</span>
          <br />
          Make a difference
          <span className="font-anton font-normal text-gold">.</span>
        </p>
        <div className="mt-16 grid gap-14 border-t border-cream/20 pt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <span className="inline-flex flex-col leading-none">
              <span className="font-display text-xl font-black tracking-tight">
                ALIVE for Wendy
                <span className="font-anton font-normal text-gold">.</span>
              </span>
              <span className="mt-1 font-display text-[0.62rem] uppercase tracking-[0.34em]">
                Foundation
              </span>
            </span>
            <p className="mt-6 text-base font-medium text-cream/90">
              In honor of Wendy Tam, 2000–2025.
            </p>
            <p
              id="about"
              className="mt-6 max-w-sm text-sm leading-relaxed text-cream/70"
            >
              The ALIVE for Wendy Foundation is currently in formation.
              Leadership, governance and nonprofit disclosures will be published
              here as they are confirmed.
            </p>
          </div>
          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-6">
            <p className="eyebrow text-cream/60">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a
                    className="underline-offset-4 decoration-gold hover:underline"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  className="underline-offset-4 decoration-gold hover:underline"
                  href={GOFUNDME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Give
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/the.alive.fest/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="ALIVE for Wendy on Instagram"
                  className="inline-flex items-center gap-2 underline-offset-4 decoration-gold hover:underline"
                >
                  <InstagramIcon />
                  @the.alive.fest
                </a>
              </li>
              <li>
                <a
                  href="mailto:thealivefest@gmail.com"
                  className="inline-flex items-center gap-2 underline-offset-4 decoration-gold hover:underline"
                >
                  <MailIcon />
                  thealivefest@gmail.com
                </a>
              </li>
            </ul>
          </nav>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="font-display text-2xl font-bold">
              Be part of what comes next
              <span className="font-anton font-normal">.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-cream/70">
              Stay connected with our mission, research initiatives, community
              experiences, and the impact we’re building together.
            </p>
            <div className="mt-6">
              <NewsletterForm onDark />
            </div>
          </div>
        </div>
        <p className="mt-16 border-t border-cream/20 pt-6 text-xs text-cream/60">
          © ALIVE for Wendy Foundation. Currently in formation — nonprofit
          disclosures will appear here once confirmed.
        </p>
      </div>
    </footer>
  )
}
