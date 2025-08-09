import { logError } from "@/lib/logger";

if (typeof process !== "undefined") {
    process.on("uncaughtException", (err) => {
        logError(err);
    });

    process.on("unhandledRejection", (reason) => {
        logError(reason);
    });
}
