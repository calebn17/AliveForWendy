import { GOFUNDME_URL } from '../gofundme'
import ContactLinks from './ContactLinks'
import Reveal from './Reveal'

const ways = [
  'Support research',
  'Participate in community initiatives',
  'Explore partnership opportunities',
  'Stay connected with the Foundation',
] as const

function ArrowRightIcon() {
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
      className="lucide lucide-arrow-right size-4 transition-transform group-hover:translate-x-1"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

export default function Give() {
  return (
    <section id="give">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14 grid gap-16 py-24 lg:grid-cols-12 lg:gap-10 lg:py-36">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-4 text-brown">
            <span>05</span>
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            <span>Join Our Mission</span>
          </p>
          <h2 className="font-display text-[clamp(2.75rem,6.2vw,5.75rem)] font-black leading-[0.95] tracking-tight mt-8">
            Together, we can move research forward
            <span className="font-anton font-normal text-gold">.</span>
          </h2>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-ink/85">
            Every act of support helps carry Wendy’s philosophy forward and
            brings us closer to a future with better possibilities for women
            facing Mucinous ovarian cancer.
          </p>
          <ul className="mt-12 max-w-xl border-t border-ink/20">
            {ways.map((way, index) => (
              <li
                key={way}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-8 border-b border-ink/20 py-5"
              >
                <span className="font-display text-sm font-bold text-brown">
                  {`0${index + 1}`}
                </span>
                <span className="font-display text-xl font-bold md:text-2xl">
                  {way === 'Support research' ? (
                    <a
                      href={GOFUNDME_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 decoration-gold transition-colors hover:text-brown hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown"
                    >
                      {way}
                    </a>
                  ) : (
                    way
                  )}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={GOFUNDME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown bg-ink text-cream hover:bg-brown"
            >
              Support Our Mission
              <span aria-hidden="true">→</span>
            </a>
            <a
              className="group inline-flex items-center justify-center gap-3 px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown border border-ink text-ink hover:bg-ink hover:text-cream"
              href={`${import.meta.env.BASE_URL}#newsletter`}
            >
              Stay Connected
              <ArrowRightIcon />
            </a>
          </div>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/85">
            While the Foundation is in formation, you can support Mucinous ovarian cancer research through the existing Wendy Tam MOC Research Fund fundraiser.
          </p>
        </Reveal>
        <Reveal
          className="lg:col-span-5 lg:col-start-8 lg:self-end"
          delay={120}
        >
          <div
            id="newsletter"
            className="border border-ink/15 bg-warm-white p-8 md:p-12"
          >
            <span aria-hidden="true" className="block h-px w-12 bg-gold" />
            <h3 className="mt-8 font-display text-4xl font-black leading-[1.02] tracking-tight md:text-5xl">
              Be part of what comes next
              <span className="font-anton font-normal text-gold">.</span>
            </h3>
            <p className="mt-6 text-base leading-relaxed text-ink/85">
              Stay connected with our mission, research initiatives, community
              experiences, and the impact we’re building together.
            </p>
            <div className="mt-10">
              <ContactLinks />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
