import { LineChart } from "lucide-react"

const cols = [
  {
    title: "Product",
    links: ["Dashboard", "Analytics", "Risk management", "Pricing", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Careers", "Press"],
  },
  {
    title: "Resources",
    links: ["Help center", "Trading guides", "API docs", "Community"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Security", "Disclosures"],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-4 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          <div>
            <a href="#" className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <LineChart className="size-5" />
              </span>
              <span className="text-lg font-semibold tracking-tight">Ledgr</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The trading journal that turns your trade history into a measurable
              edge.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-sm font-semibold">{c.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Ledgr, Inc. All rights reserved.
          </p>
          <p className="max-w-md text-pretty text-xs text-muted-foreground/70 sm:text-right">
            Trading involves risk. Ledgr is a journaling tool and does not provide
            financial advice.
          </p>
        </div>
      </div>
    </footer>
  )
}
