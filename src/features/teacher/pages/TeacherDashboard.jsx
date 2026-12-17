
import React from "react";
import {
  Users,
  BookOpen,
  ClipboardCheck,
  FileText,
  CalendarDays,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Bell,
  GraduationCap,
  Plus,
  ClipboardList,
  CalendarCheck,
  BookMarked,
} from "lucide-react";

// Dummy dashboard data
const stats = [
  {
    title: "My Students",
    value: "248",
    subtitle: "Across 6 sections",
    icon: Users,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "My Classes",
    value: "06",
    subtitle: "Assigned sections",
    icon: BookOpen,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "Attendance",
    value: "94.5%",
    subtitle: "Today's average",
    icon: ClipboardCheck,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Pending Reviews",
    value: "18",
    subtitle: "Homework to evaluate",
    icon: FileText,
    color: "bg-orange-50 text-orange-600",
  },
];

const timetable = [
  {
    time: "08:30 - 09:15",
    subject: "Mathematics",
    className: "Class 8 - A",
    room: "Room 204",
    status: "Completed",
    color: "bg-blue-500",
  },
  {
    time: "09:15 - 10:00",
    subject: "Mathematics",
    className: "Class 8 - B",
    room: "Room 205",
    status: "Completed",
    color: "bg-blue-500",
  },
  {
    time: "10:30 - 11:15",
    subject: "Mathematics",
    className: "Class 9 - A",
    room: "Room 301",
    status: "Ongoing",
    color: "bg-emerald-500",
  },
  {
    time: "11:15 - 12:00",
    subject: "Mathematics",
    className: "Class 9 - B",
    room: "Room 302",
    status: "Upcoming",
    color: "bg-violet-500",
  },
  {
    time: "01:00 - 01:45",
    subject: "Mathematics",
    className: "Class 10 - A",
    room: "Room 401",
    status: "Upcoming",
    color: "bg-orange-500",
  },
];

const upcomingExams = [
  {
    subject: "Mathematics",
    exam: "Unit Test - 2",
    className: "Class 8",
    date: "20 Dec 2026",
  },
  {
    subject: "Mathematics",
    exam: "Mid Term Examination",
    className: "Class 9",
    date: "23 Dec 2026",
  },
  {
    subject: "Mathematics",
    exam: "Unit Test - 3",
    className: "Class 10",
    date: "27 Dec 2026",
  },
];

const activities = [
  {
    title: "Homework submitted",
    description: "Aarav Sharma submitted Chapter 5 homework.",
    time: "10 minutes ago",
    icon: FileText,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Attendance completed",
    description: "Class 8-A attendance has been marked.",
    time: "35 minutes ago",
    icon: CheckCircle2,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "New announcement",
    description: "A new school announcement was published.",
    time: "1 hour ago",
    icon: Bell,
    color: "bg-violet-50 text-violet-600",
  },
];

const quickActions = [
  {
    title: "Mark Attendance",
    description: "Record student attendance",
    icon: CalendarCheck,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Assign Homework",
    description: "Create a new homework task",
    icon: BookMarked,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "Enter Marks",
    description: "Update examination marks",
    icon: ClipboardList,
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "View Timetable",
    description: "Check your daily schedule",
    icon: CalendarDays,
    color: "bg-emerald-50 text-emerald-600",
  },
];

