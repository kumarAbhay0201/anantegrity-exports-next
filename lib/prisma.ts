import { PrismaClient } from '@prisma/client';

// If you are using a standard direct connection:
const prisma = new PrismaClient({
  datasource: {
    url: process.env.DATABASE_URL,
  },
});