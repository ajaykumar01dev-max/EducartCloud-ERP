
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Construction,
  ArrowLeft,
  Clock,
  Sparkles,
  LayoutDashboard,
} from "lucide-react";

export default function UnderDevelopment() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl text-center">

        {/* Illustration */}
        <div className="relative mx-auto mb-8 flex h-36 w-36 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-indigo-100/70 animate-pulse" />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-indigo-600 text-white shadow-xl shadow-indigo-200">
            <Construction size={45} strokeWidth={1.6} />
          </div>

          <div className="absolute right-1 top-2 rounded-full bg-amber-100 p-2 text-amber-600">
            <Sparkles size={18} />
          </div>
        </div>

        {/* Content */}
        <div className="mb-6">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
            <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-500" />
            Work in Progress
          </span>

          <h1 className="text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
            Something Great Is
            <span className="block text-indigo-600">
              Coming Soon!
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-500 sm:text-base">
            We're working hard to bring you this feature.
            This section is currently under development and
            will be available soon.
          </p>
        </div>

        {/* Status card */}
        <div className="mx-auto mb-8 flex max-w-sm items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm">
          <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
            <Clock size={22} />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Development in progress
            </p>
            <p className="mt-1 text-xs text-slate-500">
              We're building a better experience for you.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft size={17} />
            Go Back
          </button>

          <button
            onClick={() => navigate("/principal/dashboard")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
          >
            <LayoutDashboard size={17} />
            Dashboard
          </button>
        </div>

        {/* Footer */}
        <p className="mt-10 text-xs text-slate-400">
          Powered by <span className="font-semibold text-indigo-500">EducartCloud</span>
        </p>
      </div>
    </div>
  );
}
