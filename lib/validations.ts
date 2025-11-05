import { z } from "zod"

export const createUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  fullName: z.string().min(2, "Name must be at least 2 characters"),
})

export const updateSubscriptionSchema = z.object({
  subscriptionTypeId: z.string().uuid("Invalid subscription type ID"),
  autoRenewal: z.boolean().optional(),
  statusId: z.string().uuid("Invalid status ID"),
})

export const createSubscriptionTypeSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  description: z.string().optional(),
  price: z.number().positive("Price must be positive"),
  billingCycle: z.enum(["monthly", "annual"]),
  features: z.record(z.any()).optional(),
})

export const createDestinationSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  description: z.string().optional(),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  country: z.string().min(1),
  region: z.string().optional(),
})

export const createHotelSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  description: z.string().optional(),
  destinationId: z.string().uuid(),
  rating: z.number().min(1).max(5),
  pricePerNight: z.number().positive(),
})

export const createPackageSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  description: z.string().optional(),
  packageTypeId: z.string().uuid(),
  price: z.number().positive(),
})

export const createPaymentSchema = z.object({
  userId: z.string().uuid(),
  amount: z.number().positive(),
  currency: z.string().length(3),
  methodId: z.string().uuid(),
})

export const updateCancellationSchema = z.object({
  statusId: z.string().uuid(),
  effectiveDate: z.date().optional(),
  adminNotes: z.string().optional(),
})

export type CreateUserInput = z.infer<typeof createUserSchema>
export type UpdateSubscriptionInput = z.infer<typeof updateSubscriptionSchema>
export type CreateSubscriptionTypeInput = z.infer<typeof createSubscriptionTypeSchema>
export type CreateDestinationInput = z.infer<typeof createDestinationSchema>
export type CreateHotelInput = z.infer<typeof createHotelSchema>
export type CreatePackageInput = z.infer<typeof createPackageSchema>
export type CreatePaymentInput = z.infer<typeof createPaymentSchema>
