"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, MapPin, DollarSign, Edit2, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface HotelCardProps {
  id: string
  name: string
  destination: string
  rating: number
  pricePerNight: number
  description?: string
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
}

export function HotelCard({
  id,
  name,
  destination,
  rating,
  pricePerNight,
  description,
  onEdit,
  onDelete,
}: HotelCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card className="h-full flex flex-col">
        {/* Header */}
        <CardHeader>
          <div className="space-y-2">
            <CardTitle className="line-clamp-1">{name}</CardTitle>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">{destination}</span>
            </div>
          </div>
        </CardHeader>

        {/* Content */}
        <CardContent className="flex-1 space-y-4">
          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "w-4 h-4",
                    i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30",
                  )}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-foreground">{rating.toFixed(1)}</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <DollarSign className="w-5 h-5 text-teal-600" />
            {pricePerNight}
            <span className="text-sm font-normal text-muted-foreground">/night</span>
          </div>

          {/* Description */}
          {description && <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>}

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent" onClick={() => onEdit?.(id)}>
              <Edit2 className="w-4 h-4" />
              Edit
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="flex-1 gap-2 text-destructive bg-transparent"
              onClick={() => onDelete?.(id)}
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
