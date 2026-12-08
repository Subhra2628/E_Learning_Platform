const prisma = require("..//..//..//config/prisma")
const Update_course = async (req, res) => {
    try {
        const { id } = req.params
        const { title, description, price, thumbnail, categoryId } = req.body;
        //check course exist or not
        const exist_course = await prisma.course.findUnique({
            where: {
                id: Number(id)
            },

        })
        if (!exist_course) {
            return res.status(404).json({ success: false, message: "course not found" })
        }
        // Validate title
        if (title !== undefined &&
            (typeof title !== "string" || !title.trim())) {
            return res.status(400).json({
                message: "Title cannot be empty"
            });
        }

        // Validate price
        if (price !== undefined &&
            (!Number.isFinite(Number(price)) || Number(price) < 0)) {
            return res.status(400).json({
                message: "Invalid course price"
            });
        }
        //validate description
        if (description !== undefined) {
            if (typeof description !== "string" || !description.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Description cannot be empty"
                });
            }
        }
            //update course
            const Update_data = await prisma.course.update({
                where: { id: Number(id) },
                data: {
                    ...(title !== undefined && { title: title.trim() }),
                    ...(description !== undefined && { description: description.trim() }),
                    ...(price !== undefined && { price: Number(price) }),
                    ...(thumbnail !== undefined && { thumbnail }),
                    ...(categoryId !== undefined && { categoryId: Number(categoryId) })
                },
            })
            return res.status(200).json({ success: false, message: "cours update successfully", Update_data })
        }
    
        catch (error)
        {
        return res.status(500).json({ success: false, message: "internal server error" });

        }
}
module.exports = Update_course;
