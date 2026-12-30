import { GOFUNDME_URL } from '../gofundme'

const exploreLinks = [
  { label: 'Our Story', href: `${import.meta.env.BASE_URL}#story` },
  { label: 'Our Mission', href: `${import.meta.env.BASE_URL}#mission` },
  { label: 'Our Impact', href: `${import.meta.env.BASE_URL}#impact` },
  { label: 'ALIVE', href: `${import.meta.env.BASE_URL}#alive` },
  { label: 'Get Involved', href: `${import.meta.env.BASE_URL}#getinvolved` },
] as const

const linkClassName = 'underline-offset-4 decoration-gold hover:underline'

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
    <footer id="footer" className="bg-ink text-cream">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-12 md:px-10 lg:px-14 min-[641px]:py-24">
        <h2 className="mt-8 font-display text-[clamp(2.75rem,5.6vw,4.8rem)] font-black leading-[0.95] tracking-tight">
          Life is meant
          <br />
          to be lived
          <span className="font-anton font-normal text-gold">.</span>
        </h2>
        <div className="mt-[45px] grid grid-cols-1 gap-7 border-t border-[#777160] pt-[38px] min-[641px]:grid-cols-[1fr_.55fr] min-[641px]:gap-[42px]">
          <div>
            <span className="inline-flex flex-col">
              <span className="font-display text-[23px] font-black">
                ALIVE for Wendy
                <span className="font-anton font-normal text-gold">.</span>
              </span>
              <span className="mt-[5px] text-[13px] uppercase tracking-[0.25em]">
                Foundation
              </span>
            </span>
            <p className="mt-[25px] text-base">
              In honor of Wendy Tam, 2000–2025.
            </p>
            <p
              id="about"
              className="mt-5 max-w-[530px] text-[13px] leading-[1.6] opacity-70"
            >
              The ALIVE for Wendy Foundation is currently in formation.
              Leadership, governance and nonprofit disclosures will be published
              here as they are confirmed.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid gap-[10px] text-[15px]">
              <li className="eyebrow opacity-70">Explore</li>
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a className={linkClassName} href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  className={linkClassName}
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
                  className={`inline-flex items-center gap-2 ${linkClassName}`}
                >
                  <InstagramIcon />
                  @the.alive.fest
                </a>
              </li>
              <li>
                <a
                  href="mailto:thealivefest@gmail.com"
                  className={`inline-flex items-center gap-2 ${linkClassName}`}
                >
                  <MailIcon />
                  thealivefest@gmail.com
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
