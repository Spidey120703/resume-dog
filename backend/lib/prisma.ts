import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client";
import { JsonObject } from "@prisma/client/runtime/library";

const connectionString = `${process.env.DATABASE_URL!.replace(':../', ':./')}`;

const adapter = new PrismaBetterSqlite3({ url: connectionString });
const prisma = new PrismaClient({ adapter }).$extends({
  result: {
    resume: {
      name: {
        needs: {json: true},
        compute(resume) {
          return ((resume.json as JsonObject)?.config as JsonObject)?.fileName
        }
      }
    }
  }
});

export { prisma };
