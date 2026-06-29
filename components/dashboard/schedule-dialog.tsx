"use client"

import { useEffect, useState } from "react"
import { CalendarPlus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { departments, doctors } from "@/lib/dashboard-data"
import { cn } from "@/lib/utils"

const fieldClass =
  "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"

function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-foreground">
      {children}
    </label>
  )
}

export function ScheduleDialog() {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    if (open) document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setOpen(false)
      setSubmitted(false)
    }, 900)
  }

  return (
    <>
      <Button size="lg" onClick={() => setOpen(true)} className="gap-2">
        <CalendarPlus className="size-4" />
        Schedule Appointment
      </Button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="schedule-title"
        >
          <button
            type="button"
            aria-label="Close dialog"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-foreground/40 backdrop-blur-[2px]"
          />

          <div className="relative z-10 w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <CalendarPlus className="size-5" />
                </div>
                <div>
                  <h2
                    id="schedule-title"
                    className="text-lg font-semibold text-card-foreground"
                  >
                    Schedule New Appointment
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Book a slot for a patient with an available doctor.
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                <X className="size-4" />
              </Button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <Label htmlFor="patient">Patient name</Label>
                <input
                  id="patient"
                  required
                  placeholder="e.g. Olivia Bennett"
                  className={fieldClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="department">Department</Label>
                  <select id="department" className={cn(fieldClass, "appearance-none")} defaultValue="">
                    <option value="" disabled>
                      Select department
                    </option>
                    {departments.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="doctor">Doctor</Label>
                  <select id="doctor" className={cn(fieldClass, "appearance-none")} defaultValue="">
                    <option value="" disabled>
                      Select doctor
                    </option>
                    {doctors.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="date">Date</Label>
                  <input id="date" type="date" required className={fieldClass} />
                </div>
                <div>
                  <Label htmlFor="time">Time</Label>
                  <input id="time" type="time" required className={fieldClass} />
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Notes (optional)</Label>
                <textarea
                  id="notes"
                  rows={3}
                  placeholder="Reason for visit, symptoms, etc."
                  className={cn(fieldClass, "h-auto resize-none py-2")}
                />
              </div>

              <div className="mt-2 flex items-center justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={submitted}>
                  {submitted ? "Scheduled!" : "Confirm Appointment"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
