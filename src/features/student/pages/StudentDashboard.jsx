
import React from "react";
import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Clock,
  GraduationCap,
  IndianRupee,
  Megaphone,
  ArrowUpRight,
  FileText,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  TrendingUp,
  Bell,
} from "lucide-react";

// Sample dashboard data
const stats = [
  {
    title: "Attendance",
    value: "92.5%",
    subtitle: "Present this academic year",
    icon: ClipboardCheck,
    color: "bg-emerald-50 text-emerald-600",
    trend: "+2.5% this month",
  },
  {
    title: "Overall Performance",
    value: "86.4%",
    subtitle: "Across all subjects",
    icon: TrendingUp,
    color: "bg-indigo-50 text-indigo-600",
    trend: "Good performance",
  },
  {
    title: "Homework Pending",
    value: "04",
    subtitle: "Assignments to complete",
    icon: FileText,
    color: "bg-amber-50 text-amber-600",
    trend: "2 due this week",
  },
  {
    title: "Fee Due",
    value: "₹8,500",
    subtitle: "Next payment pending",
    icon: IndianRupee,
    color: "bg-rose-50 text-rose-600",
    trend: "Due on 25 Dec",
  },
];

const timetable = [
  {
    time: "08:30 - 09:15",
    subject: "Mathematics",
    teacher: "Rahul Verma",
    room: "Room 201",
    color: "bg-indigo-500",
  },
  {
    time: "09:15 - 10:00",
    subject: "English",
    teacher: "Priya Kapoor",
    room: "Room 201",
    color: "bg-blue-500",
  },
  {
    time: "10:15 - 11:00",
    subject: "Science",
    teacher: "Aman Khan",
    room: "Science Lab",
    color: "bg-emerald-500",
  },
  {
    time: "11:00 - 11:45",
    subject: "Social Studies",
    teacher: "Karan Malhotra",
    room: "Room 201",
    color: "bg-amber-500",
  },
];

const homework = [
  {
    subject: "Mathematics",
    title: "Exercise 5.2 - Algebra",
    due: "Today",
    status: "Urgent",
    color: "text-rose-600 bg-rose-50",
  },
  {
    subject: "Science",
    title: "Human Digestive System",
    due: "Tomorrow",
    status: "Pending",
    color: "text-amber-600 bg-amber-50",
  },
  {
    subject: "English",
    title: "Essay Writing",
    due: "22 Dec",
    status: "Pending",
    color: "text-blue-600 bg-blue-50",
  },
];

const announcements = [
  {
    title: "Winter Vacation Announcement",
    description: "Winter vacation will begin from 25 December.",
    date: "Today",
    icon: Megaphone,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Annual Sports Day",
    description: "Sports Day registration is now open.",
    date: "Yesterday",
    icon: CalendarDays,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Parent-Teacher Meeting",
    description: "Meeting scheduled for the upcoming weekend.",
    date: "18 Dec",
    icon: Bell,
    color: "bg-amber-50 text-amber-600",
  },
];

const performance = [
  { subject: "Mathematics", score: 92, color: "bg-indigo-500" },
  { subject: "English", score: 85, color: "bg-blue-500" },
  { subject: "Science", score: 88, color: "bg-emerald-500" },
  { subject: "Hindi", score: 79, color: "bg-amber-500" },
  { subject: "Social Studies", score: 88, color: "bg-violet-500" },
];

export default function StudentDashboard() {
  let user = {};

  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    user = {};
  }

  const studentName = user?.name || "Student";
  const firstName = studentName.split(" ")[0];

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-6">

      {/* Welcome section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white shadow-lg shadow-indigo-100 sm:p-8">
        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10" />
        <div className="absolute -bottom-20 right-32 h-48 w-48 rounded-full bg-white/10" />

        <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm text-indigo-100">
              <CalendarDays size={16} />
              {today}
            </div>

            <h1 className="text-2xl font-bold sm:text-3xl">
              Welcome back, {firstName}! 👋
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
              Keep learning, stay curious, and make today another step
              towards achieving your goals.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="rounded-lg bg-white/15 px-3 py-2 text-sm font-medium">
                {user?.className || "Class 6"} - {user?.sectionName || "A"}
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
        {stats.map((item) => {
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

              <div className="mt-4 border-t border-slate-100 pt-3">
                <span className="text-xs font-medium text-slate-600">
                  {item.trend}
                </span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Main content */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Timetable */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Today's Timetable
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your scheduled classes for today
              </p>
            </div>

            <button className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700">
              View All <ChevronRight size={16} />
            </button>
          </div>

          <div className="space-y-3">
            {timetable.map((item, index) => (
              <div
                key={index}
                className="flex flex-col gap-3 rounded-xl border border-slate-100 p-3 transition hover:bg-slate-50 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-[125px] items-center gap-2 text-xs font-medium text-slate-500">
                  <Clock size={15} />
                  {item.time}
                </div>

                <div className={`h-10 w-1 rounded-full ${item.color}`} />

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-slate-800">
                    {item.subject}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {item.teacher}
                  </p>
                </div>

                <span className="w-fit rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                  {item.room}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Performance */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-800">
              Academic Performance
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your subject-wise scores
            </p>
          </div>

          <div className="mb-6 text-center">
            <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border-[10px] border-indigo-100">
              <div>
                <p className="text-3xl font-bold text-slate-800">86.4%</p>
                <p className="text-xs text-slate-500">Overall score</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {performance.map((item) => (
              <div key={item.subject}>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-medium text-slate-600">
                    {item.subject}
                  </span>
                  <span className="font-bold text-slate-800">
                    {item.score}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Homework and Announcements */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Homework */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Pending Homework
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Complete your assignments on time
              </p>
            </div>

            <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600">
              <BookOpen size={20} />
            </div>
          </div>

          <div className="space-y-3">
            {homework.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">
                    {item.subject}
                  </p>

                  <h3 className="mt-1 truncate text-sm font-semibold text-slate-800">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Due: {item.due}
                  </p>
                </div>

                <span className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${item.color}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>

          <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-50 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100">
            View All Homework <ChevronRight size={16} />
          </button>
        </div>

        {/* Announcements */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Recent Announcements
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Latest updates from your school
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
            View All Announcements <ChevronRight size={16} />
          </button>
        </div>
      </section>

      {/* Bottom information */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">

        {/* Attendance reminder */}
        <div className="flex items-start gap-4 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
          <div className="rounded-xl bg-white p-3 text-emerald-600">
            <CheckCircle2 size={22} />
          </div>

          <div>
            <h3 className="font-semibold text-emerald-800">
              Great attendance!
            </h3>

            <p className="mt-1 text-sm leading-6 text-emerald-700">
              Your attendance is above 90%. Keep maintaining your
              consistency.
            </p>
          </div>
        </div>

        {/* Fee reminder */}
        <div className="flex items-start gap-4 rounded-2xl border border-amber-100 bg-amber-50 p-5">
          <div className="rounded-xl bg-white p-3 text-amber-600">
            <AlertCircle size={22} />
          </div>

          <div>
            <h3 className="font-semibold text-amber-800">
              Fee payment reminder
            </h3>

            <p className="mt-1 text-sm leading-6 text-amber-700">
              Your next fee installment of ₹8,500 is due on 25 December.
              Please complete the payment before the due date.
            </p>
          </div>
        </div>

      </section>
    </div>
  );
}
