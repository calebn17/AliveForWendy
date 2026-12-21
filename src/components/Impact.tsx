import Reveal from './Reveal'

const stats = [
  {
    value: '$150K+',
    body: 'Raised for Mucinous ovarian cancer research through the Wendy Tam MOC Research Fund.',
    className:
      'flex flex-col-reverse justify-end border-b border-cream/25 py-12 md:border-b-0 md:py-14 md:pr-10',
    delay: 0,
  },
  {
    value: '350',
    body: 'Approximately 350 attendees brought together at the inaugural ALIVE fitness and wellness festival in September 2026.',
    className:
      'flex flex-col-reverse justify-end border-b border-cream/25 py-12 md:border-b-0 md:py-14 md:border-l md:border-cream/25 md:pl-10 md:pr-10',
    delay: 120,
  },
  {
    value: 'One Mission',
    body: 'Advancing research. Inspiring people to live fully.',
    className:
      'flex flex-col-reverse justify-end border-b border-cream/25 py-12 md:border-b-0 md:py-14 md:border-l md:border-cream/25 md:pl-10',
    delay: 240,
  },
] as const

const researchLinkClassName =
  'mt-6 inline-block text-sm font-medium text-cream underline decoration-cream/60 underline-offset-4 transition-colors hover:decoration-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream'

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
      className="lucide lucide-arrow-right size-4 opacity-50"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

export default function Impact() {
  return (
    <section id="impact" className="bg-ink text-cream">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14 py-24 lg:py-36">
        <Reveal>
          <p className="eyebrow flex items-center gap-4 text-cream/80">
            <span>03</span>
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            <span>Our Impact</span>
          </p>
          <h2 className="font-display text-[clamp(2.75rem,6.2vw,5.75rem)] font-black leading-[0.95] tracking-tight mt-8 max-w-4xl">
            What we can do together
            <span className="font-anton font-normal">.</span>
          </h2>
        </Reveal>
        <dl className="mt-20 grid border-t border-cream/25 md:grid-cols-3">
          {stats.map((stat) => (
            <Reveal
              key={stat.value}
              className={stat.className}
              delay={stat.delay}
            >
              <dt className="mt-6 max-w-xs text-base leading-relaxed text-cream/85">
                {stat.body}
              </dt>
              <dd className="font-display text-[clamp(3.25rem,5.6vw,5.25rem)] font-black leading-[0.95] tracking-tight text-gold">
                {stat.value}
              </dd>
            </Reveal>
          ))}
        </dl>
        <Reveal className="border-t border-cream/25 py-12 md:py-14">
          <h3 className="max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">
            The research we’re helping advance
            <span className="font-anton font-normal">.</span>
          </h3>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-cream/85">
            The $150K+ raised in Wendy’s honor through the Wendy Tam MOC Research
            Fund helped support Mucinous ovarian cancer research through the
            Mucinous Ovarian Cancer Coalition (MOCC), including these two
            projects.
          </p>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
            <article className="border-t border-cream/25 pt-6">
              <h4 className="font-display text-2xl font-bold leading-tight">
                The Netherlands Cancer Institute
              </h4>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/85">
                A clinical trial involving at least 15 women with advanced
                Mucinous ovarian cancer to investigate a targeted treatment
                combination.
              </p>
              <a
                href="https://www.hope4moc.org/2027-rhonda-s-award-winner/"
                className={researchLinkClassName}
              >
                Read about the research
              </a>
            </article>
            <article className="border-t border-cream/25 pt-6">
              <h4 className="font-display text-2xl font-bold leading-tight">
                Berlin Institute of Health at Charité
              </h4>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/85">
                Investigating where Mucinous ovarian cancer originates and how it
                develops to help identify high-risk tumors at diagnosis.
              </p>
              <a
                href="https://www.hope4moc.org/rhonda-s-award-winner-2027-berlin-institute-of-health-at-charit%C3%A9-bih/"
                className={researchLinkClassName}
              >
                Read about the research
              </a>
            </article>
          </div>
        </Reveal>
        <div className="grid gap-10 border-t border-cream/25 pt-10 lg:grid-cols-12">
          <p className="text-sm leading-relaxed text-cream/75 lg:col-span-7">
            These milestones reflect fundraising and community initiatives that
            preceded the formal establishment of the ALIVE for Wendy Foundation.
            The funds were raised through the existing Wendy Tam MOC Research
            Fund and were not received or administered by the Foundation, which
            is currently in formation.
          </p>
          <div className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-3 border-b pb-2 font-display text-sm font-bold uppercase tracking-[0.16em] border-cream/40 text-cream">
                Explore Our Impact
                <ArrowRightIcon />
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
