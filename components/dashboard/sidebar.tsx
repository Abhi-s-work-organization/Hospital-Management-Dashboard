"use client"

import { useState } from "react"
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Stethoscope,
  BedDouble,
  FlaskConical,
  CreditCard,
  Settings,
  Activity,
  LifeBuoy,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navGroups = [
  {
    label: "Overview",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, active: true },
      { name: "Appointments", icon: CalendarDays },
      { name: "Patients", icon: Users },
      { name: "Doctors", icon: Stethoscope },
    ],
  },
  {
    label: "Operations",
    items: [
      { name: "Wards & Beds", icon: BedDouble },
      { name: "Laboratory", icon: FlaskConical },
      { name: "Billing", icon: CreditCard },
      { name: "Reports", icon: Activity },
    ],
  },
]

export function Sidebar({ className }: { className?: string }) {
  const [active, setActive] = useState("Dashboard")

  return (
    <aside
      className={cn(
        "flex h-full w-64 flex-col border-r border-sidebar-border bg-sidebar",
        className,
      )}
    >
      <div className="flex h-16 items-center gap-2.5 border-b border-sidebar-border px-6">
        <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Activity className="size-5" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-sidebar-foreground">
            MediCare
          </p>
          <p className="text-xs text-muted-foreground">Hospital Suite</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-6">
            <p className="px-3 pb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {group.label}
            </p>
            <ul className="flex flex-col gap-1">
              {group.items.map((item) => {
                const isActive = active === item.name
                return (
                  <li key={item.name}>
                    <button
                      type="button"
                      onClick={() => setActive(item.name)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-sidebar-primary text-sidebar-primary-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                      )}
                    >
                      <item.icon className="size-4.5 shrink-0" />
                      {item.name}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <ul className="flex flex-col gap-1">
          <li>
            <button
              type="button"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <LifeBuoy className="size-4.5 shrink-0" />
              Support
            </button>
          </li>
          <li>
            <button
              type="button"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <Settings className="size-4.5 shrink-0" />
              Settings
            </button>
          </li>
        </ul>
      </div>
    </aside>
  )
}
