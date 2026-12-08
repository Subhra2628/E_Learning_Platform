const prisma = require("..//..//..//config/prisma");
const Delete_course = async (req, res) => {
    try {
        const { id } = req.params;
        //check wheather course exist or not
        const Exist = await prisma.course.findUnique({
            where: {
                id: Number(id)
            },
        })
        if (!Exist) {
            return res.status(404).json({ success: false, message: "course not found" })
        }
        //delete course
        await prisma.course.delete({
            where: {
                id: Number(id)
            },
        })
        return res.status(200).json({ success: true, message: "course deleted" })
    }
    catch (error) {
        console.error("Delete Course Error:", error);

        if (error.code === "P2003") {
            return res.status(409).json({
                success: false,
                message: "Cannot delete course because related records exist"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}
module.exports = Delete_course;
