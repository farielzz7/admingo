"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RolesMatrix } from "@/components/roles/roles-matrix"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useState } from "react"

// Mock data - replace with API
const mockRoles = [
  {
    id: "admin",
    name: "Admin",
    description: "Full access to all features",
    permissions: [
      "view_subscriptions",
      "edit_subscriptions",
      "delete_subscriptions",
      "view_users",
      "edit_users",
      "delete_users",
      "view_payments",
      "view_reports",
      "manage_roles",
    ],
  },
  {
    id: "manager",
    name: "Manager",
    description: "Manage subscriptions and view reports",
    permissions: ["view_subscriptions", "edit_subscriptions", "view_users", "view_payments", "view_reports"],
  },
  {
    id: "user",
    name: "User",
    description: "View only access",
    permissions: ["view_subscriptions", "view_reports"],
  },
]

const mockPermissions = [
  { id: "view_subscriptions", name: "View Subscriptions", description: "View all subscriptions" },
  { id: "edit_subscriptions", name: "Edit Subscriptions", description: "Modify subscription details" },
  { id: "delete_subscriptions", name: "Delete Subscriptions", description: "Delete subscriptions" },
  { id: "view_users", name: "View Users", description: "View all users" },
  { id: "edit_users", name: "Edit Users", description: "Modify user details" },
  { id: "delete_users", name: "Delete Users", description: "Delete users" },
  { id: "view_payments", name: "View Payments", description: "View all payments" },
  { id: "view_reports", name: "View Reports", description: "Access analytics and reports" },
  { id: "manage_roles", name: "Manage Roles", description: "Create and modify roles" },
]

export default function RolesPage() {
  const [roles, setRoles] = useState(mockRoles)

  const handlePermissionChange = (roleId: string, permissionId: string, enabled: boolean) => {
    setRoles((prev) =>
      prev.map((role) => {
        if (role.id === roleId) {
          return {
            ...role,
            permissions: enabled
              ? [...role.permissions, permissionId]
              : role.permissions.filter((p) => p !== permissionId),
          }
        }
        return role
      }),
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Roles & Permissions</h1>
          <p className="text-muted-foreground mt-1">Manage access control and role-based permissions</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Create Role
        </Button>
      </div>

      {/* Permissions Matrix */}
      <Card>
        <CardHeader>
          <CardTitle>Permission Matrix</CardTitle>
        </CardHeader>
        <CardContent>
          <RolesMatrix roles={roles} permissions={mockPermissions} onPermissionChange={handlePermissionChange} />
        </CardContent>
      </Card>
    </motion.div>
  )
}
