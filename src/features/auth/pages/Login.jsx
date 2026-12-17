
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { roleRoutes } from "../../../routes/AppRoutes";
import {
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";

const features = [
  { icon: Users, label: "Student & Staff Management" },
  { icon: BookOpen, label: "Academic Management" },
  { icon: Wallet, label: "Fees & Finance Management" },
];

export default function Login() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const animation = {
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" },
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      // Fetch users from JSON Server
      const response = await fetch("http://localhost:5000/users");

      if (!response.ok) {
        throw new Error("Unable to connect to the server.");
      }

      const users = await response.json();

      // Find user using email and password
      const user = users.find(
        (item) =>
          item.email.toLowerCase() === formData.email.trim().toLowerCase() &&
          item.password === formData.password
      );

      // Validate credentials
      if (!user) {
        throw new Error("Invalid email or password.");
      }

      // Check user status
      if (user.status !== "ACTIVE") {
        throw new Error("Your account is inactive. Please contact the administrator.");
      }

      // Store authenticated user
      const { password, ...userData } = user;

      localStorage.setItem("token", "dummy-token"); // Simulating a token for demonstration
      localStorage.setItem("user", JSON.stringify(userData));

      console.log("Login successful:", userData);

      navigate(roleRoutes[userData.role]);
      console.log("Redirecting to:", userData.role);



    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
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
        className="w-full max-w-6xl min-h-162.5 grid lg:grid-cols-[1.05fr_0.95fr] bg-white rounded-3xl border border-slate-200/80 shadow-[0_20px_70px_rgba(15,35,75,0.07)] overflow-hidden"
      >

        {/* LEFT PANEL */}
        <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#102c57] p-10 xl:p-14 text-white">

          {/* CSS decorative effects */}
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
                A smarter way to manage education
              </div>

              <h2 className="mt-5 text-4xl xl:text-5xl font-semibold leading-[1.15] tracking-tight">
                Everything your school needs,
                <span className="block text-blue-300 mt-2">
                  in one place.
                </span>
              </h2>

              <p className="mt-6 text-sm leading-7 text-blue-100/75 max-w-md">
                Simplify administration, manage academics, track performance
                and bring your entire school community together.
              </p>
            </motion.div>

            {/* Feature list */}
            <div className="mt-12 space-y-5">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.label}
                    initial={reduceMotion ? false : { opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.12 }}
                    className="flex items-center gap-4"
                  >
                    <div className="h-10 w-10 rounded-xl flex items-center justify-center border border-white/10 bg-white/[0.07]">
                      <Icon
                        size={19}
                        strokeWidth={1.6}
                        className="text-orange-300"
                      />
                    </div>

                    <span className="text-sm text-blue-50/90">
                      {feature.label}
                    </span>
                  </motion.div>
                );
              })}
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

            {/* Heading */}
            <div className="mb-9">
              <p className="text-xs font-semibold tracking-[0.15em] text-blue-600 uppercase">
                Welcome back
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
                Sign in to your account
              </h2>

              <p className="mt-3 text-sm text-slate-500 leading-6">
                Enter your credentials to access your school workspace.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email */}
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
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@school.com"
                    autoComplete="username"
                    required
                    className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-slate-700"
                  >
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    strokeWidth={1.7}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full h-12 pl-11 pr-12 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff size={18} strokeWidth={1.7} />
                    ) : (
                      <Eye size={18} strokeWidth={1.7} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember me */}
              <div className="flex items-center">
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 accent-blue-600 rounded"
                  />
                  <span className="text-sm text-slate-600">
                    Remember me
                  </span>
                </label>
              </div>

              {/* Error */}
              {error && (
                <p role="alert" className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              {/* Submit */}
              <motion.button
                whileHover={reduceMotion ? undefined : { y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                disabled={loading}
                type="submit"
                className="group flex h-12 w-full items-center justify-center cursor-pointer gap-2 rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign in"}

                {!loading && (
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}
              </motion.button>
            </form>

            {/* Security footer */}
            <div className="mt-9 border-t border-slate-100 pt-6">
              <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                <ShieldCheck size={15} strokeWidth={1.7} />
                Your school workspace is protected.
              </div>
            </div>

          </motion.div>
        </div>
      </motion.section>
    </main>
  );
}
