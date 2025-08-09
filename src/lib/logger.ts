import fs from "fs";
import path from "path";

const logDir = path.join(process.cwd(), "logs");
const logFile = path.join(logDir, "app.log");

if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
}

export const logMessage = (message: string) => {
    const timestamp = new Date().toISOString();
    fs.appendFileSync(logFile, `[${timestamp}] ${message}\n`);
};

export const logError = (error: unknown) => {
    const timestamp = new Date().toISOString();
    const errorMessage =
        error instanceof Error
            ? `${error.name}: ${error.message}\n${error.stack}`
            : String(error);
    fs.appendFileSync(logFile, `[${timestamp}] ERROR: ${errorMessage}\n`);
};
export const clearLogs = () => {
    if (fs.existsSync(logFile)) {
        fs.unlinkSync(logFile);
    }
};
