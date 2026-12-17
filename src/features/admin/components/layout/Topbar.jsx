
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
  CalendarDays,
} from "lucide-react";

// Get authenticated user from localStorage
const getStoredUser = () => {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error("Unable to read user data:", error);
    return null;
  }
};

export default function Topbar() {
  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);

  // Authenticated user
  const [user] = useState(getStoredUser);

  const userName = user?.name || "Admin";
  const firstName = userName.split(" ")[0];

  // User initials
  const initials = userName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0])
    .join("")
    .toUpperCase();

  // Greeting
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good morning"
      : hour < 17
      ? "Good afternoon"
      : "Good evening";

  // Current date
  const currentDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Format role
  const userRole = user?.role
    ? user.role.charAt(0) + user.role.slice(1).toLowerCase()
    : "Administrator";

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/login", { replace: true });
  };

  // Navigate and close dropdown
  const handleNavigation = (path) => {
    setProfileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-30 flex h-[76px] shrink-0 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">

      {/* Greeting */}
      <div className="min-w-0">
        <h2 className="text-lg font-bold tracking-tight text-slate-800 sm:text-xl">
          {greeting}, {firstName} 👋
        </h2>

        <p className="mt-0.5 hidden text-xs text-slate-500 sm:block sm:text-sm">
          Here's what's happening in your school today.
        </p>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-5">

        {/* Date */}
        <div className="hidden items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 md:flex">
          <CalendarDays size={17} className="text-indigo-500" />

          <span className="text-xs font-medium text-slate-600">
            {currentDate}
          </span>
        </div>

        {/* Notifications */}
        <button
          type="button"
          onClick={() => navigate("/admin/notifications")}
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
        >
          <Bell size={19} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
        </button>

        {/* Profile */}
        <div className="relative">

          <button
            type="button"
            onClick={() => setProfileOpen((prev) => !prev)}
            aria-expanded={profileOpen}
            aria-haspopup="true"
            className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50 sm:gap-3"
          >
            {/* Avatar */}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-100 text-sm font-bold text-indigo-600 ring-2 ring-indigo-50">

              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={userName}
                  className="h-full w-full object-cover"
                />
              ) : (
                initials || <UserRound size={21} />
              )}

            </div>

            {/* User Details */}
            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {userName}
              </p>

              <p className="text-[11px] text-slate-500">
                {userRole}
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`hidden text-slate-400 transition sm:block ${
                profileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Profile Dropdown */}
          {profileOpen && (
            <>
              {/* Outside Click */}
              <button
                type="button"
                className="fixed inset-0 z-40 cursor-default"
                onClick={() => setProfileOpen(false)}
                aria-label="Close profile menu"
              />

              <div className="absolute right-0 top-14 z-50 w-56 overflow-hidden rounded-xl border border-slate-100 bg-white p-2 shadow-xl shadow-slate-200/60">

                {/* User Information */}
                <div className="border-b border-slate-100 px-3 py-3">
                  <p className="text-sm font-semibold text-slate-800">
                    {userName}
                  </p>

                  <p className="mt-1 truncate text-xs text-slate-500">
                    {user?.email || "No email available"}
                  </p>
                </div>

                {/* Profile */}
                <button
                  type="button"
                  onClick={() => handleNavigation("/admin/profile")}
                  className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50"
                >
                  <UserRound size={17} />
                  My Profile
                </button>

                {/* Settings */}
                <button
                  type="button"
                  onClick={() => handleNavigation("/admin/settings")}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50"
                >
                  <Settings size={17} />
                  Settings
                </button>

                {/* Divider */}
                <div className="my-1 border-t border-slate-100" />

                {/* Logout */}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-rose-500 transition hover:bg-rose-50"
                >
                  <LogOut size={17} />
                  Logout
                </button>

              </div>
            </>
          )}

        </div>
      </div>
    </header>
  );
}
