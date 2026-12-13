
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

// Dashboard
import Dashboard from "../features/dashboard/Dashboard";

// Route Guards
import ProtectedRoute from "../../src/routes/ProtectedRoute";
import PublicRoute from "../../src/routes/PublicRoute";
import Notfound from "../Notfound";
import Unauthorized from "../Unauthorized";

// Role-based dashboard URLs
export const roleRoutes = {
  ADMIN: "/admin/dashboard",
  PRINCIPAL: "/principal/dashboard",
  TEACHER: "/teacher/dashboard",
  STUDENT: "/student/dashboard",
  PARENT: "/parent/dashboard",
  ACCOUNTANT: "/accountant/dashboard",
};

// Redirect based on logged-in user role
function DashboardRedirect() {
  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const destination = user && roleRoutes[user.role];

  return (
    <Navigate
      to={destination || "/unauthorized"}
      replace
    />
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}

        <Route element={<PublicRoute />}>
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

        {/* ================= ROOT ROUTE ================= */}

        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        {/* ================= AUTHENTICATED ROUTES ================= */}

        {/* Common Dashboard Redirect */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/dashboard"
            element={<DashboardRedirect />}
          />
        </Route>

        {/* ================= ADMIN ================= */}

        <Route
          element={<ProtectedRoute allowedRoles={["ADMIN"]} />}
        >
          <Route
            path="/admin/dashboard"
            element={<Dashboard />}
          />
        </Route>

        {/* ================= PRINCIPAL ================= */}

        <Route
          element={<ProtectedRoute allowedRoles={["PRINCIPAL"]} />}
        >
          <Route
            path="/principal/dashboard"
            element={<Dashboard />}
          />
        </Route>

        {/* ================= TEACHER ================= */}

        <Route
          element={<ProtectedRoute allowedRoles={["TEACHER"]} />}
        >
          <Route
            path="/teacher/dashboard"
            element={<Dashboard />}
          />
        </Route>

        {/* ================= STUDENT ================= */}

        <Route
          element={<ProtectedRoute allowedRoles={["STUDENT"]} />}
        >
          <Route
            path="/student/dashboard"
            element={<Dashboard />}
          />
        </Route>

        {/* ================= PARENT ================= */}

        <Route
          element={<ProtectedRoute allowedRoles={["PARENT"]} />}
        >
          <Route
            path="/parent/dashboard"
            element={<Dashboard />}
          />
        </Route>

        {/* ================= ACCOUNTANT ================= */}

        <Route
          element={<ProtectedRoute allowedRoles={["ACCOUNTANT"]} />}
        >
          <Route
            path="/accountant/dashboard"
            element={<Dashboard />}
          />
        </Route>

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
