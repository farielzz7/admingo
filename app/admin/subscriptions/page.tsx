"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Filter } from "lucide-react"
import { DataTable } from "@/components/data-table/data-table"
import type { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import type { Subscription } from "@/lib/types"

interface SubscriptionRow extends Subscription {
  userName: string
  userEmail: string
  typeName: string
  statusName: string
}

const columns: ColumnDef<SubscriptionRow>[] = [
  {
    accessorKey: "userName",
    header: "User",
    cell: ({ row }) => (
      <div>
        <p className="font-medium">{row.getValue("userName")}</p>
        <p className="text-xs text-muted-foreground">{row.original.userEmail}</p>
      </div>
    ),
  },
  {
    accessorKey: "typeName",
    header: "Plan",
  },
  {
    accessorKey: "statusName",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("statusName") as string
      const variants = {
        active: "default",
        inactive: "secondary",
        expired: "outline",
        cancelled: "destructive",
      }
      return <Badge variant={variants[status as keyof typeof variants] || "default"}>{status}</Badge>
    },
  },
  {
    accessorKey: "startDate",
    header: "Start Date",
    cell: ({ row }) => new Date(row.getValue("startDate")).toLocaleDateString(),
  },
  {
    accessorKey: "endDate",
    header: "End Date",
    cell: ({ row }) => new Date(row.getValue("endDate")).toLocaleDateString(),
  },
  {
    accessorKey: "autoRenewal",
    header: "Auto Renewal",
    cell: ({ row }) => (
      <Badge variant={row.getValue("autoRenewal") ? "default" : "secondary"}>
        {row.getValue("autoRenewal") ? "On" : "Off"}
      </Badge>
    ),
  },
]

const mockSubscriptions: SubscriptionRow[] = [
  {
    id: "1",
    userId: "user1",
    subscriptionTypeId: "type1",
    statusId: "status1",
    startDate: new Date("2024-01-15"),
    endDate: new Date("2025-01-15"),
    autoRenewal: true,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
    userName: "John Doe",
    userEmail: "john@example.com",
    typeName: "Professional",
    statusName: "active",
  },
  {
    id: "2",
    userId: "user2",
    subscriptionTypeId: "type2",
    statusId: "status2",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-11-01"),
    autoRenewal: false,
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01"),
    userName: "Jane Smith",
    userEmail: "jane@example.com",
    typeName: "Starter",
    statusName: "active",
  },
]

export default function SubscriptionsPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Subscriptions</h1>
          <p className="text-muted-foreground mt-1">Manage all active and inactive subscriptions</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Create
          </Button>
        </div>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Subscriptions</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={mockSubscriptions}
            searchPlaceholder="Search subscriptions by user, plan..."
          />
        </CardContent>
      </Card>
    </motion.div>
  )
}
