import { Sidebar } from "@/components/dashboard/sidebar"
import { Topbar } from "@/components/dashboard/topbar"
import { StatCards } from "@/components/dashboard/stat-cards"
import { AppointmentsTable } from "@/components/dashboard/appointments-table"
import { ScheduleDialog } from "@/components/dashboard/schedule-dialog"

export default function Page() {
  return (
    <div className="flex min-h-svh bg-background">
      <Sidebar className="hidden lg:flex" />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />

        <main className="flex-1 px-4 py-6 md:px-6 lg:px-8">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h2 className="text-pretty text-xl font-semibold text-foreground">
                Good morning, Dr. Whitfield
              </h2>
              <p className="text-sm text-muted-foreground">
                Here&apos;s what&apos;s happening across your hospital today.
              </p>
            </div>

            <StatCards />
            <AppointmentsTable />
          </div>
        </main>
      </div>

      {/* Mobile quick action */}
      <div className="fixed bottom-5 right-5 z-40 md:hidden">
        <ScheduleDialog />
      </div>
    </div>
  )
}
