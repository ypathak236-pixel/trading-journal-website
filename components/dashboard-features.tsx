import { NotebookPen, Tags, Camera, Clock, Calendar, FileText } from "lucide-react"

const features = [
  {
    icon: NotebookPen,
    title: "Frictionless trade logging",
    desc: "Auto-import from 20+ brokers or log manually in seconds. Your journal stays current without the busywork.",
  },
  {
    icon: Tags,
    title: "Smart tagging & setups",
    desc: "Tag trades by strategy, emotion, and market condition. AI suggests tags so patterns surface on their own.",
  },
  {
    icon: Camera,
    title: "Chart screenshots",
    desc: "Attach entry and exit charts to every trade. Review your decisions with the full visual context.",
  },
  {
    icon: Clock,
    title: "Time-of-day insights",
    desc: "Discover the hours and sessions where your edge is strongest — and the ones quietly draining your account.",
  },
  {
    icon: Calendar,
    title: "P&L calendar",
    desc: "A heatmap of your daily performance. Spot streaks, tilt days, and consistency at a glance.",
  },
  {
    icon: FileText,
    title: "Playbooks & reviews",
    desc: "Build repeatable playbooks and run structured weekly reviews to compound discipline over time.",
  },
]

export function DashboardFeatures() {
  return (
    <section className="px-4 py-24" id="features">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            One workspace
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Everything your trading review needs
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Stop juggling spreadsheets and screenshots. Ledgr brings your entire
            process into one fast, focused journal.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="glass group rounded-2xl p-6 transition-colors hover:border-primary/40"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <f.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
