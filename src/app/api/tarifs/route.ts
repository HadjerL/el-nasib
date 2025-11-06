import { db } from "@/drizzle/db";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const wilayaCode = searchParams.get("wilayaCode");

    if (!wilayaCode) {
        return NextResponse.json([], { status: 400 });
    }

    const data = await db.query.wilayaTarif.findFirst({
        where: (wilayaTarif, {eq})=> (eq(wilayaTarif.wilayaCode, wilayaCode ))
    })

    return NextResponse.json(data);
}