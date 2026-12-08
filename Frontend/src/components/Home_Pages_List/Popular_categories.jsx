import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import api from "../../API_Interceptors/axios_instance";
import {
  Code2,
  Palette,
  Briefcase,
  BarChart3,
  Megaphone,
  Cpu,
  Camera,
  Music,
  HeartPulse,
  BookOpen,
  ArrowRight,
  LayoutGrid,
  X,
  AlertCircle,
} from "lucide-react";

// Rotating soft color palettes for visual variety
const CARD_THEMES = [
  { bg: "bg-blue-50", text: "text-blue-600", hoverBg: "group-hover:bg-blue-600" },
  { bg: "bg-emerald-50", text: "text-emerald-600", hoverBg: "group-hover:bg-emerald-600" },
  { bg: "bg-violet-50", text: "text-violet-600", hoverBg: "group-hover:bg-violet-600" },
  { bg: "bg-amber-50", text: "text-amber-600", hoverBg: "group-hover:bg-amber-600" },
  { bg: "bg-rose-50", text: "text-rose-600", hoverBg: "group-hover:bg-rose-600" },
  { bg: "bg-cyan-50", text: "text-cyan-600", hoverBg: "group-hover:bg-cyan-600" },
  { bg: "bg-indigo-50", text: "text-indigo-600", hoverBg: "group-hover:bg-indigo-600" },
];

const getCategoryIcon = (name = "") => {
  const lower = name.toLowerCase();
  if (lower.includes("web") || lower.includes("dev") || lower.includes("code") || lower.includes("program")) return Code2;
  if (lower.includes("design") || lower.includes("ui") || lower.includes("art")) return Palette;
  if (lower.includes("business") || lower.includes("finance") || lower.includes("manage")) return Briefcase;
  if (lower.includes("data") || lower.includes("analytics") || lower.includes("science")) return BarChart3;
  if (lower.includes("market") || lower.includes("seo") || lower.includes("sales")) return Megaphone;
  if (lower.includes("ai") || lower.includes("machine") || lower.includes("tech")) return Cpu;
  if (lower.includes("photo") || lower.includes("video")) return Camera;
  if (lower.includes("music") || lower.includes("audio")) return Music;
  if (lower.includes("health") || lower.includes("fitness")) return HeartPulse;
  return BookOpen;
};

const PopularCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAllModal, setShowAllModal] = useState(false);

  const navigate = useNavigate();

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/all/categories");

      if (response.data.success) {
        setCategories(response.data.categories || []);
      }
    } catch (err) {
      console.error("Category Fetch Error:", err);
      setError(err.response?.data?.message || "Unable to load categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCategoryClick = (categoryId) => {
    setShowAllModal(false);
    navigate(`/categories/${categoryId}`);
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 px-4 sm:px-6 lg:px-8">
      {/* Subtle top decorative glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full bg-blue-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <span className="inline-flex items-center rounded-full bg-blue-100/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 ring-1 ring-inset ring-blue-600/15">
            Explore Learning
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Popular Categories
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            Explore curated subjects and discover hands-on courses designed to
            help you build career-ready skills.
          </p>
        </div>

        {/* Skeleton Loading State */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse rounded-2xl border border-slate-200/80 bg-white p-6"
              >
                <div className="mb-5 h-12 w-12 rounded-xl bg-slate-200" />
                <div className="mb-3 h-5 w-2/3 rounded bg-slate-200" />
                <div className="mb-2 h-3.5 w-full rounded bg-slate-100" />
                <div className="h-3.5 w-4/5 rounded bg-slate-100" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="mx-auto max-w-md rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
            <AlertCircle className="mx-auto mb-3 h-10 w-10 text-red-500" />
            <p className="text-sm font-medium text-slate-800">{error}</p>
            <button
              onClick={fetchCategories}
              className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Categories Grid (7 Categories + 1 "View All" Card = 8) */}
        {!loading && !error && categories.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.slice(9, 17).map((category, index) => {
              const Icon = getCategoryIcon(category.name);
              const theme = CARD_THEMES[index % CARD_THEMES.length];

              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 text-left shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5"
                >
                  <div>
                    {/* Icon Badge */}
                    <div
                      className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${theme.bg} ${theme.text} ${theme.hoverBg} group-hover:text-white`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="mb-2 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                      {category.name}
                    </h3>

                    <p className="line-clamp-2 text-sm leading-relaxed text-slate-500">
                      {category.description || "Explore structured courses in this category."}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                    <span>Explore courses</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}


          </div>
        )}

        {/* Empty State */}
        {!loading && !error && categories.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white py-12 text-center">
            <BookOpen className="mx-auto mb-3 h-10 w-10 text-slate-400" />
            <p className="text-slate-500">No categories available yet.</p>
          </div>
        )}
      </div>

      {/* All Categories Modal */}
      {showAllModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
          onClick={() => setShowAllModal(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  All Categories ({categories.length})
                </h3>
                <p className="text-sm text-slate-500">
                  Select a category to browse its courses.
                </p>
              </div>

              <button
                onClick={() => setShowAllModal(false)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category, index) => {
                const Icon = getCategoryIcon(category.name);
                const theme = CARD_THEMES[index % CARD_THEMES.length];

                return (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryClick(category.id)}
                    className="group flex items-start gap-3.5 rounded-xl border border-slate-200 p-4 text-left transition hover:border-blue-400 hover:bg-blue-50/40"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${theme.bg} ${theme.text} ${theme.hoverBg} group-hover:text-white`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                      <h4 className="truncate font-semibold text-slate-900 group-hover:text-blue-600">
                        {category.name}
                      </h4>
                      <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                        {category.description || "View available courses"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PopularCategories;
