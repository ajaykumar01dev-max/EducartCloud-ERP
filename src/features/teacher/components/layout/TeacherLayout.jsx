
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function TeacherLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">

      {/* Teacher Sidebar */}
      <Sidebar />

      {/* Main Section */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">

        {/* Top Navigation */}
        <Topbar />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
            <Outlet />
          </div>
        </main>

      </div>
    </div>
  );
}
