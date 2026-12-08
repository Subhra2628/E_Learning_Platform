
import { useState } from "react";
import { Link } from "react-router";
import {  useNavigate } from "react-router";
import adminApi from "../../../API_Interceptors/admin_api_interceptors";
import {
  ShieldCheck,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  GraduationCap,
  BookOpen,
  Users,
  ChartNoAxesCombined,
  ShieldCheck as Shield,
} from "lucide-react";

function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errorMessage, setErrorMessage] = useState("");
const [isLoading, setIsLoading] = useState(false);
const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  setErrorMessage("");
  setIsLoading(true);

  try {
    const response = await adminApi.post("/Admin_loginn", formData);

  if (response.data.success && response.data.token) {

  // 1. Save admin token
  localStorage.setItem("adminToken", response.data.token);

  // 2. Notify Navbar that admin has logged in
  window.dispatchEvent(new Event("admin-auth-changed"));

  // 3. Navigate to admin dashboard
  navigate("/admin/dashboard", { replace: true });

} else {
  setErrorMessage(response.data.message || "Login failed.");
} 
  } catch (error) {
    setErrorMessage(
      error.response?.data?.message ||
      "Unable to connect to the server."
    );
  } finally {
    setIsLoading(false);
  }
}; return (
    <div className="min-h-screen bg-slate-50">

      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT SIDE - BRANDING */}
        <section className="relative hidden overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 px-12 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">

          {/* Background Decorations */}
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

          {/* Brand */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
              <GraduationCap size={29} className="text-blue-300" />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Learnix
              </h1>
              <p className="text-xs tracking-wider text-blue-200">
                LEARNING MANAGEMENT
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 my-12 max-w-xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-200">
              <ShieldCheck size={17} />
              Administration Portal
            </div>

            <h2 className="text-4xl font-bold leading-tight xl:text-5xl">
              Manage learning.
              <span className="mt-2 block text-blue-300">
                Empower education.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-7 text-slate-300">
              Access your administration workspace to manage courses,
              students, categories and the overall learning experience.
            </p>

            {/* Feature Cards */}
            <div className="mt-10 grid grid-cols-2 gap-4">

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <BookOpen size={25} className="text-blue-300" />
                <h3 className="mt-4 font-semibold">
                  Course Management
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Organize and manage learning content.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <Users size={25} className="text-indigo-300" />
                <h3 className="mt-4 font-semibold">
                  User Management
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Manage your student community.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <ChartNoAxesCombined size={25} className="text-cyan-300" />
                <h3 className="mt-4 font-semibold">
                  Platform Overview
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Monitor your learning platform.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <Shield size={25} className="text-emerald-300" />
                <h3 className="mt-4 font-semibold">
                  Secure Access
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Dedicated administrator access.
                </p>
              </div>

            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-slate-400">
            <span>© {new Date().getFullYear()} Learnix</span>
            <span>Admin Management Portal</span>
          </div>

        </section>

        {/* RIGHT SIDE - LOGIN FORM */}
        <section className="flex items-center justify-center px-5 py-12 sm:px-10 lg:px-12">

          <div className="w-full max-w-md">

            {/* Mobile Brand */}
            <div className="mb-10 flex items-center justify-center gap-3 lg:hidden">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                <GraduationCap size={28} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Learnix
                </h1>
                <p className="text-xs tracking-wider text-slate-500">
                  ADMIN PORTAL
                </p>
              </div>
            </div>

            {/* Login Heading */}
            <div className="mb-8">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <ShieldCheck size={30} />
              </div>

              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
                Administrator Access
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Welcome back
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Sign in to access your Learnix administration dashboard.
              </p>

            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
{/* Error Message */}
{errorMessage && (
  <div
    role="alert"
    aria-live="polite"
    className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
  >
    <ShieldCheck size={19} className="mt-0.5 shrink-0" />

    <p>{errorMessage}</p>
  </div>
)}
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Admin Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="admin@example.com"
                    autoComplete="username"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Password
                  </label>
                </div>

                <div className="relative">
                  <LockKeyhole
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-600"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}
            <button
  type="submit"
  disabled={isLoading}
  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
>
  {isLoading ? "Signing in..." : "Access Admin Dashboard"}

  {!isLoading && (
    <ArrowRight
      size={19}
      className="transition-transform group-hover:translate-x-1"
    />
  )}
</button>

            </form>

            {/* Security Note */}
            <div className="mt-7 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <ShieldCheck
                size={21}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Secure Administrator Login
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  This portal is exclusively for authorized Learnix administrators.
                </p>
              </div>
            </div>

            {/* Back to Website */}
            <div className="mt-8 text-center">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
              >
                <ArrowRight size={16} className="rotate-180" />
                Back to Learnix Website
              </Link>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}

export default AdminLogin;
