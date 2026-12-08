
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import api from "../../API_Interceptors/axios_instance";

const ICON_STYLES = [
  {
    bg: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
    path: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
  },
  {
    bg: "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
    path: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01",
  },
  {
    bg: "bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white",
    path: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  },
  {
    bg: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
    path: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    bg: "bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white",
    path: "M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z",
  },
  {
    bg: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
    path: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
  },
  {
    bg: "bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white",
    path: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z",
  },
  {
    bg: "bg-fuchsia-50 text-fuchsia-600 group-hover:bg-fuchsia-600 group-hover:text-white",
    path: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
  },
];

function getCategoryStyle(name = "", index = 0) {
  const lower = name.toLowerCase();

  if (lower.includes("web") || lower.includes("dev") || lower.includes("code") || lower.includes("program")) return ICON_STYLES[0];
  if (lower.includes("design") || lower.includes("ui") || lower.includes("art")) return ICON_STYLES[1];
  if (lower.includes("data") || lower.includes("analytics") || lower.includes("math")) return ICON_STYLES[2];
  if (lower.includes("business") || lower.includes("finance") || lower.includes("manage")) return ICON_STYLES[3];
  if (lower.includes("market") || lower.includes("seo") || lower.includes("sales")) return ICON_STYLES[4];
  if (lower.includes("mobile") || lower.includes("app") || lower.includes("android") || lower.includes("ios")) return ICON_STYLES[5];
  if (lower.includes("cloud") || lower.includes("devops") || lower.includes("server")) return ICON_STYLES[6];
  if (lower.includes("ai") || lower.includes("ml") || lower.includes("science")) return ICON_STYLES[7];

  return ICON_STYLES[index % ICON_STYLES.length];
}

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);

  const navigate = useNavigate();

  // Fetch all categories initially
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get("/all/categories");
        setCategories(response.data.categories || []);
      } catch (error) {
        console.error("Category fetching error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Search categories through backend API
  useEffect(() => {
    const name = searchQuery.trim();

    if (!name) {
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setSearchLoading(true);

        const response = await api.get("/category/search", {
          params: { name },
        });

        setCategories(response.data.categories || []);
      } catch (error) {
        console.error("Category search error:", error);
        setCategories([]);
      } finally {
        setSearchLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Navigate to selected category
  const handleCategoryClick = (categoryId) => {
    navigate(`/courses/category/${categoryId}`);
  };

  // Clear search and fetch all categories again
  const handleClearSearch = async () => {
    setSearchQuery("");

    try {
      setLoading(true);

      const response = await api.get("/all/categories");
      setCategories(response.data.categories || []);
    } catch (error) {
      console.error("Category fetching error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/40 to-violet-50/40 px-4 py-12 md:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Header + Search Bar */}
        <div className="mb-10 flex flex-col justify-between gap-6 rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm md:flex-row md:items-center md:p-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
              All Topics • {categories.length}
            </span>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              Browse All Categories
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              Pick a category to explore courses tailored to your learning goals.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
              />
            </svg>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search categories..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading || searchLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="h-24 animate-pulse rounded-2xl border border-slate-200/70 bg-white/80 p-4"
              />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center">
            <p className="text-sm font-medium text-slate-600">
              {searchQuery
                ? `No categories found matching "${searchQuery}".`
                : "No categories available right now."}
            </p>

            {searchQuery && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="mt-3 rounded-lg bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-100"
              >
                Reset Search
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {categories.map((category, index) => {
              const style = getCategoryStyle(category.name, index);

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleCategoryClick(category.id)}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md hover:shadow-indigo-100/70"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl transition-colors duration-200 ${style.bg}`}
                  >
                    {category.image ? (
                      <img
                        src={`http://localhost:5173${category.image}`}
                        alt={category.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d={style.path}
                        />
                      </svg>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2 className="truncate text-sm font-semibold text-slate-900 group-hover:text-indigo-700">
                      {category.name}
                    </h2>

                    <p className="mt-0.5 text-xs text-slate-500">
                      {category.courseCount !== undefined
                        ? `${category.courseCount} courses`
                        : "Explore courses"}
                    </p>
                  </div>

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 shrink-0 text-slate-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-indigo-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

export default Categories;
