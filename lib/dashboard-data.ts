export type AppointmentStatus = "Confirmed" | "Pending" | "Cancelled"

export type Appointment = {
  id: string
  patient: string
  patientInitials: string
  doctor: string
  department: string
  date: string
  time: string
  status: AppointmentStatus
}

export const stats = [
  {
    key: "patients",
    label: "Total Patients",
    value: "4,820",
    delta: "+12.4%",
    trend: "up" as const,
    helper: "vs last month",
  },
  {
    key: "beds",
    label: "Available Beds",
    value: "182",
    delta: "-8 today",
    trend: "down" as const,
    helper: "of 640 total",
  },
  {
    key: "doctors",
    label: "Active Doctors",
    value: "96",
    delta: "+4 on shift",
    trend: "up" as const,
    helper: "across 9 departments",
  },
  {
    key: "appointments",
    label: "Today's Appointments",
    value: "57",
    delta: "+6.1%",
    trend: "up" as const,
    helper: "23 still pending",
  },
]

export const departments = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Orthopedics",
  "Oncology",
  "General Medicine",
  "Radiology",
  "Emergency",
]

export const doctors = [
  "Dr. Sarah Lin",
  "Dr. Marcus Reed",
  "Dr. Aisha Khan",
  "Dr. Daniel Ortiz",
  "Dr. Emily Chen",
  "Dr. James Park",
]

export const appointments: Appointment[] = [
  {
    id: "APT-1042",
    patient: "Olivia Bennett",
    patientInitials: "OB",
    doctor: "Dr. Sarah Lin",
    department: "Cardiology",
    date: "Jun 29, 2026",
    time: "09:00 AM",
    status: "Confirmed",
  },
  {
    id: "APT-1043",
    patient: "Liam Foster",
    patientInitials: "LF",
    doctor: "Dr. Marcus Reed",
    department: "Neurology",
    date: "Jun 29, 2026",
    time: "10:30 AM",
    status: "Pending",
  },
  {
    id: "APT-1044",
    patient: "Sophia Martinez",
    patientInitials: "SM",
    doctor: "Dr. Aisha Khan",
    department: "Pediatrics",
    date: "Jun 29, 2026",
    time: "11:15 AM",
    status: "Confirmed",
  },
  {
    id: "APT-1045",
    patient: "Noah Williams",
    patientInitials: "NW",
    doctor: "Dr. Daniel Ortiz",
    department: "Orthopedics",
    date: "Jun 29, 2026",
    time: "01:00 PM",
    status: "Cancelled",
  },
  {
    id: "APT-1046",
    patient: "Emma Thompson",
    patientInitials: "ET",
    doctor: "Dr. Emily Chen",
    department: "Oncology",
    date: "Jun 30, 2026",
    time: "02:45 PM",
    status: "Pending",
  },
  {
    id: "APT-1047",
    patient: "James Carter",
    patientInitials: "JC",
    doctor: "Dr. James Park",
    department: "General Medicine",
    date: "Jun 30, 2026",
    time: "03:30 PM",
    status: "Confirmed",
  },
]
