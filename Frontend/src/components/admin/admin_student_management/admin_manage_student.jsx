
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";

import adminApi from "../../../API_Interceptors/admin_api_interceptors";

import {
  Users,
  Search,
  BookOpen,
  MessageSquare,
  Eye,
  RefreshCw,
  X,
  Mail,
  CalendarDays,
  LoaderCircle,
  GraduationCap,
  AlertCircle,
  ChevronRight,
} from "lucide-react";

function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  // Fetch all students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await adminApi.get("/admin/students");

      setStudents(response.data.students || []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to fetch students"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Search students by name or email
  const filteredStudents = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return students.filter((student) => {
      return (
        student.name.toLowerCase().includes(searchValue) ||
        student.email.toLowerCase().includes(searchValue)
      );
    });
  }, [students, search]);

  // Calculate dashboard statistics
  const totalEnrollments = students.reduce(
    (total, student) =>
      total + (student._count?.enrollments || 0),
    0
  );

  const totalReviews = students.reduce(
    (total, student) =>
      total + (student._count?.reviews || 0),
    0
  );

  // Fetch individual student details
  const handleViewStudent = async (studentId) => {
    try {
      setDetailsLoading(true);
      setSelectedStudent(null);

      const response = await adminApi.get(
        `/admin/student/${studentId}`
      );

      setSelectedStudent(response.data.student);

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to fetch student details"
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* PAGE HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <Link to="/admin/dashboard" className="hover:text-blue-600">
              Dashboard
            </Link>

            <ChevronRight size={15} />

            <span className="font-medium text-slate-700">
              Students
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Student Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage and monitor all registered students.
          </p>
        </div>

        <button
          onClick={fetchStudents}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>

      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {/* STATISTICS */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Students
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {students.length}
              </h2>
            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Users size={25} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Enrollments
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {totalEnrollments}
              </h2>
            </div>

            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <BookOpen size={25} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Reviews
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {totalReviews}
              </h2>
            </div>

            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <MessageSquare size={25} />
            </div>
          </div>
        </div>

      </div>

      {/* STUDENT TABLE */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* TABLE HEADER */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center">

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              All Students
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {filteredStudents.length} students found
            </p>
          </div>

          {/* SEARCH */}
          <div className="relative w-full sm:max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or email..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

        </div>

        {/* TABLE CONTENT */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[750px] text-left">

            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">

                <th className="px-6 py-4">Student</th>

                <th className="px-6 py-4">Email</th>

                <th className="px-6 py-4">Enrollments</th>

                <th className="px-6 py-4">Reviews</th>

                <th className="px-6 py-4">Joined Date</th>

                <th className="px-6 py-4 text-right">Action</th>

              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {loading ? (
                <tr>
                  <td colSpan="6" className="py-16 text-center">
                    <LoaderCircle
                      size={30}
                      className="mx-auto animate-spin text-blue-600"
                    />

                    <p className="mt-3 text-sm text-slate-500">
                      Loading students...
                    </p>
                  </td>
                </tr>

              ) : filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-16 text-center">
                    <Users
                      size={35}
                      className="mx-auto text-slate-300"
                    />

                    <p className="mt-3 font-semibold text-slate-700">
                      No students found
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Try another search keyword.
                    </p>
                  </td>
                </tr>

              ) : (
                filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="transition hover:bg-slate-50"
                  >

                    {/* STUDENT NAME */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                          {student.name?.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <p className="font-semibold text-slate-800">
                            {student.name}
                          </p>

                          <p className="text-xs text-slate-400">
                            ID: #{student.id}
                          </p>
                        </div>

                      </div>
                    </td>

                    {/* EMAIL */}
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {student.email}
                    </td>

                    {/* ENROLLMENTS */}
                    <td className="px-6 py-4">
                      <span className="rounded-lg bg-violet-50 px-3 py-1.5 text-sm font-semibold text-violet-700">
                        {student._count?.enrollments || 0}
                      </span>
                    </td>

                    {/* REVIEWS */}
                    <td className="px-6 py-4">
                      <span className="rounded-lg bg-amber-50 px-3 py-1.5 text-sm font-semibold text-amber-700">
                        {student._count?.reviews || 0}
                      </span>
                    </td>

                    {/* JOINED DATE */}
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {formatDate(student.createdAt)}
                    </td>

                    {/* ACTION */}
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleViewStudent(student.id)}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-100"
                      >
                        <Eye size={16} />
                        View
                      </button>
                    </td>

                  </tr>
                ))
              )}

            </tbody>
          </table>

        </div>

      </div>

      {/* STUDENT DETAILS MODAL */}
      {(selectedStudent || detailsLoading) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          onClick={() => {
            if (!detailsLoading) setSelectedStudent(null);
          }}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {detailsLoading ? (
              <div className="flex flex-col items-center justify-center py-24">
                <LoaderCircle
                  size={35}
                  className="animate-spin text-blue-600"
                />

                <p className="mt-3 text-sm text-slate-500">
                  Loading student details...
                </p>
              </div>

            ) : selectedStudent && (
              <>

                {/* MODAL HEADER */}
                <div className="flex items-center justify-between border-b border-slate-200 p-5">

                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Student Details
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Student ID: #{selectedStudent.id}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedStudent(null)}
                    className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                  >
                    <X size={21} />
                  </button>

                </div>

                <div className="space-y-6 p-6">

                  {/* PROFILE */}
                  <div className="flex items-center gap-4">

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-2xl font-bold text-blue-700">
                      {selectedStudent.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {selectedStudent.name}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {selectedStudent.email}
                      </p>
                    </div>

                  </div>

                  {/* PROFILE INFORMATION */}
                  <div className="grid gap-4 sm:grid-cols-2">

                    <div className="rounded-xl bg-slate-50 p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
                        <Mail size={16} />
                        Email Address
                      </div>

                      <p className="break-all text-sm font-semibold text-slate-800">
                        {selectedStudent.email}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
                        <CalendarDays size={16} />
                        Registration Date
                      </div>

                      <p className="text-sm font-semibold text-slate-800">
                        {formatDate(selectedStudent.createdAt)}
                      </p>
                    </div>

                  </div>

                  {/* STATISTICS */}
                  <div className="grid grid-cols-3 gap-3">

                    <div className="rounded-xl border border-slate-200 p-3 text-center">
                      <BookOpen className="mx-auto text-violet-600" size={21} />

                      <p className="mt-2 text-xl font-bold text-slate-900">
                        {selectedStudent._count?.enrollments || 0}
                      </p>

                      <p className="text-xs text-slate-500">
                        Enrollments
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 p-3 text-center">
                      <MessageSquare className="mx-auto text-amber-600" size={21} />

                      <p className="mt-2 text-xl font-bold text-slate-900">
                        {selectedStudent._count?.reviews || 0}
                      </p>

                      <p className="text-xs text-slate-500">
                        Reviews
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 p-3 text-center">
                      <GraduationCap className="mx-auto text-blue-600" size={21} />

                      <p className="mt-2 text-xl font-bold text-slate-900">
                        {selectedStudent._count?.quizAttempts || 0}
                      </p>

                      <p className="text-xs text-slate-500">
                        Quiz Attempts
                      </p>
                    </div>

                  </div>

                  {/* ENROLLED COURSES */}
                  <div>
                    <h3 className="mb-3 font-bold text-slate-900">
                      Enrolled Courses
                    </h3>

                    {selectedStudent.enrollments?.length > 0 ? (
                      <div className="space-y-2">

                        {selectedStudent.enrollments.map((enrollment) => (
                          <div
                            key={enrollment.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3"
                          >
                            <div>
                              <p className="text-sm font-semibold text-slate-800">
                                {enrollment.course?.title}
                              </p>

                              <p className="mt-1 text-xs text-slate-500">
                                Enrolled: {formatDate(enrollment.enrolledAt)}
                              </p>
                            </div>

                            <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                              {enrollment.status}
                            </span>
                          </div>
                        ))}

                      </div>
                    ) : (
                      <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                        This student has not enrolled in any courses.
                      </p>
                    )}
                  </div>

                  {/* STUDENT REVIEWS */}
                  <div>
                    <h3 className="mb-3 font-bold text-slate-900">
                      Student Reviews
                    </h3>

                    {selectedStudent.reviews?.length > 0 ? (
                      <div className="space-y-3">

                        {selectedStudent.reviews.map((review) => (
                          <div
                            key={review.id}
                            className="rounded-xl border border-slate-200 p-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-sm font-semibold text-slate-800">
                                {review.course?.title}
                              </p>

                              <span className="text-sm font-semibold text-amber-600">
                                {review.rating}/5
                              </span>
                            </div>

                            <p className="mt-2 text-sm leading-6 text-slate-600">
                              {review.comment || "No written comment."}
                            </p>

                            <p className="mt-2 text-xs text-slate-400">
                              {formatDate(review.createdAt)}
                            </p>
                          </div>
                        ))}

                      </div>
                    ) : (
                      <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                        This student has not submitted any reviews.
                      </p>
                    )}
                  </div>

                </div>

              </>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

export default AdminStudents;
