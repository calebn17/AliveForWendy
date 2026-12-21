import Reveal from './Reveal'

const pillars = [
  {
    title: 'Advance Research',
    body: 'Support dedicated Mucinous ovarian cancer research and efforts to improve treatment options.',
  },
  {
    title: 'Raise Awareness',
    body: 'Increase understanding of this rare cancer and amplify the importance of research and advocacy.',
  },
  {
    title: 'Inspire Community',
    body: 'Bring people together through meaningful experiences that celebrate movement, connection, and living fully.',
  },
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
      className="lucide lucide-arrow-right size-4 opacity-50"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

export default function Mission() {
  return (
    <section id="mission" className="border-t border-ink/10">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14 grid gap-16 py-24 lg:grid-cols-12 lg:gap-10 lg:py-36">
        <Reveal className="lg:col-span-6">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow flex items-center gap-4 text-brown">
              <span>02</span>
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              <span>Our Mission</span>
            </p>
            <h2 className="font-display text-[clamp(2.75rem,6.2vw,5.75rem)] font-black leading-[0.95] tracking-tight mt-8">
              Turning love into progress
              <span className="font-anton font-normal text-gold">.</span>
            </h2>
            <div className="mt-10 max-w-xl space-y-6 text-lg leading-relaxed text-ink/85">
              <p>
                Mucinous ovarian cancer is a rare and underfunded form of
                ovarian cancer. The Foundation aims to help advance dedicated
                research and contribute to a future with better treatment
                options for women facing this disease.
              </p>
              <p>
                We are committed to advancing that research, raising awareness,
                and creating meaningful opportunities for people to come
                together.
              </p>
            </div>
          </div>
        </Reveal>
        <div className="lg:col-span-5 lg:col-start-8">
          <ol className="border-t border-ink/20">
            {pillars.map((pillar, index) => (
              <li key={pillar.title} className="border-b border-ink/20">
                <Reveal
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-8 py-10"
                  delay={index * 100}
                >
                  <span className="font-display text-sm font-bold text-brown">
                    {`0${index + 1}`}
                  </span>
                  <div>
                    <h3 className="font-display text-3xl font-bold leading-tight md:text-4xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-ink/85">
                      {pillar.body}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-3 border-b pb-2 font-display text-sm font-bold uppercase tracking-[0.16em] border-ink/40 text-ink">
                Explore Our Mission
                <ArrowRightIcon />
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
