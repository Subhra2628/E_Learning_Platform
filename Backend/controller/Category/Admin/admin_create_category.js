
const prisma = require("../../../config/prisma");

const Create_category = async (req, res) => {
    try {
        const { name, description } = req.body;

        // Validate category name
        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Category name is required"
            });
        }

        // Check existing category
        const existing_category = await prisma.category.findUnique({
            where: {
                name: name.trim()
            }
        });

        if (existing_category) {
            return res.status(409).json({
                success: false,
                message: "Category name already exists"
            });
        }

        // Create category
        const created_category = await prisma.category.create({
            data: {
                name: name.trim(),
                description:
                    typeof description === "string"
                        ? description.trim() || null
                        : null
            }
        });

        return res.status(201).json({
            success: true,
            message: "Category created successfully",
            category: created_category
        });

    } catch (error) {
        console.error("Create category error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = Create_category;
