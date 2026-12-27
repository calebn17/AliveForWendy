export default function ContactLinks() {
  return (
    <div className="grid gap-[18px]">
      <a
        href="https://www.instagram.com/the.alive.fest/"
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium underline-offset-4 decoration-gold hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown"
      >
        @the.alive.fest <span aria-hidden="true">↗</span>
      </a>
      <a
        href="mailto:thealivefest@gmail.com"
        className="font-medium underline-offset-4 decoration-gold hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown"
      >
        thealivefest@gmail.com <span aria-hidden="true">↗</span>
      </a>
    </div>
  )
}
