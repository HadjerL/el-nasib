// pages/api/test.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { logMessage, logError } from "@/lib/logger";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    try {
        logMessage("API /test called");
        throw new Error("Something went wrong!");
    } catch (err) {
        logError(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
}
