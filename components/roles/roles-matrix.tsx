"use client"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

interface Permission {
  id: string
  name: string
  description: string
}

interface Role {
  id: string
  name: string
  description: string
  permissions: string[]
}

interface RolesMatrixProps {
  roles: Role[]
  permissions: Permission[]
  onPermissionChange?: (roleId: string, permissionId: string, enabled: boolean) => void
}

export function RolesMatrix({ roles, permissions, onPermissionChange }: RolesMatrixProps) {
  const hasPermission = (roleId: string, permissionId: string) => {
    return roles.find((r) => r.id === roleId)?.permissions.includes(permissionId) || false
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-4 font-medium text-foreground">Permission</th>
              {roles.map((role) => (
                <th key={role.id} className="text-center py-3 px-4 font-medium text-foreground">
                  {role.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission, idx) => (
              <tr
                key={permission.id}
                className={cn("border-b transition-colors", idx % 2 === 0 ? "bg-muted/30" : "bg-transparent")}
              >
                <td className="py-3 px-4">
                  <div>
                    <div className="font-medium text-foreground">{permission.name}</div>
                    <div className="text-xs text-muted-foreground">{permission.description}</div>
                  </div>
                </td>
                {roles.map((role) => (
                  <td key={role.id} className="text-center py-3 px-4">
                    <Checkbox
                      checked={hasPermission(role.id, permission.id)}
                      onCheckedChange={(checked) => onPermissionChange?.(role.id, permission.id, !!checked)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
