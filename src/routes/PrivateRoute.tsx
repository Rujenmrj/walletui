import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getSession } from "@/app/session/sessionContoller";

export default function PrivateRoute() {
  const location = useLocation();


  const token = getSession();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  // return <Navigate to="/unauthorized" replace />;
  return <Outlet />;
}
