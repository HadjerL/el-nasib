// utils/apiHandler.ts
import { NextApiHandler, NextApiRequest, NextApiResponse } from "next";
import { logError } from "@/lib/logger";

export const apiHandler =
    (handler: NextApiHandler) =>
    async (req: NextApiRequest, res: NextApiResponse) => {
        try {
            await handler(req, res);
        } catch (err) {
            logError(err);
            res.status(500).json({ error: "Internal Server Error" });
        }
    };
