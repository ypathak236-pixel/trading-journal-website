"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    q: "Which brokers does Ledgr support?",
    a: "Ledgr connects to 20+ brokers and platforms including Interactive Brokers, TD Ameritrade, Tradovate, MetaTrader, and most major crypto exchanges. You can also import via CSV or log trades manually.",
  },
  {
    q: "Do I need a credit card to start?",
    a: "No. The Starter plan is free forever and the Pro trial requires no card upfront. You only pay if you decide to keep a paid plan after the trial ends.",
  },
  {
    q: "Is my trading data secure?",
    a: "Yes. All data is encrypted in transit and at rest, and we use read-only broker connections — Ledgr can never place or modify trades on your account.",
  },
  {
    q: "Can I use Ledgr for multiple accounts?",
    a: "Absolutely. Pro supports unlimited linked accounts, and the Desk plan adds team dashboards so you can review performance across an entire trading desk.",
  },
  {
    q: "What markets does it work with?",
    a: "Stocks, options, futures, forex, and crypto are all fully supported with market-specific metrics and risk calculations.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes — plans are month-to-month with no lock-in. You can downgrade to the free plan or cancel at any time from your settings.",
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="px-4 py-24" id="faq">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            FAQ
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Questions, answered
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="glass overflow-hidden rounded-xl">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-medium sm:text-base">{f.q}</span>
                  <Plus
                    className={cn(
                      "size-5 shrink-0 text-muted-foreground transition-transform duration-300",
                      isOpen && "rotate-45 text-accent",
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {f.a}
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
