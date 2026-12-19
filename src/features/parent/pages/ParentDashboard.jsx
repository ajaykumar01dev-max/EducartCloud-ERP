
import React from "react";
import {
  Users,
  GraduationCap,
  ClipboardCheck,
  Wallet,
  CalendarDays,
  BookOpen,
  FileText,
  Megaphone,
  Bell,
  Clock,
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  IndianRupee,
} from "lucide-react";

// Demo children data
const children = [
  {
    id: 1,
    name: "Aarav Sharma",
    className: "Class 6 - A",
    rollNumber: "STU1001",
    attendance: 94,
    performance: 88,
    avatar: "AS",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    id: 2,
    name: "Ananya Sharma",
    className: "Class 3 - B",
    rollNumber: "STU1002",
    attendance: 91,
    performance: 92,
    avatar: "AS",
    color: "bg-pink-100 text-pink-700",
  },
];

// Demo statistics
const statistics = [
  {
    title: "Children Enrolled",
    value: "02",
    subtitle: "Currently studying",
    icon: Users,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Average Attendance",
    value: "92.5%",
    subtitle: "Across your children",
    icon: ClipboardCheck,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Academic Performance",
    value: "90%",
    subtitle: "Average academic score",
    icon: TrendingUp,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Pending Fees",
    value: "₹8,500",
    subtitle: "Payment outstanding",
    icon: IndianRupee,
    color: "bg-rose-50 text-rose-600",
  },
];

// Upcoming events
const upcomingEvents = [
  {
    title: "Parent-Teacher Meeting",
    description: "Meeting with class teachers",
    date: "21 Dec",
    time: "10:00 AM",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Annual Sports Day",
    description: "School annual sports celebration",
    date: "24 Dec",
    time: "09:00 AM",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Winter Vacation",
    description: "School holiday begins",
    date: "25 Dec",
    time: "All Day",
    color: "bg-amber-50 text-amber-600",
  },
];

// Recent announcements
const announcements = [
  {
    title: "Winter Vacation Announcement",
    description: "Winter vacation will begin from 25 December.",
    date: "Today",
    color: "bg-indigo-50 text-indigo-600",
    icon: Megaphone,
  },
  {
    title: "Parent-Teacher Meeting",
    description: "Parents are requested to attend the upcoming meeting.",
    date: "Yesterday",
    color: "bg-emerald-50 text-emerald-600",
    icon: Users,
  },
  {
    title: "Annual Sports Day",
    description: "Registration is open for all students.",
    date: "18 Dec",
    color: "bg-amber-50 text-amber-600",
    icon: CalendarDays,
  },
];

// Fee information
const feeDetails = [
  {
    child: "Aarav Sharma",
    className: "Class 6 - A",
    amount: "₹5,000",
    status: "Pending",
  },
  {
    child: "Ananya Sharma",
    className: "Class 3 - B",
    amount: "₹3,500",
    status: "Pending",
  },
];

// Academic performance
const subjects = [
  { name: "Mathematics", score: 92, color: "bg-indigo-500" },
  { name: "English", score: 86, color: "bg-blue-500" },
  { name: "Science", score: 89, color: "bg-emerald-500" },
  { name: "Hindi", score: 82, color: "bg-amber-500" },
];

