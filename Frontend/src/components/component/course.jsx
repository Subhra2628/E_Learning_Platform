


import { useEffect, useState } from "react";
import { useParams } from "react-router";
import api from "../../API_Interceptors/axios_instance";
import FilterCourse from "../Course_pages_list/course_filter";
import CourseCategories from "../Course_pages_list/course_category";
import BuyNowButton from "../../Buy_Now/buy_now";
import { useNavigate } from "react-router";
function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Modal state
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [lessonsLoading, setLessonsLoading] = useState(false);

  const { categoryId } = useParams();
const navigate=useNavigate();
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError("");

        const response = categoryId
          ? await api.get(`/courses/category/${categoryId}`)
          : await api.get("/course/all");

        setCourses(response.data.courses || []);
      } catch (err) {
        console.error("Fetch Courses Error:", err);
        setError(err.response?.data?.message || "Unable to load courses");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [categoryId]);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCourse(null);
    };
    if (selectedCourse) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCourse]);


const handleOpenCourse = async (course) => {
  setSelectedCourse(course);
  setLessons([]);
  setLessonsLoading(true);

  try {
    const response = await api.get(
      `/lessons/course/${course.id}`
    );

    if (response.data.success) {
      setLessons(response.data.lessons || []);
    }

  } catch (err) {
    console.error("Fetch Lessons Error:", err);
    setLessons([]);
  } finally {
    setLessonsLoading(false);
  }
};
const handleBuyNow = async (course) => {
    try {
        const response = await api.post(`/enrollment/course/${course.id}`, {
            courseId: course.id
        });

        if (response.data.success) {
            // Navigate to course learning page
            navigate(`/my-learning/${course.id}`);
        }

    } catch (error) {
        console.error(error);
    }
};
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm font-medium text-indigo-600">Loading courses...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600">
          {error}
        </p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/40 to-slate-100 px-4 py-10 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            Explore Our Courses
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Discover curated courses and level up your skills.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          {/* Left Sidebar */}
          <aside className="h-fit rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-sm">
            <CourseCategories setCourses={setCourses} />
            <div className="my-4 border-t border-slate-100" />
            <FilterCourse setCourses={setCourses} />
          </aside>

          {/* Right Side - Courses Grid */}
          <section className="lg:col-span-3">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">
                All Courses{" "}
                <span className="ml-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                  {courses.length}
                </span>
              </h2>
            </div>

            {courses.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                No courses available.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {courses.map((course) => (
                  <div
                    key={course.id}
                    onClick={() => handleOpenCourse(course)}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md hover:shadow-indigo-100/60"
                  >
                    {/* Thumbnail */}
                    <div className="relative h-36 w-full overflow-hidden bg-slate-100">
                      <img
                        src={`http://localhost:5173${course.thumbnail}`}
                        alt={course.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {course.category?.name && (
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 shadow-sm backdrop-blur-sm">
                          {course.category.name}
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-3.5">
                      <h3 className="line-clamp-1 text-sm font-semibold text-slate-900 group-hover:text-indigo-600">
                        {course.title}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                        {course.description}
                      </p>

                      {/* Footer */}
                      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
                        <span className="text-base font-bold text-indigo-600">
                          ₹{course.price}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenCourse(course);
                          }}
                          className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 transition-colors group-hover:bg-indigo-600 group-hover:text-white"
                        >
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Course Details & Lessons Modal */}
      {selectedCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header with Banner */}
            <div className="relative h-48 w-full shrink-0 bg-slate-100">
              <img
                src={`http://localhost:5173${selectedCourse.thumbnail}`}
                alt={selectedCourse.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent" />

              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm backdrop-blur-sm transition hover:bg-white"
              >
                ✕
              </button>

              <div className="absolute bottom-4 left-6 right-6">
                {selectedCourse.category?.name && (
                  <span className="inline-block rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    {selectedCourse.category.name}
                  </span>
                )}
                <h2 className="mt-1.5 text-xl font-bold text-white md:text-2xl">
                  {selectedCourse.title}
                </h2>
              </div>
            </div>

            {/* Scrollable Body: Description + Lessons */}
            <div className="flex-1 overflow-y-auto p-6">
              <p className="text-sm leading-relaxed text-slate-600">
                {selectedCourse.description}
              </p>

              {/* Lessons List */}
              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
                  <h3 className="text-base font-bold text-slate-900">
                    Course Lessons
                  </h3>
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                    {lessons.length} {lessons.length === 1 ? "Lesson" : "Lessons"}
                  </span>
                </div>

                {lessonsLoading ? (
                  <div className="space-y-2.5">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="h-12 animate-pulse rounded-xl bg-slate-100"
                      />
                    ))}
                  </div>
                ) : lessons.length === 0 ? (
                  <p className="rounded-xl bg-slate-50 py-6 text-center text-sm text-slate-500">
                    No lessons available for this course yet.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100 rounded-xl border border-slate-100">
                    {lessons.map((lesson, index) => (
                      <div
                        key={lesson.id || index}
                        className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-slate-50"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xs font-bold text-indigo-600">
                            {index + 1}
                          </span>
                          <div>
                            <p className="text-sm font-medium text-slate-800">
                              {lesson.title}
                            </p>
                            {lesson.description && (
                              <p className="line-clamp-1 text-xs text-slate-500">
                                {lesson.description}
                              </p>
                            )}
                          </div>
                        </div>

                        {lesson.duration && (
                          <span className="shrink-0 text-xs font-medium text-slate-400">
                            {lesson.duration}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Sticky Footer: Price + Buy Button */}
            <div className="flex shrink-0 items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-4">
              <div>
                <p className="text-xs font-medium text-slate-500">Course Price</p>
                <p className="text-2xl font-bold text-indigo-600">
                  ₹{selectedCourse.price}
                </p>
              </div>

             <BuyNowButton
    course={selectedCourse}
    onBuyNow={handleBuyNow}
/>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Courses;
