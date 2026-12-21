import { useId } from 'react'

type NewsletterFormProps = {
  onDark?: boolean
}

export default function NewsletterForm({ onDark = false }: NewsletterFormProps) {
  const id = useId()

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
      }}
    >
      <label
        htmlFor={id}
        className={onDark ? 'eyebrow text-cream/70' : 'eyebrow text-brown'}
      >
        Email address
      </label>
      <div
        className={
          onDark
            ? 'mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center border-b border-cream/40'
            : 'mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center border-b border-ink/40'
        }
      >
        <input
          id={id}
          type="email"
          disabled
          aria-describedby={`${id}-note`}
          placeholder="you@example.com"
          className={
            onDark
              ? 'min-w-0 bg-transparent py-3 text-base outline-hidden disabled:cursor-not-allowed text-cream placeholder:text-cream/45'
              : 'min-w-0 bg-transparent py-3 text-base outline-hidden disabled:cursor-not-allowed text-ink placeholder:text-ink/45'
          }
        />
        <button
          type="submit"
          disabled
          className={
            onDark
              ? 'shrink-0 py-3 pl-4 font-display text-sm font-bold uppercase tracking-[0.16em] disabled:cursor-not-allowed text-cream/60'
              : 'shrink-0 py-3 pl-4 font-display text-sm font-bold uppercase tracking-[0.16em] disabled:cursor-not-allowed text-ink/60'
          }
        >
          Subscribe
        </button>
      </div>
      <p
        id={`${id}-note`}
        className={onDark ? 'mt-3 text-xs text-cream/70' : 'mt-3 text-xs text-muted-foreground'}
      >
        Sign-up opens soon.
      </p>
    </form>
  )
}
