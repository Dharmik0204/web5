import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export function ProtectedRoute({ children }) {
  const token = useSelector((state) => state.auth.token);
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export function PublicRoute({ children }) {
  const token = useSelector((state) => state.auth.token);
  const user = useSelector((state) => state.auth.user);
  if (token && user?.role) {
    const home = { admin: "/admin", faculty: "/faculty", student: "/student" }[user.role];
    return <Navigate to={home} replace />;
  }
  return children;
}
