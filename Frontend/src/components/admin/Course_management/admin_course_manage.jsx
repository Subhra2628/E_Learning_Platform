
import { useEffect, useState } from "react";
import adminApi from "../../../API_Interceptors/admin_api_interceptors";

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  BookOpen,
  X,
  RefreshCw,
  Image as ImageIcon,
} from "lucide-react";

function AdminCourses() {
  // Store all courses
  const [courses, setCourses] = useState([]);

  // Loading states
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Search
  const [search, setSearch] = useState("");

  // Modal
  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  // Messages
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Form data
  const initialForm = {
    title: "",
    description: "",
    price: "",
    thumbnail: "",
    categoryId: "",
  };

  const [formData, setFormData] = useState(initialForm);

  // GET ALL COURSES
  const fetchCourses = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const response = await adminApi.get("/get_all_course");

      if (response.data.success) {
        setCourses(response.data.All_course || []);
      } else {
        setErrorMessage(
          response.data.message || "Unable to fetch courses"
        );
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
        "Failed to load courses"
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch courses when component loads
  useEffect(() => {
    fetchCourses();
  }, []);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // OPEN CREATE MODAL
  const handleCreate = () => {
    setEditingCourse(null);
    setFormData(initialForm);
    setErrorMessage("");
    setShowModal(true);
  };

  // OPEN EDIT MODAL
  const handleEdit = (course) => {
    setEditingCourse(course);

    setFormData({
      title: course.title || "",
      description: course.description || "",
      price: String(course.price ?? ""),
      thumbnail: course.thumbnail || "",
      categoryId: String(course.categoryId || ""),
    });

    setErrorMessage("");
    setShowModal(true);
  };

  // CLOSE MODAL
  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setEditingCourse(null);
    setFormData(initialForm);
    setErrorMessage("");
  };

  // CREATE OR UPDATE COURSE
  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    const courseData = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      thumbnail: formData.thumbnail.trim() || null,
      categoryId: Number(formData.categoryId),
    };

    if (
      !courseData.title ||
      !courseData.description ||
      !courseData.categoryId ||
      !Number.isFinite(courseData.price) ||
      courseData.price < 0
    ) {
      setErrorMessage("Please enter valid course information.");
      return;
    }

    try {
      setSaving(true);

      let response;

      if (editingCourse) {
        // UPDATE COURSE
        response = await adminApi.put(
          `/update/course/${editingCourse.id}`,
          courseData
        );
      } else {
        // CREATE COURSE
        response = await adminApi.post(
          "/create_course",
          courseData
        );
      }

      if (response.data.success) {
        setSuccessMessage(
          editingCourse
            ? "Course updated successfully."
            : "Course created successfully."
        );

        closeModal();
        await fetchCourses();
      } else {
        setErrorMessage(
          response.data.message || "Operation failed."
        );
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // DELETE COURSE
  const handleDelete = async (courseId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmed) return;

    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await adminApi.delete(
        `/delete/course/${courseId}`
      );

      if (response.data.success) {
        setSuccessMessage("Course deleted successfully.");

        // Remove deleted course from current state
        setCourses((previous) =>
          previous.filter((course) => course.id !== courseId)
        );
      } else {
        setErrorMessage(
          response.data.message || "Unable to delete course."
        );
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
        "Failed to delete course."
      );
    }
  };

  // SEARCH COURSES
  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 p-5 sm:p-8">

      {/* PAGE HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
            Management
          </p>

          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Course Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Create, update, view and manage all your courses.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreate}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={19} />
          Add New Course
        </button>

      </div>

      {/* SUCCESS MESSAGE */}
      {successMessage && (
        <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
          {successMessage}
        </div>
      )}

      {/* ERROR MESSAGE */}
      {errorMessage && !showModal && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      {/* COURSE STATISTICS */}
      <div className="mb-7 grid gap-4 sm:grid-cols-2">

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <BookOpen size={25} />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Total Courses
            </p>

            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
              {courses.length}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
            <ImageIcon size={25} />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Displayed Courses
            </p>

            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
              {filteredCourses.length}
            </h2>
          </div>
        </div>

      </div>

      {/* COURSE TABLE CONTAINER */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* SEARCH HEADER */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">

          <div>
            <h2 className="font-bold text-slate-900">
              All Courses
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Manage your available learning courses.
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
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 sm:w-64"
              />
            </div>

            <button
              type="button"
              onClick={fetchCourses}
              disabled={loading}
              title="Refresh courses"
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                size={19}
                className={loading ? "animate-spin" : ""}
              />
            </button>

          </div>

        </div>

        {/* COURSE LIST */}
        {loading ? (

          <div className="flex min-h-64 items-center justify-center">
            <RefreshCw
              size={28}
              className="animate-spin text-blue-600"
            />
          </div>

        ) : filteredCourses.length === 0 ? (

          <div className="flex min-h-64 flex-col items-center justify-center p-6 text-center">

            <BookOpen size={40} className="text-slate-300" />

            <h3 className="mt-4 font-bold text-slate-700">
              No courses found
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Try another search or create a new course.
            </p>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full min-w-[750px] text-left">

              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">

                <tr>
                  <th className="px-6 py-4">Course</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Admin</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>

              </thead>

              <tbody className="divide-y divide-slate-100">

                {filteredCourses.map((course) => (

                  <tr
                    key={course.id}
                    className="transition hover:bg-slate-50"
                  >

                    {/* COURSE */}
                    <td className="px-6 py-4">

                      <div className="flex items-center gap-3">

                        {course.thumbnail ? (
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="h-12 w-16 rounded-lg border border-slate-200 object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                            <BookOpen size={22} />
                          </div>
                        )}

                        <div className="max-w-xs">
                          <p className="font-bold text-slate-800">
                            {course.title}
                          </p>

                          <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                            {course.description}
                          </p>
                        </div>

                      </div>

                    </td>

                    {/* CATEGORY */}
                    <td className="px-6 py-4">
                      <span className="rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
                        {course.category?.name || "Unknown"}
                      </span>
                    </td>

                    {/* PRICE */}
                    <td className="px-6 py-4 text-sm font-bold text-slate-800">
                      ₹{Number(course.price).toFixed(2)}
                    </td>

                    {/* ADMIN */}
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {course.admin?.name || "Admin"}
                    </td>

                    {/* ACTIONS */}
                    <td className="px-6 py-4">

                      <div className="flex items-center justify-center gap-2">

                        <button
                          type="button"
                          onClick={() => handleEdit(course)}
                          title="Edit course"
                          className="rounded-lg bg-blue-50 p-2.5 text-blue-600 transition hover:bg-blue-100"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(course.id)}
                          title="Delete course"
                          className="rounded-lg bg-red-50 p-2.5 text-red-600 transition hover:bg-red-100"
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

        {/* TABLE FOOTER */}
        <div className="border-t border-slate-100 px-6 py-4 text-xs text-slate-500">
          Showing {filteredCourses.length} of {courses.length} courses
        </div>

      </div>

      {/* CREATE / EDIT MODAL */}
      {showModal && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">

          <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-2xl">

            {/* MODAL HEADER */}
            <div className="flex items-center justify-between border-b border-slate-100 p-5">

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {editingCourse ? "Update Course" : "Create New Course"}
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Enter the course information below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={21} />
              </button>

            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-4 p-5">

              {errorMessage && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {errorMessage}
                </div>
              )}

              {/* TITLE */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Course Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter course title"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter course description"
                  rows={4}
                  required
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* PRICE AND CATEGORY */}
              <div className="grid gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Price (₹)
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Enter price"
                    min="0"
                    step="0.01"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Category ID
                  </label>

                  <input
                    type="number"
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleChange}
                    placeholder="Enter category ID"
                    min="1"
                    step="1"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

              </div>

              {/* THUMBNAIL */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Thumbnail URL (Optional)
                </label>

                <input
                  type="text"
                  name="thumbnail"
                  value={formData.thumbnail}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* SUBMIT */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingCourse
                      ? "Update Course"
                      : "Create Course"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminCourses;
