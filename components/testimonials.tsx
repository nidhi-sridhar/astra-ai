import { Quote } from 'lucide-react'

const testimonials = [
  {
    quote:
      'Astra AI connected us with a technical co-founder and two service partners in our first month. It genuinely changed our trajectory.',
    name: 'Maya Chen',
    role: 'Founder & CEO, Nimbus Health',
    initials: 'MC',
  },
  {
    quote:
      'The match quality is unreal. Instead of cold outreach, we got warm, relevant introductions to investors who actually got our vision.',
    name: 'Daniel Okafor',
    role: 'Co-founder, LedgerLoop',
    initials: 'DO',
  },
  {
    quote:
      'We found our design and growth partners through the B2B marketplace. Vetted, fast, and exactly the fit we needed.',
    name: 'Sofia Rossi',
    role: 'CEO, Learnly',
    initials: 'SR',
  },
]

export function Testimonials() {
  return (
    <section className="border-y border-border bg-secondary/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Testimonials
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Loved by founders building the future
          </h2>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <Quote className="size-8 text-primary/30" />
              <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-foreground">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {t.initials}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {t.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
