
import React, { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const animation = {
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" },
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) setError("");
  };

  // Password strength
  const passwordStrength = () => {
    const password = formData.password;
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    return score;
  };

  const strength = passwordStrength();

  const strengthLabel =
    strength <= 2 ? "Weak" : strength <= 4 ? "Good" : "Strong";

  const strengthColor =
    strength <= 2
      ? "bg-red-500"
      : strength <= 4
      ? "bg-amber-500"
      : "bg-emerald-500";

  const strengthText =
    strength <= 2
      ? "text-red-500"
      : strength <= 4
      ? "text-amber-500"
      : "text-emerald-600";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!token) {
      setError("Invalid or missing password reset link.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      // Connect your reset password API here.
      // await authService.resetPassword({
      //   token,
      //   password: formData.password,
      // });

      console.log("Password reset requested");

      setSubmitted(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to reset password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Reusable password input
  const PasswordInput = ({
    id,
    label,
    name,
    value,
    show,
    toggleShow,
    placeholder,
  }) => (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-slate-700 mb-2"
      >
        {label}
      </label>

      <div className="relative">
        <Lock
          size={18}
          strokeWidth={1.7}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          id={id}
          type={show ? "text" : "password"}
          name={name}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          required
          minLength={8}
          autoComplete="new-password"
          className="w-full h-12 pl-11 pr-12 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />

        <button
          type="button"
          onClick={toggleShow}
          aria-label={show ? "Hide password" : "Show password"}
          aria-pressed={show}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );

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

          {/* Main Content */}
          <div className="relative z-10 max-w-lg">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 my-2 text-xs text-blue-100">
                <span className="h-2 w-2 rounded-full bg-orange-400" />
                Your security matters
              </div>

              <h2 className="mt-5 text-4xl xl:text-5xl font-semibold leading-[1.15] tracking-tight">
                Your Security.
                <span className="block text-blue-300 mt-2">
                  Our Priority.
                </span>
              </h2>

              <p className="mt-6 text-sm leading-7 text-blue-100/75 max-w-md">
                Protect your school workspace with secure
                authentication and reliable account management.
                Create a strong password and stay protected.
              </p>
            </motion.div>

            {/* Security Features */}
            <div className="mt-12 space-y-5">
              {[
                "Strong password protection",
                "Secure account authentication",
                "Protected school workspace",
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
            {/* Mobile Brand */}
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
                <div className="mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-6">
                    <ShieldCheck size={26} strokeWidth={1.7} />
                  </div>

                  <p className="text-xs font-semibold tracking-[0.15em] text-blue-600 uppercase">
                    Account security
                  </p>

                  <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                    Create new password
                  </h2>

                  <p className="mt-3 text-sm text-slate-500 leading-6">
                    Choose a strong password to secure your
                    EducartCloud account.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <PasswordInput
                    id="password"
                    label="New password"
                    name="password"
                    value={formData.password}
                    show={showPassword}
                    toggleShow={() =>
                      setShowPassword((prev) => !prev)
                    }
                    placeholder="Enter new password"
                  />

                  {/* Password Strength */}
                  {formData.password && (
                    <div>
                      <div className="flex justify-between text-xs mb-2">
                        <span className="text-slate-500">
                          Password strength
                        </span>

                        <span className={`font-semibold ${strengthText}`}>
                          {strengthLabel}
                        </span>
                      </div>

                      <div
                        className="flex gap-1.5"
                        aria-label={`Password strength: ${strengthLabel}`}
                      >
                        {[1, 2, 3, 4, 5].map((item) => (
                          <div
                            key={item}
                            className={`h-1.5 flex-1 rounded-full ${
                              strength >= item
                                ? strengthColor
                                : "bg-slate-200"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <PasswordInput
                    id="confirmPassword"
                    label="Confirm password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    show={showConfirmPassword}
                    toggleShow={() =>
                      setShowConfirmPassword((prev) => !prev)
                    }
                    placeholder="Confirm new password"
                  />

                  {/* Match Status */}
                  {formData.confirmPassword && (
                    <p
                      className={`text-xs ${
                        formData.password === formData.confirmPassword
                          ? "text-emerald-600"
                          : "text-red-500"
                      }`}
                    >
                      {formData.password === formData.confirmPassword
                        ? "Passwords match"
                        : "Passwords do not match"}
                    </p>
                  )}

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
                    type="submit"
                    disabled={loading}
                    className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Updating..." : "Reset Password"}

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
                  Password updated
                </p>

                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
                  All set!
                </h2>

                <p className="mt-4 text-sm text-slate-500 leading-6">
                  Your password has been updated successfully.
                  You can now sign in using your new credentials.
                </p>

                <motion.button
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                  type="button"
                  onClick={() => navigate("/login")}
                  className="group flex h-12 w-full mt-8 items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-lg shadow-blue-600/15 transition-colors"
                >
                  Continue to Sign In
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </motion.button>
              </motion.div>
            )}

            {/* Back to Login */}
            {!submitted && (
              <Link
                to="/login"
                className="flex items-center justify-center gap-2 mt-9 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors"
              >
                <ArrowLeft size={16} />
                Back to Sign In
              </Link>
            )}

            {/* Footer */}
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
