"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, ArrowUpRight } from "lucide-react"

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="px-4 py-24" id="contact">
      <div className="mx-auto max-w-5xl">
        <div className="glass-strong relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="animate-pulse-glow pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-[100px]"
          />
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to trade with discipline?
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                Tell us about your trading and we&apos;ll get you set up with the
                right plan. Most traders are journaling within five minutes.
              </p>
              <ul className="mt-6 flex flex-col gap-3 text-sm text-muted-foreground">
                {[
                  "Free onboarding session",
                  "Migrate your existing journal",
                  "Cancel anytime",
                ].map((i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <Check className="size-4 text-accent" /> {i}
                  </li>
                ))}
              </ul>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card/40 p-10 text-center">
                <span className="flex size-12 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Check className="size-6" />
                </span>
                <p className="mt-4 text-lg font-semibold">You&apos;re on the list!</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  We&apos;ll reach out shortly to get you started.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                className="flex flex-col gap-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" id="name" placeholder="Alex Trader" />
                  <Field
                    label="Email"
                    id="email"
                    type="email"
                    placeholder="alex@email.com"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="market" className="text-sm font-medium">
                    What do you trade?
                  </label>
                  <select
                    id="market"
                    className="h-11 rounded-xl border border-input bg-card/60 px-3 text-sm outline-none transition-colors focus:border-primary"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a market
                    </option>
                    <option>Stocks</option>
                    <option>Options</option>
                    <option>Futures</option>
                    <option>Forex</option>
                    <option>Crypto</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="msg" className="text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="msg"
                    rows={3}
                    placeholder="Tell us about your trading..."
                    className="resize-none rounded-xl border border-input bg-card/60 px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                  />
                </div>
                <Button type="submit" size="lg" className="mt-1 rounded-full">
                  Get started <ArrowUpRight className="size-4" />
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
  type = "text",
  placeholder,
}: {
  label: string
  id: string
  type?: string
  placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        placeholder={placeholder}
        className="h-11 rounded-xl border border-input bg-card/60 px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </div>
  )
}
