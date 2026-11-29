import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const MESSAGES = {
  logout: { message: "You have been logged out.", kind: "success" },
  expired: { message: "Your session has expired. Please login again.", kind: "info" },
  default: { message: "Please login to continue.", kind: "info" },
};

// Wrap routes that need a logged-in user. The backend still enforces access.
export default function ProtectedRoute() {
  const { isAuthenticated, endReason } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    const { message, kind } = MESSAGES[endReason] || MESSAGES.default;
    return <Navigate to="/login" replace state={{ from: location, message, kind }} />;
  }
  return <Outlet />;
}
