import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "../features/admin/components/layout/AdminLayout";

import AdminDashboard from "../features/admin/pages/AdminDashboard";
import Students from "../features/admin/pages/Students";
import Parents from "../features/admin/pages/Parents";
import Teachers from "../features/admin/pages/Teachers";
import Staff from "../features/admin/pages/Staff";
import UnderDevelopment from "../components/UnderDevelopment";
// import Classes from "../features/admin/pages/Classes";
// import Subjects from "../../features/admin/pages/Subjects";
// import Timetable from "../../features/admin/pages/Timetable";
// import Attendance from "../../features/admin/pages/Attendance";
// import Examinations from "../../features/admin/pages/Examinations";
// import Results from "../../features/admin/pages/Results";
// import Homework from "../../features/admin/pages/Homework";
// import FeeStructures from "../../features/admin/pages/FeeStructures";
// import StudentFees from "../../features/admin/pages/StudentFees";
// import Payments from "../../features/admin/pages/Payments";
// import Announcements from "../../features/admin/pages/Announcements";
// import Notifications from "../../features/admin/pages/Notifications";
// import Events from "../../features/admin/pages/Events";
// import LeaveRequests from "../../features/admin/pages/LeaveRequests";
// import Reports from "../../features/admin/pages/Reports";
// import AuditLogs from "../../features/admin/pages/AuditLogs";
// import Settings from "../../features/admin/pages/Settings";
// import Profile from "../../features/admin/pages/Profile";
// import Help from "../../features/admin/pages/Help";


export default function AdminRoutes() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>

        {/* Default Admin Route */}
        <Route index element={<Navigate to="dashboard" replace />} />

        {/* Overview */}
        <Route path="dashboard" element={<AdminDashboard />} />

        {/* People Management */}
        <Route path="students" element={<Students />} />
        <Route path="parents" element={<Parents />} />
        <Route path="teachers" element={<Teachers />} />
        <Route path="staff" element={<Staff />} />

        {/* Academics */}
        <Route path="classes" element={<UnderDevelopment />} />
        <Route path="subjects" element={<UnderDevelopment />} />
        <Route path="timetable" element={<UnderDevelopment />} />
        <Route path="attendance" element={<UnderDevelopment />} />
        <Route path="examinations" element={<UnderDevelopment />} />
        <Route path="results" element={<UnderDevelopment />} />
        <Route path="homework" element={<UnderDevelopment />} />

        {/* Finance */}
        <Route path="fee-structures" element={<UnderDevelopment />} />
        <Route path="student-fees" element={<UnderDevelopment />} />
        <Route path="payments" element={<UnderDevelopment />} />

        {/* Communication */}
        <Route path="announcements" element={<UnderDevelopment />} />
        <Route path="notifications" element={<UnderDevelopment />} />
        <Route path="events" element={<UnderDevelopment />} />

        {/* Administration */}
        <Route path="leave-requests" element={<UnderDevelopment />} />
        <Route path="reports" element={<UnderDevelopment />} />
        <Route path="audit-logs" element={<UnderDevelopment />} />
        <Route path="settings" element={<UnderDevelopment />} />

        {/* Other */}
        <Route path="profile" element={<UnderDevelopment />} />
        <Route path="help" element={<UnderDevelopment />} />

        {/* <Route path="unauthorized" element={<Unauthorized />} /> */}

        {/* Invalid Principal Route */}
        <Route path="*" element={<UnderDevelopment />} />


        {/* Academics */}
        {/* <Route path="classes" element={<Classes />} />
        <Route path="subjects" element={<Subjects />} />
        <Route path="timetable" element={<Timetable />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="examinations" element={<Examinations />} />
        <Route path="results" element={<Results />} />
        <Route path="homework" element={<Homework />} /> */}

        {/* Finance */}
        {/* <Route path="fee-structures" element={<FeeStructures />} />
        <Route path="student-fees" element={<StudentFees />} />
        <Route path="payments" element={<Payments />} /> */}

        {/* Communication */}
        {/* <Route path="announcements" element={<Announcements />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="events" element={<Events />} /> */}

        {/* Administration */}
        {/* <Route path="leave-requests" element={<LeaveRequests />} />
        <Route path="reports" element={<Reports />} />
        <Route path="audit-logs" element={<AuditLogs />} />
        <Route path="settings" element={<Settings />} /> */}

        {/* Other */}
        {/* <Route path="profile" element={<Profile />} />
        <Route path="help" element={<Help />} /> */}

      </Route>
    </Routes>
  );
}
