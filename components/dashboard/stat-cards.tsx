import {
  Users,
  BedDouble,
  Stethoscope,
  CalendarClock,
  TrendingUp,
  TrendingDown,
  type LucideIcon,
} from "lucide-react"
import { stats } from "@/lib/dashboard-data"
import { cn } from "@/lib/utils"

const iconMap: Record<string, LucideIcon> = {
  patients: Users,
  beds: BedDouble,
  doctors: Stethoscope,
  appointments: CalendarClock,
}

export function StatCards() {
  return (
    <section
      aria-label="Key statistics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {stats.map((stat) => {
        const Icon = iconMap[stat.key] ?? Users
        const up = stat.trend === "up"
        const Trend = up ? TrendingUp : TrendingDown
        return (
          <div
            key={stat.key}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5.5" />
              </div>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
                  up
                    ? "bg-accent/15 text-accent-foreground"
                    : "bg-destructive/10 text-destructive",
                )}
                style={up ? { color: "var(--accent)" } : undefined}
              >
                <Trend className="size-3" />
                {stat.delta}
              </span>
            </div>
            <p className="mt-4 text-3xl font-semibold tracking-tight text-card-foreground">
              {stat.value}
            </p>
            <p className="mt-1 text-sm font-medium text-foreground">
              {stat.label}
            </p>
            <p className="text-xs text-muted-foreground">{stat.helper}</p>
          </div>
        )
      })}
    </section>
  )
}
