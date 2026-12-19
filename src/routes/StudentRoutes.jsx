import { Navigate, Route, Routes } from "react-router-dom";
import StudentLayout from "../features/student/components/layout/StudentLayout";
import StudentDashboard from "../features/student/pages/StudentDashboard";
import UnderDevelopment from "../components/UnderDevelopment";

export default function StudentRoutes() {
  return (
    <Routes>
      <Route element={<StudentLayout />}>
        {/* Overview */}
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<StudentDashboard />} />

        {/* My Academics */}
        <Route path="subjects" element={<UnderDevelopment />} />
        <Route path="timetable" element={<UnderDevelopment />} />
        <Route path="attendance" element={<UnderDevelopment />} />
        <Route path="homework" element={<UnderDevelopment />} />
        <Route path="assignments" element={<UnderDevelopment />} />

        {/* Examinations */}
        <Route path="examinations" element={<UnderDevelopment />} />
        <Route path="results" element={<UnderDevelopment />} />

        {/* Fees & Payments */}
        <Route path="fees" element={<UnderDevelopment />} />
        <Route path="payments" element={<UnderDevelopment />} />

        {/* Communication */}
        <Route path="announcements" element={<UnderDevelopment />} />
        <Route path="notifications" element={<UnderDevelopment />} />
        <Route path="events" element={<UnderDevelopment />} />

        {/* My Account */}
        <Route path="profile" element={<UnderDevelopment />} />
        <Route path="settings" element={<UnderDevelopment />} />

        {/* Support */}
        <Route path="help" element={<UnderDevelopment />} />

        {/* Fallback */}
        <Route path="*" element={<UnderDevelopment />} />
      </Route>
    </Routes>
  );
}