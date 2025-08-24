import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

prisma.$connect()
  .then(() => {
    console.log("✅ Connected to PostgreSQL via Prisma");
  })
  .catch((e) => {
    console.error("❌ Connection failed", e);
    process.exit(1);
  });
