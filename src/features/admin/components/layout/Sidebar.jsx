
import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  UserRound,
  BriefcaseBusiness,
  School,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Clock,
  FileText,
  Wallet,
  Receipt,
  CreditCard,
  Megaphone,
  Bell,
  Calendar,
  ClipboardList,
  BarChart3,
  Settings,
  ShieldCheck,
  ChevronDown,
  ChevronLeft,
  HelpCircle,
  LogOut,
  Building2,
} from "lucide-react";

// Navigation configuration
const menuGroups = [
  {
    title: "OVERVIEW",
    items: [
      { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "PEOPLE MANAGEMENT",
    items: [
      { name: "Students", path: "/admin/students", icon: GraduationCap },
      { name: "Parents", path: "/admin/parents", icon: Users },
      { name: "Teachers", path: "/admin/teachers", icon: UserRound },
      { name: "Staff", path: "/admin/staff", icon: BriefcaseBusiness },
    ],
  },
  {
    title: "ACADEMICS",
    items: [
      { name: "Classes & Sections", path: "/admin/classes", icon: School },
      { name: "Subjects", path: "/admin/subjects", icon: BookOpen },
      { name: "Timetable", path: "/admin/timetable", icon: Clock },
      { name: "Attendance", path: "/admin/attendance", icon: ClipboardCheck },
      { name: "Examinations", path: "/admin/examinations", icon: FileText },
      { name: "Results & Marks", path: "/admin/results", icon: BarChart3 },
      { name: "Homework", path: "/admin/homework", icon: ClipboardList },
    ],
  },
  {
    title: "FINANCE",
    items: [
      { name: "Fee Structure", path: "/admin/fee-structures", icon: Wallet },
      { name: "Student Fees", path: "/admin/student-fees", icon: Receipt },
      { name: "Payments", path: "/admin/payments", icon: CreditCard },
    ],
  },
  {
    title: "COMMUNICATION",
    items: [
      { name: "Announcements", path: "/admin/announcements", icon: Megaphone },
      { name: "Notifications", path: "/admin/notifications", icon: Bell },
      { name: "Events", path: "/admin/events", icon: Calendar },
    ],
  },
  {
    title: "ADMINISTRATION",
    items: [
      { name: "Leave Requests", path: "/admin/leave-requests", icon: CalendarDays },
      { name: "Reports", path: "/admin/reports", icon: BarChart3 },
      { name: "Audit Logs", path: "/admin/audit-logs", icon: ShieldCheck },
      { name: "Settings", path: "/admin/settings", icon: Settings },
    ],
  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [collapsed, setCollapsed] = useState(false);

  const [openGroups, setOpenGroups] = useState({
    ACADEMICS: true,
    "PEOPLE MANAGEMENT": true,
  });

  // Toggle navigation group
  const toggleGroup = (title) => {
    setOpenGroups((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  // Check active group
  const isGroupActive = (items) =>
    items.some((item) => location.pathname === item.path);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/login", { replace: true });
  };

  return (
    <aside
      className={`flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white transition-all duration-300 ${
        collapsed ? "w-[76px]" : "w-[260px]"
      }`}
    >
      {/* Logo */}
      <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-slate-100 px-4">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <Building2 size={22} />
          </div>

          {!collapsed && (
            <div className="min-w-0">
              <h1 className="text-lg font-bold tracking-tight text-slate-900">
                Educart<span className="text-indigo-600">Cloud</span>
              </h1>
              <p className="text-[10px] font-medium tracking-widest text-slate-400">
                SCHOOL MANAGEMENT
              </p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="hidden rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 lg:block"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ChevronLeft
            size={18}
            className={`transition-transform duration-300 ${
              collapsed ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* School Information */}
      {!collapsed && (
        <div className="mx-3 mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
            <School size={19} />
          </div>

          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-slate-800">
              Educart Public School
            </p>
            <p className="mt-0.5 text-[10px] text-slate-500">
              Academic Session 2026-27
            </p>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="custom-scrollbar flex-1 overflow-y-auto px-3 py-5">
        {menuGroups.map((group) => {
          const groupActive = isGroupActive(group.items);

          const isOpen =
            openGroups[group.title] ?? groupActive;

          return (
            <div key={group.title} className="mb-5">
              {/* Group Heading */}
              {!collapsed && group.title !== "OVERVIEW" && (
                <button
                  type="button"
                  onClick={() => toggleGroup(group.title)}
                  className={`mb-2 flex w-full items-center justify-between px-3 text-[10px] font-bold tracking-[1.2px] transition-colors ${
                    groupActive ? "text-indigo-600" : "text-slate-400"
                  }`}
                >
                  {group.title}

                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              )}

              {/* Group Items */}
              {(isOpen || collapsed || group.title === "OVERVIEW") && (
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;

                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        title={collapsed ? item.name : undefined}
                        className={({ isActive }) =>
                          `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                            isActive
                              ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                              : "text-slate-600 hover:bg-slate-100 hover:text-indigo-600"
                          } ${collapsed ? "justify-center" : ""}`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <Icon
                              size={18}
                              className={`shrink-0 ${
                                isActive
                                  ? "text-white"
                                  : "text-slate-400 group-hover:text-indigo-600"
                              }`}
                            />

                            {!collapsed && (
                              <span className="truncate">{item.name}</span>
                            )}
                          </>
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="shrink-0 border-t border-slate-100 p-3">
        <NavLink
          to="/admin/help"
          title={collapsed ? "Help & Support" : undefined}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition ${
              isActive
                ? "bg-indigo-50 text-indigo-600"
                : "text-slate-600 hover:bg-slate-100 hover:text-indigo-600"
            } ${collapsed ? "justify-center" : ""}`
          }
        >
          <HelpCircle size={18} className="shrink-0 text-slate-400" />
          {!collapsed && <span>Help & Support</span>}
        </NavLink>

        <button
          type="button"
          onClick={handleLogout}
          title={collapsed ? "Logout" : undefined}
          className={`mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-rose-500 transition hover:bg-rose-50 ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
