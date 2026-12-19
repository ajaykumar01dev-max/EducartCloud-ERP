
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function StudentLayout() {
    return (
        <div className="flex h-screen overflow-hidden bg-slate-50">

            {/* Sidebar */}
            <Sidebar />

            {/* Main content area */}
            <div className="flex min-w-0 flex-1 flex-col overflow-hidden">

                {/* Topbar */}
                <Topbar />

                {/* Page content */}
                <main className="flex-1 overflow-y-auto">
                    <div className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
                        <Outlet />
                    </div>
                </main>

            </div>
        </div>
    );
}
