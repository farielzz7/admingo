"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { HotelCard } from "@/components/hotels/hotel-card"

const mockHotels = [
  {
    id: "1",
    name: "Le Petit Palace",
    destination: "Paris, France",
    rating: 4.8,
    pricePerNight: 250,
    description: "Luxury boutique hotel in the heart of the Marais district",
  },
  {
    id: "2",
    name: "Casa Batlló Suites",
    destination: "Barcelona, Spain",
    rating: 4.6,
    pricePerNight: 280,
    description: "Modern suites inspired by Gaudí architecture",
  },
  {
    id: "3",
    name: "Colosseum Vista",
    destination: "Rome, Italy",
    rating: 4.9,
    pricePerNight: 320,
    description: "Premium views of the ancient Roman Colosseum",
  },
  {
    id: "4",
    name: "Amsterdam Canal House",
    destination: "Amsterdam, Netherlands",
    rating: 4.5,
    pricePerNight: 200,
    description: "Historic canal-side accommodation",
  },
]

export default function HotelsPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Hotels</h1>
          <p className="text-muted-foreground mt-1">Manage hotel properties and accommodations</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Hotel
        </Button>
      </div>

      {/* Hotels Grid */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { staggerChildren: 0.1 } },
        }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {mockHotels.map((hotel) => (
          <HotelCard
            key={hotel.id}
            {...hotel}
            onEdit={() => console.log("Edit:", hotel.id)}
            onDelete={() => console.log("Delete:", hotel.id)}
          />
        ))}
      </motion.div>
    </motion.div>
  )
}
