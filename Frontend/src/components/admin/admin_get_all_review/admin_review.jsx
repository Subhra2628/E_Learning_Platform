
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";

import adminApi from "../../../API_Interceptors/admin_api_interceptors";

import {
  MessageSquare,
  Globe,
  GraduationCap,
  Search,
  RefreshCw,
  Star,
  CalendarDays,
  User,
  BookOpen,
  ChevronRight,
  LoaderCircle,
  AlertCircle,
  MessageCircle,
} from "lucide-react";

function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");
  const [sourceFilter, setSourceFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all reviews
  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await adminApi.get("/admin/reviews");

      setReviews(response.data.reviews || []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to fetch reviews"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Calculate statistics
  const totalReviews = reviews.length;

  const websiteReviews = reviews.filter(
    (review) => review.source === "Website Review"
  ).length;

  const studentReviews = reviews.filter(
    (review) => review.source === "Student Review"
  ).length;

  const averageRating =
    totalReviews > 0
      ? (
          reviews.reduce(
            (total, review) => total + review.rating,
            0
          ) / totalReviews
        ).toFixed(1)
      : "0.0";

  // Search and filter
  const filteredReviews = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return reviews.filter((review) => {
      const matchesSearch =
        review.name?.toLowerCase().includes(searchValue) ||
        review.email?.toLowerCase().includes(searchValue) ||
        review.comment?.toLowerCase().includes(searchValue) ||
        review.course?.title?.toLowerCase().includes(searchValue);

      const matchesSource =
        sourceFilter === "All" ||
        review.source === sourceFilter;

      return matchesSearch && matchesSource;
    });
  }, [reviews, search, sourceFilter]);

  // Format date
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Rating stars
  const RatingStars = ({ rating }) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={15}
            className={
              star <= rating
                ? "fill-amber-400 text-amber-400"
                : "text-slate-200"
            }
          />
        ))}

        <span className="ml-1 text-sm font-semibold text-slate-700">
          {rating}/5
        </span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <Link
              to="/admin/dashboard"
              className="transition hover:text-blue-600"
            >
              Dashboard
            </Link>

            <ChevronRight size={15} />

            <span className="font-medium text-slate-700">
              Reviews
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Review Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            View website feedback and student course reviews.
          </p>
        </div>

        <button
          onClick={fetchReviews}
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

      {/* ERROR */}
      {error && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {/* STATISTICS */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        {/* TOTAL REVIEWS */}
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

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <MessageSquare size={25} />
            </div>
          </div>
        </div>

        {/* WEBSITE REVIEWS */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Website Reviews
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {websiteReviews}
              </h2>
            </div>

            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <Globe size={25} />
            </div>
          </div>
        </div>

        {/* STUDENT REVIEWS */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Student Reviews
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {studentReviews}
              </h2>
            </div>

            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <GraduationCap size={25} />
            </div>
          </div>
        </div>

        {/* AVERAGE RATING */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Average Rating
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {averageRating}
                <span className="ml-1 text-base font-medium text-slate-400">
                  / 5
                </span>
              </h2>
            </div>

            <div className="rounded-xl bg-amber-50 p-3 text-amber-500">
              <Star size={25} className="fill-amber-400" />
            </div>
          </div>
        </div>

      </div>

      {/* REVIEW LIST */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* FILTER HEADER */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center">

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              All Reviews
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {filteredReviews.length} reviews found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            {/* SEARCH */}
            <div className="relative sm:w-64">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search reviews..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* SOURCE FILTER */}
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 outline-none focus:border-blue-500"
            >
              <option value="All">All Reviews</option>
              <option value="Website Review">Website Reviews</option>
              <option value="Student Review">Student Reviews</option>
            </select>

          </div>

        </div>

        {/* CONTENT */}
        <div className="p-5">

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <LoaderCircle
                size={35}
                className="animate-spin text-blue-600"
              />

              <p className="mt-3 text-sm text-slate-500">
                Loading reviews...
              </p>
            </div>

          ) : filteredReviews.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">

              <MessageCircle
                size={40}
                className="text-slate-300"
              />

              <h3 className="mt-4 font-semibold text-slate-800">
                No reviews found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or source filter.
              </p>

            </div>

          ) : (
            <div className="space-y-4">

              {filteredReviews.map((review, index) => (
                <div
                  key={`${review.source}-${review.id}`}
                  className="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-200 hover:shadow-sm"
                >

                  {/* REVIEW HEADER */}
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                    <div className="flex items-start gap-3">

                      {/* AVATAR */}
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                        {review.name?.charAt(0).toUpperCase() || "U"}
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900">
                          {review.name}
                        </h3>

                        {review.email && (
                          <p className="mt-1 text-xs text-slate-500">
                            {review.email}
                          </p>
                        )}

                        <div className="mt-2">
                          <RatingStars rating={review.rating} />
                        </div>
                      </div>

                    </div>

                    {/* SOURCE + DATE */}
                    <div className="flex flex-wrap items-center gap-2">

                      <span
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                          review.source === "Website Review"
                            ? "bg-violet-50 text-violet-700"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {review.source}
                      </span>

                      <span className="flex items-center gap-1.5 text-xs text-slate-500">
                        <CalendarDays size={14} />
                        {formatDate(review.createdAt)}
                      </span>

                    </div>

                  </div>

                  {/* COURSE INFORMATION */}
                  {review.course && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg bg-slate-50 p-3">

                      <BookOpen
                        size={17}
                        className="text-blue-600"
                      />

                      <span className="text-sm text-slate-500">
                        Course:
                      </span>

                      <span className="text-sm font-semibold text-slate-800">
                        {review.course.title}
                      </span>

                    </div>
                  )}

                  {/* COMMENT */}
                  <div className="mt-4">
                    <p className="text-sm leading-7 text-slate-600">
                      {review.comment || "No written comment."}
                    </p>
                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

      </div>

      <p className="mt-5 text-center text-xs text-slate-400">
        Reviews are displayed in read-only mode.
      </p>

    </div>
  );
}

export default AdminReviews;
