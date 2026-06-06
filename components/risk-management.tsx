import { ShieldCheck, AlertTriangle, Gauge, Lock } from "lucide-react"

const items = [
  {
    icon: Gauge,
    title: "Position size calculator",
    desc: "Set your risk per trade and Ledgr computes the exact size for every setup — no more oversized positions.",
  },
  {
    icon: AlertTriangle,
    title: "Max drawdown alerts",
    desc: "Get warned before you breach daily loss limits so you step away instead of revenge trading.",
  },
  {
    icon: ShieldCheck,
    title: "R-multiple tracking",
    desc: "Every trade is measured in R, so you focus on process quality instead of raw dollar swings.",
  },
  {
    icon: Lock,
    title: "Rule enforcement",
    desc: "Define your trading rules once. Ledgr flags every trade that broke them in your reviews.",
  },
]

export function RiskManagement() {
  return (
    <section className="relative overflow-hidden px-4 py-24" id="risk">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 -z-10 h-80 w-80 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]"
      />
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="order-2 grid gap-4 sm:grid-cols-2 lg:order-1">
            {items.map((it) => (
              <div key={it.title} className="glass rounded-2xl p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <it.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-base font-semibold">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {it.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-sm font-medium uppercase tracking-widest text-primary">
              Risk management
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Protect your capital on every trade
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              The fastest way to blow an account is poor risk control. Ledgr builds
              guardrails directly into your workflow — so discipline becomes the
              default, not an afterthought.
            </p>

            <div className="glass mt-8 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Daily risk used</p>
                <p className="text-sm font-semibold text-accent">1.4% / 2.0%</p>
              </div>
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                <div className="h-full w-[70%] rounded-full bg-accent" />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                You&apos;re within limits. 1 trade remaining before your daily cap.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
