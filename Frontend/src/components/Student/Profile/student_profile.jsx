
import { useEffect, useState } from "react";
import api from "../../../API_Interceptors/axios_instance";

function StudentProfile() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [lessons, setLessons] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [lessonLoading, setLessonLoading] = useState(false);
    const [selectedLesson, setSelectedLesson] = useState(null);

    // Fetch dashboard
    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await api.get("/dashboard");

                if (response.data.success) {
                    setDashboard(response.data.dashboard);
                }
            } catch (error) {
                console.error("Student Dashboard Error:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load dashboard"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    // Fetch lessons when a course is clicked
    const handleCourseClick = async (course) => {
        try {
            setSelectedCourse(course);
            setSelectedLesson(null);
            setLessons([]);
            setLessonLoading(true);
            setError("");

            const response = await api.get(
                `/lesson/enrollment/${course.id}`
            );

            if (response.data.success) {
                setLessons(response.data.lessons || []);
            }
        } catch (error) {
            console.error("Lesson Fetch Error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to load lessons"
            );
        } finally {
            setLessonLoading(false);
        }
    };

    // Loading state
    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <p className="text-gray-600">Loading dashboard...</p>
            </div>
        );
    }

    // Dashboard error
    if (error && !dashboard) {
        return (
            <div className="max-w-5xl mx-auto p-6">
                <p className="text-red-600">{error}</p>
            </div>
        );
    }

    if (!dashboard) return null;

    const {
        totalEnrollments,
        activeEnrollments,
        totalQuizAttempts,
        averageScore,
        recentCourses,
        recentQuizAttempts
    } = dashboard;

    const stats = [
        {
            title: "Total Courses",
            value: totalEnrollments,
            icon: "📚"
        },
        {
            title: "Active Courses",
            value: activeEnrollments,
            icon: "🎓"
        },
        {
            title: "Quiz Attempts",
            value: totalQuizAttempts,
            icon: "📝"
        },
        {
            title: "Average Score",
            value: `${averageScore}%`,
            icon: "📊"
        }
    ];

    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">

            <div className="max-w-6xl mx-auto">

                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        My Dashboard
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Track your learning progress and activity.
                    </p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

                    {stats.map((item) => (
                        <div
                            key={item.title}
                            className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-gray-500">
                                    {item.title}
                                </p>

                                <span className="text-2xl">
                                    {item.icon}
                                </span>
                            </div>

                            <h2 className="text-3xl font-bold text-gray-900 mt-4">
                                {item.value}
                            </h2>
                        </div>
                    ))}

                </div>

                {/* Recently Enrolled Courses */}
                <section className="bg-white rounded-xl border border-gray-200 p-6 mb-8">

                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-900">
                            Recently Enrolled Courses
                        </h2>

                        <span className="text-sm text-gray-500">
                            Latest 5 courses
                        </span>
                    </div>

                    {recentCourses?.length > 0 ? (
                        <div className="space-y-4">

                            {recentCourses.map((enrollment) => (
                                <div
                                    key={enrollment.id}
                                    onClick={() => handleCourseClick(enrollment.course)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            handleCourseClick(enrollment.course);
                                        }
                                    }}
                                    className={`flex items-center gap-4 border border-gray-100 p-3 rounded-lg cursor-pointer transition ${
                                        selectedCourse?.id === enrollment.course?.id
                                            ? "bg-blue-50 border-blue-300"
                                            : "hover:bg-gray-50"
                                    }`}
                                >

                                    {/* Course Thumbnail */}
                                    <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden shrink-0">

                                        {enrollment.course?.thumbnail ? (
                                         <img
    src={enrollment.course.thumbnail}
    alt={enrollment.course.title}
    className="w-full h-full object-cover"
    onError={(e) => {
        console.log("Image not found:", e.target.src);
    }}
/>
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-2xl">
                                                📚
                                            </div>
                                        )}

                                    </div>

                                    {/* Course Information */}
                                    <div className="flex-1 min-w-0">

                                        <h3 className="font-semibold text-gray-800 truncate">
                                            {enrollment.course?.title || "Course"}
                                        </h3>

                                        <p className="text-sm text-gray-500 mt-1">
                                            Enrolled: {formatDate(enrollment.enrolledAt)}
                                        </p>

                                        <p className="text-xs text-blue-600 mt-1">
                                            Click to view lessons
                                        </p>

                                    </div>

                                    {/* Enrollment Status */}
                                    <span
                                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                                            enrollment.status === "ACTIVE"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-gray-100 text-gray-600"
                                        }`}
                                    >
                                        {enrollment.status}
                                    </span>

                                </div>
                            ))}

                        </div>
                    ) : (
                        <p className="text-gray-500 text-sm">
                            You have not enrolled in any courses yet.
                        </p>
                    )}

                </section>

                {/* Selected Course Lessons */}
                {selectedCourse && (
                    <section className="bg-white rounded-xl border border-gray-200 p-6 mb-8">

                        <h2 className="text-xl font-bold text-gray-900 mb-6">
                            {selectedCourse.title} - Lessons
                        </h2>

                        {lessonLoading ? (
                            <p className="text-gray-500">
                                Loading lessons...
                            </p>
                        ) : lessons.length > 0 ? (

                            <div className="space-y-3">

                                {lessons.map((lesson) => (
                                    <button
                                        key={lesson.id}
                                        onClick={() => setSelectedLesson(lesson)}
                                        className={`w-full text-left p-4 border rounded-lg transition ${
                                            selectedLesson?.id === lesson.id
                                                ? "border-blue-500 bg-blue-50"
                                                : "border-gray-200 hover:border-blue-400 hover:bg-blue-50"
                                        }`}
                                    >

                                        <h3 className="font-semibold text-gray-800">
                                            {lesson.position}. {lesson.title}
                                        </h3>

                                        <p className="text-sm text-gray-500 mt-1">
                                            {lesson.description}
                                        </p>

                                    </button>
                                ))}

                            </div>

                        ) : (
                            <p className="text-gray-500">
                                No lessons available for this course.
                            </p>
                        )}

                    </section>
                )}

                {/* Selected Lesson Content */}
                {selectedLesson && (
                    <section className="bg-white rounded-xl border border-gray-200 p-6 mb-8">

                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                            {selectedLesson.title}
                        </h2>

                        <p className="text-gray-600 mb-5">
                            {selectedLesson.description}
                        </p>

                        <div className="text-gray-700 whitespace-pre-wrap leading-7">
                            {selectedLesson.content}
                        </div>

                        {selectedLesson.videoUrl && (
                            <a
                                href={selectedLesson.videoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block mt-5 text-blue-600 hover:underline"
                            >
                                Watch Lesson Video
                            </a>
                        )}

                    </section>
                )}

                {/* Lesson Fetch Error */}
                {error && dashboard && (
                    <p className="text-red-600 mb-6">{error}</p>
                )}

                {/* Recent Quiz Attempts */}
                <section className="bg-white rounded-xl border border-gray-200 p-6">

                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-900">
                            Recent Quiz Attempts
                        </h2>

                        <span className="text-sm text-gray-500">
                            Latest 5 attempts
                        </span>
                    </div>

                    {recentQuizAttempts?.length > 0 ? (
                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead>
                                    <tr className="border-b border-gray-200 text-sm text-gray-500">
                                        <th className="py-3 pr-4">Quiz</th>
                                        <th className="py-3 pr-4">Score</th>
                                        <th className="py-3 pr-4">Started</th>
                                        <th className="py-3">Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {recentQuizAttempts.map((attempt) => (
                                        <tr
                                            key={attempt.id}
                                            className="border-b border-gray-100 last:border-0"
                                        >

                                            <td className="py-4 pr-4 font-medium text-gray-800">
                                                {attempt.quiz?.title || "Quiz"}
                                            </td>

                                            <td className="py-4 pr-4 text-gray-700">
                                                {attempt.submittedAt !== null
                                                    ? attempt.score
                                                    : "Pending"}
                                            </td>

                                            <td className="py-4 pr-4 text-sm text-gray-500">
                                                {formatDate(attempt.startedAt)}
                                            </td>

                                            <td className="py-4">
                                                <span
                                                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                                                        attempt.submittedAt
                                                            ? "bg-green-100 text-green-700"
                                                            : "bg-yellow-100 text-yellow-700"
                                                    }`}
                                                >
                                                    {attempt.submittedAt
                                                        ? "Submitted"
                                                        : "In Progress"}
                                                </span>
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>

                        </div>
                    ) : (
                        <p className="text-gray-500 text-sm">
                            No quiz attempts found.
                        </p>
                    )}

                </section>

            </div>
        </div>
    );
}

export default StudentProfile;
