import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
});

let dbConnectionReady = false;
let dbConnectionError: Error | null = null;

export const connectToDatabase = async () => {
  if (dbConnectionReady) return;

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
  } catch (error) {
    dbConnectionError = error as Error;
    console.error("⚠️ DB connection failed:", error);
  }
};

export const isDatabaseAvailable = () => dbConnectionReady;
export const getDatabaseConnectionError = () => dbConnectionError;

export default prisma;