function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <h2 className="text-lg font-bold text-slate-800">{title}</h2>
        {subtitle && (
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}

function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {stat.title}
          </p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-800">
            {stat.value}
          </h3>
          <p className="mt-2 text-xs text-slate-500">{stat.subtitle}</p>
        </div>

        <div className={`rounded-xl p-3 ${stat.color}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

export default function TeacherDashboard() {
  const teacherName = (() => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "null");
      return user?.name || "Teacher";
    } catch {
      return "Teacher";
    }
  })();

  return (
    <div className="space-y-7">
      {/* Welcome section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-sm sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <p className="text-sm font-medium text-indigo-100">
            Teacher Dashboard
          </p>

          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            Welcome back, {teacherName}! 👋
          </h1>

          <p className="mt-3 text-sm leading-6 text-indigo-100 sm:text-base">
            Here's what's happening with your classes today.
            Stay organized and keep your students moving forward.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-lg bg-white/15 px-3 py-2 text-sm">
              <CalendarDays size={16} />
              Sunday, 20 December 2026
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white/15 px-3 py-2 text-sm">
              <GraduationCap size={16} />
              Academic Session 2026-27
            </div>
          </div>
        </div>

        <GraduationCap
          size={190}
          className="absolute -right-5 -bottom-10 hidden text-white/10 sm:block"
        />
      </section>

      {/* Stats */}
      <section>
        <SectionHeader
          title="Overview"
          subtitle="Your teaching performance at a glance"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.title} stat={stat} />
          ))}
        </div>
      </section>

      {/* Quick actions */}
      <section>
        <SectionHeader
          title="Quick Actions"
          subtitle="Frequently used teacher tools"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <button
                key={action.title}
                type="button"
                className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm transition hover:border-indigo-200 hover:shadow-md"
              >
                <div className={`rounded-xl p-3 ${action.color}`}>
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-slate-800">
                    {action.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {action.description}
                  </p>
                </div>

                <ArrowUpRight size={17} className="text-slate-400" />
              </button>
            );
          })}
        </div>
      </section>

      {/* Timetable and exams */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Timetable */}
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm xl:col-span-2">
          <SectionHeader
            title="Today's Timetable"
            subtitle="Your scheduled classes for today"
            action={
              <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
                Full timetable
              </button>
            }
          />

          <div className="space-y-3">
            {timetable.map((item, index) => (
              <div
                key={index}
                className="flex flex-col gap-3 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-1 rounded-full ${item.color}`} />

                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {item.subject}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.className} · {item.room}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock size={14} />
                    {item.time}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.status === "Completed"
                        ? "bg-slate-100 text-slate-600"
                        : item.status === "Ongoing"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming exams */}
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <SectionHeader
            title="Upcoming Exams"
            subtitle="Your next examination schedule"
          />

          <div className="space-y-4">
            {upcomingExams.map((exam, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-100 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-600">
                    {exam.className}
                  </span>
                  <CalendarDays size={16} className="text-slate-400" />
                </div>

                <h3 className="mt-3 text-sm font-semibold text-slate-800">
                  {exam.exam}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {exam.subject}
                </p>
                <p className="mt-3 text-xs font-medium text-slate-600">
                  {exam.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent activities and attendance */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent activity */}
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <SectionHeader
            title="Recent Activities"
            subtitle="Latest updates from your classes"
          />

          <div className="space-y-5">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div key={index} className="flex gap-3">
                  <div className={`h-fit rounded-xl p-3 ${activity.color}`}>
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-slate-800">
                      {activity.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {activity.description}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Attendance overview */}
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <SectionHeader
            title="Attendance Overview"
            subtitle="Today's attendance across your classes"
          />

          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <div className="relative flex h-40 w-40 shrink-0 items-center justify-center rounded-full"
              style={{
                background:
                  "conic-gradient(#4f46e5 0% 94.5%, #e2e8f0 94.5% 100%)",
              }}
            >
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-3xl font-bold text-slate-800">
                  94.5%
                </span>
                <span className="text-xs text-slate-500">
                  Present
                </span>
              </div>
            </div>

            <div className="w-full space-y-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-slate-600">
                  <span className="h-3 w-3 rounded-full bg-indigo-600" />
                  Present
                </span>
                <span className="font-semibold text-slate-800">234</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-slate-600">
                  <span className="h-3 w-3 rounded-full bg-slate-200" />
                  Absent
                </span>
                <span className="font-semibold text-slate-800">14</span>
              </div>

              <div className="border-t border-slate-100 pt-3">
                <p className="text-xs text-slate-500">
                  Total students: <strong className="text-slate-800">248</strong>
                </p>
              </div>

              <div className="flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-700">
                <AlertCircle size={16} className="shrink-0" />
                <p>14 students are marked absent today.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Homework reminder */}
      <section className="flex flex-col gap-4 rounded-2xl border border-orange-100 bg-orange-50 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-white p-3 text-orange-600">
            <ClipboardList size={22} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">
              Homework reviews pending
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              You have 18 homework submissions waiting for evaluation.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
        >
          Review Homework
          <ArrowUpRight size={16} />
        </button>
      </section>
    </div>
  );
}
