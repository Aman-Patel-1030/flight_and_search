require("dotenv/config");
const { PrismaMariaDb } = require("@prisma/adapter-mariadb");
const { PrismaClient } = require("../src/generated/prisma/index.js");

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const adapter = new PrismaMariaDb(databaseUrl);
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.airplane.createMany({
    data: [
      { modelNumber: "Boeing 777", capacity: 400 },
      { modelNumber: "Embraer E-Jet Family", capacity: 350 },
      { modelNumber: "Boeing 747", capacity: 450 },
      { modelNumber: "Airbus A330", capacity: 375 },
    ],
    skipDuplicates: true,
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
