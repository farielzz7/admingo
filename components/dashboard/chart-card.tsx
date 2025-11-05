"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MoreVertical } from "lucide-react"
import type React from "react"

interface ChartCardProps {
  title: string
  description?: string
  children: React.ReactNode
  actionLabel?: string
  onAction?: () => void
}

export function ChartCard({ title, description, children, actionLabel, onAction }: ChartCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1">
          <CardTitle>{title}</CardTitle>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        {onAction && (
          <Button variant="ghost" size="icon" onClick={onAction} className="h-8 w-8">
            <MoreVertical className="w-4 h-4" />
          </Button>
        )}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}
