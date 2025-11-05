"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  Users,
  Compass,
  Package,
  CreditCard,
  Settings,
  LogOut,
  ChevronDown,
  Home,
  Map,
  Hotel,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

interface SidebarProps {
  isOpen: boolean
  onToggle: (open: boolean) => void
}

const menuGroups = [
  {
    label: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: Home }],
  },
  {
    label: "Users & Access",
    items: [
      { href: "/admin/users", label: "Users", icon: Users },
      { href: "/admin/roles", label: "Roles & Permissions", icon: Settings },
    ],
  },
  {
    label: "Subscriptions",
    items: [
      { href: "/admin/subscriptions", label: "Subscriptions", icon: Package },
      { href: "/admin/subscription-types", label: "Types", icon: Package },
      { href: "/admin/cancellations", label: "Cancellations", icon: LogOut },
    ],
  },
  {
    label: "Travel Data",
    items: [
      { href: "/admin/destinations", label: "Destinations", icon: Map },
      { href: "/admin/hotels", label: "Hotels & Reservations", icon: Hotel },
      { href: "/admin/packages", label: "Packages & Services", icon: Package },
    ],
  },
  {
    label: "Business",
    items: [
      { href: "/admin/payments", label: "Payments & Invoicing", icon: CreditCard },
      { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
    ],
  },
]

export function AdminSidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname()
  const [expandedGroups, setExpandedGroups] = useState<string[]>(["Overview"])

  const toggleGroup = (label: string) => {
    setExpandedGroups((prev) => (prev.includes(label) ? prev.filter((g) => g !== label) : [...prev, label]))
  }

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => onToggle(false)}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={cn(
          "fixed lg:static w-72 h-screen bg-sidebar border-r border-sidebar-border",
          "flex flex-col overflow-hidden z-50 lg:z-auto",
          "lg:translate-x-0",
        )}
      >
        {/* Logo */}
        <div className="px-6 py-6 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <Compass className="w-6 h-6 text-sidebar-primary" />
            <h1 className="text-lg font-bold text-sidebar-foreground">TravelAdmin</h1>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="space-y-2">
            {menuGroups.map((group) => (
              <div key={group.label} className="space-y-1">
                {/* Group header */}
                <button
                  onClick={() => toggleGroup(group.label)}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 text-sm font-medium",
                    "text-sidebar-foreground/60 hover:text-sidebar-foreground transition-colors",
                  )}
                >
                  <span>{group.label}</span>
                  <motion.div
                    animate={{
                      rotate: expandedGroups.includes(group.label) ? 180 : 0,
                    }}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>

                {/* Group items */}
                <motion.div
                  initial={false}
                  animate={{
                    height: expandedGroups.includes(group.label) ? "auto" : 0,
                  }}
                  className="overflow-hidden"
                >
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon
                      const isActive = pathname === item.href

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all",
                            isActive
                              ? "bg-sidebar-primary/10 text-sidebar-primary font-medium"
                              : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/5",
                          )}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{item.label}</span>
                        </Link>
                      )
                    })}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border px-3 py-4">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/5 transition-all">
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
        </div>
      </motion.aside>
    </>
  )
}
