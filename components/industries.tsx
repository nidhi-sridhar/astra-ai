import {
  HeartPulse,
  Landmark,
  GraduationCap,
  BrainCircuit,
  Sprout,
  ShoppingCart,
} from 'lucide-react'

const industries = [
  { icon: HeartPulse, name: 'Healthcare' },
  { icon: Landmark, name: 'FinTech' },
  { icon: GraduationCap, name: 'EdTech' },
  { icon: BrainCircuit, name: 'AI' },
  { icon: Sprout, name: 'Agriculture' },
  { icon: ShoppingCart, name: 'E-commerce' },
]

export function Industries() {
  return (
    <section id="industries" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Industries Served
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Built for founders across every sector
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {industries.map((industry) => (
            <div
              key={industry.name}
              className="group flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <industry.icon className="size-6" />
              </span>
              <span className="text-sm font-medium">{industry.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
