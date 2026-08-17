import { UserPlus, ScanSearch, Sparkles, Handshake } from 'lucide-react'

const steps = [
  {
    icon: UserPlus,
    step: '01',
    title: 'Create Profile',
    description:
      'Tell us about your startup, your stage, and exactly what you are looking for.',
  },
  {
    icon: ScanSearch,
    step: '02',
    title: 'AI Analysis',
    description:
      'Astra analyzes your profile against thousands of startups and providers in seconds.',
  },
  {
    icon: Sparkles,
    step: '03',
    title: 'Discover Matches',
    description:
      'Receive a curated list of partners, mentors, and investors ranked by fit.',
  },
  {
    icon: Handshake,
    step: '04',
    title: 'Connect & Collaborate',
    description:
      'Reach out, send proposals, and start building meaningful relationships.',
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-border bg-secondary/30 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            How It Works
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            From profile to partnership in four steps
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.step}
              className="relative rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <span className="absolute right-5 top-5 text-4xl font-semibold text-primary/10">
                {step.step}
              </span>
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <step.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
