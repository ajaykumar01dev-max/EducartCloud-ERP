
import { Navigate, Route, Routes } from "react-router-dom";

import PrincipalLayout from "../features/principal/components/layout/PrincipalLayout";
import PrincipalDashboard from "../features/principal/pages/PrincipalDashboard";

import UnderDevelopment from "../components/UnderDevelopment";
import Unauthorized from "../components/Unauthorized";

export default function PrincipalRoutes() {
  return (
    <Routes>
      <Route element={<PrincipalLayout />}>

        {/* Default Route */}
        <Route
          index
          element={<Navigate to="dashboard" replace />}
        />

        {/* Overview */}
        <Route
          path="dashboard"
          element={<PrincipalDashboard />}
        />

        {/* School Management */}
        <Route path="students" element={<UnderDevelopment />} />
        <Route path="parents" element={<UnderDevelopment />} />
        <Route path="teachers" element={<UnderDevelopment />} />
        <Route path="staff" element={<UnderDevelopment />} />

        {/* Academics */}
        <Route path="classes" element={<UnderDevelopment />} />
        <Route path="subjects" element={<UnderDevelopment />} />
        <Route path="timetable" element={<UnderDevelopment />} />
        <Route path="attendance" element={<UnderDevelopment />} />
        <Route path="examinations" element={<UnderDevelopment />} />
        <Route path="results" element={<UnderDevelopment />} />
        <Route path="homework" element={<UnderDevelopment />} />

        {/* Finance */}
        <Route path="fee-structure" element={<UnderDevelopment />} />
        <Route path="student-fees" element={<UnderDevelopment />} />
        <Route path="payments" element={<UnderDevelopment />} />

        {/* Communication */}
        <Route path="announcements" element={<UnderDevelopment />} />
        <Route path="notifications" element={<UnderDevelopment />} />
        <Route path="events" element={<UnderDevelopment />} />

        {/* Administration */}
        <Route path="leave-requests" element={<UnderDevelopment />} />
        <Route path="reports" element={<UnderDevelopment />} />

        {/* Account */}
        <Route path="profile" element={<UnderDevelopment />} />
        <Route path="settings" element={<UnderDevelopment />} />
        <Route path="help" element={<UnderDevelopment />} />

        {/* Unauthorized */}
        <Route path="unauthorized" element={<Unauthorized />} />

        {/* Invalid Principal Route */}
        <Route path="*" element={<UnderDevelopment />} />

      </Route>
    </Routes>
  );
}
