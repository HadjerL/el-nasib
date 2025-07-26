import { NextResponse } from 'next/server'
import { db } from "@/drizzle/db"
import { orders } from "@/drizzle/schema/order/order"
import { sql, and } from "drizzle-orm"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const statuses = searchParams.getAll('status')
    const view = searchParams.get('view') || 'monthly'
    const range = searchParams.get('range') || '6months'

    // Calculate date ranges
    const dateRange = range === '6months' 
      ? sql`date_trunc('month', CURRENT_DATE - interval '5 months')` 
      : sql`date_trunc('day', CURRENT_DATE - interval '29 days')`

    const groupBy = view === 'monthly' 
      ? sql`to_char(${orders.createdAt}, 'YYYY-MM')` 
      : sql`date(${orders.createdAt})`

    // Base query
    let query = db
      .select({
        period: groupBy,
        count: sql<number>`count(*)::int`
      })
      .from(orders)
      .where(sql`${orders.createdAt} >= ${dateRange}`)

    // Add status filter if provided
    if (statuses.length > 0) {
      query = db
        .select({
          period: groupBy,
          count: sql<number>`count(*)::int`
        })
        .from(orders)
        .where(and(
          sql`${orders.createdAt} >= ${dateRange}`,
          sql`${orders.status} IN ${statuses}`
        ))
    }

    // Complete query
    const result = await query
      .groupBy(groupBy)
      .orderBy(groupBy)
      .execute()

    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}