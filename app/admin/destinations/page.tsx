"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { MapWithSidebar } from "@/components/map/map-with-sidebar"
import { useState } from "react"

const mockDestinations = [
  {
    id: "1",
    name: "Paris",
    latitude: 48.8566,
    longitude: 2.3522,
    country: "France",
    region: "Île-de-France",
    description: "The City of Light, known for iconic landmarks like the Eiffel Tower",
    rating: 4.8,
  },
  {
    id: "2",
    name: "Barcelona",
    latitude: 41.3851,
    longitude: 2.1734,
    country: "Spain",
    region: "Catalonia",
    description: "A coastal city famous for its architecture and vibrant culture",
    rating: 4.6,
  },
  {
    id: "3",
    name: "Rome",
    latitude: 41.9028,
    longitude: 12.4964,
    country: "Italy",
    region: "Lazio",
    description: "The Eternal City, home to ancient ruins and the Vatican",
    rating: 4.9,
  },
]

export default function DestinationsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Destinations</h1>
          <p className="text-muted-foreground mt-1">Manage travel destinations and locations</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Destination
        </Button>
      </div>

      {/* Map and sidebar */}
      <Card>
        <CardHeader>
          <CardTitle>Destinations Map</CardTitle>
        </CardHeader>
        <CardContent>
          <MapWithSidebar
            markers={mockDestinations}
            onSelectMarker={(marker) => setSelectedId(marker.id)}
            onDeleteMarker={(id) => console.log("Delete:", id)}
            onEditMarker={(marker) => console.log("Edit:", marker)}
          />
        </CardContent>
      </Card>
    </motion.div>
  )
}
