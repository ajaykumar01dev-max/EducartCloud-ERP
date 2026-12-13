import { Navigate, Outlet } from "react-router-dom";
import { roleRoutes } from "../../src/routes/AppRoutes";

export default function PublicRoute() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (token && user) {
    return (
      <Navigate
        to={roleRoutes[user.role] || "/unauthorized"}
        replace
      />
    );
  }

  return <Outlet />;
}