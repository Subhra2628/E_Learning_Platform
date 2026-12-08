
import { useState } from "react";
import { useNavigate, Link, NavLink } from "react-router";
import adminApi from "../../../API_Interceptors/admin_api_interceptors";

import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  FolderOpen,
  Users,
  Star,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  PlusCircle,
  ClipboardList,
  LoaderCircle,
  Pencil,
} from "lucide-react";

// Dashboard management cards
const managementCards = [
  {
    title: "Course Management",
    description:
      "Create, view, update and delete courses on your learning platform.",
    icon: BookOpen,
    path: "/admin/courses",
    color: "bg-blue-50 text-blue-600",
    hover: "group-hover:bg-blue-600",
    border: "hover:border-blue-300",
  },
  {
    title: "Category Management",
    description:
      "Organize your courses by creating and managing categories.",
    icon: FolderOpen,
    path: "/admin/categories",
    color: "bg-violet-50 text-violet-600",
    hover: "group-hover:bg-violet-600",
    border: "hover:border-violet-300",
  },
  {
    title: "Student Management",
    description:
      "View registered students and manage their platform accounts.",
    icon: Users,
    path: "/admin/users",
    color: "bg-emerald-50 text-emerald-600",
    hover: "group-hover:bg-emerald-600",
    border: "hover:border-emerald-300",
  },
  {
    title: "Review Management",
    description:
      "View and manage feedback and reviews submitted by students.",
    icon: Star,
    path: "/admin/reviews",
    color: "bg-amber-50 text-amber-600",
    hover: "group-hover:bg-amber-500",
    border: "hover:border-amber-300",
  },
  {
  title: "Lesson Management",
  description:
    "Create, view, update and organize lessons within your courses.",
  icon: BookOpen,
  path: "/admin/lessons",
  color: "bg-cyan-50 text-cyan-600",
  hover: "group-hover:bg-cyan-600",
  border: "hover:border-cyan-300",
},
{
  title: "Quiz Management",
  description:
    "Create and manage quizzes, questions and assessments for students.",
  icon: ClipboardList,
  path: "/admin/quizzes",
  color: "bg-rose-50 text-rose-600",
  hover: "group-hover:bg-rose-600",
  border: "hover:border-rose-300",
},
];

// Sidebar navigation
const sidebarLinks = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    name: "Courses",
    path: "/admin/courses",
    icon: BookOpen,
  },
  {
    name: "Categories",
    path: "/admin/categories",
    icon: FolderOpen,
  },
  {
    name: "Students",
    path: "/admin/users",
    icon: Users,
  },
  {
  name: "Lessons",
  path: "/admin/lessons",
  icon: BookOpen,
},
{
  name: "Quizzes",
  path: "/admin/quizzes",
  icon: ClipboardList,
},
  {
    name: "Reviews",
    path: "/admin/reviews",
    icon: Star,
  },

];

