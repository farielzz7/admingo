"use client"
import type { ColumnDef } from "@tanstack/react-table"
import { DataTable } from "@/components/data-table/data-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Edit2, Trash2, Lock } from "lucide-react"
import type { User } from "@/lib/types"

interface UserWithRole extends User {
  roles: string[]
  status: "active" | "inactive"
}

const columns: ColumnDef<UserWithRole>[] = [
  {
    accessorKey: "fullName",
    header: "Name",
    cell: ({ row }) => <div className="font-medium text-foreground">{row.getValue("fullName")}</div>,
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => <div className="text-sm text-muted-foreground">{row.getValue("email")}</div>,
  },
  {
    accessorKey: "roles",
    header: "Roles",
    cell: ({ row }) => {
      const roles: string[] = row.getValue("roles")
      return (
        <div className="flex gap-1 flex-wrap">
          {roles.map((role) => (
            <Badge key={role} variant="secondary" className="text-xs">
              {role}
            </Badge>
          ))}
        </div>
      )
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status: string = row.getValue("status")
      return (
        <Badge variant={status === "active" ? "default" : "outline"} className="capitalize">
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ row }) => {
      const date = new Date(row.getValue("createdAt"))
      return <div className="text-sm text-muted-foreground">{date.toLocaleDateString()}</div>
    },
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>
            <Edit2 className="w-4 h-4 mr-2" />
            Edit User
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Lock className="w-4 h-4 mr-2" />
            Manage Roles
          </DropdownMenuItem>
          <DropdownMenuItem className="text-destructive">
            <Trash2 className="w-4 h-4 mr-2" />
            Delete User
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
]

export function UsersTable() {
  // TODO: Replace with real API data fetching
  const mockUsers: UserWithRole[] = [
    {
      id: "1",
      email: "admin@example.com",
      fullName: "Admin User",
      roles: ["Admin", "Super Admin"],
      status: "active",
      createdAt: new Date("2024-01-15"),
      updatedAt: new Date("2024-01-15"),
    },
    {
      id: "2",
      email: "manager@example.com",
      fullName: "Manager User",
      roles: ["Manager"],
      status: "active",
      createdAt: new Date("2024-02-01"),
      updatedAt: new Date("2024-02-01"),
    },
    {
      id: "3",
      email: "user@example.com",
      fullName: "Regular User",
      roles: ["User"],
      status: "inactive",
      createdAt: new Date("2024-03-10"),
      updatedAt: new Date("2024-03-10"),
    },
  ]

  return <DataTable columns={columns} data={mockUsers} searchPlaceholder="Search users by name or email..." />
}
