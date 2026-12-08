const prisma = require("../../../config/prisma");

const Update_Admin_Profile = async (req, res) => {
  try {
    const { name, email } = req.body;
    const adminId = Number(req.admin.adminId);

    // 1. Validate admin ID
    if (!Number.isInteger(adminId) || adminId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid admin ID",
      });
    }

    // 2. Check whether admin exists
    const exist = await prisma.admin.findUnique({
      where: { id: adminId },
    });

    if (!exist) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    // 3. Validate request data
    if (name === undefined && email === undefined) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one field to update",
      });
    }

    const updateData = {};

    // Validate name
    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Name cannot be empty",
        });
      }

      updateData.name = name.trim();
    }

    // Validate email
    if (email !== undefined) {
      if (typeof email !== "string" || !email.trim()) {
        return res.status(400).json({
          success: false,
          message: "Email cannot be empty",
        });
      }

      const normalizedEmail = email.trim().toLowerCase();

      // Check duplicate email
      const emailExists = await prisma.admin.findFirst({
        where: {
          email: normalizedEmail,
          NOT: { id: adminId },
        },
      });

      if (emailExists) {
        return res.status(409).json({
          success: false,
          message: "Email already exists",
        });
      }

      updateData.email = normalizedEmail;
    }

    // 4. Update admin profile
    const updatedAdmin = await prisma.admin.update({
      where: { id: adminId },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Admin profile updated successfully",
      admin: updatedAdmin,
    });

  } catch (error) {
    console.error("Update Admin Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = Update_Admin_Profile;