function AdminDashboard() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Profile modal states
  const [showProfile, setShowProfile] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileSaving, setProfileSaving] = useState(false);

  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");

  // Admin profile data
  const [profileForm, setProfileForm] = useState({
    name: "",
    email: "",
  });

  // Fetch admin profile
  const handleOpenProfile = async () => {
    setShowProfile(true);
    setProfileLoading(true);

    setProfileError("");
    setProfileSuccess("");

    try {
      const response = await adminApi.get("/admin/profile");

      const admin =
        response.data.admin ||
        response.data.profile ||
        response.data;

      setProfileForm({
        name: admin.name || "",
        email: admin.email || "",
      });
    } catch (error) {
      setProfileError(
        error.response?.data?.message ||
          "Unable to fetch admin profile"
      );
    } finally {
      setProfileLoading(false);
    }
  };

  // Handle profile input changes
  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfileForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update admin profile
  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    if (!profileForm.name.trim() || !profileForm.email.trim()) {
      setProfileError("Name and email are required");
      return;
    }

    try {
      setProfileSaving(true);
      setProfileError("");
      setProfileSuccess("");

      const response = await adminApi.put(
        "/admin/update_profile",
        {
          name: profileForm.name.trim(),
          email: profileForm.email.trim(),
        }
      );

      if (response.data.success) {
        const updatedAdmin = response.data.admin;

        if (updatedAdmin) {
          setProfileForm({
            name: updatedAdmin.name || "",
            email: updatedAdmin.email || "",
          });
        }

        setProfileSuccess(
          response.data.message ||
            "Profile updated successfully"
        );
      }
    } catch (error) {
      setProfileError(
        error.response?.data?.message ||
          "Unable to update profile"
      );
    } finally {
      setProfileSaving(false);
    }
  };

  // Close sidebar
  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  // Admin logout
  const handleLogout = () => {
    localStorage.removeItem("adminToken");

    window.dispatchEvent(
      new Event("admin-auth-changed")
    );

    navigate("/admin/login", { replace: true });
  };

  // Admin avatar initial
  const adminInitial = profileForm.name.trim()
    ? profileForm.name.trim().charAt(0).toUpperCase()
    : "A";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >

        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">

          <Link
            to="/admin/dashboard"
            className="flex items-center gap-3"
            onClick={closeSidebar}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
              <GraduationCap size={27} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                Learnix
              </h1>

              <p className="text-[10px] font-bold tracking-[2px] text-slate-400">
                ADMIN PANEL
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* Sidebar Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-7">

          <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-[1.5px] text-slate-400">
            Main Menu
          </p>

          <nav className="space-y-1.5">
            {sidebarLinks.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                        : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>

          <p className="mb-4 mt-9 px-3 text-[11px] font-bold uppercase tracking-[1.5px] text-slate-400">
            Configuration
          </p>

          <NavLink
            to="/admin/settings"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              }`
            }
          >
            <Settings size={19} />
            Settings
          </NavLink>

        </div>

        {/* Sidebar Bottom */}
        <div className="border-t border-slate-100 p-4">

          {/* View Profile */}
          <button
            type="button"
            onClick={handleOpenProfile}
            className="flex w-full items-center gap-3 rounded-xl bg-slate-50 p-3 text-left transition hover:bg-blue-50"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              {adminInitial}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-slate-800">
                {profileForm.name || "Administrator"}
              </p>

              <p className="text-xs text-slate-500">
                View Profile
              </p>
            </div>

            <ArrowUpRight
              size={16}
              className="text-slate-400"
            />
          </button>

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-rose-500 transition hover:bg-rose-50"
          >
            <LogOut size={18} />
            Sign Out
          </button>

        </div>
      </aside>

      {/* MAIN SECTION */}
      <main className="min-h-screen lg:ml-72">

        {/* TOP HEADER */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur-md sm:px-8">

          <div className="flex items-center gap-3">

            {/* Mobile Menu */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Admin Dashboard
              </h2>

              <p className="hidden text-xs text-slate-500 sm:block">
                Manage your Learnix platform
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3 sm:gap-5">

            {/* Notifications */}
            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-50"
            >
              <Bell size={19} />

              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>

            {/* Admin Profile Avatar */}
            <button
              type="button"
              onClick={handleOpenProfile}
              title="View Admin Profile"
              aria-label="Open admin profile"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700 transition hover:bg-blue-200"
            >
              {adminInitial}
            </button>

          </div>
        </header>

        {/* ADMIN PROFILE MODAL */}
        {showProfile && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4"
            onClick={(e) => {
              if (
                e.target === e.currentTarget &&
                !profileSaving
              ) {
                setShowProfile(false);
              }
            }}
          >
            <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">

              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">

                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Administrator Profile
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    View and update your account details.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowProfile(false)}
                  disabled={profileSaving}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
                >
                  <X size={20} />
                </button>

              </div>

              {/* Profile Form */}
              <form
                onSubmit={handleProfileUpdate}
                className="space-y-5 p-6"
              >

                {/* Error Message */}
                {profileError && (
                  <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                    {profileError}
                  </div>
                )}

                {/* Success Message */}
                {profileSuccess && (
                  <div className="rounded-xl bg-green-50 p-3 text-sm text-green-700">
                    {profileSuccess}
                  </div>
                )}

                {profileLoading ? (
                  <div className="flex items-center justify-center gap-2 py-10 text-sm text-slate-500">
                    <LoaderCircle
                      size={20}
                      className="animate-spin"
                    />
                    Loading profile...
                  </div>
                ) : (
                  <>

                    {/* Profile Icon */}
                    <div className="flex flex-col items-center py-3">

                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
                        {adminInitial}
                      </div>

                      <h3 className="mt-3 font-bold text-slate-800">
                        {profileForm.name || "Administrator"}
                      </h3>

                    </div>

                    {/* Name */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Full Name
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={profileForm.name}
                        onChange={handleProfileChange}
                        disabled={profileSaving}
                        required
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Email Address
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={profileForm.email}
                        onChange={handleProfileChange}
                        disabled={profileSaving}
                        required
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">

                      <button
                        type="button"
                        onClick={() => setShowProfile(false)}
                        disabled={profileSaving}
                        className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                      >
                        Close
                      </button>

                      <button
                        type="submit"
                        disabled={profileSaving}
                        className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                      >
                        {profileSaving ? (
                          <>
                            <LoaderCircle
                              size={17}
                              className="animate-spin"
                            />
                            Updating...
                          </>
                        ) : (
                          <>
                            <Pencil size={16} />
                            Save Changes
                          </>
                        )}
                      </button>

                    </div>

                  </>
                )}

              </form>

            </div>
          </div>
        )}

        {/* DASHBOARD CONTENT */}
        <div className="mx-auto max-w-[1600px] p-5 sm:p-8">

          {/* Welcome Section */}
          <section className="mb-9">

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

              <div>
                <p className="text-sm font-bold tracking-wider text-blue-600">
                  OVERVIEW
                </p>

                <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Welcome to Admin Panel
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                  Manage courses, categories, students and reviews
                  from one place. Choose a management section to
                  get started.
                </p>
              </div>

              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-blue-300 hover:text-blue-600"
              >
                Visit Website
                <ArrowUpRight size={17} />
              </Link>

            </div>
          </section>

          {/* MANAGEMENT SECTION */}
          <section>

            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Platform Management
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Select a section to manage your platform.
                </p>
              </div>

              <span className="text-xs font-medium text-slate-400">
               6 Management Sections
              </span>

            </div>

            {/* Management Cards */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-2">

              {managementCards.map((card) => {
                const Icon = card.icon;

                return (
                  <Link
                    key={card.title}
                    to={card.path}
                    className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${card.border}`}
                  >

                    <div className="flex items-start justify-between">

                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${card.color} transition-all duration-300 group-hover:text-white ${card.hover}`}
                      >
                        <Icon size={27} />
                      </div>

                      <ArrowUpRight
                        size={21}
                        className="text-slate-300 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-slate-700"
                      />

                    </div>

                    <div className="mt-6">

                      <h3 className="text-lg font-bold text-slate-900 transition group-hover:text-blue-600">
                        {card.title}
                      </h3>

                      <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                        {card.description}
                      </p>

                    </div>

                    <div className="mt-6 flex items-center gap-2 text-sm font-bold text-blue-600">
                      Manage Section

                      <ArrowRight
                        size={17}
                        className="transition group-hover:translate-x-1"
                      />
                    </div>

                  </Link>
                );
              })}

            </div>
          </section>

          {/* QUICK ACTIONS */}
          <section className="mt-10">

            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-900">
                Quick Actions
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Quickly access frequently used admin features.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

              {/* Add Course */}
              <Link
                to="/admin/courses"
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md"
              >
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <PlusCircle size={23} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    Add New Course
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Create a new learning course
                  </p>
                </div>
              </Link>

              {/* Add Category */}
              <Link
                to="/admin/categories"
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-violet-300 hover:shadow-md"
              >
                <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                  <FolderOpen size={23} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    Add New Category
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Organize learning content
                  </p>
                </div>
              </Link>

              {/* View Students */}
              <Link
                to="/admin/users"
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-md"
              >
                <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                  <ClipboardList size={23} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    View Students
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Manage registered students
                  </p>
                </div>
              </Link>

            </div>
          </section>

          {/* FOOTER */}
          <footer className="mt-12 border-t border-slate-200 pt-6">

            <div className="flex flex-col justify-between gap-3 text-xs text-slate-400 sm:flex-row sm:items-center">

              <p>
                © {new Date().getFullYear()} Learnix.
                All rights reserved.
              </p>

              <p className="flex items-center gap-1.5">
                <ShieldCheck size={15} />
                Administrator Control Panel
              </p>

            </div>

          </footer>

        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
