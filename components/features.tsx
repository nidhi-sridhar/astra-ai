import {
  Cpu,
  UserCircle,
  Store,
  Wand2,
  MessagesSquare,
  Handshake,
  BarChart3,
} from 'lucide-react'

const features = [
  {
    icon: Cpu,
    title: 'AI Startup Matching',
    description:
      'Our engine analyzes goals, stage, and industry to recommend the partners most likely to accelerate your growth.',
  },
  {
    icon: UserCircle,
    title: 'Startup Profiles',
    description:
      'Rich, verified company profiles that showcase your mission, traction, and what you are looking for.',
  },
  {
    icon: Store,
    title: 'B2B Marketplace',
    description:
      'Discover and hire vetted service providers across design, engineering, legal, growth, and more.',
  },
  {
    icon: Wand2,
    title: 'Smart Recommendations',
    description:
      'Personalized suggestions that get sharper the more you use Astra, surfacing opportunities you would miss.',
  },
  {
    icon: MessagesSquare,
    title: 'Secure Messaging',
    description:
      'Reach out and negotiate in a private, encrypted workspace built for professional conversations.',
  },
  {
    icon: Handshake,
    title: 'Collaboration Requests',
    description:
      'Send and manage structured collaboration proposals with clear scope, terms, and next steps.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description:
      'Track profile views, match quality, and collaboration outcomes with an actionable analytics suite.',
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Features
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything you need to find your next collaboration
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            A complete toolkit for discovering, connecting with, and growing
            alongside the right people and companies.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
