"use client"

import { AlertCircle, CheckCircle, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface AlertItemProps {
  type: "expiring" | "expired" | "churn"
  title: string
  description: string
  count: number
  severity: "high" | "medium" | "low"
  onAction?: () => void
}

const severityStyles = {
  high: "border-l-4 border-red-500 bg-red-50 dark:bg-red-950/20",
  medium: "border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20",
  low: "border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-950/20",
}

const Icons = {
  expiring: AlertCircle,
  expired: CheckCircle,
  churn: Clock,
}

export function AlertItem({ type, title, description, count, severity, onAction }: AlertItemProps) {
  const Icon = Icons[type]

  return (
    <div className={cn("p-4 rounded-lg", severityStyles[severity])}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <Icon className="w-5 h-5 mt-0.5 text-foreground" />
          <div className="flex-1">
            <h4 className="font-medium text-foreground">{title}</h4>
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
          </div>
        </div>
        <Badge variant="secondary" className="whitespace-nowrap">
          {count} items
        </Badge>
      </div>
      {onAction && (
        <Button variant="link" size="sm" onClick={onAction} className="mt-3 pl-0">
          Review →
        </Button>
      )}
    </div>
  )
}
