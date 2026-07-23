"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDatabaseConnectionError = exports.isDatabaseAvailable = exports.connectToDatabase = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
});
let dbConnectionReady = false;
let dbConnectionError = null;
const connectToDatabase = async () => {
    if (dbConnectionReady)
        return;
    if (!process.env.DATABASE_URL) {
        dbConnectionError = new Error("DATABASE_URL is not set");
        console.warn("⚠️ DATABASE_URL is not set. Database features will be unavailable until it is configured.");
        return;
    }
    try {
        await prisma.$connect();
        dbConnectionReady = true;
        dbConnectionError = null;
        console.log("✅ DB connection successful");
    }
    catch (error) {
        dbConnectionError = error;
        console.error("⚠️ DB connection failed:", error);
    }
};
exports.connectToDatabase = connectToDatabase;
const isDatabaseAvailable = () => dbConnectionReady;
exports.isDatabaseAvailable = isDatabaseAvailable;
const getDatabaseConnectionError = () => dbConnectionError;
exports.getDatabaseConnectionError = getDatabaseConnectionError;
exports.default = prisma;
//# sourceMappingURL=db.js.map