import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { createDestinationSchema } from "@/lib/validations"

const querySchema = z.object({
  search: z.string().optional(),
  country: z.string().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().default(20),
})

export async function GET(request: NextRequest) {
  try {
    const searchParams = Object.fromEntries(request.nextUrl.searchParams)
    const query = querySchema.parse(searchParams)

    // TODO: Implement search and filtering
    // const destinations = await db.query(
    //   `SELECT * FROM destinations
    //    WHERE (name ILIKE $1 OR description ILIKE $1)
    //    AND ($2::text IS NULL OR country = $2)
    //    ORDER BY name
    //    LIMIT $3 OFFSET $4`,
    //   [`%${query.search}%`, query.country, query.limit, (query.page - 1) * query.limit]
    // )

    return NextResponse.json({
      data: [],
      pagination: { page: query.page, limit: query.limit, total: 0 },
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = createDestinationSchema.parse(body)

    // TODO: Implement database insert
    // const result = await db.queryOne(
    //   `INSERT INTO destinations (name, description, latitude, longitude, country, region)
    //    VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
    //   [data.name, data.description, data.latitude, data.longitude, data.country, data.region]
    // )

    return NextResponse.json({ message: "Destination created", id: "new-id" }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
