import { MoreHorizontal, Clock } from "lucide-react"
import {
  appointments,
  type AppointmentStatus,
} from "@/lib/dashboard-data"
import { cn } from "@/lib/utils"

const statusStyles: Record<AppointmentStatus, string> = {
  Confirmed: "bg-primary/10 text-primary",
  Pending: "bg-amber-500/12 text-amber-600 dark:text-amber-400",
  Cancelled: "bg-destructive/10 text-destructive",
}

function StatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        statusStyles[status],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}

export function AppointmentsTable() {
  return (
    <section
      aria-label="Upcoming appointments"
      className="rounded-2xl border border-border bg-card shadow-sm"
    >
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
        <div>
          <h2 className="text-base font-semibold text-card-foreground">
            Upcoming Appointments
          </h2>
          <p className="text-sm text-muted-foreground">
            Next scheduled patient visits
          </p>
        </div>
        <button
          type="button"
          className="text-sm font-medium text-primary transition-colors hover:text-primary/80"
        >
          View all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs tracking-wide text-muted-foreground uppercase">
              <th className="px-5 py-3 font-medium">Patient</th>
              <th className="px-5 py-3 font-medium">Doctor</th>
              <th className="px-5 py-3 font-medium">Department</th>
              <th className="px-5 py-3 font-medium">Schedule</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr
                key={appt.id}
                className="border-b border-border last:border-0 transition-colors hover:bg-muted/50"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                      {appt.patientInitials}
                    </div>
                    <div className="leading-tight">
                      <p className="font-medium text-card-foreground">
                        {appt.patient}
                      </p>
                      <p className="text-xs text-muted-foreground">{appt.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-foreground">{appt.doctor}</td>
                <td className="px-5 py-4 text-muted-foreground">
                  {appt.department}
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-1.5 text-foreground">
                    <Clock className="size-3.5 text-muted-foreground" />
                    <span>{appt.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{appt.date}</p>
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={appt.status} />
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    aria-label={`Actions for ${appt.patient}`}
                    className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <MoreHorizontal className="size-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
