// app/api/orders/daily-count/route.ts
import { NextResponse } from 'next/server'
import { db } from "@/drizzle/db"
import { orders } from "@/drizzle/schema/order/order"
import { sql, and, gte } from "drizzle-orm"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const statuses = searchParams.getAll('status')

    // Base query with conditional status filter
    const query = db
      .select({
        period: sql<string>`to_char(${orders.createdAt}, 'D')`, // Day of week (1-7)
        count: sql<number>`count(*)::int`
      })
      .from(orders)
      .where(and(
        gte(orders.createdAt, sql`date_trunc('month', CURRENT_DATE - interval '5 months')`),
        statuses.length > 0 ? sql`${orders.status} IN ${statuses}` : sql`true`
      ))

    // Complete query
    const result = await query
      .groupBy(sql`to_char(${orders.createdAt}, 'D')`)
      .orderBy(sql`to_char(${orders.createdAt}, 'D')`)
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