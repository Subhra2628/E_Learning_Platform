import { useEffect, useState } from "react";
import api from "../../API_Interceptors/axios_instance";

function CourseCategories({ setCourses }) {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get("/all/categories");
        setCategories(response.data.categories || []);
      } catch (error) {
        console.error("Fetch Categories Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleAllCoursesClick = async () => {
    try {
      setSelectedCategory("");
      const response = await api.get("/course/all");
      setCourses(response.data.courses || []);
    } catch (error) {
      console.error("Fetch Courses Error:", error);
    }
  };

  const handleCategoryClick = async (categoryId) => {
    try {
      setSelectedCategory(categoryId);
      const response = await api.get(`/courses/category/${categoryId}`);
      setCourses(response.data.courses || []);
    } catch (error) {
      console.error("Category Filter Error:", error);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
          Categories
        </h2>
        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-600">
          {categories.length + 1}
        </span>
      </div>

      {/* Category List */}
      <div className="flex flex-col gap-1">
        <button
          type="button"
          onClick={handleAllCoursesClick}
          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
            selectedCategory === ""
              ? "bg-indigo-600 text-white shadow-sm"
              : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
          }`}
        >
          <span>All Courses</span>
          {selectedCategory === "" && (
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
          )}
        </button>

        {loading ? (
          <div className="mt-1 space-y-1.5">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-9 w-full animate-pulse rounded-lg bg-slate-100"
              />
            ))}
          </div>
        ) : (
          categories.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryClick(category.id)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
                }`}
              >
                <span className="truncate">{category.name}</span>
                {isActive && (
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

export default CourseCategories;
