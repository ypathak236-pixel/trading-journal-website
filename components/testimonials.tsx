import { Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "Ledgr made me realize 80% of my losses came from one over-traded setup. Cutting it doubled my monthly return.",
    name: "Marcus Lee",
    role: "Futures day trader",
    initials: "ML",
  },
  {
    quote:
      "The risk dashboard is what finally stopped my revenge trading. I see the limit and I actually walk away now.",
    name: "Priya Nair",
    role: "FX swing trader",
    initials: "PN",
  },
  {
    quote:
      "We rolled Ledgr out across our prop desk. Reviews that used to take hours now take fifteen minutes.",
    name: "Daniel Roth",
    role: "Head of trading, Apex",
    initials: "DR",
  },
  {
    quote:
      "Auto-import plus AI tagging means my journal is always up to date. It's the first habit that actually stuck.",
    name: "Sofia Alvarez",
    role: "Options trader",
    initials: "SA",
  },
  {
    quote:
      "The expectancy and R-multiple stats reframed how I think about every trade. Pure signal, no noise.",
    name: "Kenji Tanaka",
    role: "Crypto trader",
    initials: "KT",
  },
  {
    quote:
      "Beautiful, fast, and genuinely useful. It's rare to find a tool traders actually look forward to opening.",
    name: "Emma Schmidt",
    role: "Equities trader",
    initials: "ES",
  },
]

export function Testimonials() {
  return (
    <section className="px-4 py-24" id="testimonials">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Testimonials
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Traders who found their edge
          </h2>
        </div>

        <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="glass mb-6 break-inside-avoid rounded-2xl p-6"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="mt-4 text-pretty text-sm leading-relaxed text-foreground/90">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
