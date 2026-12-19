
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Wallet,
  CreditCard,
  Megaphone,
  Bell,
  Calendar,
  UserRound,
  Settings,
  HelpCircle,
  LogOut,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  School,
  Menu,
  X,
  ClipboardList,
} from "lucide-react";

const navigation = [
  {
    title: "Overview",
    items: [
      {
        name: "Dashboard",
        path: "/student/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "My Academics",
    items: [
      {
        name: "My Subjects",
        path: "/student/subjects",
        icon: BookOpen,
      },
      {
        name: "My Timetable",
        path: "/student/timetable",
        icon: CalendarDays,
      },
      {
        name: "Attendance",
        path: "/student/attendance",
        icon: ClipboardCheck,
      },
      {
        name: "Homework",
        path: "/student/homework",
        icon: ClipboardList,
      },
      {
        name: "Assignments",
        path: "/student/assignments",
        icon: FileText,
      },
    ],
  },
  {
    title: "Examinations",
    items: [
      {
        name: "Examinations",
        path: "/student/examinations",
        icon: GraduationCap,
      },
      {
        name: "Results & Marks",
        path: "/student/results",
        icon: FileText,
      },
    ],
  },
  {
    title: "Fees & Payments",
    items: [
      {
        name: "My Fees",
        path: "/student/fees",
        icon: Wallet,
      },
      {
        name: "Payment History",
        path: "/student/payments",
        icon: CreditCard,
      },
    ],
  },
  {
    title: "Communication",
    items: [
      {
        name: "Announcements",
        path: "/student/announcements",
        icon: Megaphone,
      },
      {
        name: "Notifications",
        path: "/student/notifications",
        icon: Bell,
      },
      {
        name: "Events",
        path: "/student/events",
        icon: Calendar,
      },
    ],
  },
  {
    title: "My Account",
    items: [
      {
        name: "My Profile",
        path: "/student/profile",
        icon: UserRound,
      },
      {
        name: "Settings",
        path: "/student/settings",
        icon: Settings,
      },
    ],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [openGroups, setOpenGroups] = useState(
    navigation.map((group) => group.title)
  );

  const navigate = useNavigate();

  const toggleGroup = (title) => {
    setOpenGroups((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/login", { replace: true });
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-40 rounded-lg border border-slate-200 bg-white p-2 text-slate-700 shadow-md lg:hidden"
        aria-label="Open sidebar"
      >
        <Menu size={21} />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-200
          bg-white transition-all duration-300 lg:static lg:z-auto
          ${collapsed ? "w-[76px]" : "w-[260px]"}
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* Logo */}
        <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-slate-100 px-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <School size={22} />
            </div>

            {!collapsed && (
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  EducartCloud
                </h2>
                <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                  Student Portal
                </p>
              </div>
            )}
          </div>

          {/* Mobile close */}
          <button
            onClick={() => setMobileOpen(false)}
            className="text-slate-500 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>

          {/* Desktop collapse */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:block"
            aria-label="Toggle sidebar"
          >
            {collapsed ? (
              <ChevronRight size={18} />
            ) : (
              <ChevronLeft size={18} />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
          {navigation.map((group) => {
            const isOpen = openGroups.includes(group.title);

            return (
              <div key={group.title}>
                {!collapsed && (
                  <button
                    onClick={() => toggleGroup(group.title)}
                    className="mb-2 flex w-full items-center justify-between px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400"
                  >
                    {group.title}

                    <ChevronDown
                      size={14}
                      className={`transition-transform ${
                        isOpen ? "" : "-rotate-90"
                      }`}
                    />
                  </button>
                )}

                {(isOpen || collapsed) && (
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;

                      return (
                        <NavLink
                          key={item.path}
                          to={item.path}
                          onClick={() => setMobileOpen(false)}
                          title={collapsed ? item.name : undefined}
                          className={({ isActive }) =>
                            `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                              isActive
                                ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                                : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                            } ${collapsed ? "justify-center" : ""}`
                          }
                        >
                          <Icon size={19} className="shrink-0" />

                          {!collapsed && <span>{item.name}</span>}
                        </NavLink>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="shrink-0 space-y-1 border-t border-slate-100 p-3">
          <NavLink
            to="/student/help"
            title={collapsed ? "Help & Support" : undefined}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${
                isActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-600 hover:bg-slate-100"
              } ${collapsed ? "justify-center" : ""}`
            }
          >
            <HelpCircle size={19} />
            {!collapsed && "Help & Support"}
          </NavLink>

          <button
            onClick={handleLogout}
            title={collapsed ? "Logout" : undefined}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50 ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <LogOut size={19} />
            {!collapsed && "Logout"}
          </button>
        </div>
      </aside>
    </>
  );
}
