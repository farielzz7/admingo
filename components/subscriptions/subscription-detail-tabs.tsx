"use client"

import { motion } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubscriptionTimeline } from "./subscription-timeline"
import { AlertCircle, Clock, CreditCard, MoreVertical } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface SubscriptionDetailTabsProps {
  subscriptionId: string
  planName: string
  status: "active" | "inactive" | "expired" | "cancelled"
  price: number
  billingCycle: "monthly" | "annual"
  nextBillingDate: Date
  autoRenewal: boolean
  user: {
    name: string
    email: string
  }
}

const mockEvents = [
  {
    id: "1",
    type: "created" as const,
    date: new Date("2024-01-15"),
    description: "Subscription created and payment processed",
    metadata: { method: "Credit Card", amount: "$99" },
  },
  {
    id: "2",
    type: "activated" as const,
    date: new Date("2024-01-15"),
    description: "Subscription activated and access granted",
  },
  {
    id: "3",
    type: "renewed" as const,
    date: new Date("2024-02-15"),
    description: "Automatic renewal processed",
    metadata: { method: "Credit Card", amount: "$99" },
  },
]

const mockLinkedPayments = [
  {
    id: "1",
    date: new Date("2024-01-15"),
    amount: 99,
    status: "completed",
    method: "Credit Card",
  },
  {
    id: "2",
    date: new Date("2024-02-15"),
    amount: 99,
    status: "completed",
    method: "Credit Card",
  },
]

export function SubscriptionDetailTabs({
  subscriptionId,
  planName,
  status,
  price,
  billingCycle,
  nextBillingDate,
  autoRenewal,
  user,
}: SubscriptionDetailTabsProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header with actions */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">{planName} Plan</h2>
          <p className="text-muted-foreground mt-1">
            {user.name} ({user.email})
          </p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Upgrade/Downgrade</DropdownMenuItem>
            <DropdownMenuItem>Pause Subscription</DropdownMenuItem>
            <DropdownMenuItem>Extend Expiry</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Cancel</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Status and quick info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Badge variant={status === "active" ? "default" : "outline"} className="capitalize">
                {status}
              </Badge>
              <div>
                <p className="text-xs text-muted-foreground">Current Status</p>
                <p className="font-medium text-foreground capitalize">{status}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Next Billing</p>
                <p className="font-medium text-foreground">{nextBillingDate.toLocaleDateString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Amount ({billingCycle})</p>
                <p className="font-medium text-foreground">${price}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="timeline" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="cancellation">Cancellation</TabsTrigger>
        </TabsList>

        {/* Timeline Tab */}
        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Event History</CardTitle>
            </CardHeader>
            <CardContent>
              <SubscriptionTimeline events={mockEvents} />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payments Tab */}
        <TabsContent value="payments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Linked Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockLinkedPayments.map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div>
                      <p className="font-medium text-foreground">${payment.amount.toFixed(2)}</p>
                      <p className="text-sm text-muted-foreground">
                        {payment.date.toLocaleDateString()} • {payment.method}
                      </p>
                    </div>
                    <Badge variant={payment.status === "completed" ? "default" : "outline"}>{payment.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Subscription Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Auto Renewal</p>
                  <p className="text-sm text-muted-foreground">Automatically renew on next billing date</p>
                </div>
                <Badge variant={autoRenewal ? "default" : "outline"}>{autoRenewal ? "Enabled" : "Disabled"}</Badge>
              </div>
              <Button variant="outline" className="w-full bg-transparent">
                {autoRenewal ? "Disable" : "Enable"} Auto Renewal
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Cancellation Tab */}
        <TabsContent value="cancellation" className="space-y-4">
          <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-900/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                Cancellation Request
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Request cancellation of this subscription. A cancellation request will be submitted for review.
              </p>
              <Button variant="destructive">Request Cancellation</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  )
}
