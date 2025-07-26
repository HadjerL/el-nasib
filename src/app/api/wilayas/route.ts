import { db } from "@/drizzle/db";
import { NextResponse } from "next/server";


export async function GET() {
    const data = await db.query.wilayas.findMany()
    return NextResponse.json(data);
}

