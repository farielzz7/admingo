"use client"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface ReservationStatusProps {
  status: "confirmed" | "pending" | "cancelled" | "completed"
  className?: string
}

const statusConfig = {
  confirmed: {
    variant: "default" as const,
    label: "Confirmed",
    color: "bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-300",
  },
  pending: {
    variant: "secondary" as const,
    label: "Pending",
    color: "bg-yellow-50 dark:bg-yellow-950/20 text-yellow-700 dark:text-yellow-300",
  },
  cancelled: {
    variant: "destructive" as const,
    label: "Cancelled",
    color: "bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-300",
  },
  completed: {
    variant: "outline" as const,
    label: "Completed",
    color: "bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-300",
  },
}

export function ReservationStatus({ status, className }: ReservationStatusProps) {
  const config = statusConfig[status]

  return (
    <Badge variant={config.variant} className={cn(config.color, className)}>
      {config.label}
    </Badge>
  )
}
