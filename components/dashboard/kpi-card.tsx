"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface KPICardProps {
  label: string
  value: string | number
  change: string
  changePositive?: boolean
  icon: LucideIcon
  accent: "blue" | "teal" | "coral" | "green" | "purple"
  index?: number
}

const accentColors = {
  blue: "from-blue-500/10 to-blue-500/5",
  teal: "from-teal-500/10 to-teal-500/5",
  coral: "from-red-500/10 to-red-500/5",
  green: "from-green-500/10 to-green-500/5",
  purple: "from-purple-500/10 to-purple-500/5",
}

const iconColors = {
  blue: "text-blue-600 dark:text-blue-400",
  teal: "text-teal-600 dark:text-teal-400",
  coral: "text-red-600 dark:text-red-400",
  green: "text-green-600 dark:text-green-400",
  purple: "text-purple-600 dark:text-purple-400",
}

export function KPICard({ label, value, change, changePositive = true, icon: Icon, accent, index = 0 }: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <Card className={cn("bg-gradient-to-br", accentColors[accent])}>
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
          <Icon className={cn("w-5 h-5", iconColors[accent])} />
        </CardHeader>
        <CardContent className="space-y-1">
          <p className="text-3xl font-bold text-foreground">{value}</p>
          <p className={cn("text-xs font-medium", changePositive ? "text-green-600" : "text-red-600")}>
            {changePositive ? "↑" : "↓"} {change}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
