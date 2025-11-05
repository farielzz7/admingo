// This file serves as the connection layer for your database
// Implement with your preferred database client (e.g., Prisma, Drizzle, or node-postgres)

export interface DatabaseConnection {
  query<T = any>(sql: string, params?: any[]): Promise<T[]>
  queryOne<T = any>(sql: string, params?: any[]): Promise<T | null>
  execute(sql: string, params?: any[]): Promise<{ rowCount: number }>
  transaction<T>(callback: () => Promise<T>): Promise<T>
}

// Example implementation stub - replace with your actual DB client
export const db: DatabaseConnection = {
  query: async (sql, params) => {
    // Implement with your database client
    throw new Error("Database not configured")
  },
  queryOne: async (sql, params) => {
    throw new Error("Database not configured")
  },
  execute: async (sql, params) => {
    throw new Error("Database not configured")
  },
  transaction: async (callback) => {
    return callback()
  },
}
