"use client"

import { motion } from "framer-motion"
import { KPICard } from "./kpi-card"
import { AlertItem } from "./alert-item"
import { ChartCard } from "./chart-card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Package, CreditCard, Plane, AlertCircle } from "lucide-react"

// Mock data - replace with real API calls
const mockMetrics = {
  activeSubscriptions: "2,341",
  mrr: "$48,920",
  activeReservations: "856",
  expiringSubscriptions: "124",
}

const mockChartData = [
  { month: "Jan", revenue: 4000, subscriptions: 2400, churn: 2.4 },
  { month: "Feb", revenue: 3000, subscriptions: 1398, churn: 2.21 },
  { month: "Mar", revenue: 5000, subscriptions: 9800, churn: 1.29 },
  { month: "Apr", revenue: 4780, subscriptions: 3908, churn: 2.0 },
  { month: "May", revenue: 5890, subscriptions: 4800, churn: 2.21 },
  { month: "Jun", revenue: 6390, subscriptions: 3800, churn: 1.5 },
]

const paymentMethods = [
  { name: "Credit Card", value: 68, fill: "var(--color-chart-1)" },
  { name: "PayPal", value: 18, fill: "var(--color-chart-2)" },
  { name: "Bank Transfer", value: 10, fill: "var(--color-chart-3)" },
  { name: "Crypto", value: 4, fill: "var(--color-chart-4)" },
]

const subscriptionByPlan = [
  { name: "Starter", value: 45, fill: "var(--color-chart-1)" },
  { name: "Professional", value: 35, fill: "var(--color-chart-2)" },
  { name: "Enterprise", value: 20, fill: "var(--color-chart-3)" },
]

const kpiCards = [
  {
    label: "Active Subscriptions",
    value: mockMetrics.activeSubscriptions,
    change: "+12.5%",
    changePositive: true,
    icon: Package,
    accent: "blue" as const,
  },
  {
    label: "Monthly Recurring Revenue",
    value: mockMetrics.mrr,
    change: "+8.2%",
    changePositive: true,
    icon: CreditCard,
    accent: "teal" as const,
  },
  {
    label: "Active Reservations",
    value: mockMetrics.activeReservations,
    change: "+23.1%",
    changePositive: true,
    icon: Plane,
    accent: "green" as const,
  },
  {
    label: "Expiring Soon (7d)",
    value: mockMetrics.expiringSubscriptions,
    change: "-2.4%",
    changePositive: false,
    icon: AlertCircle,
    accent: "coral" as const,
  },
]

const alerts = [
  {
    type: "expiring" as const,
    title: "Subscriptions Expiring Soon",
    description: "124 subscriptions will expire within the next 7 days",
    count: 124,
    severity: "high" as const,
  },
  {
    type: "churn" as const,
    title: "High Churn Rate",
    description: "Churn rate reached 3.2%, up from 2.1% last month",
    count: 89,
    severity: "medium" as const,
  },
  {
    type: "expired" as const,
    title: "Compliance Check",
    description: "3 invoices need verification",
    count: 3,
    severity: "low" as const,
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export function AnalyticsDashboard() {
  // TODO: Replace with real SWR data fetching
  // const { data: metrics } = useSWR('/api/dashboard/metrics', api.dashboard.getMetrics)
  // const { data: chartData } = useSWR('/api/dashboard/chart-data', api.dashboard.getChartData)

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Welcome back! Here's your business overview.</p>
      </div>

      {/* KPI Cards */}
      <motion.div variants={container} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card, i) => (
          <KPICard key={card.label} {...card} index={i} />
        ))}
      </motion.div>

      {/* Alerts */}
      <motion.div variants={item} className="space-y-3">
        <h2 className="text-lg font-semibold text-foreground">Alerts & Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {alerts.map((alert) => (
            <AlertItem key={alert.title} {...alert} />
          ))}
        </div>
      </motion.div>

      {/* Charts */}
      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue & Growth */}
        <ChartCard title="Revenue & Growth" description="Monthly trends" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="var(--color-chart-1)"
                strokeWidth={2}
                dot={{ fill: "var(--color-chart-1)" }}
              />
              <Line
                type="monotone"
                dataKey="subscriptions"
                stroke="var(--color-chart-2)"
                strokeWidth={2}
                dot={{ fill: "var(--color-chart-2)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Payment Methods */}
        <ChartCard title="Payment Methods" description="Distribution">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={paymentMethods}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {paymentMethods.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </motion.div>

      {/* Subscription Plans & Churn */}
      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Subscriptions by Plan" description="Active breakdown">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subscriptionByPlan}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                }}
              />
              <Bar dataKey="value" fill="var(--color-chart-1)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Churn Rate Trend" description="Last 6 months">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
              <YAxis
                stroke="var(--color-muted-foreground)"
                label={{ value: "%", angle: -90, position: "insideLeft" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                }}
              />
              <Line
                type="monotone"
                dataKey="churn"
                stroke="var(--color-chart-3)"
                strokeWidth={2}
                dot={{ fill: "var(--color-chart-3)", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </motion.div>
    </motion.div>
  )
}
