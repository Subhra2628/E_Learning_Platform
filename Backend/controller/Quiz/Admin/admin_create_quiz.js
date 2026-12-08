const prisma = require("..//..//..//config/prisma");
const Create_quiz = async (req, res) => {
    try {
        const { title, description, courseId } = req.body;
           // Validate title
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Quiz title is required",
      });
    }

    // Validate course ID
    const id = Number(courseId);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }
        //course exist or not
        const Exist = await prisma.course.findUnique({
            where: { id},

        })
        if (!Exist)
        {
            return res.status(404).json({success:false,message:"course not found"})
        }
        //create quiz
        const create = await prisma.quiz.create({
            data: {
                title: title.trim(),
        description:
          typeof description === "string" && description.trim()
            ? description.trim()
            : null,
        courseId: id,
            }
        })
        return res.status(200).json({success:true, message:"quiz created successfully",create})
    }
    catch (err)
    {
        return res.status(500).json({success:false,message:"internal server error",error:err.message})
    }
}
module.exports = Create_quiz;
