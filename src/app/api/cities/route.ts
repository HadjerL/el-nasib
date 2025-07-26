import { db } from "@/drizzle/db";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const wilayaCode = searchParams.get("wilayaCode");

    if (!wilayaCode) {
        return NextResponse.json([], { status: 400 });
    }

    const data = await db.query.cities.findMany({
        where: (cities, {eq})=> (eq(cities.wilayaCode, wilayaCode ))
    })

    return NextResponse.json(data);
}