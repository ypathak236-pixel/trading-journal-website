import { Button } from "@/components/ui/button"
import { ArrowUpRight, TrendingUp, Star } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-36 sm:pt-44">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] max-w-full -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute right-0 top-40 -z-10 h-[320px] w-[320px] rounded-full bg-accent/15 blur-[120px]"
      />

      <div className="mx-auto max-w-4xl text-center">
        <div className="animate-float-up mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur">
          <span className="flex size-2 rounded-full bg-accent" />
          Now with AI-powered trade tagging
          <ArrowUpRight className="size-3.5" />
        </div>

        <h1 className="animate-float-up text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          The trading journal that
          <span className="text-accent"> sharpens your edge</span>
        </h1>

        <p className="animate-float-up mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Log every trade, uncover what actually drives your P&amp;L, and enforce
          disciplined risk management — all in one beautifully fast workspace built
          for serious traders.
        </p>

        <div className="animate-float-up mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="w-full rounded-full sm:w-auto">
            <a href="#pricing">
              Start journaling free <ArrowUpRight className="size-4" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full rounded-full border-border bg-card/40 backdrop-blur sm:w-auto"
          >
            <a href="#dashboard">View live demo</a>
          </Button>
        </div>

        <div className="animate-float-up mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <span className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-accent text-accent" />
            ))}
          </span>
          Loved by 12,000+ traders
        </div>
      </div>

      {/* dashboard preview */}
      <div className="animate-float-up relative mx-auto mt-16 max-w-5xl" id="dashboard">
        <div className="glass-strong rounded-2xl p-2 shadow-2xl shadow-black/40 sm:p-3">
          <img
            src="/dashboard-preview.png"
            alt="Ledgr trading journal dashboard showing equity curve, win rate and trade history"
            className="w-full rounded-xl"
          />
        </div>
        <div className="absolute -bottom-6 left-1/2 hidden -translate-x-1/2 sm:block">
          <div className="glass-strong flex items-center gap-3 rounded-full px-5 py-3 shadow-lg shadow-black/30">
            <span className="flex size-9 items-center justify-center rounded-full bg-accent/15 text-accent">
              <TrendingUp className="size-5" />
            </span>
            <div className="text-left">
              <p className="text-sm font-semibold leading-none">+38.2% YTD</p>
              <p className="text-xs text-muted-foreground">Avg. tracked account</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
