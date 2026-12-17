
import {
  Users,
  GraduationCap,
  BriefcaseBusiness,
  CalendarCheck,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  Wallet,
  BookOpen,
  ClipboardList,
  CalendarDays,
  Plus,
  Download,
  MoreHorizontal,
  IndianRupee,
} from "lucide-react";

const stats = [
  {
    title: "Total Students",
    value: "1,250",
    change: "+12.5%",
    description: "Compared to last month",
    icon: Users,
    color: "bg-violet-100 text-violet-600",
    positive: true,
  },
  {
    title: "Total Teachers",
    value: "85",
    change: "+4.2%",
    description: "Compared to last month",
    icon: GraduationCap,
    color: "bg-blue-100 text-blue-600",
    positive: true,
  },
  {
    title: "Total Classes",
    value: "32",
    change: "0%",
    description: "No change this month",
    icon: BookOpen,
    color: "bg-amber-100 text-amber-600",
    positive: true,
  },
  {
    title: "Attendance Today",
    value: "94.5%",
    change: "+2.4%",
    description: "Compared to yesterday",
    icon: CalendarCheck,
    color: "bg-emerald-100 text-emerald-600",
    positive: true,
  },
];

const attendanceData = [
  { day: "Mon", value: 88 },
  { day: "Tue", value: 94 },
  { day: "Wed", value: 82 },
  { day: "Thu", value: 96 },
  { day: "Fri", value: 91 },
  { day: "Sat", value: 76 },
];

const activities = [
  {
    title: "New student admission",
    detail: "Aarav Sharma was admitted to Class 8-A.",
    time: "10 minutes ago",
    icon: Users,
    color: "bg-violet-100 text-violet-600",
  },
  {
    title: "Fee payment received",
    detail: "₹15,000 received from Rohan Verma.",
    time: "35 minutes ago",
    icon: Wallet,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "Attendance updated",
    detail: "Class 10-B attendance has been marked.",
    time: "1 hour ago",
    icon: CalendarCheck,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "New announcement",
    detail: "Annual sports day announcement published.",
    time: "2 hours ago",
    icon: ClipboardList,
    color: "bg-amber-100 text-amber-600",
  },
];

const events = [
  {
    title: "Parent-Teacher Meeting",
    date: "19",
    month: "DEC",
    time: "10:00 AM - 01:00 PM",
    type: "Meeting",
  },
  {
    title: "Annual Sports Day",
    date: "22",
    month: "DEC",
    time: "09:00 AM - 03:00 PM",
    type: "Event",
  },
  {
    title: "Winter Vacation Begins",
    date: "25",
    month: "DEC",
    time: "School Holiday",
    type: "Holiday",
  },
];

function SectionHeading({ title, action }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <h2 className="text-base font-semibold text-slate-800">
        {title}
      </h2>
      {action}
    </div>
  );
}

function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {stat.title}
          </p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
            {stat.value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${stat.color}`}>
          <Icon size={22} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
          <TrendingUp size={14} />
          {stat.change}
        </span>
        <span className="text-xs text-slate-400">
          {stat.description}
        </span>
      </div>
    </div>
  );
}

function AttendanceOverview() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <SectionHeading
        title="Attendance Overview"
        action={
          <button className="text-sm font-medium text-violet-600 hover:text-violet-700">
            This Week
          </button>
        }
      />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="text-3xl font-bold text-slate-900">
            94.5%
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Average student attendance
          </p>
        </div>

        <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600">
          <TrendingUp size={14} />
          2.4% this week
        </span>
      </div>

      <div className="mt-8 flex h-44 items-end justify-between gap-3">
        {attendanceData.map((item) => (
          <div
            key={item.day}
            className="flex h-full flex-1 flex-col items-center justify-end gap-3"
          >
            <span className="text-xs font-medium text-slate-500">
              {item.value}%
            </span>

            <div className="flex h-full w-full items-end overflow-hidden rounded-t-md bg-violet-50">
              <div
                className="w-full rounded-t-md bg-violet-600 transition-all hover:bg-violet-700"
                style={{ height: `${item.value}%` }}
              />
            </div>

            <span className="text-xs text-slate-400">
              {item.day}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeeOverview() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <SectionHeading
        title="Fee Collection"
        action={
          <button className="text-slate-400 hover:text-slate-700">
            <MoreHorizontal size={20} />
          </button>
        }
      />

      <p className="text-sm text-slate-500">
        Total fees collected this academic year
      </p>

      <h3 className="mt-2 text-3xl font-bold text-slate-900">
        ₹42,50,000
      </h3>

      <div className="mt-6">
        <div className="mb-2 flex justify-between text-sm">
          <span className="font-medium text-slate-600">
            Collection progress
          </span>
          <span className="font-semibold text-violet-600">
            72%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-violet-600"
            style={{ width: "72%" }}
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
        <div>
          <p className="text-xs text-slate-500">Collected</p>
          <p className="mt-1 font-semibold text-emerald-600">
            ₹42.5 L
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Pending</p>
          <p className="mt-1 font-semibold text-amber-600">
            ₹16.5 L
          </p>
        </div>
      </div>
    </div>
  );
}

function RecentActivities() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <SectionHeading
        title="Recent Activities"
        action={
          <button className="text-sm font-medium text-violet-600 hover:text-violet-700">
            View All
          </button>
        }
      />

      <div className="space-y-5">
        {activities.map((activity, index) => {
          const Icon = activity.icon;

          return (
            <div key={index} className="flex gap-3">
              <div className={`h-10 w-10 shrink-0 rounded-xl flex items-center justify-center ${activity.color}`}>
                <Icon size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-slate-800">
                  {activity.title}
                </h4>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {activity.detail}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {activity.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function UpcomingEvents() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <SectionHeading
        title="Upcoming Events"
        action={
          <button className="text-sm font-medium text-violet-600 hover:text-violet-700">
            View Calendar
          </button>
        }
      />

      <div className="space-y-4">
        {events.map((event) => (
          <div
            key={event.title}
            className="flex items-center gap-4 rounded-lg border border-slate-100 p-3 transition hover:bg-slate-50"
          >
            <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-violet-50 text-violet-700">
              <span className="text-lg font-bold leading-none">
                {event.date}
              </span>
              <span className="mt-1 text-[10px] font-semibold">
                {event.month}
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-semibold text-slate-800">
                {event.title}
              </h4>
              <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                <Clock3 size={13} />
                {event.time}
              </p>
            </div>

            <span className="hidden rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-600 sm:inline-block">
              {event.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuickActions() {
  const actions = [
    { title: "Add Student", icon: Users },
    { title: "Add Teacher", icon: GraduationCap },
    { title: "Collect Fee", icon: IndianRupee },
    { title: "Create Event", icon: CalendarDays },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <SectionHeading title="Quick Actions" />

      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 p-4 text-center transition hover:border-violet-300 hover:bg-violet-50"
            >
              <Icon size={21} className="text-violet-600" />
              <span className="text-xs font-medium text-slate-700">
                {action.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6">

      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Welcome back! Here's what's happening in your school today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50">
            <Download size={16} />
            Export Report
          </button>

          <button className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-violet-700">
            <Plus size={17} />
            Add Student
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} stat={stat} />
        ))}
      </div>

      {/* Attendance and Fees */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <AttendanceOverview />
        <FeeOverview />
      </div>

      {/* Activities and Events */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <RecentActivities />
        <UpcomingEvents />
      </div>

      {/* Quick Actions */}
      <QuickActions />

      <p className="pb-2 text-center text-xs text-slate-400">
        EducartCloud School Management System
      </p>
    </div>
  );
}
