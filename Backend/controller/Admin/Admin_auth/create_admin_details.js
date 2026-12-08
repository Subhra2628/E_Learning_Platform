require("dotenv").config();
const prisma = require("..//..//..//config/prisma");
const bcrypt = require("bcrypt");

const adminAdd = async (req, res) => {
    try {
        const name = "admin";
        const email = "admin@outlook.com";
        const password = "Admin1234";

        //check wheather admin already exist
        const checkAdmin = await prisma.admin.findUnique({
            where: {
                email
            },
        })
        if (checkAdmin) {
            return console.log("Admin Already Exist");
        }
        //bcrypt password
        const passwordd = await bcrypt.hash(password, 10);

        //create admin
        const createAdmin = await prisma.admin.create({
            data: {
                name,
                email,
                password: passwordd,

            },
        })
        console.log("Admin Created");

    }
    catch (error) {
        console.error("Admin creation failed:", error);
    }
    finally {
    await prisma.$disconnect();
  }
}
adminAdd();
