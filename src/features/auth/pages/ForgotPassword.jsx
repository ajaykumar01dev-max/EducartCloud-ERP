
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Mail,
  ShieldCheck,
} from "lucide-react";

export default function ForgotPassword() {
  const reduceMotion = useReducedMotion();

  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const animation = {
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" },
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your registered email address.");
      return;
    }

    try {
      setLoading(true);

      // Connect your forgot password API here.
      // await authService.forgotPassword({ email });

      console.log("Reset link requested for:", email);

      setSubmitted(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f6f8fc] flex items-center justify-center p-2 sm:p-4 lg:p-6">
      <motion.section
        initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-6xl min-h-162.5 grid lg:grid-cols-[1.05fr_0.95fr] bg-white rounded-3xl border border-slate-200/80 shadow-[0_20px_70px_rgba(15,35,75,0.07)] overflow-hidden"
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
          <motion.div {...animation} className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 flex items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                <GraduationCap
                  size={27}
                  strokeWidth={1.6}
                  className="text-white"
                />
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
          </motion.div>

          {/* Main content */}
          <div className="relative z-10 max-w-lg">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 my-2 text-xs text-blue-100">
                <span className="h-2 w-2 rounded-full bg-orange-400" />
                Secure account recovery
              </div>

              <h2 className="mt-5 text-4xl xl:text-5xl font-semibold leading-[1.15] tracking-tight">
                Your access,
                <span className="block text-blue-300 mt-2">
                  always protected.
                </span>
              </h2>

              <p className="mt-6 text-sm leading-7 text-blue-100/75 max-w-md">
                Forgot your password? No worries. Recover your
                account securely and get back to managing your
                school with EducartCloud.
              </p>
            </motion.div>

            {/* Security features */}
            <div className="mt-12 space-y-5">
              {[
                "Secure account verification",
                "Protected password recovery",
                "Reliable school management access",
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
          <div className="relative z-10 flex items-center gap-2 mt-3 text-xs text-blue-200/70">
            <ShieldCheck size={16} strokeWidth={1.6} />
            Secure and reliable school management
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-14 xl:px-16">
          <motion.div {...animation}>
            {/* Mobile brand */}
            <div className="flex lg:hidden items-center gap-3 mb-12">
              <div className="h-11 w-11 rounded-xl bg-blue-50 flex items-center justify-center">
                <GraduationCap className="text-blue-700" size={25} />
              </div>

              <div>
                <h1 className="text-xl font-bold text-[#102c57]">
                  Educart<span className="text-blue-600">Cloud</span>
                </h1>
                <p className="text-[10px] uppercase tracking-wider text-slate-500">
                  School ERP Platform
                </p>
              </div>
            </div>

            {!submitted ? (
              <>
                {/* Heading */}
                <div className="mb-9">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-6">
                    <Mail size={25} strokeWidth={1.7} />
                  </div>

                  <p className="text-xs font-semibold tracking-[0.15em] text-blue-600 uppercase">
                    Account recovery
                  </p>

                  <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                    Forgot your password?
                  </h2>

                  <p className="mt-3 text-sm text-slate-500 leading-6">
                    Don't worry! Enter your registered email address
                    and we'll help you reset your password.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Email address
                    </label>

                    <div className="relative">
                      <Mail
                        size={18}
                        strokeWidth={1.7}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@school.com"
                        autoComplete="email"
                        required
                        className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                      />
                    </div>
                  </div>

                  {/* Error */}
                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600"
                    >
                      {error}
                    </p>
                  )}

                  {/* Submit */}
                  <motion.button
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                    disabled={loading}
                    type="submit"
                    className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Sending..." : "Send Reset Link"}

                    {!loading && (
                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    )}
                  </motion.button>
                </form>
              </>
            ) : (
              /* SUCCESS STATE */
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={32} strokeWidth={1.7} />
                </div>

                <p className="text-xs font-semibold tracking-[0.15em] text-emerald-600 uppercase">
                  Request submitted
                </p>

                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
                  Check your inbox
                </h2>

                <p className="mt-4 text-sm text-slate-500 leading-6">
                  If an account exists for{" "}
                  <span className="font-semibold text-slate-700">
                    {email}
                  </span>
                  , you'll receive instructions to reset your password.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setEmail("");
                    setError("");
                  }}
                  className="mt-7 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Try another email
                </button>
              </motion.div>
            )}

            {/* Back to login */}
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 mt-9 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft size={16} />
              Back to Sign In
            </Link>

            {/* Security footer */}
            <div className="mt-9 border-t border-slate-100 pt-6">
              <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                <ShieldCheck size={15} strokeWidth={1.7} />
                Your school workspace is protected.
              </div>

              <p className="text-center text-xs text-slate-400 mt-4">
                © {new Date().getFullYear()} EducartCloud. All rights reserved.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </main>
  );
}
