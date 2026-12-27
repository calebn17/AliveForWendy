import Reveal from './Reveal'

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

export default function Story() {
  return (
    <section id="story" className="bg-warm-white">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14 py-24 lg:py-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow flex items-center gap-4 text-brown">
              <span>01</span>
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              <span>The Inspiration</span>
            </p>
            <h2 className="font-display text-[clamp(2.75rem,6.2vw,5.75rem)] font-black leading-[0.95] tracking-tight mt-8">
              A life lived fully
              <span className="font-anton font-normal text-gold">.</span>
            </h2>
            <div className="mt-10 max-w-xl space-y-6 text-lg leading-relaxed text-ink/85">
              <p>
                Wendy Tam was vibrant, adventurous and wholeheartedly present.
                She said yes to adventure, to people and to the moment in front
                of her — and the energy she brought made everyone around her
                want to do the same.
              </p>
              <p>
                Wendy was diagnosed with Mucinous ovarian cancer at just 23. Two years later, she ran out of treatment options. Before she passed, she hoped her journey could help create a different future for other women facing this disease. ALIVE for Wendy is how we carry that wish forward.
              </p>
              <p>
                Her philosophy continues to inspire a growing community to move, to connect and to show up fully for life and for one another.
              </p>
            </div>
            <div className="mt-10">
              <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href="https://www.hope4moc.org/WendyTam/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 border-b pb-2 font-display text-sm font-bold uppercase tracking-[0.16em] border-ink/40 text-ink transition-colors hover:border-ink hover:text-brown focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown"
                >
                  Get to Know Wendy
                  <ArrowRightIcon />
                </a>
              </p>
            </div>
          </Reveal>
          <Reveal
            className="grid grid-cols-12 gap-4 lg:col-span-6 lg:gap-6"
            delay={120}
          >
            <img
              src={`${import.meta.env.BASE_URL}wendy-mountain-top-joy.jpg`}
              alt="Wendy on a mountain lookout, arms flung wide and laughing, hair flying in the wind"
              width={1800}
              height={2400}
              loading="lazy"
              className="col-span-7 aspect-[3/4] w-full object-cover lg:mt-24"
            />
            <img
              src={`${import.meta.env.BASE_URL}wendy-and-sister-wedding.jpg`}
              alt="Wendy and her sister laughing together, bouquets in hand, at her sister’s wedding"
              width={1280}
              height={1920}
              loading="lazy"
              className="col-span-5 aspect-[2/3] w-full self-start object-cover"
            />
          </Reveal>
        </div>
        <Reveal className="mt-24 border-t border-ink/15 pt-16 lg:mt-36 lg:pt-24">
          <figure className="mx-auto max-w-5xl lg:pl-[16.666%]">
            <span aria-hidden="true" className="block h-16 w-px bg-gold" />
            <blockquote className="mt-10 text-[clamp(1.9rem,4.4vw,3.75rem)] font-medium leading-[1.15] tracking-tight">
              “Live life to the fullest, always be a yes-woman.”
            </blockquote>
            <figcaption className="eyebrow mt-10 text-brown">
              — Wendy Tam
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
