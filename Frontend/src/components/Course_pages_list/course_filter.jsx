
import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import api from "../../API_Interceptors/axios_instance";

function FilterCourse({ setCourses }) {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFilter = async () => {
    if (minPrice === "" || maxPrice === "") {
      setError("Please enter both minimum and maximum prices.");
      return;
    }

    if (Number(minPrice) < 0 || Number(maxPrice) < 0 ||
        Number(minPrice) > Number(maxPrice)) {
      setError("Please enter a valid price range.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.get("/course/filter", {
        params: {
          minPrice,
          maxPrice,
        },
      });

      setCourses(response.data.courses);
    } catch (err) {
      console.error("Filter Courses Error:", err);
      setError(
        err.response?.data?.message || "Unable to filter courses."
      );
    } finally {
      setLoading(false);
    }
  };
//clear filter
const handleClearFilter = async () => {
  try {
    setLoading(true);
    setError("");

    // Reset input fields
    setMinPrice("");
    setMaxPrice("");

    // Fetch all courses
    const response = await api.get("/course/all");

    // Update parent state
    setCourses(response.data.courses || []);

  } catch (err) {
    console.error("Clear Filter Error:", err);
    setError("Unable to reset courses.");
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-5 flex items-center gap-2">
        <SlidersHorizontal size={20} className="text-blue-600" />
        <h2 className="text-lg font-semibold text-slate-900">
          Filter by Price
        </h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Minimum Price (₹)
          </label>
          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Enter minimum price"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Maximum Price (₹)
          </label>
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Enter maximum price"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {error && (
          <p className="text-sm text-red-500">{error}</p>
        )}

        <button
          type="button"
          onClick={handleFilter}
          disabled={loading}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Filtering..." : "Filter Courses"}
        </button>
        <button
  type="button"
  onClick={handleClearFilter}
  disabled={loading}
  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
>
  Clear Filter
</button>
      </div>
    </div>
  );
}

export default FilterCourse;
