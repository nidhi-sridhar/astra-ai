'use client'

import { useState } from 'react'
import { Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const details = [
  {
    icon: Mail,
    label: 'Email',
    value: 'astraai@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 6360086149',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Bengaluru, Karnataka',
  },
]

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault()

  const form = e.currentTarget
  const formData = new FormData(form)

  const data = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    company: formData.get("company"),
    message: formData.get("message"),
  }

  const response = await fetch("https://astra-ai-backend-rfrz.onrender.com/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (response.ok) {
    setSubmitted(true)
    form.reset()
  } else {
    alert("Failed to send message")
  }
}

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Contact
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s build something together
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Have a question or want a personalized walkthrough? Send us a
              message and our team will get back to you within one business day.
            </p>

            <div className="mt-8 space-y-5">
              {details.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <item.icon className="size-5" />
                  </span>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {item.label}
                    </div>
                    <div className="font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-xl shadow-primary/5 sm:p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="size-12 text-primary" />
                <h3 className="mt-4 text-xl font-semibold">Message sent</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Thanks for reaching out. We&apos;ll be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="First name" id="firstName" placeholder="Jane" />
                  <Field label="Last name" id="lastName" placeholder="Doe" />
                </div>
                <Field
                  label="Work email"
                  id="email"
                  type="email"
                  placeholder="jane@startup.com"
                />
                <Field
                  label="Company"
                  id="company"
                  placeholder="Your startup"
                />
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us how we can help..."
                    className="w-full resize-none rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-3 focus:ring-ring/30"
                  />
                </div>
                <Button type="submit" size="lg" className="h-11 w-full text-sm">
                  Send message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  id,
  type = 'text',
  placeholder,
}: {
  label: string
  id: string
  type?: string
  placeholder?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-3 focus:ring-ring/30"
      />
    </div>
  )
}
