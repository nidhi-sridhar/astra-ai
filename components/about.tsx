import Image from 'next/image'
import { Target, Eye, Compass } from 'lucide-react'

const pillars = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To remove friction from startup growth by connecting founders with the right partners, services, and capital at exactly the right moment.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description:
      'A world where every startup can find its perfect collaborators instantly, powered by intelligent, unbiased recommendations.',
  },
  {
    icon: Compass,
    title: 'Our Purpose',
    description:
      'We believe great companies are built through great relationships. Astra AI makes those relationships easier to discover and nurture.',
  },
]

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              About Astra AI
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              The intelligent network for building startups that last
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Astra AI is an AI-powered startup collaboration and B2B service
              matching platform. We analyze company profiles, goals, and needs
              to surface the most relevant partners, service providers, mentors,
              and investors — so founders spend less time searching and more
              time growing.
            </p>

            <div className="mt-8 grid gap-5">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <pillar.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{pillar.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-xl shadow-primary/5">
              <Image
                src="/astra-network.png"
                alt="Illustration of an interconnected network of collaborating startups"
                width={900}
                height={900}
                className="h-auto w-full animate-float"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
