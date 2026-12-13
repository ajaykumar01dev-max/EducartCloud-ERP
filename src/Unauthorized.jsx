
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Home,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

export default function Unauthorized() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.45 },
    },
  };

  return (
    <main className="min-h-screen bg-[#f6f8fc] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-6xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_20px_70px_rgba(15,35,75,0.07)]">
        <div className="grid min-h-155 lg:grid-cols-[1.05fr_0.95fr]">

          {/* Left Panel */}
          <section className="relative flex flex-col justify-between overflow-hidden bg-[#102c57] p-7 text-white sm:p-10 lg:p-12">
            {/* Background Effects */}
            <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

            <div className="relative z-10">
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                  <GraduationCap size={25} />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight">
                    EducartCloud
                  </h1>
                  <p className="text-xs text-blue-200">
                    School ERP Platform
                  </p>
                </div>
              </Link>
            </div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="relative z-10 my-14 max-w-md"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-100">
                <ShieldCheck size={14} />
                Secure Access Control
              </div>

              <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
                Your security is our priority.
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-blue-100/80">
                EducartCloud protects school information by ensuring that
                every user can access only the resources permitted by
                their assigned role.
              </p>

              <div className="mt-9 space-y-4">
                {[
                  "Role-based access protection",
                  "Secure dashboard authorization",
                  "Protected school information",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-blue-100">
                    <ShieldCheck size={17} className="shrink-0 text-blue-300" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="relative z-10 flex items-center gap-2 text-xs text-blue-200/70">
              <LockKeyhole size={14} />
              Protected by EducartCloud Security
            </div>
          </section>

          {/* Right Panel */}
          <section className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="w-full max-w-md text-center"
            >
              <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl border border-red-100 bg-red-50 text-red-500">
                <LockKeyhole size={34} strokeWidth={1.7} />
              </div>

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-500">
                Error 403
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Access Denied
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                Sorry, you don't have permission to access this page.
                Your account may not have the required role or access
                privileges.
              </p>

              <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left">
                <div className="flex gap-3">
                  <ShieldCheck size={20} className="mt-0.5 shrink-0 text-blue-600" />
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Need access?
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Contact your school administrator to request
                      the necessary permissions.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100"
                >
                  <Home size={17} />
                  Go to Home
                  <ArrowRight size={16} />
                </Link>

                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
                >
                  <ArrowLeft size={16} />
                  Go Back
                </button>
              </div>

              <div className="mt-10 flex items-center justify-center gap-2 text-xs text-slate-400">
                <ShieldCheck size={14} />
                Your account and data remain protected.
              </div>
            </motion.div>
          </section>
        </div>
      </div>
    </main>
  );
}
