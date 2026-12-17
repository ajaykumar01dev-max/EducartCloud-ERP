
import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  CalendarDays,
  Clock,
  FileText,
  ClipboardList,
  Megaphone,
  Bell,
  Calendar,
  UserRound,
  Settings,
  HelpCircle,
  LogOut,
  ChevronDown,
  ChevronLeft,
  School,
  BookMarked,
} from "lucide-react";

const menuGroups = [
  {
    title: "OVERVIEW",
    items: [
      {
        name: "Dashboard",
        path: "/teacher/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "MY ACADEMICS",
    items: [
      {
        name: "My Classes",
        path: "/teacher/classes",
        icon: School,
      },
      {
        name: "My Students",
        path: "/teacher/students",
        icon: Users,
      },
      {
        name: "My Subjects",
        path: "/teacher/subjects",
        icon: BookOpen,
      },
      {
        name: "Timetable",
        path: "/teacher/timetable",
        icon: Clock,
      },
    ],
  },
  {
    title: "ACADEMIC WORK",
    items: [
      {
        name: "Attendance",
        path: "/teacher/attendance",
        icon: ClipboardCheck,
      },
      {
        name: "Homework",
        path: "/teacher/homework",
        icon: BookMarked,
      },
      {
        name: "Assignments",
        path: "/teacher/assignments",
        icon: ClipboardList,
      },
      {
        name: "Examinations",
        path: "/teacher/examinations",
        icon: FileText,
      },
      {
        name: "Marks & Results",
        path: "/teacher/results",
        icon: GraduationCap,
      },
    ],
  },
  {
    title: "COMMUNICATION",
    items: [
      {
        name: "Announcements",
        path: "/teacher/announcements",
        icon: Megaphone,
      },
      {
        name: "Notifications",
        path: "/teacher/notifications",
        icon: Bell,
      },
      {
        name: "Events",
        path: "/teacher/events",
        icon: Calendar,
      },
    ],
  },
  {
    title: "PERSONAL",
    items: [
      {
        name: "Leave Requests",
        path: "/teacher/leave-requests",
        icon: CalendarDays,
      },
      {
        name: "My Profile",
        path: "/teacher/profile",
        icon: UserRound,
      },
      {
        name: "Settings",
        path: "/teacher/settings",
        icon: Settings,
      },
    ],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openGroups, setOpenGroups] = useState({
    "MY ACADEMICS": true,
    "ACADEMIC WORK": true,
  });

  const location = useLocation();

  const toggleGroup = (title) => {
    setOpenGroups((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const isGroupActive = (items) =>
    items.some((item) => location.pathname === item.path);

  const handleLogout = () => {
    // Dispatch Redux logout action here.
    // Example: dispatch(logout());
  };

  return (
    <aside
      className={`flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white transition-all duration-300 ${
        collapsed ? "w-[76px]" : "w-[260px]"
      }`}
    >
      {/* Logo */}
      <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-slate-100 px-5">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <School size={22} />
          </div>

          {!collapsed && (
            <div className="min-w-0">
              <h1 className="text-lg font-bold tracking-tight text-slate-900">
                Educart<span className="text-indigo-600">Cloud</span>
              </h1>
              <p className="text-[10px] font-medium tracking-widest text-slate-400">
                TEACHER PORTAL
              </p>
            </div>
          )}
        </div>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:block"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ChevronLeft
            size={18}
            className={`transition-transform ${
              collapsed ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* School Information */}
      {!collapsed && (
        <div className="mx-3 mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
            <GraduationCap size={19} />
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
      <nav className="flex-1 overflow-y-auto px-3 py-5">
        {menuGroups.map((group) => {
          const groupActive = isGroupActive(group.items);
          const isOpen = openGroups[group.title] ?? groupActive;

          return (
            <div key={group.title} className="mb-5">
              {!collapsed && group.title !== "OVERVIEW" && (
                <button
                  onClick={() => toggleGroup(group.title)}
                  className={`mb-2 flex w-full items-center justify-between px-3 text-[10px] font-bold tracking-[1.2px] ${
                    groupActive ? "text-indigo-600" : "text-slate-400"
                  }`}
                >
                  {group.title}

                  <ChevronDown
                    size={14}
                    className={`transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              )}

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
                          `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all ${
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

      {/* Bottom Actions */}
      <div className="shrink-0 border-t border-slate-100 p-3">
        <NavLink
          to="/teacher/help"
          title={collapsed ? "Help & Support" : undefined}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-slate-600 transition hover:bg-slate-100 hover:text-indigo-600"
        >
          <HelpCircle size={18} className="shrink-0 text-slate-400" />
          {!collapsed && <span>Help & Support</span>}
        </NavLink>

        <button
          onClick={handleLogout}
          title={collapsed ? "Logout" : undefined}
          className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-rose-500 transition hover:bg-rose-50"
        >
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
