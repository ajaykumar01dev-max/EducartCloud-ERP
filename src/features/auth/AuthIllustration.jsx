import { motion } from "framer-motion";

const float = {
  animate: {
    y: [0, -12, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function AuthIllustration() {
  return (
    <div className="relative w-full min-h-145 flex items-center justify-center overflow-hidden bg-linear-to-br from-blue-50 via-indigo-50 to-white rounded-3xl">

      {/* Background Decorations */}
      <div className="absolute w-72 h-72 bg-blue-200/40 rounded-full blur-3xl top-10 left-5" />
      <div className="absolute w-72 h-72 bg-indigo-200/40 rounded-full blur-3xl bottom-0 right-0" />

      <motion.div
        variants={float}
        animate="animate"
        className="relative w-full max-w-lg px-5"
      >

        {/* Dashboard Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 bg-white rounded-2xl shadow-2xl shadow-blue-900/10 border border-white p-5"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-xs text-gray-400 font-medium">
                EDUCARTCLOUD
              </div>
              <h3 className="text-lg font-bold text-gray-800 mt-1">
                School Overview
              </h3>
            </div>

            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
              EC
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { label: "Students", value: "1,240", color: "bg-blue-50 text-blue-600" },
              { label: "Teachers", value: "48", color: "bg-purple-50 text-purple-600" },
              { label: "Classes", value: "32", color: "bg-emerald-50 text-emerald-600" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-gray-50 p-3"
              >
                <div className={`w-2 h-2 rounded-full ${item.color.split(" ")[0]} mb-3`} />
                <h4 className="text-lg font-bold text-gray-800">
                  {item.value}
                </h4>
                <p className="text-[10px] text-gray-400 mt-1">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="bg-slate-50 rounded-xl p-4">
            <div className="flex justify-between items-center mb-5">
              <span className="text-sm font-semibold text-gray-700">
                Attendance Report
              </span>
              <span className="text-xs text-emerald-600 font-semibold">
                +12.5%
              </span>
            </div>

            <div className="flex items-end justify-between h-24 gap-3 px-2">
              {[45, 70, 55, 85, 60, 95, 75].map((height, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="flex-1 bg-linear-to-t from-blue-600 to-indigo-400 rounded-t-md"
                />
              ))}
            </div>

            <div className="flex justify-between mt-3 text-[10px] text-gray-400">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                (day) => <span key={day}>{day}</span>
              )}
            </div>
          </div>

          {/* Bottom Notification */}
          <div className="flex items-center gap-3 mt-5 p-3 rounded-xl bg-blue-50/70">
            <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center text-lg">
              ✓
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-700">
                Everything is organized!
              </p>
              <p className="text-[10px] text-gray-400">
                Your school is running smoothly.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Floating Academic Card */}
        <motion.div
          variants={float}
          animate="animate"
          className="absolute -left-5 top-16 z-20 bg-white shadow-xl rounded-2xl p-4 border border-gray-100"
        >
          <div className="text-2xl mb-2">📚</div>
          <p className="text-xs font-bold text-gray-800">Smart Learning</p>
          <p className="text-[10px] text-gray-400">All in one place</p>
        </motion.div>

        {/* Floating Attendance Card */}
        <motion.div
          variants={float}
          animate="animate"
          transition={{ delay: 1 }}
          className="absolute -right-3 bottom-20 z-20 bg-white shadow-xl rounded-2xl p-4 border border-gray-100"
        >
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
              ✓
            </div>
            <div>
              <p className="text-xs font-bold text-gray-800">Attendance</p>
              <p className="text-[10px] text-emerald-600">98% Present</p>
            </div>
          </div>
        </motion.div>

        {/* Decorative Circles */}
        <div className="absolute -top-8 right-20 w-5 h-5 bg-yellow-400 rounded-full" />
        <div className="absolute -bottom-8 left-20 w-4 h-4 bg-indigo-400 rounded-full" />

      </motion.div>
    </div>
  );
}
