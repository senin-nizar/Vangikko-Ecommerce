import { Navigate, Outlet } from "react-router";
import { hasValidToken } from "../../utils/auth";


function ProtectedRoute({ tokenKey, redirectTo }) {
if (!hasValidToken(tokenKey)) return <Navigate to={redirectTo} replace />;  return <Outlet />; 
}

export default ProtectedRoute;  