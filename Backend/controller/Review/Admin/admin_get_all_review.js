
const prisma = require("../../../config/prisma");

const Get_all_reviews = async (req, res) => {
    try {
        // Fetch student course reviews
        const studentReviews = await prisma.review.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                },
                course: {
                    select: {
                        id: true,
                        title: true,
                        thumbnail: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        // Fetch public website reviews
        const websiteReviews = await prisma.websiteReview.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });

        // Add source labels
        const formattedStudentReviews = studentReviews.map((review) => ({
            id: review.id,
            source: "Student Review",
            name: review.user.name,
            email: review.user.email,
            rating: review.rating,
            comment: review.comment,
            course: review.course,
            createdAt: review.createdAt
        }));

        const formattedWebsiteReviews = websiteReviews.map((review) => ({
            id: review.id,
            source: "Website Review",
            name: review.name,
            email: null,
            rating: review.rating,
            comment: review.comment,
            course: null,
            createdAt: review.createdAt
        }));

        // Combine both review collections
        const allReviews = [
            ...formattedStudentReviews,
            ...formattedWebsiteReviews
        ].sort(
            (a, b) =>
                new Date(b.createdAt) - new Date(a.createdAt)
        );

        return res.status(200).json({
            success: true,
            message: "All reviews fetched successfully",
            totalReviews: allReviews.length,
            studentReviewCount: studentReviews.length,
            websiteReviewCount: websiteReviews.length,
            reviews: allReviews
        });

    } catch (error) {
        console.error("Get All Reviews Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = Get_all_reviews;
