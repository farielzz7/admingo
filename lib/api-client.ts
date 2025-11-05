"use client"

class APIError extends Error {
  constructor(
    public status: number,
    message: string,
    public data?: any,
  ) {
    super(message)
    this.name = "APIError"
  }
}

export async function apiCall<T = any>(
  endpoint: string,
  options: RequestInit & { returnError?: boolean } = {},
): Promise<T> {
  const { returnError = false, ...fetchOptions } = options

  const url = `${process.env.NEXT_PUBLIC_API_URL || ""}/api${endpoint}`

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      headers: {
        "Content-Type": "application/json",
        ...fetchOptions.headers,
      },
    })

    const data = await response.json()

    if (!response.ok) {
      if (returnError) {
        return data as T
      }
      throw new APIError(response.status, data.message || "API Error", data)
    }

    return data as T
  } catch (error) {
    if (error instanceof APIError) throw error
    throw new APIError(500, "Network error", { originalError: error })
  }
}

export const api = {
  // Subscriptions
  subscriptions: {
    list: (params?: Record<string, any>) =>
      apiCall("/subscriptions", {
        method: "GET",
        body: JSON.stringify(params),
      }),
    get: (id: string) => apiCall(`/subscriptions/${id}`),
    create: (data: any) =>
      apiCall("/subscriptions", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: any) =>
      apiCall(`/subscriptions/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      apiCall(`/subscriptions/${id}`, {
        method: "DELETE",
      }),
  },

  // Destinations
  destinations: {
    list: (params?: Record<string, any>) =>
      apiCall("/destinations", {
        method: "GET",
        body: JSON.stringify(params),
      }),
    get: (id: string) => apiCall(`/destinations/${id}`),
    create: (data: any) =>
      apiCall("/destinations", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: any) =>
      apiCall(`/destinations/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      apiCall(`/destinations/${id}`, {
        method: "DELETE",
      }),
  },

  // Hotels
  hotels: {
    list: (params?: Record<string, any>) =>
      apiCall("/hotels", {
        method: "GET",
        body: JSON.stringify(params),
      }),
    get: (id: string) => apiCall(`/hotels/${id}`),
    create: (data: any) =>
      apiCall("/hotels", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: any) =>
      apiCall(`/hotels/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      apiCall(`/hotels/${id}`, {
        method: "DELETE",
      }),
  },

  // Packages
  packages: {
    list: (params?: Record<string, any>) =>
      apiCall("/packages", {
        method: "GET",
        body: JSON.stringify(params),
      }),
    get: (id: string) => apiCall(`/packages/${id}`),
    create: (data: any) =>
      apiCall("/packages", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: any) =>
      apiCall(`/packages/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      apiCall(`/packages/${id}`, {
        method: "DELETE",
      }),
  },

  // Payments
  payments: {
    list: (params?: Record<string, any>) =>
      apiCall("/payments", {
        method: "GET",
        body: JSON.stringify(params),
      }),
    get: (id: string) => apiCall(`/payments/${id}`),
    create: (data: any) =>
      apiCall("/payments", {
        method: "POST",
        body: JSON.stringify(data),
      }),
  },

  // Users
  users: {
    list: (params?: Record<string, any>) =>
      apiCall("/users", {
        method: "GET",
        body: JSON.stringify(params),
      }),
    get: (id: string) => apiCall(`/users/${id}`),
    create: (data: any) =>
      apiCall("/users", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: any) =>
      apiCall(`/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      }),
  },
}
