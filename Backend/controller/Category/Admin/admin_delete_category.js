const prisma = require("..//..//..//config/prisma");
const Delete_category = async (req, res) => {
    try {
        const { id } = req.params;
        //find the category is exist or not
        const Exist_category = await prisma.category.findUnique({
            where: {
                id: Number(id),
            },
        })
        if (!Exist_category) {
            return res.status(404).json({ success: false, message: "Category not found" })
        }

        //delete category
        const Delete_category = await prisma.category.delete({
            where: {
                id: Number(id),
            }
        })
        return res.status(200).json({ success: true, message: "Category deleted successfully" })


    }
    catch (error) {
        console.log("Error happen", error);
        //category may have related to course
        if (error.code === "P2003") {
            return res.status(409).json({ success: false, message: "can not delete category because course is related to category" })
        }
        return res.status(500).json({ success: false, message: "internal server error" })

    }
}
module.exports = Delete_category;
