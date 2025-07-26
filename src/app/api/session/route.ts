import { getCookie } from "@/lib/actions";
import { db } from "@/drizzle/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        // Retrieve the session
        const session = await getCookie();
        
        // If no session exists, return an unauthorized response
        if (!session || !session.userId) {
            return NextResponse.json(
                { error: "Unauthorized. No session found." },
                { status: 401 }
            );
        }
        
        // Fetch user details from the database
        const user = await db.query.users.findFirst({
            where: (users, { eq }) => eq(users.id, session.userId as string),
        });
        
        // If the user is not found, return a 404 response
        if (!user) {
            return NextResponse.json(
                { error: "User not found." },
                { status: 404 }
            );
        }
        
        // Return the user details as a JSON response
        return NextResponse.json({ user });
    } catch (error) {
        console.error("Error fetching user:", error);
        return NextResponse.json(
            { error: "Internal Server Error." },
            { status: 500 }
        );
    }
}
