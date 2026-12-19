
import React from "react";
import {
  Users,
  GraduationCap,
  UserCheck,
  IndianRupee,
  CalendarDays,
  ClipboardCheck,
  BookOpen,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Bell,
  ChevronRight,
  MoreHorizontal,
  CheckCircle2,
  AlertCircle,
  FileText,
} from "lucide-react";

const stats = [
  {
    title: "Total Students",
    value: "1,248",
    change: "+8.2%",
    description: "Compared to last session",
    icon: GraduationCap,
    color: "blue",
    positive: true,
  },
  {
    title: "Total Teachers",
    value: "68",
    change: "+4.5%",
    description: "Active teaching staff",
    icon: Users,
    color: "violet",
    positive: true,
  },
  {
    title: "Today's Attendance",
    value: "94.8%",
    change: "+2.4%",
    description: "Compared to last week",
    icon: UserCheck,
    color: "emerald",
    positive: true,
  },
  {
    title: "Fee Collection",
    value: "₹18.5L",
    change: "76.5%",
    description: "Of total expected fees",
    icon: IndianRupee,
    color: "amber",
    positive: true,
  },
];

const activities = [
  {
    title: "New student admission completed",
    description: "Aarav Sharma · Class 6-A",
    time: "10 minutes ago",
    icon: GraduationCap,
    color: "blue",
  },
  {
    title: "Monthly attendance report generated",
    description: "Academic Department",
    time: "35 minutes ago",
    icon: ClipboardCheck,
    color: "emerald",
  },
  {
    title: "Fee payment received",
    description: "₹12,500 · Student ID STU1024",
    time: "1 hour ago",
    icon: IndianRupee,
    color: "amber",
  },
  {
    title: "Leave request submitted",
    description: "Rahul Verma · Mathematics",
    time: "2 hours ago",
    icon: FileText,
    color: "violet",
  },
];

const events = [
  {
    title: "Monthly Staff Meeting",
    date: "20 Dec",
    time: "10:00 AM",
    type: "Meeting",
    color: "blue",
  },
  {
    title: "Annual Sports Day",
    date: "23 Dec",
    time: "09:00 AM",
    type: "School Event",
    color: "emerald",
  },
  {
    title: "Winter Examination",
    date: "28 Dec",
    time: "08:30 AM",
    type: "Examination",
    color: "violet",
  },
];

const performance = [
  { subject: "Mathematics", score: 86 },
  { subject: "Science", score: 91 },
  { subject: "English", score: 82 },
  { subject: "Social Studies", score: 78 },
  { subject: "Computer Science", score: 94 },
];

const attendance = [
  { label: "Present", value: 94.8, color: "bg-emerald-500" },
  { label: "Absent", value: 3.2, color: "bg-rose-500" },
  { label: "On Leave", value: 2, color: "bg-amber-400" },
];

const colorStyles = {
  blue: "bg-blue-50 text-blue-600",
  violet: "bg-violet-50 text-violet-600",
  emerald: "bg-emerald-50 text-emerald-600",
  amber: "bg-amber-50 text-amber-600",
};

function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <h2 className="text-base font-bold text-slate-800">{title}</h2>
        {subtitle && (
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}

function StatCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className={`rounded-xl p-3 ${colorStyles[item.color]}`}>
          <Icon size={21} />
        </div>
        <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600">
          <ArrowUpRight size={13} />
          {item.change}
        </span>
      </div>

      <p className="mt-5 text-sm font-medium text-slate-500">
        {item.title}
      </p>
      <h3 className="mt-1 text-2xl font-bold text-slate-800">
        {item.value}
      </h3>
      <p className="mt-1 text-xs text-slate-400">{item.description}</p>
    </div>
  );
}

