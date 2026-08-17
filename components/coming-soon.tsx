import { Gauge, TrendingUp, Bot, LineChart } from 'lucide-react'

const upcoming = [
  {
    icon: Gauge,
    title: 'Compatibility Score',
    description:
      'A single, explainable score that quantifies how well two startups fit together.',
  },
  {
    icon: TrendingUp,
    title: 'Investor Matching',
    description:
      'Get intelligently paired with investors whose thesis aligns with your vision.',
  },
  {
    icon: Bot,
    title: 'AI Business Assistant',
    description:
      'An always-on assistant to draft proposals, refine your pitch, and prep for meetings.',
  },
  {
    icon: LineChart,
    title: 'Market Trend Analysis',
    description:
      'Spot emerging opportunities with AI-driven insights across your industry.',
  },
]

export function ComingSoon() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-foreground px-6 py-16 text-background sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-0"
          >
            <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
            <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-background/20 bg-background/10 px-3 py-1 text-xs font-medium">
              Coming Soon
            </span>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              The future of collaboration is on its way
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-background/70">
              We are building the next generation of AI features to make finding
              your perfect match effortless.
            </p>
          </div>

          <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {upcoming.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-background/15 bg-background/5 p-6 backdrop-blur-sm"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-background/10 text-background">
                  <item.icon className="size-5" />
                </span>
                <h3 className="mt-5 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-background/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
