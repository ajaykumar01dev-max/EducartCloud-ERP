
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  LogOut,
  Settings,
  UserRound,
  CalendarDays,
  Users,
} from "lucide-react";

export default function Topbar() {
  const [user, setUser] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef(null);
  const navigate = useNavigate();

  // Get parent information from localStorage
  useEffect(() => {
    try {
      const storedUser = JSON.parse(
        localStorage.getItem("user") || "null"
      );

      setUser(storedUser);
    } catch (error) {
      console.error("Unable to read parent information:", error);
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Dynamic greeting
  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";

    return "Good Evening";
  };

  // Current date
  const currentDate = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const parentName = user?.name || "Parent";
  const parentEmail = user?.email || "";

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 pl-16 backdrop-blur-md sm:px-6 sm:pl-20 lg:pl-8">

      {/* Left section */}
      <div className="min-w-0">
        <h1 className="truncate text-lg font-bold text-slate-800 sm:text-xl">
          {getGreeting()}, {parentName.split(" ")[0]}!
        </h1>

        <p className="hidden text-xs text-slate-500 sm:block">
          Stay connected with your child's learning journey.
        </p>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2 sm:gap-4">

        {/* Date */}
        <div className="hidden items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-600 md:flex">
          <CalendarDays size={17} className="text-indigo-600" />
          <span>{currentDate}</span>
        </div>

        {/* Notifications */}
        <button
          onClick={() => navigate("/parent/notifications")}
          className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-600"
          aria-label="Notifications"
        >
          <Bell size={20} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
        </button>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50 sm:gap-3"
            aria-expanded={profileOpen}
          >
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={parentName}
                className="h-10 w-10 rounded-full border border-slate-200 object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                {parentName.charAt(0).toUpperCase()}
              </div>
            )}

            <div className="hidden text-left sm:block">
              <p className="max-w-[130px] truncate text-sm font-semibold text-slate-800">
                {parentName}
              </p>

              <p className="text-xs text-slate-500">
                Parent
              </p>
            </div>

            <ChevronDown
              size={16}
              className="hidden text-slate-400 sm:block"
            />
          </button>

          {/* Profile dropdown */}
          {profileOpen && (
            <div className="absolute right-0 top-14 z-50 w-64 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">

              {/* Parent information */}
              <div className="border-b border-slate-100 p-4">
                <p className="font-semibold text-slate-800">
                  {parentName}
                </p>

                <p className="truncate text-xs text-slate-500">
                  {parentEmail}
                </p>

                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600">
                  <Users size={13} />
                  Parent Account
                </span>
              </div>

              {/* Dropdown actions */}
              <div className="p-2">
                <button
                  onClick={() => {
                    navigate("/parent/profile");
                    setProfileOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
                >
                  <UserRound size={17} />
                  My Profile
                </button>

                <button
                  onClick={() => {
                    navigate("/parent/settings");
                    setProfileOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
                >
                  <Settings size={17} />
                  Settings
                </button>

                <div className="my-2 border-t border-slate-100" />

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-500 hover:bg-red-50"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