export default function ParentDashboard() {
  let user = {};

  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    user = {};
  }

  const parentName = user?.name || "Parent";

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-6">

      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white shadow-lg shadow-indigo-100 sm:p-8">
        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10" />
        <div className="absolute -bottom-20 right-32 h-48 w-48 rounded-full bg-white/10" />

        <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm text-indigo-100">
              <CalendarDays size={16} />
              {today}
            </div>

            <h1 className="text-2xl font-bold sm:text-3xl">
              Welcome back, {parentName.split(" ")[0]}! 👋
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
              Stay connected with your children's learning journey.
              Track their progress and never miss an important school update.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <span className="rounded-lg bg-white/15 px-3 py-2 text-sm font-medium">
                Parent Portal
              </span>

              <span className="rounded-lg bg-white/15 px-3 py-2 text-sm font-medium">
                Academic Session 2026-27
              </span>
            </div>
          </div>

          <div className="hidden h-28 w-28 shrink-0 items-center justify-center rounded-2xl bg-white/10 sm:flex">
            <GraduationCap size={76} strokeWidth={1.3} />
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={22} />
                </div>

                <ArrowUpRight size={19} className="text-slate-400" />
              </div>

              <p className="mt-4 text-sm font-medium text-slate-500">
                {item.title}
              </p>

              <h2 className="mt-1 text-2xl font-bold text-slate-800">
                {item.value}
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                {item.subtitle}
              </p>
            </div>
          );
        })}
      </section>

      {/* Children Overview */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              My Children
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Monitor your children's academic information
            </p>
          </div>

          <button className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700">
            View All <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {children.map((child) => (
            <div
              key={child.id}
              className="rounded-xl border border-slate-200 p-4 transition hover:border-indigo-200 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-bold ${child.color}`}>
                  {child.avatar}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-slate-800">
                    {child.name}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {child.className} · Roll No. {child.rollNumber}
                  </p>
                </div>

                <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                  Active
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">
                    Attendance
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-800">
                    {child.attendance}%
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">
                    Performance
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-800">
                    {child.performance}%
                  </p>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <button className="flex-1 rounded-lg bg-indigo-50 py-2.5 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-100">
                  Academic Details
                </button>

                <button className="flex-1 rounded-lg border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50">
                  Attendance
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Academic Performance and Fee Details */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Academic Performance */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Academic Performance
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Latest subject-wise performance
              </p>
            </div>

            <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
              <GraduationCap size={20} />
            </div>
          </div>

          <div className="mb-6 rounded-xl bg-indigo-50 p-4">
            <p className="text-sm font-medium text-indigo-700">
              Overall Average
            </p>

            <div className="mt-2 flex items-end justify-between">
              <h3 className="text-3xl font-bold text-indigo-800">
                87.25%
              </h3>

              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                <TrendingUp size={15} />
                Good Progress
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {subjects.map((subject) => (
              <div key={subject.name}>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-medium text-slate-600">
                    {subject.name}
                  </span>

                  <span className="font-bold text-slate-800">
                    {subject.score}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${subject.color}`}
                    style={{ width: `${subject.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fee Details */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Fee Overview
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Pending fee payments
              </p>
            </div>

            <div className="rounded-xl bg-rose-50 p-2.5 text-rose-600">
              <Wallet size={20} />
            </div>
          </div>

          <div className="mb-5 rounded-xl bg-rose-50 p-4">
            <p className="text-sm font-medium text-rose-700">
              Total Outstanding
            </p>

            <h3 className="mt-2 text-3xl font-bold text-rose-800">
              ₹8,500
            </h3>

            <p className="mt-1 text-xs text-rose-600">
              Across all children
            </p>
          </div>

          <div className="space-y-3">
            {feeDetails.map((fee) => (
              <div
                key={fee.child}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3"
              >
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-slate-800">
                    {fee.child}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {fee.className}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm font-bold text-slate-800">
                    {fee.amount}
                  </p>

                  <span className="mt-1 inline-block rounded-md bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-600">
                    {fee.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
            View Payment Details
            <ChevronRight size={16} />
          </button>
        </div>
      </section>

      {/* Events and Announcements */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Upcoming Events */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Upcoming Events
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Important school activities
              </p>
            </div>

            <CalendarDays className="text-indigo-600" size={21} />
          </div>

          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div
                key={event.title}
                className="flex gap-3 rounded-xl border border-slate-100 p-3 transition hover:bg-slate-50"
              >
                <div className={`flex h-12 w-14 shrink-0 flex-col items-center justify-center rounded-xl ${event.color}`}>
                  <span className="text-xs font-bold">
                    {event.date.split(" ")[0]}
                  </span>
                  <span className="text-[10px]">
                    {event.date.split(" ")[1]}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-slate-800">
                    {event.title}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {event.description}
                  </p>

                  <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
                    <Clock size={13} />
                    {event.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Announcements */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Recent Announcements
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Latest updates from school
              </p>
            </div>

            <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
              <Megaphone size={20} />
            </div>
          </div>

          <div className="space-y-4">
            {announcements.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-800">
                        {item.title}
                      </h3>

                      <span className="text-xs text-slate-400">
                        {item.date}
                      </span>
                    </div>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-50 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100">
            View All Announcements
            <ChevronRight size={16} />
          </button>
        </div>
      </section>

      {/* Bottom reminders */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">

        <div className="flex items-start gap-4 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
          <div className="rounded-xl bg-white p-3 text-emerald-600">
            <CheckCircle2 size={22} />
          </div>

          <div>
            <h3 className="font-semibold text-emerald-800">
              Children's attendance is good!
            </h3>

            <p className="mt-1 text-sm leading-6 text-emerald-700">
              Both children have maintained attendance above 90%.
              Keep encouraging regular school attendance.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 rounded-2xl border border-amber-100 bg-amber-50 p-5">
          <div className="rounded-xl bg-white p-3 text-amber-600">
            <AlertCircle size={22} />
          </div>

          <div>
            <h3 className="font-semibold text-amber-800">
              Pending fee payment
            </h3>

            <p className="mt-1 text-sm leading-6 text-amber-700">
              Total outstanding fee is ₹8,500. Please check the payment
              details and complete the payment before the due date.
            </p>
          </div>
        </div>

      </section>
    </div>
  );
}
