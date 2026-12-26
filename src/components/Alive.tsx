import Reveal from './Reveal'

const facts = [
  { label: 'Launched', value: 'September 2026' },
  { label: 'Where', value: 'Washington Park, Burlingame, California' },
  {
    label: 'Who',
    value:
      'Approximately 350 attendees, instructors, wellness brands and neighbors',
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

export default function Alive() {
  return (
    <section id="alive" className="text-ink">
      <div className="bg-background">
        <Reveal className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14 flex flex-col gap-6 py-12 md:flex-row md:items-end md:justify-between lg:py-16">
          <img
            src={`${import.meta.env.BASE_URL}alive-logo.png`}
            alt="ALIVE"
            width={937}
            height={214}
            loading="lazy"
            className="h-auto w-full max-w-[11rem] md:max-w-[15rem] lg:max-w-[18rem]"
          />
          <p className="eyebrow flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold md:pb-2">
            <span className="flex gap-4">Move</span>
            <span className="flex gap-4">
              <span aria-hidden="true">·</span>Connect
            </span>
            <span className="flex gap-4">
              <span aria-hidden="true">·</span>Honor
            </span>
          </p>
        </Reveal>
      </div>
      <div className="bg-sand">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14 py-20 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow flex items-center gap-4 text-brown">
                <span>04</span>
                <span aria-hidden="true" className="h-px w-10 bg-gold" />
                <span>Signature community initiative</span>
              </p>
              <h2 className="font-display text-[clamp(2.75rem,6.2vw,5.75rem)] font-black leading-[0.95] tracking-tight mt-8">
                Move
                <span className="font-anton font-normal">.</span> Connect
                <span className="font-anton font-normal">.</span> Honor
                <span className="font-anton font-normal">.</span>
              </h2>
              <div className="mt-10 space-y-6 text-lg leading-relaxed">
                <p>
                  Inspired by Wendy’s philosophy of living life to the fullest,
                  ALIVE brings people together through movement, wellness, and
                  meaningful connection — all in support of a greater purpose.
                </p>
                <p>
                  ALIVE is the Foundation’s signature community initiative: a
                  fitness and wellness festival that celebrates living fully
                  while raising awareness and funds for Mucinous ovarian cancer
                  research.
                </p>
              </div>
              <dl className="mt-10 border-t border-ink/25">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-b border-ink/25 py-4"
                  >
                    <dt className="eyebrow pt-1">{fact.label}</dt>
                    <dd className="font-display text-lg font-bold">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10">
                <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span className="inline-flex items-center gap-3 border-b pb-2 font-display text-sm font-bold uppercase tracking-[0.16em] border-ink/40 text-ink">
                    Discover ALIVE
                    <ArrowRightIcon />
                  </span>
                </p>
              </div>
            </Reveal>
            <Reveal
              className="grid grid-cols-12 content-start gap-4 self-start lg:col-span-7 lg:gap-5"
              delay={120}
            >
              <img
                src={`${import.meta.env.BASE_URL}alive-outdoor-fitness-class.jpg`}
                alt="People moving together in an outdoor fitness class on the grass under the trees at ALIVE 2026"
                width={1920}
                height={1280}
                loading="lazy"
                className="col-span-12 aspect-[3/2] w-full object-cover"
              />
              <img
                src={`${import.meta.env.BASE_URL}alive-attendees-mirror-selfie.jpg`}
                alt="Friends crouching together on the grass to take a photo in the ALIVE mirror at the festival"
                width={1280}
                height={1920}
                loading="lazy"
                className="col-span-5 aspect-[2/3] w-full object-cover"
              />
              <div className="col-span-7 flex min-h-0 flex-col gap-4 lg:gap-5">
                <div className="relative min-h-0 flex-1">
                  <img
                    src={`${import.meta.env.BASE_URL}alive-wellness-village.jpg`}
                    alt="Visitors strolling a tree-lined path between the tents of the Wellness Village at ALIVE 2026"
                    width={1920}
                    height={1280}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-bottom"
                  />
                </div>
                <div className="relative min-h-0 flex-1 max-sm:hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}alive-group-gathering.jpg`}
                    alt="A large crowd of ALIVE 2026 attendees gathered on the grass beneath the trees at Washington Park"
                    width={1920}
                    height={1280}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-[50%_70%]"
                  />
                </div>
              </div>
              <img
                src={`${import.meta.env.BASE_URL}alive-group-gathering.jpg`}
                alt="A large crowd of ALIVE 2026 attendees gathered on the grass beneath the trees at Washington Park"
                width={1920}
                height={1280}
                loading="lazy"
                className="col-span-12 aspect-[3/2] w-full object-cover sm:hidden"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
