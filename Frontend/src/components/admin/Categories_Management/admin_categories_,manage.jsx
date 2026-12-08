
import { useEffect, useState } from "react";
import {
  Folder,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  LoaderCircle,
  RefreshCw,
  FolderOpen,
  BookOpen,
  AlertCircle,
} from "lucide-react";

import adminApi from "../../../API_Interceptors/admin_api_interceptors";

function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // GET ALL CATEGORIES
  const fetchCategories = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const response = await adminApi.get(
        "/admin_get_all_category"
      );

      if (response.data.success) {
        setCategories(response.data.categories || []);
      } else {
        setErrorMessage(
          response.data.message || "Failed to fetch categories"
        );
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
        "Unable to load categories"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // OPEN CREATE MODAL
  const openCreateModal = () => {
    setEditingCategory(null);

    setFormData({
      name: "",
      description: "",
    });

    setErrorMessage("");
    setShowModal(true);
  };

  // OPEN EDIT MODAL
  const openEditModal = (category) => {
    setEditingCategory(category);

    setFormData({
      name: category.name || "",
      description: category.description || "",
    });

    setErrorMessage("");
    setShowModal(true);
  };

  // CLOSE MODAL
  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setEditingCategory(null);

    setFormData({
      name: "",
      description: "",
    });

    setErrorMessage("");
  };

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // CREATE OR UPDATE CATEGORY
  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const description = formData.description.trim();

    if (!name) {
      setErrorMessage("Please enter category name");
      return;
    }

    try {
      setSaving(true);
      setErrorMessage("");
      setSuccessMessage("");

      const categoryData = {
        name,
        description,
      };

      let response;

      if (editingCategory) {
        // UPDATE CATEGORY
        response = await adminApi.put(
          `/category_update/${editingCategory.id}`,
          categoryData
        );
      } else {
        // CREATE CATEGORY
        response = await adminApi.post(
          "/admin_create_category",
          categoryData
        );
      }

      if (response.data.success) {
        setSuccessMessage(
          response.data.message ||
          (editingCategory
            ? "Category updated successfully"
            : "Category created successfully")
        );

        setShowModal(false);
        setEditingCategory(null);

        setFormData({
          name: "",
          description: "",
        });

        await fetchCategories();
      } else {
        setErrorMessage(
          response.data.message || "Operation failed"
        );
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
        "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  // DELETE CATEGORY
  const handleDelete = async (category) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${category.name}"?`
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(category.id);
      setErrorMessage("");
      setSuccessMessage("");

      const response = await adminApi.delete(
        `/category_delete/${category.id}`
      );

      if (response.data.success) {
        setSuccessMessage(
          response.data.message ||
          "Category deleted successfully"
        );

        await fetchCategories();
      } else {
        setErrorMessage(
          response.data.message || "Unable to delete category"
        );
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
        "Unable to delete category"
      );
    } finally {
      setDeletingId(null);
    }
  };

  // SEARCH CATEGORIES
  const filteredCategories = categories.filter((category) =>
    category.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* PAGE HEADER */}
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600">
            <Folder size={17} />
            Admin / Categories
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Category Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Create, manage and organize your course categories.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Plus size={19} />
          Add Category
        </button>

      </div>

      {/* ALERT MESSAGES */}
      {successMessage && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          <span>{successMessage}</span>

          <button
            type="button"
            onClick={() => setSuccessMessage("")}
          >
            <X size={17} />
          </button>
        </div>
      )}

      {errorMessage && !showModal && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{errorMessage}</span>

          <button
            type="button"
            onClick={() => setErrorMessage("")}
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* STATISTICS */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Categories
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {categories.length}
              </h2>
            </div>

            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <FolderOpen size={25} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Search Results
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {filteredCategories.length}
              </h2>
            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Search size={25} />
            </div>
          </div>
        </div>

      </div>

      {/* CATEGORY TABLE CONTAINER */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* TABLE HEADER */}
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              All Categories
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage your available course categories.
            </p>
          </div>

          <div className="flex gap-2">

            <div className="relative flex-1 sm:w-64">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search categories..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <button
              type="button"
              onClick={fetchCategories}
              disabled={loading}
              title="Refresh categories"
              className="rounded-xl border border-slate-200 px-3 text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
            </button>

          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[650px] text-left">

            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Created At</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {loading ? (
                <tr>
                  <td colSpan="4" className="py-16 text-center">
                    <LoaderCircle
                      size={28}
                      className="mx-auto animate-spin text-indigo-600"
                    />

                    <p className="mt-3 text-sm text-slate-500">
                      Loading categories...
                    </p>
                  </td>
                </tr>
              ) : filteredCategories.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-16 text-center">

                    <FolderOpen
                      size={35}
                      className="mx-auto text-slate-300"
                    />

                    <p className="mt-3 font-semibold text-slate-700">
                      No categories found
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Try another search or create a new category.
                    </p>

                  </td>
                </tr>
              ) : (
                filteredCategories.map((category) => (
                  <tr
                    key={category.id}
                    className="transition hover:bg-slate-50"
                  >

                    {/* CATEGORY NAME */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">

                        <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
                          <Folder size={20} />
                        </div>

                        <div>
                          <p className="font-semibold text-slate-800">
                            {category.name}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            ID: {category.id}
                          </p>
                        </div>

                      </div>
                    </td>

                    {/* DESCRIPTION */}
                    <td className="max-w-xs px-6 py-4 text-sm text-slate-600">
                      <p className="line-clamp-2">
                        {category.description || "No description provided"}
                      </p>
                    </td>

                    {/* CREATED DATE */}
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {new Date(category.createdAt).toLocaleDateString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </td>

                    {/* ACTIONS */}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">

                        <button
                          type="button"
                          onClick={() => openEditModal(category)}
                          title="Edit category"
                          className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600 transition hover:bg-indigo-100"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(category)}
                          disabled={deletingId === category.id}
                          title="Delete category"
                          className="rounded-lg bg-red-50 p-2.5 text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                        >
                          {deletingId === category.id ? (
                            <LoaderCircle
                              size={17}
                              className="animate-spin"
                            />
                          ) : (
                            <Trash2 size={17} />
                          )}
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              )}

            </tbody>
          </table>

        </div>

        {/* TABLE FOOTER */}
        <div className="border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
          Showing {filteredCategories.length} of {categories.length} categories
        </div>

      </div>

      {/* CREATE / UPDATE MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">

          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* MODAL HEADER */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingCategory
                    ? "Update Category"
                    : "Create Category"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {editingCategory
                    ? "Modify your category details."
                    : "Add a new category to your platform."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 disabled:opacity-50"
              >
                <X size={20} />
              </button>

            </div>

            {/* MODAL FORM */}
            <form onSubmit={handleSubmit} className="space-y-5 p-6">

              {errorMessage && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  {errorMessage}
                </div>
              )}

              {/* CATEGORY NAME */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Category Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Web Development"
                  required
                  maxLength={100}
                  disabled={saving}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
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
                  placeholder="Write a short description about this category..."
                  rows={4}
                  maxLength={500}
                  disabled={saving}
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

                <p className="mt-1 text-right text-xs text-slate-400">
                  {formData.description.length}/500 characters
                </p>
              </div>

              {/* FORM BUTTONS */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Plus size={18} />
                      {editingCategory
                        ? "Update Category"
                        : "Create Category"}
                    </>
                  )}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default AdminCategories;
