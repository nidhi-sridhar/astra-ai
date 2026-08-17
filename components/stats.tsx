const stats = [
  { value: '20,000+', label: 'Startups' },
  { value: '5,000+', label: 'Collaborations' },
  { value: '50+', label: 'Industries' },
]

export function Stats() {
  return (
    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-2xl border border-border bg-secondary/40 p-8 sm:grid-cols-3 sm:p-10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-medium text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
