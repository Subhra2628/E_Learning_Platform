
const prisma = require("./config/prisma");

async function testConnection() {
    try {
        console.log("Testing Prisma connection...");

        const result = await prisma.$queryRaw`SELECT 1`;

        console.log("Database connection successful!");
        console.log(result);

        const categories = await prisma.category.findMany();

        console.log("Categories:", categories);

    } catch (error) {
        console.error("Database connection failed:");
        console.error(error);

    } finally {
        await prisma.$disconnect();
    }
}

testConnection();
