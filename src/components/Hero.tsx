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

export default function Hero() {
  return (
    <section className="border-b border-ink/10">
      <div className="mx-auto grid w-full max-w-[1400px] lg:min-h-[min(calc(100svh-5rem),52rem)] lg:grid-cols-12">
        <div className="flex flex-col justify-between px-6 pb-14 pt-12 md:px-10 lg:col-span-7 lg:px-14 lg:pb-16 lg:pt-20">
          <p className="eyebrow flex items-center gap-4 text-brown">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            Research · Awareness · Community
          </p>
          <div className="mt-16 lg:mt-14">
            <h1 className="font-display text-[clamp(3.5rem,9.2vw,8.5rem)] font-black leading-[0.9] tracking-[-0.03em]">
              <span className="block">
                Live fully
                <span className="font-anton font-normal text-gold">.</span>
              </span>
              <span className="block">
                Make a difference
                <span className="font-anton font-normal text-gold">.</span>
              </span>
            </h1>
            <p className="mt-9 max-w-xl text-lg leading-relaxed text-ink/85 md:text-xl">
              Advancing Mucinous ovarian cancer research and inspiring
              communities to live with purpose, in honor of Wendy Tam.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown bg-ink text-cream hover:bg-brown"
                href={`${import.meta.env.BASE_URL}#mission`}
              >
                Explore Our Mission
                <ArrowRightIcon />
              </a>
              <a
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown border border-ink text-ink hover:bg-ink hover:text-cream"
                href={`${import.meta.env.BASE_URL}#story`}
              >
                Meet Wendy
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        </div>
        <div className="px-6 pb-12 md:px-10 lg:col-span-5 lg:px-0 lg:pb-0">
          <img
            src={`${import.meta.env.BASE_URL}wendy-kayaking-adventure.jpg`}
            alt="Wendy laughing in a kayak on the water, one arm raised to the sky"
            width={1440}
            height={1920}
            fetchPriority="high"
            className="aspect-[4/5] w-full object-cover object-[62%_center] lg:aspect-auto lg:h-full"
          />
        </div>
      </div>
    </section>
  )
}
