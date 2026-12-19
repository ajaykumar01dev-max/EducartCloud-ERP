
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  ClipboardCheck,
  CalendarDays,
  BookOpen,
  FileText,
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
  MessageCircle,
} from "lucide-react";

const navigationGroups = [
  {
    title: "Overview",
    items: [
      {
        name: "Dashboard",
        path: "/parent/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "My Children",
    items: [
      {
        name: "Children Details",
        path: "/parent/children",
        icon: Users,
      },
      {
        name: "Academic Performance",
        path: "/parent/academics",
        icon: GraduationCap,
      },
      {
        name: "Attendance",
        path: "/parent/attendance",
        icon: ClipboardCheck,
      },
      {
        name: "Timetable",
        path: "/parent/timetable",
        icon: CalendarDays,
      },
      {
        name: "Homework",
        path: "/parent/homework",
        icon: BookOpen,
      },
      {
        name: "Examinations",
        path: "/parent/examinations",
        icon: FileText,
      },
      {
        name: "Results & Marks",
        path: "/parent/results",
        icon: GraduationCap,
      },
    ],
  },
  {
    title: "Fees & Payments",
    items: [
      {
        name: "Fee Details",
        path: "/parent/fees",
        icon: Wallet,
      },
      {
        name: "Payment History",
        path: "/parent/payments",
        icon: CreditCard,
      },
    ],
  },
  {
    title: "Communication",
    items: [
      {
        name: "Announcements",
        path: "/parent/announcements",
        icon: Megaphone,
      },
      {
        name: "Notifications",
        path: "/parent/notifications",
        icon: Bell,
      },
      {
        name: "Events",
        path: "/parent/events",
        icon: Calendar,
      },
      {
        name: "Messages",
        path: "/parent/messages",
        icon: MessageCircle,
      },
    ],
  },
  {
    title: "My Account",
    items: [
      {
        name: "My Profile",
        path: "/parent/profile",
        icon: UserRound,
      },
      {
        name: "Settings",
        path: "/parent/settings",
        icon: Settings,
      },
    ],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [expandedGroups, setExpandedGroups] = useState({
    Overview: true,
    "My Children": true,
    "Fees & Payments": true,
    Communication: true,
    "My Account": true,
  });

  const navigate = useNavigate();

  const toggleGroup = (group) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [group]: !prev[group],
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/login", { replace: true });
  };

  const renderNavigation = () => (
    <div className="flex h-full flex-col">

      {/* Logo */}
      <div
        className={`flex h-[72px] shrink-0 items-center border-b border-slate-200 ${
          collapsed ? "justify-center px-3" : "justify-between px-5"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <School size={23} />
          </div>

          {!collapsed && (
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-800">
                Educart<span className="text-indigo-600">Cloud</span>
              </h1>
              <p className="text-[10px] font-medium uppercase tracking-widest text-slate-400">
                Parent Portal
              </p>
            </div>
          )}
        </div>

        {/* Mobile close */}
        <button
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          aria-label="Close sidebar"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="custom-scrollbar flex-1 space-y-5 overflow-y-auto px-3 py-5">
        {navigationGroups.map((group) => (
          <div key={group.title}>

            {/* Group title */}
            {!collapsed && (
              <button
                onClick={() => toggleGroup(group.title)}
                className="mb-2 flex w-full items-center justify-between px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400"
              >
                {group.title}

                <ChevronDown
                  size={15}
                  className={`transition-transform ${
                    expandedGroups[group.title] ? "" : "-rotate-90"
                  }`}
                />
              </button>
            )}

            {/* Group items */}
            {(collapsed || expandedGroups[group.title]) && (
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end
                      onClick={() => setMobileOpen(false)}
                      title={collapsed ? item.name : ""}
                      className={({ isActive }) =>
                        `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                          collapsed ? "justify-center" : ""
                        } ${
                          isActive
                            ? "bg-indigo-50 text-indigo-700 shadow-sm"
                            : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            size={19}
                            className={`shrink-0 ${
                              isActive
                                ? "text-indigo-600"
                                : "text-slate-400 group-hover:text-indigo-600"
                            }`}
                          />

                          {!collapsed && (
                            <span className="truncate">{item.name}</span>
                          )}

                          {!collapsed && isActive && (
                            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-600" />
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className="shrink-0 space-y-2 border-t border-slate-200 p-3">

        <NavLink
          to="/parent/help"
          onClick={() => setMobileOpen(false)}
          title={collapsed ? "Help & Support" : ""}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              collapsed ? "justify-center" : ""
            } ${
              isActive
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
            }`
          }
        >
          <HelpCircle size={19} />
          {!collapsed && "Help & Support"}
        </NavLink>

        <button
          onClick={handleLogout}
          title={collapsed ? "Logout" : ""}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50 ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <LogOut size={19} />
          {!collapsed && "Logout"}
        </button>

        {/* Collapse button - desktop */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden w-full items-center justify-center gap-2 rounded-xl bg-slate-50 py-2 text-xs font-medium text-slate-500 transition hover:bg-slate-100 lg:flex"
        >
          {collapsed ? (
            <ChevronRight size={17} />
          ) : (
            <>
              <ChevronLeft size={17} />
              Collapse Sidebar
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-40 rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm lg:hidden"
        aria-label="Open sidebar"
      >
        <Menu size={21} />
      </button>

      {/* Desktop sidebar */}
      <aside
        className={`hidden h-screen shrink-0 flex-col border-r border-slate-200 bg-white transition-all duration-300 lg:flex ${
          collapsed ? "w-[76px]" : "w-[260px]"
        }`}
      >
        {renderNavigation()}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="h-full w-[280px] bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {renderNavigation()}
          </aside>
        </div>
      )}
    </>
  );
}
