import AliveFilm from './AliveFilm'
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
        <AliveFilm />
      </div>
      <div className="bg-sand">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14 py-20 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <Reveal className="flex flex-col lg:col-span-5">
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
                  ALIVE is our signature community initiative, a fitness and wellness festival inspired by Wendy’s philosophy of living fully. Through movement, connection and shared experiences, we bring people together to raise awareness and support research for Mucinous ovarian cancer.
                </p>
              </div>
              <dl className="mt-10 border-t border-ink/25 lg:mb-12">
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
              <div
                id="festival-feedback"
                className="mt-8 flex items-center gap-[21px] max-[600px]:mt-[26px] max-[600px]:gap-[15px] lg:mt-auto"
              >
                <p className="shrink-0 font-display text-[clamp(52px,7vw,84px)] font-black leading-[0.95] tracking-[-0.04em]">
                  95%
                </p>
                <div>
                  <h3 className="font-display text-[25px] font-black leading-[1.2] max-[600px]:text-[23px]">
                    would attend again.
                  </h3>
                  <p className="mt-[5px] text-sm leading-[21px]">
                    of respondents to our 2026 festival post-event survey.
                  </p>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.08em] text-[#4b4130]">
                    45 survey responses
                  </p>
                </div>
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
