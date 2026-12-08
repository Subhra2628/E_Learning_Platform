
import { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../Student/Redux/authSlice";

import {
    Menu,
    X,
    Home,
    BookOpen,
    LayoutGrid,
    Info,
    Mail,
    User,
    UserPlus,
    LogIn,
    LogOut,
    ShieldCheck,
    LockKeyhole,
    ChevronDown,
    ArrowRight,
} from "lucide-react";

import Logo from "../../component/logo";

const NAV_LINKS = [
    { name: "Home", to: "/", end: true, icon: Home },
    { name: "Courses", to: "/course", icon: BookOpen },
    { name: "Categories", to: "/categories", icon: LayoutGrid },
    { name: "About", to: "/about", icon: Info },
    { name: "Contact", to: "/contact", icon: Mail },
];

function Navbar() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    const dropdownAreaRef = useRef(null);

    // Redux user authentication
    const { user, isAuthenticated } = useSelector(
        (state) => state.auth
    );

    // Admin authentication
    const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() =>
        Boolean(localStorage.getItem("adminToken"))
    );

    // Event listeners
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                dropdownAreaRef.current &&
                !dropdownAreaRef.current.contains(e.target)
            ) {
                setActiveDropdown(null);
            }
        };

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setActiveDropdown(null);
                setMobileOpen(false);
            }
        };

        const handleAdminAuthChange = () => {
            setIsAdminLoggedIn(
                Boolean(localStorage.getItem("adminToken"))
            );
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);

        window.addEventListener(
            "admin-auth-changed",
            handleAdminAuthChange
        );

        window.addEventListener("storage", handleAdminAuthChange);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);

            window.removeEventListener(
                "admin-auth-changed",
                handleAdminAuthChange
            );

            window.removeEventListener(
                "storage",
                handleAdminAuthChange
            );
        };
    }, []);

    // Toggle dropdown
    const toggleDropdown = (menu) => {
        setActiveDropdown((prev) =>
            prev === menu ? null : menu
        );
    };

    // Close menus
    const closeAll = () => {
        setMobileOpen(false);
        setActiveDropdown(null);
    };

    // User logout
    const handleUserLogout = () => {
        localStorage.removeItem("user_accesstoken");

        dispatch(logout());

        closeAll();
        navigate("/");
    };

    // Admin logout
    const handleAdminLogout = () => {
        localStorage.removeItem("adminToken");

        setIsAdminLoggedIn(false);

        closeAll();

        window.dispatchEvent(
            new Event("admin-auth-changed")
        );

        navigate("/admin/login", { replace: true });
    };

    // Desktop navigation styles
    const navClass = ({ isActive }) =>
        `group relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-[15px] font-semibold transition-all duration-200 ${
            isActive
                ? "bg-blue-50/90 text-blue-600"
                : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
        }`;

    // Mobile navigation styles
    const mobileNavClass = ({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
            isActive
                ? "bg-blue-50 text-blue-600"
                : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
        }`;

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">

                <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                    {/* Brand Logo */}
                    <NavLink
                        to="/"
                        onClick={closeAll}
                        className="flex shrink-0 items-center gap-2.5 transition-transform duration-200 hover:scale-[1.02]"
                    >
                        <Logo />
                    </NavLink>

                    {/* Desktop Main Navigation */}
                    <div className="hidden items-center gap-2 xl:gap-4 lg:flex">
                        {NAV_LINKS.map(({ name, to, end, icon: Icon }) => (
                            <NavLink
                                key={to}
                                to={to}
                                end={end}
                                className={navClass}
                            >
                                <Icon size={18} />
                                <span>{name}</span>
                            </NavLink>
                        ))}
                    </div>

                    {/* Desktop User and Admin Controls */}
                    <div
                        className="hidden items-center gap-3 lg:flex"
                        ref={dropdownAreaRef}
                    >

                        {/* USER DROPDOWN */}
                        <div className="relative">

                            <button
                                type="button"
                                onClick={() => toggleDropdown("user")}
                                className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-white"
                            >
                                {isAuthenticated ? (
                                    <>
                                        <User size={18} />
                                        <span>{user?.name || "Account"}</span>
                                    </>
                                ) : (
                                    <>
                                        <LogIn size={18} />
                                        <span>User</span>
                                    </>
                                )}

                                <ChevronDown size={16} />
                            </button>

                            {activeDropdown === "user" && (
                                <div className="absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">

                                    {isAuthenticated ? (
                                        <>
                                            <div className="border-b border-slate-100 px-3 py-2">
                                                <p className="font-semibold text-slate-700">
                                                    {user?.name || "Student"}
                                                </p>

                                                <p className="text-sm text-slate-500">
                                                    {user?.email}
                                                </p>
                                            </div>

                                            <NavLink
                                                to="/profile"
                                                onClick={closeAll}
                                                className="flex items-center gap-3 rounded-xl px-3 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                                            >
                                                <User size={18} />
                                                My Profile
                                            </NavLink>

                                            <button
                                                type="button"
                                                onClick={handleUserLogout}
                                                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-rose-600 hover:bg-rose-50"
                                            >
                                                <LogOut size={18} />
                                                Logout
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <NavLink
                                                to="/login"
                                                onClick={closeAll}
                                                className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-blue-50"
                                            >
                                                <LogIn size={18} />
                                                User Login
                                            </NavLink>

                                            <NavLink
                                                to="/signup"
                                                onClick={closeAll}
                                                className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-blue-50"
                                            >
                                                <UserPlus size={18} />
                                                Registration
                                            </NavLink>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* ADMIN DROPDOWN */}
                        <div className="relative">

                            {isAdminLoggedIn ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => toggleDropdown("admin")}
                                        aria-expanded={activeDropdown === "admin"}
                                        className="flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1.5 pr-3 shadow-sm hover:bg-slate-50"
                                    >
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                                            <User size={22} />
                                        </div>

                                        <span className="text-sm font-semibold text-slate-700">
                                            Admin
                                        </span>

                                        <ChevronDown
                                            size={16}
                                            className={`transition-transform ${
                                                activeDropdown === "admin"
                                                    ? "rotate-180"
                                                    : ""
                                            }`}
                                        />
                                    </button>

                                    {activeDropdown === "admin" && (
                                        <div className="absolute right-0 top-full z-50 mt-2.5 w-60 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">

                                            <div className="border-b border-slate-100 px-3 py-3">
                                                <p className="text-sm font-bold text-slate-800">
                                                    Administrator
                                                </p>

                                                <p className="text-xs text-slate-500">
                                                    Management Account
                                                </p>
                                            </div>

                                            <NavLink
                                                to="/admin/dashboard"
                                                onClick={closeAll}
                                                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                                            >
                                                <ShieldCheck size={18} />
                                                Admin Dashboard
                                            </NavLink>

                                            <button
                                                type="button"
                                                onClick={handleAdminLogout}
                                                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-rose-600 hover:bg-rose-50"
                                            >
                                                <LogOut size={18} />
                                                Logout
                                            </button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => toggleDropdown("admin")}
                                        aria-expanded={activeDropdown === "admin"}
                                        className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-[15px] font-semibold ${
                                            activeDropdown === "admin"
                                                ? "border-slate-900 bg-slate-900 text-white"
                                                : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                                        }`}
                                    >
                                        <ShieldCheck size={18} />
                                        <span>Admin</span>
                                        <ChevronDown size={16} />
                                    </button>

                                    {activeDropdown === "admin" && (
                                        <div className="absolute right-0 top-full z-50 mt-2.5 w-60 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                                            <NavLink
                                                to="/admin/login"
                                                onClick={closeAll}
                                                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                                            >
                                                <LockKeyhole size={18} />
                                                Admin Login
                                            </NavLink>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden"
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileOpen}
                    >
                        <Menu
                            size={22}
                            className={`absolute transition-all ${
                                mobileOpen
                                    ? "rotate-90 scale-0 opacity-0"
                                    : "rotate-0 scale-100 opacity-100"
                            }`}
                        />

                        <X
                            size={22}
                            className={`absolute transition-all ${
                                mobileOpen
                                    ? "rotate-0 scale-100 opacity-100"
                                    : "-rotate-90 scale-0 opacity-0"
                            }`}
                        />
                    </button>
                </nav>

                {/* MOBILE DRAWER */}
                <div
                    className={`absolute inset-x-4 top-full mt-2 origin-top rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl transition-all duration-200 lg:hidden ${
                        mobileOpen
                            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                            : "pointer-events-none -translate-y-2 scale-95 opacity-0"
                    }`}
                >

                    {/* Mobile Main Links */}
                    <div className="flex flex-col gap-1">
                        {NAV_LINKS.map(({ name, to, end, icon: Icon }) => (
                            <NavLink
                                key={to}
                                to={to}
                                end={end}
                                className={mobileNavClass}
                                onClick={closeAll}
                            >
                                <Icon size={20} />
                                <span>{name}</span>
                            </NavLink>
                        ))}
                    </div>

                    <hr className="my-3.5 border-slate-100" />

                    {/* Mobile User Section */}
                    <div className="mb-3">
                        <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                            User Portal
                        </p>

                        {isAuthenticated ? (
                            <div className="space-y-2">

                                <div className="px-3 py-2">
                                    <p className="font-semibold text-slate-800">
                                        {user?.name || "Student"}
                                    </p>

                                    <p className="text-sm text-slate-500">
                                        {user?.email}
                                    </p>
                                </div>

                                <NavLink
                                    to="/profile"
                                    onClick={closeAll}
                                    className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                                >
                                    <User size={18} />
                                    My Profile
                                </NavLink>

                                <button
                                    type="button"
                                    onClick={handleUserLogout}
                                    className="flex w-full items-center gap-2 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600"
                                >
                                    <LogOut size={18} />
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-2.5">
                                <NavLink
                                    to="/login"
                                    onClick={closeAll}
                                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-700"
                                >
                                    <LogIn size={16} />
                                    User Login
                                </NavLink>

                                <NavLink
                                    to="/signup"
                                    onClick={closeAll}
                                    className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white"
                                >
                                    <UserPlus size={16} />
                                    Register
                                </NavLink>
                            </div>
                        )}
                    </div>

                    <hr className="my-3.5 border-slate-100" />

                    {/* Mobile Admin Section */}
                    <div>
                        <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                            Admin Portal
                        </p>

                        {isAdminLoggedIn ? (
                            <div className="space-y-2">
                                <NavLink
                                    to="/admin/dashboard"
                                    onClick={closeAll}
                                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                                >
                                    <span className="flex items-center gap-2.5">
                                        <ShieldCheck size={18} />
                                        Admin Dashboard
                                    </span>

                                    <ArrowRight size={16} />
                                </NavLink>

                                <button
                                    type="button"
                                    onClick={handleAdminLogout}
                                    className="flex w-full items-center gap-2.5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600"
                                >
                                    <LogOut size={18} />
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <NavLink
                                to="/admin/login"
                                onClick={closeAll}
                                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-900 hover:text-white"
                            >
                                <span className="flex items-center gap-2.5">
                                    <ShieldCheck size={18} />
                                    Admin Login
                                </span>

                                <ArrowRight size={16} />
                            </NavLink>
                        )}
                    </div>
                </div>
            </header>

            {/* Mobile Backdrop */}
            {mobileOpen && (
                <div
                    onClick={closeAll}
                    className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-[1px] lg:hidden"
                    aria-hidden="true"
                />
            )}
        </>
    );
}

export default Navbar;
