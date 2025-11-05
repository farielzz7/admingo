"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MapPin, Search, X, Edit2, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface MapMarker {
  id: string
  name: string
  latitude: number
  longitude: number
  country: string
  region?: string
  description?: string
  rating?: number
  image?: string
}

interface MapWithSidebarProps {
  markers: MapMarker[]
  onSelectMarker?: (marker: MapMarker) => void
  onDeleteMarker?: (id: string) => void
  onEditMarker?: (marker: MapMarker) => void
}

export function MapWithSidebar({ markers, onSelectMarker, onDeleteMarker, onEditMarker }: MapWithSidebarProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const selected = markers.find((m) => m.id === selectedId)
  const filtered = markers.filter(
    (m) =>
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.country.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[600px]">
      {/* Sidebar */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:col-span-1 bg-card border rounded-lg flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search destinations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto">
          <div className="space-y-2 p-4">
            {filtered.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No destinations found</p>
            ) : (
              filtered.map((marker) => (
                <motion.button
                  key={marker.id}
                  onClick={() => {
                    setSelectedId(marker.id)
                    onSelectMarker?.(marker)
                  }}
                  onHoverStart={() => setHoveredId(marker.id)}
                  onHoverEnd={() => setHoveredId(null)}
                  className={cn(
                    "w-full text-left p-3 rounded-lg border transition-all",
                    selectedId === marker.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50",
                  )}
                >
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-medium text-foreground text-sm">{marker.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {marker.region && `${marker.region}, `}
                        {marker.country}
                      </p>
                    </div>
                  </div>
                  {hoveredId === marker.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-2 text-xs text-primary font-medium"
                    >
                      Click to select
                    </motion.div>
                  )}
                </motion.button>
              ))
            )}
          </div>
        </div>
      </motion.div>

      {/* Map area and detail panel */}
      <div className="lg:col-span-2 grid grid-cols-1 gap-4">
        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-muted rounded-lg border flex items-center justify-center"
        >
          <div className="text-center">
            <MapPin className="w-12 h-12 text-muted-foreground/40 mx-auto mb-2" />
            <p className="text-muted-foreground">
              {selected ? `Viewing ${selected.name}` : "Select a destination to view on map"}
            </p>
          </div>
        </motion.div>

        {/* Detail panel */}
        <AnimatePresence mode="wait">
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{selected.name}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {selected.region && `${selected.region}, `}
                        {selected.country}
                      </p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setSelectedId(null)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {selected.description && <p className="text-sm text-muted-foreground">{selected.description}</p>}
                  {selected.rating && (
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">Rating:</span>
                      <Badge variant="secondary">⭐ {selected.rating.toFixed(1)}</Badge>
                    </div>
                  )}
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-2 bg-transparent"
                      onClick={() => onEditMarker?.(selected)}
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-2 text-destructive bg-transparent"
                      onClick={() => {
                        onDeleteMarker?.(selected.id)
                        setSelectedId(null)
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
