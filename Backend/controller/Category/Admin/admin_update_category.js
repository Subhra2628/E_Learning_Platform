
const prisma = require("../../../config/prisma");

const Update_category = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        // Check category exists
        const exist_category = await prisma.category.findUnique({
            where: { id: Number(id) }
        });

        if (!exist_category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        // Validate data
        if (name !== undefined) {
            if (typeof name !== "string" || !name.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Category name cannot be empty"
                });
            }
        }

        if (description !== undefined) {
            if (typeof description !== "string" || !description.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Category description cannot be empty"
                });
            }
        }

        // Check whether at least one field is provided
        if (name === undefined && description === undefined) {
            return res.status(400).json({
                success: false,
                message: "Please provide data to update"
            });
        }

        // Update category
        const updated_category = await prisma.category.update({
            where: { id: Number(id) },
            data: {
                ...(name !== undefined && { name: name.trim() }),
                ...(description !== undefined && {
                    description: description.trim()
                })
            }
        });

        return res.status(200).json({
            success: true,
            message: "Category updated successfully",
            category: updated_category
        });

    } catch (error) {
        console.error("Update category error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

module.exports = Update_category;
