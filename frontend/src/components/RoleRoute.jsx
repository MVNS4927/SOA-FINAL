import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RoleRoute({ roles }) {
  const {
    isAuthenticated,
    role
  } = useAuth();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  if (!roles.includes(role)) {
    return (
      <Navigate
        to="/products"
        replace
      />
    );
  }

  return <Outlet />;
}