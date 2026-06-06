import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "/forever",
    desc: "For traders getting their journaling habit started.",
    features: [
      "Up to 50 trades / month",
      "Manual trade logging",
      "Core performance metrics",
      "P&L calendar",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Pro",
    price: "$24",
    period: "/month",
    desc: "For active traders who want their full edge analyzed.",
    features: [
      "Unlimited trades",
      "Broker auto-import",
      "Advanced analytics & R-multiples",
      "Risk management tools",
      "Chart screenshots & playbooks",
      "AI trade tagging",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Desk",
    price: "$79",
    period: "/month",
    desc: "For prop firms and trading teams.",
    features: [
      "Everything in Pro",
      "Up to 10 seats",
      "Team performance dashboards",
      "Shared playbooks",
      "Priority support",
    ],
    cta: "Contact sales",
    featured: false,
  },
]

export function Pricing() {
  return (
    <section className="px-4 py-24" id="pricing">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Pricing
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Simple pricing that scales with you
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Start free, upgrade when you&apos;re ready. No card required to begin.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={cn(
                "relative flex flex-col rounded-2xl p-7",
                p.featured
                  ? "glass-strong border-primary/50 shadow-2xl shadow-primary/10 ring-1 ring-primary/40"
                  : "glass",
              )}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight">{p.price}</span>
                <span className="text-sm text-muted-foreground">{p.period}</span>
              </div>

              <Button
                asChild
                className="mt-6 w-full rounded-full"
                variant={p.featured ? "default" : "outline"}
              >
                <a href="#contact">{p.cta}</a>
              </Button>

              <ul className="mt-7 flex flex-col gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
