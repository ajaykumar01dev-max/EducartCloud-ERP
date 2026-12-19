
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Auth Pages
import Login from "../features/auth/pages/Login";
import ForgotPassword from "../features/auth/pages/ForgotPassword";
import ResetPassword from "../features/auth/pages/ResetPassword";

// Route Guards
import ProtectedRoute from "../../src/routes/ProtectedRoute";
import PublicRoute from "../../src/routes/PublicRoute";
import Notfound from "../Notfound";
import Unauthorized from "../components/Unauthorized";
import AdminRoutes from "./AdminRoutes";
import TeacherRouts from "./TeacherRouts";
import PrincipalRoutes from "./PrincipalRoutes";
import StudentRoutes from "./StudentRoutes";
import ParentRoutes from "./ParentRoutes";

// Role-based dashboard URLs
export const roleRoutes = {
  ADMIN: "/admin/dashboard",
  PRINCIPAL: "/principal/dashboard",
  TEACHER: "/teacher/dashboard",
  STUDENT: "/student/dashboard",
  PARENT: "/parent/dashboard",
  ACCOUNTANT: "/accountant/dashboard",
};

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}

        <Route element={<PublicRoute />}>
          {/* Home route */}
          <Route
            path="/"
            element={<Navigate to="/login" replace />}
          />

          <Route path="/login" element={<Login />} />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/reset-password/:token"
            element={<ResetPassword />}
          />
        </Route>

        {/* ================= ADMIN ================= */}

        <Route
          element={<ProtectedRoute allowedRoles={["ADMIN"]} />}
        >
          <Route
            path="/admin/*"
            element={<AdminRoutes />}
          />
        </Route>

        {/* ================= PRINCIPAL ================= */}

        <Route
          element={<ProtectedRoute allowedRoles={["PRINCIPAL"]} />}
        >
          <Route
            path="/principal/*"
            element={<PrincipalRoutes />}
          />
        </Route>

        {/* ================= TEACHER ================= */}

        <Route
          element={<ProtectedRoute allowedRoles={["TEACHER"]} />}
        >
          <Route
            path="/teacher/*"
            element={<TeacherRouts />}
          />
        </Route>

        {/* ================= STUDENT ================= */}

        <Route
          element={<ProtectedRoute allowedRoles={["STUDENT"]} />}
        >
          <Route
            path="/student/*"
            element={<StudentRoutes />}
          />
        </Route>

        {/* ================= PARENT ================= */}

        <Route
          element={<ProtectedRoute allowedRoles={["PARENT"]} />}
        >
          <Route
            path="/parent/*"
            element={<ParentRoutes />}
          />
        </Route>

        {/* ================= ACCOUNTANT ================= */}

        {/* <Route
          element={<ProtectedRoute allowedRoles={["ACCOUNTANT"]} />}
        >
          <Route
            path="/accountant/dashboard"
            element={<Dashboard />}
          />
        </Route> */}

        {/* ================= ERROR ROUTES ================= */}

        <Route
          path="/unauthorized"
          element={<Unauthorized />}
        />

        <Route
          path="*"
          element={<Notfound />}
        />

      </Routes>
    </BrowserRouter>
  );
}
