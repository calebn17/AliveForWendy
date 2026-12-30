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
    value: '255',
    body: 'Run club participations across three Bay Area runs in 2026.',
    className:
      'flex flex-col-reverse justify-end border-b border-cream/25 py-12 md:border-b-0 md:py-14 md:border-l md:border-cream/25 md:pl-10',
    delay: 240,
  },
] as const

const researchLinkClassName =
  'mt-6 inline-block text-sm font-medium text-cream underline decoration-cream/60 underline-offset-4 transition-colors hover:decoration-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream'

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
            What we’ve made possible together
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
            Through the Wendy Tam MOC Research Fund, our community has contributed to advancing research dedicated to this rare disease. For 2027, MOCC announced two $100,000 grants, its largest annual research commitment to date.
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
        <div className="border-t border-cream/25 pt-10">
          <p className="max-w-3xl text-sm leading-relaxed text-cream/75">
            These milestones reflect fundraising and community initiatives that
            preceded the formal establishment of the ALIVE for Wendy Foundation.
            The funds were raised through the existing Wendy Tam MOC Research
            Fund and were not received or administered by the Foundation, which
            is currently in formation.
          </p>
        </div>
      </div>
    </section>
  )
}
