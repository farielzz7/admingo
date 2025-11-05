"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CalendarReservation {
  startDate: Date
  endDate: Date
  status: "confirmed" | "pending" | "cancelled"
  guestName: string
  numberOfGuests: number
}

interface ReservationsCalendarProps {
  reservations: CalendarReservation[]
  hotelName: string
}

export function ReservationsCalendar({ reservations, hotelName }: ReservationsCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const isDateReserved = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
    return reservations.some((res) => date >= res.startDate && date <= res.endDate)
  }

  const getReservation = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
    return reservations.find((res) => date >= res.startDate && date <= res.endDate)
  }

  const getStatusColor = (status: string) => {
    const colors = {
      confirmed: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300",
      pending: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300",
      cancelled: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300",
    }
    return colors[status as keyof typeof colors]
  }

  const monthName = currentDate.toLocaleString("default", { month: "long", year: "numeric" })
  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">{monthName}</h3>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Calendar */}
      <div className="grid grid-cols-7 gap-1">
        {/* Day headers */}
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
            {day}
          </div>
        ))}

        {/* Empty cells */}
        {[...Array(firstDay)].map((_, i) => (
          <div key={`empty-${i}`} className="aspect-square" />
        ))}

        {/* Day cells */}
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1
          const isReserved = isDateReserved(day)
          const reservation = getReservation(day)

          return (
            <motion.div
              key={day}
              whileHover={isReserved ? { scale: 1.05 } : undefined}
              className={cn(
                "aspect-square rounded-lg border flex items-center justify-center relative cursor-pointer transition-all",
                isReserved
                  ? getStatusColor(reservation?.status || "confirmed")
                  : "bg-muted/20 border-border hover:border-primary/50",
              )}
            >
              <div className="text-center">
                <span className="text-sm font-medium">{day}</span>
                {isReserved && reservation && (
                  <p className="text-xs mt-1 line-clamp-1 max-w-full">{reservation.guestName}</p>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
