export interface User {
  id: string
  email: string
  fullName: string
  createdAt: Date
  updatedAt: Date
}

export interface Subscription {
  id: string
  userId: string
  subscriptionTypeId: string
  statusId: string
  renewalOriginId?: string
  startDate: Date
  endDate: Date
  autoRenewal: boolean
  createdAt: Date
  updatedAt: Date
}

export interface SubscriptionType {
  id: string
  name: string
  description?: string
  price: number
  billingCycle: "monthly" | "annual"
  features: Record<string, any>
  createdAt: Date
  updatedAt: Date
}

export interface SubscriptionEvent {
  id: string
  subscriptionId: string
  eventTypeId: string
  metadata?: Record<string, any>
  createdAt: Date
}

export interface Cancellation {
  id: string
  subscriptionId: string
  reasonId?: string
  statusId: string
  requestedAt: Date
  effectiveDate?: Date
  adminNotes?: string
  createdAt: Date
  updatedAt: Date
}

export interface Destination {
  id: string
  name: string
  description?: string
  latitude: number
  longitude: number
  country: string
  region?: string
  createdAt: Date
  updatedAt: Date
}

export interface Hotel {
  id: string
  name: string
  description?: string
  destinationId: string
  rating: number
  pricePerNight: number
  createdAt: Date
  updatedAt: Date
}

export interface Package {
  id: string
  name: string
  description?: string
  packageTypeId: string
  price: number
  createdAt: Date
  updatedAt: Date
}

export interface Payment {
  id: string
  userId: string
  amount: number
  currency: string
  methodId: string
  status: "pending" | "completed" | "failed"
  createdAt: Date
  updatedAt: Date
}

export interface Invoice {
  id: string
  paymentId: string
  invoiceNumber: string
  issueDate: Date
  dueDate: Date
  totalAmount: number
  taxAmount: number
  status: "draft" | "issued" | "paid" | "overdue"
  pdfUrl?: string
  createdAt: Date
}

export interface AuditLog {
  id: string
  userId?: string
  action: string
  entityType: string
  entityId: string
  changes: Record<string, any>
  ipAddress?: string
  createdAt: Date
}
