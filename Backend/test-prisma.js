
const prisma = require("./config/prisma");

async function testPrisma() {
  try {
    await prisma.$connect();
    console.log("Prisma connected successfully!");

    const result = await prisma.category.findMany();

    console.log("Categories:", result);
  } catch (error) {
    console.error("Prisma connection/query failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

testPrisma();
