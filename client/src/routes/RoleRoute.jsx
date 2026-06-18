import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const roleHome = {
  admin: "/admin",
  faculty: "/faculty",
  student: "/student",
};

export function RoleRoute({ roles, children }) {
  const user = useSelector((state) => state.auth.user);
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role)) return <Navigate to={roleHome[user.role] || "/login"} replace />;
  return children;
}

export function getRoleHome(role) {
  return roleHome[role] || "/login";
}
