
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Bell,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
  CalendarDays,
} from "lucide-react";

export default function Topbar() {
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = useNavigate();

  // Get logged-in teacher from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const userName = user?.name || "Teacher";
  const firstName = userName.split(" ")[0];

  // Dynamic greeting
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

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 flex h-[76px] shrink-0 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">

      {/* Greeting */}
      <div className="min-w-0">
        <h2 className="truncate text-lg font-bold tracking-tight text-slate-800 sm:text-xl">
          {greeting}, {firstName} 👋
        </h2>

        <p className="mt-0.5 hidden text-xs text-slate-500 sm:block sm:text-sm">
          Ready to make a difference in your students' lives?
        </p>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4">

        {/* Date */}
        <div className="hidden items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 lg:flex">
          <CalendarDays size={17} className="text-indigo-500" />
          <span className="text-xs font-medium text-slate-600">
            {currentDate}
          </span>
        </div>

        {/* Notifications */}
        <button
          onClick={() => navigate("/teacher/notifications")}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
          title="Notifications"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
        </button>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50 sm:gap-3"
          >
            {/* Avatar */}
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-indigo-100 text-indigo-600 ring-2 ring-indigo-50">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={userName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={21} />
              )}
            </div>

            {/* User Details */}
            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {userName}
              </p>

              <p className="text-[11px] text-slate-500">
                {user?.designation || user?.role || "Teacher"}
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`hidden text-slate-400 transition sm:block ${
                profileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown */}
          {profileOpen && (
            <>
              <button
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
                    {user?.email || ""}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/teacher/profile");
                  }}
                  className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                >
                  <UserRound size={17} />
                  My Profile
                </button>

                <button
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/teacher/settings");
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                >
                  <Settings size={17} />
                  Settings
                </button>

                <div className="my-1 border-t border-slate-100" />

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-rose-500 hover:bg-rose-50"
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
