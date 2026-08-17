'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'What is Astra AI?',
    answer:
      'Astra AI is an AI-powered startup collaboration and B2B service matching platform. It helps startups discover partners, service providers, mentors, and investors through intelligent recommendations.',
  },
  {
    question: 'How does the AI matching work?',
    answer:
      'When you create a profile, our engine analyzes your goals, stage, and needs and compares them against thousands of startups and providers to surface the most relevant, high-fit matches ranked by compatibility.',
  },
  {
    question: 'Is Astra AI free to use?',
    answer:
      'You can create a profile and explore matches for free. Advanced collaboration, marketplace, and analytics features are available on our paid plans.',
  },
  {
    question: 'What kind of startups use Astra AI?',
    answer:
      'Founders across healthcare, fintech, edtech, AI, agriculture, e-commerce, and 50+ other industries use Astra AI at every stage, from pre-seed to growth.',
  },
  {
    question: 'How do I connect with a match?',
    answer:
      'Once you find a relevant match, you can reach out through secure messaging and send a structured collaboration request with clear scope and terms.',
  },
  {
    question: 'Is my data secure?',
    answer:
      'Yes. All conversations happen in a private, encrypted workspace, and you control what information is visible on your profile.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            FAQ
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card">
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium">{faq.question}</span>
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {isOpen ? (
                      <Minus className="size-4" />
                    ) : (
                      <Plus className="size-4" />
                    )}
                  </span>
                </button>
                <div
                  className={cn(
                    'grid transition-all duration-300 ease-out',
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
