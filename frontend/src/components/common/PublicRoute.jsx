import { Navigate, Outlet } from "react-router";
import { hasValidToken } from "../../utils/auth";

// the opposite of ProtectedRoute: only for people NOT logged in
function PublicRoute({ tokenKey, redirectTo }) {
  if (hasValidToken(tokenKey)) return <Navigate to={redirectTo} replace />;
  return <Outlet />;
}

export default PublicRoute;