// app/api/orders/monthly-count/route.ts
import { NextResponse } from 'next/server'
import { db } from "@/drizzle/db"
import { orders } from "@/drizzle/schema/order/order"
import { sql, and, gte } from "drizzle-orm"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const statuses = searchParams.getAll('status')

    // Base query
    let query = db
      .select({
        period: sql<string>`to_char(${orders.createdAt}, 'YYYY-MM')`,
        count: sql<number>`count(*)::int`
      })
      .from(orders)
      .where(gte(orders.createdAt, sql`date_trunc('month', CURRENT_DATE - interval '5 months')`))

    // Add status filter if provided
    if (statuses.length > 0) {
      query = db
        .select({
          period: sql<string>`to_char(${orders.createdAt}, 'YYYY-MM')`,
          count: sql<number>`count(*)::int`
        })
        .from(orders)
        .where(
          and(
            gte(orders.createdAt, sql`date_trunc('month', CURRENT_DATE - interval '5 months')`),
            sql`${orders.status} IN ${statuses}`
          )
        )
    }

    // Complete query
    const result = await query
      .groupBy(sql`to_char(${orders.createdAt}, 'YYYY-MM')`)
      .orderBy(sql`to_char(${orders.createdAt}, 'YYYY-MM')`)
      .execute()

      console.log(result);

    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}