export default function PrincipalDashboard() {
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  })();

  const firstName = user?.name?.split(" ")[0] || "Principal";

  return (
    <div className="space-y-7 pb-8">
      {/* Welcome Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 p-6 text-white shadow-lg sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-indigo-100">
              Principal's Overview
            </p>
            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
              Welcome back, {firstName}! 👋
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-indigo-100">
              Here's what's happening at your school today. Monitor
              academics, attendance, staff activities, and finances
              from one place.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50">
                View Reports
              </button>
              <button className="rounded-lg border border-white/40 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10">
                School Overview
              </button>
            </div>
          </div>

          <div className="hidden h-32 w-32 items-center justify-center rounded-full border border-white/20 bg-white/10 lg:flex">
            <GraduationCap size={75} strokeWidth={1.2} />
          </div>
        </div>

        <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-white/5" />
        <div className="absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-white/5" />
      </section>

      {/* Statistics */}
      <section>
        <SectionHeading
          title="School Overview"
          subtitle="A quick snapshot of your school's performance"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.title} item={item} />
          ))}
        </div>
      </section>

      {/* Attendance + Fee Collection */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Attendance */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-1">
          <SectionHeading
            title="Today's Attendance"
            subtitle="Student attendance summary"
            action={
              <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
                <MoreHorizontal size={19} />
              </button>
            }
          />

          <div className="flex flex-col items-center py-3">
            <div
              className="relative flex h-40 w-40 items-center justify-center rounded-full"
              style={{
                background:
                  "conic-gradient(#10b981 0% 94.8%, #f43f5e 94.8% 98%, #fbbf24 98% 100%)",
              }}
            >
              <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-3xl font-bold text-slate-800">
                  94.8%
                </span>
                <span className="text-xs text-slate-400">Present</span>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {attendance.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                  <span className="text-sm text-slate-600">
                    {item.label}
                  </span>
                </div>
                <span className="text-sm font-semibold text-slate-800">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Fee Collection */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <SectionHeading
            title="Fee Collection Overview"
            subtitle="Current academic session · 2026–27"
            action={
              <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
                View Details <ChevronRight className="inline" size={16} />
              </button>
            }
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-indigo-50 p-4">
              <p className="text-xs font-medium text-indigo-600">
                Total Expected
              </p>
              <h3 className="mt-2 text-xl font-bold text-slate-800">
                ₹24.2 L
              </h3>
            </div>
            <div className="rounded-xl bg-emerald-50 p-4">
              <p className="text-xs font-medium text-emerald-600">
                Collected
              </p>
              <h3 className="mt-2 text-xl font-bold text-slate-800">
                ₹18.5 L
              </h3>
            </div>
            <div className="rounded-xl bg-rose-50 p-4">
              <p className="text-xs font-medium text-rose-600">
                Outstanding
              </p>
              <h3 className="mt-2 text-xl font-bold text-slate-800">
                ₹5.7 L
              </h3>
            </div>
          </div>

          <div className="mt-8">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">
                Collection Progress
              </span>
              <span className="text-sm font-bold text-emerald-600">
                76.5%
              </span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[76.5%] rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500" />
            </div>
            <div className="mt-3 flex justify-between text-xs text-slate-400">
              <span>₹0</span>
              <span>Target: ₹24.2 L</span>
            </div>
          </div>

          <div className="mt-7 flex items-center gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
            <AlertCircle className="shrink-0 text-amber-600" size={22} />
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Outstanding fee reminder
              </p>
              <p className="mt-1 text-xs text-slate-500">
                ₹5.7 L is pending. Follow up with parents for timely
                collection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Performance + Events */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* Academic Performance */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <SectionHeading
            title="Academic Performance"
            subtitle="Average subject-wise performance"
            action={
              <BookOpen className="text-indigo-500" size={20} />
            }
          />

          <div className="space-y-5">
            {performance.map((item) => (
              <div key={item.subject}>
                <div className="mb-2 flex justify-between">
                  <span className="text-sm font-medium text-slate-600">
                    {item.subject}
                  </span>
                  <span className="text-sm font-bold text-slate-800">
                    {item.score}%
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">
            <TrendingUp size={18} />
            <span className="font-medium">
              Overall academic performance is improving.
            </span>
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <SectionHeading
            title="Upcoming Events"
            subtitle="Important school activities"
            action={
              <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
                View All <ChevronRight className="inline" size={16} />
              </button>
            }
          />

          <div className="space-y-4">
            {events.map((event) => (
              <div
                key={event.title}
                className="flex items-center gap-4 rounded-xl border border-slate-100 p-3 transition hover:bg-slate-50"
              >
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                  <CalendarDays size={18} />
                  <span className="mt-1 text-[10px] font-bold">
                    {event.date}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-slate-800">
                    {event.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <Clock size={13} /> {event.time}
                  </p>
                </div>

                <span className="hidden rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600 sm:block">
                  {event.type}
                </span>
              </div>
            ))}
          </div>

          <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-100 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50">
            <CalendarDays size={17} />
            Open School Calendar
          </button>
        </div>
      </section>

      {/* Recent Activities */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <SectionHeading
          title="Recent Activities"
          subtitle="Latest updates across your school"
          action={
            <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
              View Activity Log <ChevronRight className="inline" size={16} />
            </button>
          }
        />

        <div className="divide-y divide-slate-100">
          {activities.map((activity) => {
            const Icon = activity.icon;

            return (
              <div
                key={activity.title}
                className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
              >
                <div
                  className={`rounded-xl p-3 ${colorStyles[activity.color]}`}
                >
                  <Icon size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-slate-800">
                    {activity.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {activity.description}
                  </p>
                </div>

                <span className="hidden shrink-0 text-xs text-slate-400 sm:block">
                  {activity.time}
                </span>
                <ChevronRight
                  size={17}
                  className="shrink-0 text-slate-300"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Summary */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
          <div className="rounded-xl bg-white p-3 text-emerald-600">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              School is running smoothly
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              No critical operational issues reported today.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-amber-100 bg-amber-50 p-5">
          <div className="rounded-xl bg-white p-3 text-amber-600">
            <Bell size={24} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              3 pending approvals
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Review staff leave requests and administrative tasks.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
