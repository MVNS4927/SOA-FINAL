import { Link } from "react-router-dom";

// kind: "error" | "success" | "info"
export default function Alert({ kind = "info", children, error }) {
  if (!children && !error) return null;
  const message = children ?? error?.message;
  return (
    <div className={`alert alert-${kind}`} role={kind === "error" ? "alert" : "status"}>
      <span>{message}</span>
      {error?.status === 401 && (
        <Link to="/login" className="alert-link">
          Go to login
        </Link>
      )}
    </div>
  );
}
