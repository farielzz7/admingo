"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/data-table/data-table"
import { ReservationStatus } from "@/components/reservations/reservation-status"
import { ReservationsCalendar } from "@/components/reservations/reservations-calendar"
import type { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"

interface Reservation {
  id: string
  guestName: string
  email: string
  checkInDate: Date
  checkOutDate: Date
  numberOfGuests: number
  totalPrice: number
  status: "confirmed" | "pending" | "cancelled" | "completed"
}

const columns: ColumnDef<Reservation>[] = [
  {
    accessorKey: "guestName",
    header: "Guest Name",
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => <span className="text-sm text-muted-foreground">{row.getValue("email")}</span>,
  },
  {
    accessorKey: "checkInDate",
    header: "Check In",
    cell: ({ row }) => new Date(row.getValue("checkInDate")).toLocaleDateString(),
  },
  {
    accessorKey: "checkOutDate",
    header: "Check Out",
    cell: ({ row }) => new Date(row.getValue("checkOutDate")).toLocaleDateString(),
  },
  {
    accessorKey: "numberOfGuests",
    header: "Guests",
    cell: ({ row }) => <Badge variant="secondary">{row.getValue("numberOfGuests")} guests</Badge>,
  },
  {
    accessorKey: "totalPrice",
    header: "Total Price",
    cell: ({ row }) => <span className="font-medium text-foreground">${row.getValue("totalPrice")}</span>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <ReservationStatus status={row.getValue("status")} />,
  },
]

const mockReservations: Reservation[] = [
  {
    id: "1",
    guestName: "John Doe",
    email: "john@example.com",
    checkInDate: new Date("2024-12-15"),
    checkOutDate: new Date("2024-12-18"),
    numberOfGuests: 2,
    totalPrice: 750,
    status: "confirmed",
  },
  {
    id: "2",
    guestName: "Jane Smith",
    email: "jane@example.com",
    checkInDate: new Date("2024-12-20"),
    checkOutDate: new Date("2024-12-25"),
    numberOfGuests: 3,
    totalPrice: 1250,
    status: "pending",
  },
  {
    id: "3",
    guestName: "Bob Johnson",
    email: "bob@example.com",
    checkInDate: new Date("2024-12-10"),
    checkOutDate: new Date("2024-12-12"),
    numberOfGuests: 1,
    totalPrice: 500,
    status: "completed",
  },
]

const mockCalendarReservations = [
  {
    startDate: new Date("2024-12-15"),
    endDate: new Date("2024-12-18"),
    status: "confirmed" as const,
    guestName: "John Doe",
    numberOfGuests: 2,
  },
  {
    startDate: new Date("2024-12-20"),
    endDate: new Date("2024-12-25"),
    status: "pending" as const,
    guestName: "Jane Smith",
    numberOfGuests: 3,
  },
]

export default function HotelReservationsPage({
  params,
}: {
  params: { id: string }
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Hotel Reservations</h1>
        <p className="text-muted-foreground mt-1">Manage bookings and occupancy</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Calendar</CardTitle>
          </CardHeader>
          <CardContent>
            <ReservationsCalendar reservations={mockCalendarReservations} hotelName="Le Petit Palace" />
          </CardContent>
        </Card>

        {/* Reservations Table */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>All Reservations</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable columns={columns} data={mockReservations} searchPlaceholder="Search by guest name or email..." />
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}
