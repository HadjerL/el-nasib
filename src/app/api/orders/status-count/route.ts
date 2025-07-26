// app/api/orders/status-count/route.ts
import { NextResponse } from 'next/server'
import { db } from "@/drizzle/db"
import { orders } from "@/drizzle/schema/order/order"
import { sql } from "drizzle-orm"
export async function GET() {
try {
    const orderByStatus = await db
    .select({
        statut: orders.status,
        nombre: sql<number>`count(*)`,
    })
    .from(orders)
    .groupBy(orders.status)
    .execute()
    console.log("🚀 ~ GET ~ orderByStatus:", orderByStatus)
    return NextResponse.json(orderByStatus)
} catch (error) {
    return NextResponse.json(
    { error: error instanceof Error ? error.message : 'Unknown error' },
    { status: 500 }
    )
}
}