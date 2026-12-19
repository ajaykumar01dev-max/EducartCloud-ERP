
import { useNavigate } from "react-router-dom";
import {
  ShieldAlert,
  ArrowLeft,
  LayoutDashboard,
  LockKeyhole,
  Home,
} from "lucide-react";

export default function Unauthorized() {
  const navigate = useNavigate();

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  })();

  const dashboardRoutes = {
    ADMIN: "/admin/dashboard",
    PRINCIPAL: "/principal/dashboard",
    TEACHER: "/teacher/dashboard",
    STUDENT: "/student/dashboard",
    PARENT: "/parent/dashboard",
  };

  const dashboardPath =
    dashboardRoutes[user?.role] || "/login";

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-lg text-center">

        {/* Illustration */}
        <div className="relative mx-auto mb-8 flex h-36 w-36 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-red-100/70" />

          <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-red-500 text-white shadow-xl shadow-red-200">
            <ShieldAlert size={48} strokeWidth={1.6} />
          </div>

          <div className="absolute right-1 top-2 rounded-full border-4 border-slate-50 bg-white p-2 text-red-500 shadow-sm">
            <LockKeyhole size={18} />
          </div>
        </div>

        {/* Error code */}
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-red-500">
          Error 403
        </p>

        {/* Heading */}
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
          Access Denied!
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-500 sm:text-base">
          Sorry, you don't have permission to access this page.
          Please contact your school administrator if you believe
          this is a mistake.
        </p>

        {/* User information */}
        {user && (
          <div className="mx-auto mt-7 flex max-w-sm items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800">
                {user.name || "User"}
              </p>
              <p className="text-xs text-slate-500">
                Current Role: {user.role || "Unknown"}
              </p>
            </div>

            <LockKeyhole className="ml-auto shrink-0 text-red-400" size={19} />
          </div>
        )}

        {/* Buttons */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <ArrowLeft size={17} />
            Go Back
          </button>

          <button
            onClick={() => navigate(dashboardPath, { replace: true })}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
          >
            <LayoutDashboard size={17} />
            Go to Dashboard
          </button>
        </div>

        <p className="mt-10 text-xs text-slate-400">
          <Home size={13} className="mr-1 inline-block" />
          EducartCloud School Management System
        </p>
      </div>
    </div>
  );
}
