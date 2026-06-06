"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  Cell,
} from "recharts"
import { TrendingUp, Target, Activity } from "lucide-react"

const equity = [
  { m: "Jan", v: 10000 },
  { m: "Feb", v: 11200 },
  { m: "Mar", v: 10800 },
  { m: "Apr", v: 12600 },
  { m: "May", v: 13900 },
  { m: "Jun", v: 13400 },
  { m: "Jul", v: 15800 },
  { m: "Aug", v: 17200 },
  { m: "Sep", v: 18600 },
]

const dailyPnl = [
  { d: "M", v: 420 },
  { d: "T", v: -180 },
  { d: "W", v: 640 },
  { d: "T", v: 280 },
  { d: "F", v: -90 },
  { d: "M", v: 510 },
  { d: "T", v: 760 },
]

export function Analytics() {
  return (
    <section className="px-4 py-24" id="analytics">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Analytics
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Know your numbers like never before
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Ledgr turns raw trade data into the metrics that actually move your
              account — win rate, expectancy, profit factor, and R-multiple
              distribution — visualized in real time.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <Metric icon={Target} label="Win rate" value="62.4%" tone="accent" />
              <Metric icon={Activity} label="Profit factor" value="2.18" tone="primary" />
              <Metric icon={TrendingUp} label="Expectancy" value="+0.84R" tone="accent" />
            </div>
          </div>

          <div className="grid gap-4">
            <div className="glass rounded-2xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">Equity curve</p>
                <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent">
                  +86% YTD
                </span>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={equity} margin={{ left: 0, right: 0, top: 4, bottom: 0 }}>
                  <defs>
                    <linearGradient id="eq" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="m"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="v"
                    stroke="var(--chart-2)"
                    strokeWidth={2.5}
                    fill="url(#eq)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="glass rounded-2xl p-6">
              <p className="mb-4 text-sm font-medium text-muted-foreground">
                Daily P&amp;L
              </p>
              <ResponsiveContainer width="100%" height={140}>
                <BarChart data={dailyPnl} margin={{ left: 0, right: 0, top: 4, bottom: 0 }}>
                  <XAxis
                    dataKey="d"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  />
                  <Bar dataKey="v" radius={[4, 4, 4, 4]}>
                    {dailyPnl.map((e, i) => (
                      <Cell
                        key={i}
                        fill={e.v >= 0 ? "var(--chart-2)" : "var(--destructive)"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Metric({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  tone: "primary" | "accent"
}) {
  return (
    <div className="glass rounded-xl p-4">
      <Icon
        className={`size-5 ${tone === "accent" ? "text-accent" : "text-primary"}`}
      />
      <p className="mt-3 text-2xl font-semibold tracking-tight">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}
