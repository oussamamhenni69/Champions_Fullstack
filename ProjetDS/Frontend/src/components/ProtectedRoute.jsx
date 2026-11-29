import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../AuthContext";

function ProtectedRoute({ element }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/" state={{ from: location.pathname }} replace />;
  }
  return element;
}

export default ProtectedRoute;