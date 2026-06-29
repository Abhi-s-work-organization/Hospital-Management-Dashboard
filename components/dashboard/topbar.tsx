"use client"

import { Search, Bell } from "lucide-react"
import { ScheduleDialog } from "@/components/dashboard/schedule-dialog"

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/80 px-4 backdrop-blur-md md:px-6">
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg font-semibold text-foreground">
          Dashboard
        </h1>
        <p className="hidden text-xs text-muted-foreground sm:block">
          Monday, June 29, 2026
        </p>
      </div>

      <div className="relative hidden max-w-xs flex-1 md:block">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          placeholder="Search patients, doctors..."
          aria-label="Search"
          className="h-9 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
        />
      </div>

      <button
        type="button"
        aria-label="Notifications"
        className="relative flex size-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <Bell className="size-4.5" />
        <span className="absolute right-2 top-2 size-2 rounded-full bg-accent ring-2 ring-card" />
      </button>

      <div className="hidden md:block">
        <ScheduleDialog />
      </div>

      <div className="flex items-center gap-3 border-l border-border pl-4">
        <div className="hidden text-right leading-tight sm:block">
          <p className="text-sm font-medium text-foreground">Dr. A. Whitfield</p>
          <p className="text-xs text-muted-foreground">Administrator</p>
        </div>
        <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
          AW
        </div>
      </div>
    </header>
  )
}
