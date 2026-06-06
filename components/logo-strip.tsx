const stats = [
  { value: "12,000+", label: "Active traders" },
  { value: "47M+", label: "Trades logged" },
  { value: "$4.2B", label: "Volume tracked" },
  { value: "4.9/5", label: "Average rating" },
]

const brands = [
  "Meridian Capital",
  "Apex Futures",
  "Northwind FX",
  "Quanta Labs",
  "Summit Desk",
  "Volt Trading",
]

export function LogoStrip() {
  return (
    <section className="border-y border-border px-4 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-xs uppercase tracking-widest text-muted-foreground">
          Trusted by trading desks and prop firms worldwide
        </p>
        <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <div className="animate-marquee flex w-max gap-12">
            {[...brands, ...brands].map((b, i) => (
              <span
                key={i}
                className="whitespace-nowrap text-lg font-medium text-muted-foreground/70"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
