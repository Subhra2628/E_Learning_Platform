
import { useEffect, useState } from "react";
import {
    Plus,
    Pencil,
    Trash2,
    BookOpen,
    RefreshCw,
    Search,
    X,
    Video
} from "lucide-react";

import adminApi from "../../../API_Interceptors/admin_api_interceptors";

function AdminLessons() {
    const [courses, setCourses] = useState([]);
    const [lessons, setLessons] = useState([]);

    const [selectedCourseId, setSelectedCourseId] = useState("");

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    const [search, setSearch] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [editLesson, setEditLesson] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        videoUrl: "",
        position: ""
    });

    // Fetch all courses
    const fetchCourses = async () => {
        try {
            const response = await adminApi.get("/get_all_course");

            if (response.data.success) {
                const courseList = response.data.All_course || [];

                setCourses(courseList);

                if (courseList.length > 0) {
                    setSelectedCourseId(String(courseList[0].id));
                }
            }
        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to fetch courses"
            );
        }
    };

    // Fetch lessons according to selected course
    const fetchLessons = async () => {
        if (!selectedCourseId) {
            setLessons([]);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await adminApi.get(
                `/find/lesson/${selectedCourseId}`
            );

            if (response.data.success) {
                setLessons(
                    response.data.lessons || response.data.find_lesson || []
                );
            }
        } catch (error) {
            setLessons([]);
            setError(
                error.response?.data?.message || "Failed to fetch lessons"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    useEffect(() => {
        fetchLessons();
    }, [selectedCourseId]);

    // Open create modal
    const handleAddLesson = () => {
        setEditLesson(null);

        setFormData({
            title: "",
            description: "",
            videoUrl: "",
            position: String(lessons.length + 1)
        });

        setShowModal(true);
        setError("");
        setSuccess("");
    };

    // Open edit modal
    const handleEditLesson = (lesson) => {
        setEditLesson(lesson);

        setFormData({
            title: lesson.title || "",
            description: lesson.description || "",
            videoUrl: lesson.videoUrl || "",
            position: String(lesson.position)
        });

        setShowModal(true);
        setError("");
        setSuccess("");
    };

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Create or update lesson
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedCourseId) {
            setError("Please select a course");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const payload = {
                title: formData.title.trim(),
                description: formData.description,
                videoUrl: formData.videoUrl,
                position: Number(formData.position),
                courseId: Number(selectedCourseId)
            };

            if (editLesson) {
                await adminApi.put(
                    `/update/lesson/${editLesson.id}`,
                    payload
                );

                setSuccess("Lesson updated successfully");
            } else {
                await adminApi.post("/create/lesson", payload);

                setSuccess("Lesson created successfully");
            }

            setShowModal(false);

            await fetchLessons();

        } catch (error) {
            setError(
                error.response?.data?.message || "Something went wrong"
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete lesson
    const handleDeleteLesson = async (lessonId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this lesson?"
        );

        if (!confirmDelete) return;

        try {
            setError("");
            setSuccess("");

            await adminApi.delete(`/delete/lesson/${lessonId}`);

            setSuccess("Lesson deleted successfully");

            await fetchLessons();

        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to delete lesson"
            );
        }
    };

    // Search lessons
    const filteredLessons = lessons.filter((lesson) =>
        lesson.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

            {/* Header */}
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Lesson Management
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage lessons inside your courses
                    </p>
                </div>

                <button
                    onClick={handleAddLesson}
                    disabled={!selectedCourseId}
                    className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <Plus size={19} />
                    Add New Lesson
                </button>

            </div>

            {/* Messages */}
            {error && (
                <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-5 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                    {success}
                </div>
            )}

            {/* Statistics */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">
                                Total Courses
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-slate-800">
                                {courses.length}
                            </h2>
                        </div>

                        <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                            <BookOpen size={25} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">
                                Lessons in Selected Course
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-slate-800">
                                {lessons.length}
                            </h2>
                        </div>

                        <div className="rounded-lg bg-purple-100 p-3 text-purple-600">
                            <Video size={25} />
                        </div>
                    </div>
                </div>

            </div>

            {/* Course Selection */}
            <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Select Course
                </label>

                <select
                    value={selectedCourseId}
                    onChange={(e) => setSelectedCourseId(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:max-w-md"
                >
                    <option value="">Choose a course</option>

                    {courses.map((course) => (
                        <option key={course.id} value={course.id}>
                            {course.title}
                        </option>
                    ))}
                </select>

            </div>

            {/* Lessons Section */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

                {/* Search and Refresh */}
                <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center">

                    <div>
                        <h2 className="text-lg font-semibold text-slate-800">
                            Course Lessons
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {lessons.length} lessons available
                        </p>
                    </div>

                    <div className="flex gap-2">

                        <div className="relative">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                placeholder="Search lessons..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 sm:w-52"
                            />
                        </div>

                        <button
                            onClick={fetchLessons}
                            className="rounded-lg border border-slate-300 p-2.5 text-slate-600 transition hover:bg-slate-100"
                            title="Refresh lessons"
                        >
                            <RefreshCw size={19} />
                        </button>

                    </div>

                </div>

                {/* Lessons Table */}
                {loading ? (
                    <div className="p-12 text-center text-slate-500">
                        Loading lessons...
                    </div>
                ) : !selectedCourseId ? (
                    <div className="p-12 text-center text-slate-500">
                        Please select a course first.
                    </div>
                ) : filteredLessons.length === 0 ? (
                    <div className="p-12 text-center">
                        <BookOpen
                            size={40}
                            className="mx-auto mb-3 text-slate-300"
                        />

                        <h3 className="font-semibold text-slate-700">
                            No lessons found
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Add a lesson to this course to get started.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">

                        <table className="w-full text-left text-sm">

                            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                                <tr>
                                    <th className="px-5 py-4">Position</th>
                                    <th className="px-5 py-4">Lesson Title</th>
                                    <th className="px-5 py-4">Video</th>
                                    <th className="px-5 py-4 text-right">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {filteredLessons.map((lesson) => (
                                    <tr
                                        key={lesson.id}
                                        className="transition hover:bg-slate-50"
                                    >
                                        <td className="px-5 py-4">
                                            <span className="rounded-md bg-blue-50 px-3 py-1 font-semibold text-blue-700">
                                                {lesson.position}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <p className="font-semibold text-slate-800">
                                                {lesson.title}
                                            </p>

                                            <p className="mt-1 max-w-xs truncate text-xs text-slate-500">
                                                {lesson.description || "No description"}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4">
                                            {lesson.videoUrl ? (
                                                <a
                                                    href={lesson.videoUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="font-medium text-blue-600 hover:underline"
                                                >
                                                    View Video
                                                </a>
                                            ) : (
                                                <span className="text-slate-400">
                                                    No video
                                                </span>
                                            )}
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex justify-end gap-2">

                                                <button
                                                    onClick={() => handleEditLesson(lesson)}
                                                    className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                                                    title="Edit lesson"
                                                >
                                                    <Pencil size={17} />
                                                </button>

                                                <button
                                                    onClick={() => handleDeleteLesson(lesson.id)}
                                                    className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                                                    title="Delete lesson"
                                                >
                                                    <Trash2 size={17} />
                                                </button>

                                            </div>
                                        </td>
                                    </tr>
                                ))}

                            </tbody>
                        </table>

                    </div>
                )}

            </div>

            {/* Create / Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

                    <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">

                        {/* Modal Header */}
                        <div className="flex items-center justify-between border-b border-slate-200 p-5">

                            <div>
                                <h2 className="text-lg font-bold text-slate-800">
                                    {editLesson ? "Edit Lesson" : "Add New Lesson"}
                                </h2>

                                <p className="mt-1 text-xs text-slate-500">
                                    Enter the lesson information below
                                </p>
                            </div>

                            <button
                                onClick={() => setShowModal(false)}
                                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                            >
                                <X size={20} />
                            </button>

                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4 p-5">

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Lesson Title *
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="Enter lesson title"
                                    required
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="3"
                                    placeholder="Enter lesson description"
                                    className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Video URL
                                </label>

                                <input
                                    type="url"
                                    name="videoUrl"
                                    value={formData.videoUrl}
                                    onChange={handleChange}
                                    placeholder="https://example.com/video"
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Lesson Position *
                                </label>

                                <input
                                    type="number"
                                    name="position"
                                    value={formData.position}
                                    onChange={handleChange}
                                    min="1"
                                    required
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                />
                            </div>

                            {/* Modal Actions */}
                            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">

                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
                                >
                                    {saving
                                        ? "Saving..."
                                        : editLesson
                                            ? "Update Lesson"
                                            : "Create Lesson"
                                    }
                                </button>

                            </div>

                        </form>

                    </div>

                </div>
            )}

        </div>
    );
}

export default AdminLessons;
