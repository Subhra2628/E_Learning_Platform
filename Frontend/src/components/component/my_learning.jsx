
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import api from "../../API_Interceptors/axios_instance";

function MyLearning() {
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCourse, setSelectedCourse] = useState(null);

    const [lessons, setLessons] = useState([]);
    const [selectedLesson, setSelectedLesson] = useState(null);
    const [lessonsLoading, setLessonsLoading] = useState(false);

    const navigate = useNavigate();

    // Fetch enrolled courses
    useEffect(() => {
        const fetchEnrolledCourses = async () => {
            try {
                const response = await api.get("/enrollment/course");

                if (response.data.success) {
                    setEnrollments(response.data.enrollments || []);
                }
            } catch (error) {
                console.error("Fetch Enrolled Courses Error:", error);

                if (error.response?.status === 401) {
                    navigate("/login");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchEnrolledCourses();
    }, [navigate]);

    // Open course and fetch its lessons
    const handleOpenCourse = async (course) => {
        setSelectedCourse(course);
        setSelectedLesson(null);
        setLessons([]);
        setLessonsLoading(true);

        try {
            const response = await api.get(
                `/lesson/enrollment/${course.id}`
            );

            if (response.data.success) {
                setLessons(response.data.lessons || []);
            }
        } catch (error) {
            console.error("Fetch Lessons Error:", error);
        } finally {
            setLessonsLoading(false);
        }
    };

    if (loading) {
        return <div className="p-10 text-center">Loading your courses...</div>;
    }

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10 md:px-8">
            <div className="mx-auto max-w-7xl">

                <h1 className="mb-2 text-3xl font-bold text-slate-900">
                    My Learning
                </h1>

                <p className="mb-8 text-slate-600">
                    Continue learning from your enrolled courses.
                </p>

                {/* Enrolled Courses */}
                {enrollments.length === 0 ? (
                    <div className="rounded-xl bg-white p-10 text-center">
                        <h2 className="text-lg font-semibold">
                            No enrolled courses yet
                        </h2>
                        <button
                            onClick={() => navigate("/courses")}
                            className="mt-4 rounded-lg bg-indigo-600 px-5 py-2 text-white"
                        >
                            Explore Courses
                        </button>
                    </div>
                ) : (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {enrollments.map((enrollment) => {
                            const course = enrollment.course;

                            return (
                                <div
                                    key={enrollment.id}
                                    className="overflow-hidden rounded-xl border bg-white shadow-sm"
                                >
                                    <img
                                        src={`http://localhost:5173${course.thumbnail}`}
                                        alt={course.title}
                                        className="h-44 w-full object-cover"
                                    />

                                    <div className="p-5">
                                        <h2 className="text-lg font-bold">
                                            {course.title}
                                        </h2>

                                        <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                                            {course.description}
                                        </p>

                                        <button
                                            onClick={() => handleOpenCourse(course)}
                                            className="mt-4 w-full rounded-lg bg-indigo-600 py-2.5 text-white hover:bg-indigo-700"
                                        >
                                            View Lessons
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Selected Course Lessons */}
                {selectedCourse && (
                    <section className="mt-10 rounded-2xl border bg-white p-6">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-xl font-bold">
                                {selectedCourse.title} - Lessons
                            </h2>

                            <button
                                onClick={() => {
                                    setSelectedCourse(null);
                                    setSelectedLesson(null);
                                }}
                                className="text-sm text-red-600"
                            >
                                Close
                            </button>
                        </div>

                        {lessonsLoading ? (
                            <p>Loading lessons...</p>
                        ) : lessons.length === 0 ? (
                            <p className="text-slate-500">
                                No lessons available.
                            </p>
                        ) : (
                            <div className="space-y-3">
                                {lessons.map((lesson, index) => (
                                    <button
                                        key={lesson.id}
                                        onClick={() => setSelectedLesson(lesson)}
                                        className="flex w-full items-center gap-3 rounded-lg border p-4 text-left hover:bg-indigo-50"
                                    >
                                        <span className="font-bold text-indigo-600">
                                            {index + 1}.
                                        </span>

                                        <span className="font-medium">
                                            {lesson.title}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Selected Lesson Details */}
                        {selectedLesson && (
                            <div className="mt-6 rounded-xl bg-slate-50 p-5">
                                <h3 className="text-xl font-bold">
                                    {selectedLesson.title}
                                </h3>

                                <p className="mt-3 whitespace-pre-line text-slate-600">
                                    {selectedLesson.description}
                                </p>
                            </div>
                        )}
                    </section>
                )}

            </div>
        </main>
    );
}

export default MyLearning;
