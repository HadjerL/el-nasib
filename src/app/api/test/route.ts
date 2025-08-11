// app/api/test/route.ts
import { logMessage, logError } from "@/lib/logger";

export async function GET() {
    try {
        logMessage("API /test called");
        throw new Error("Something went wrong!");
    } catch (err) {
        logError(err);
        return new Response(
        JSON.stringify({ error: "Internal Server Error" }),
        { status: 500 }
        );
    }
}
