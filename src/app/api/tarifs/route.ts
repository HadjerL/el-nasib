import { db } from "@/drizzle/db";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const wilayaCode = searchParams.get("wilayaCode");

        if (!wilayaCode) {
            return NextResponse.json(
                { error: "wilayaCode is required" },
                { status: 400 }
            );
        }

        const data = await db.query.wilayaTarif.findFirst({
            where: (wilayaTarif, {eq})=> (eq(wilayaTarif.wilayaCode, wilayaCode ))
        })

        if (!data) {
            return NextResponse.json(
                { error: "No tarif found for this wilaya" },
                { status: 404 }
            );
        }

        return NextResponse.json({ data }, { status: 200 });
    } catch (error) {
        console.error("Error fetching tarif:", error);
        return NextResponse.json(
            { error: "Internal server error" + error },
            { status: 500 }
        );
    }
}