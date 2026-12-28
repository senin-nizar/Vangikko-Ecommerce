import { Navigate, Outlet } from "react-router";

function ProtectedRoute({ tokenKey, redirectTo }) {
  if (!localStorage.getItem(tokenKey)) return <Navigate to={redirectTo} replace />;
  return <Outlet />; // show nested route
}

export default ProtectedRoute;