"use client"

import { motion } from "framer-motion"
import { Package, CheckCircle, RotateCw, XCircle, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface TimelineEvent {
  id: string
  type: "created" | "activated" | "renewed" | "expired" | "cancelled"
  date: Date
  description: string
  metadata?: Record<string, any>
}

interface SubscriptionTimelineProps {
  events: TimelineEvent[]
}

const eventIcons = {
  created: Package,
  activated: CheckCircle,
  renewed: RotateCw,
  expired: AlertCircle,
  cancelled: XCircle,
}

const eventColors = {
  created: "text-blue-600 dark:text-blue-400",
  activated: "text-green-600 dark:text-green-400",
  renewed: "text-teal-600 dark:text-teal-400",
  expired: "text-yellow-600 dark:text-yellow-400",
  cancelled: "text-red-600 dark:text-red-400",
}

const bgColors = {
  created: "bg-blue-50 dark:bg-blue-950/20",
  activated: "bg-green-50 dark:bg-green-950/20",
  renewed: "bg-teal-50 dark:bg-teal-950/20",
  expired: "bg-yellow-50 dark:bg-yellow-950/20",
  cancelled: "bg-red-50 dark:bg-red-950/20",
}

export function SubscriptionTimeline({ events }: SubscriptionTimelineProps) {
  return (
    <div className="space-y-4">
      {events.map((event, index) => {
        const Icon = eventIcons[event.type]
        const color = eventColors[event.type]
        const bg = bgColors[event.type]

        return (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex gap-4"
          >
            {/* Timeline dot */}
            <div className="flex flex-col items-center">
              <div className={cn("p-2 rounded-full", bg)}>
                <Icon className={cn("w-5 h-5", color)} />
              </div>
              {index < events.length - 1 && <div className="w-0.5 h-12 bg-border mt-2" />}
            </div>

            {/* Event content */}
            <div className="flex-1 pt-1 pb-4">
              <div className="flex items-center gap-2">
                <h4 className="font-medium text-foreground capitalize">{event.type.replace("_", " ")}</h4>
                <time className="text-sm text-muted-foreground">
                  {event.date.toLocaleDateString()}{" "}
                  {event.date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </time>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
              {event.metadata && Object.keys(event.metadata).length > 0 && (
                <div className="mt-2 text-xs space-y-1">
                  {Object.entries(event.metadata).map(([key, value]) => (
                    <div key={key} className="text-muted-foreground">
                      <span className="font-medium">{key}:</span> {String(value)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
