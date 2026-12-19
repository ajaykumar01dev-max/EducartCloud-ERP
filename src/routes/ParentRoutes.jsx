
import { Navigate, Route, Routes } from "react-router-dom";

import ParentLayout from "../features/parent/components/layout/ParentLayout";
import ParentDashboard from "../features/parent/pages/ParentDashboard";
import UnderDevelopment from "../components/UnderDevelopment";

export default function ParentRoutes() {
  return (
    <Routes>
      <Route element={<ParentLayout />}>
        {/* Overview */}
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<ParentDashboard />} />

        {/* My Children */}
        <Route path="children" element={<UnderDevelopment />} />
        <Route path="academics" element={<UnderDevelopment />} />
        <Route path="attendance" element={<UnderDevelopment />} />
        <Route path="timetable" element={<UnderDevelopment />} />
        <Route path="homework" element={<UnderDevelopment />} />
        <Route path="examinations" element={<UnderDevelopment />} />
        <Route path="results" element={<UnderDevelopment />} />

        {/* Fees & Payments */}
        <Route path="fees" element={<UnderDevelopment />} />
        <Route path="payments" element={<UnderDevelopment />} />

        {/* Communication */}
        <Route path="announcements" element={<UnderDevelopment />} />
        <Route path="notifications" element={<UnderDevelopment />} />
        <Route path="events" element={<UnderDevelopment />} />
        <Route path="messages" element={<UnderDevelopment />} />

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
