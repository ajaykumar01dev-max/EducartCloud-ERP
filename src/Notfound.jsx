
import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Home,
  GraduationCap,
  SearchX,
  ShieldCheck,
} from "lucide-react";

export default function Notfound() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen bg-[#f6f8fc] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-6xl min-h-155 grid lg:grid-cols-[1.05fr_0.95fr] bg-white rounded-3xl border border-slate-200/80 shadow-[0_20px_70px_rgba(15,35,75,0.07)] overflow-hidden"
      >
        {/* LEFT PANEL */}
        <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#102c57] p-10 xl:p-14 text-white">

          {/* Decorative effects */}
          <div className="absolute -top-40 -left-40 w-112.5 h-112.5 rounded-full border border-white/8" />
          <div className="absolute -top-28 -left-28 w-82.5 h-82.5 rounded-full border border-white/8" />
          <div className="absolute -bottom-48 -right-36 w-125 h-125 rounded-full border border-white/8" />

          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 blur-[110px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-400/10 blur-[100px] rounded-full" />

          {/* Brand */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="h-12 w-12 flex items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <GraduationCap size={27} strokeWidth={1.6} />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Educart<span className="text-blue-300">Cloud</span>
              </h1>
              <p className="text-[10px] tracking-[0.2em] uppercase text-blue-200">
                School ERP Platform
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 max-w-lg">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs text-blue-100">
                <span className="h-2 w-2 rounded-full bg-orange-400" />
                Page not found
              </div>

              <h2 className="mt-6 text-4xl xl:text-5xl font-semibold leading-[1.15] tracking-tight">
                Lost your way?
                <span className="block text-blue-300 mt-2">
                  Let's get you back.
                </span>
              </h2>

              <p className="mt-6 text-sm leading-7 text-blue-100/75 max-w-md">
                The page you're looking for may have been moved,
                removed, or is temporarily unavailable.
                Don't worry, your school workspace is still here.
              </p>
            </motion.div>

            {/* Features */}
            <div className="mt-12 space-y-5">
              {[
                "One platform for your school",
                "Secure and reliable access",
                "Everything organized in one place",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={reduceMotion ? false : { opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.12 }}
                  className="flex items-center gap-4"
                >
                  <div className="h-10 w-10 rounded-xl flex items-center justify-center border border-white/10 bg-white/[0.07]">
                    <ShieldCheck
                      size={19}
                      strokeWidth={1.6}
                      className="text-orange-300"
                    />
                  </div>

                  <span className="text-sm text-blue-50/90">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 text-xs text-blue-200/70">
            © {new Date().getFullYear()} EducartCloud. All rights reserved.
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex flex-col items-center justify-center px-6 py-14 sm:px-12 lg:px-14 xl:px-16 text-center">

          {/* Mobile Brand */}
          <div className="flex lg:hidden items-center gap-3 mb-12">
            <div className="h-11 w-11 rounded-xl bg-blue-50 flex items-center justify-center">
              <GraduationCap className="text-blue-700" size={25} />
            </div>

            <div className="text-left">
              <h1 className="text-xl font-bold text-[#102c57]">
                Educart<span className="text-blue-600">Cloud</span>
              </h1>
              <p className="text-[10px] uppercase tracking-wider text-slate-500">
                School ERP Platform
              </p>
            </div>
          </div>

          {/* 404 Illustration */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative mb-8"
          >
            <div className="absolute inset-0 bg-blue-100/60 blur-3xl rounded-full scale-125" />

            <div className="relative flex items-center justify-center">
              <span className="text-[110px] sm:text-[145px] font-bold leading-none tracking-tighter text-[#102c57]">
                4
              </span>

              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -8, 0] }
                }
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-22.5 h-22.5 sm:w-30 sm:h-30 mx-1 rounded-full border-[9px] sm:border-11 border-blue-100 bg-blue-50 flex items-center justify-center"
              >
                <SearchX
                  size={48}
                  strokeWidth={1.5}
                  className="text-blue-600 sm:w-14 sm:h-14"
                />
              </motion.div>

              <span className="text-[110px] sm:text-[145px] font-bold leading-none tracking-tighter text-[#102c57]">
                4
              </span>
            </div>
          </motion.div>

          {/* Message */}
          <motion.div {...{
            initial: reduceMotion ? false : { opacity: 0, y: 15 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.2, duration: 0.5 },
          }}>
            <p className="text-xs font-semibold tracking-[0.18em] text-blue-600 uppercase">
              Error 404
            </p>

            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              Page not found
            </h2>

            <p className="mt-4 text-sm text-slate-500 leading-6 max-w-sm mx-auto">
              Oops! The page you are looking for doesn't exist
              or you don't have the correct link.
            </p>
          </motion.div>

          {/* Actions */}
          <div className="w-full max-w-sm mt-9 space-y-3">
            <Link
              to="/"
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition-all hover:bg-blue-700 hover:-translate-y-0.5"
            >
              <Home size={17} />
              Go to Home
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <button
              type="button"
              onClick={() => window.history.back()}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-600"
            >
              <ArrowLeft size={17} />
              Go Back
            </button>
          </div>

          {/* Footer */}
          <div className="w-full mt-10 border-t border-slate-100 pt-6">
            <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
              <ShieldCheck size={15} strokeWidth={1.7} />
              Your school workspace is protected.
            </div>

            <p className="text-center text-xs text-slate-400 mt-3">
              © {new Date().getFullYear()} EducartCloud. All rights reserved.
            </p>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
