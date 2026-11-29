import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";

import Alert from "../components/Alert";
import Field from "../components/Field";
import { useAuth } from "../context/AuthContext";
import { login as loginRequest } from "../services/authService";

function getRoleRedirect(role) {
  switch (role) {
    case "ADMIN":
      return "/admin";

    case "VENDOR":
      return "/vendor";

    case "CUSTOMER":
    default:
      return "/products";
  }
}

export default function Login() {
  const {
    isAuthenticated,
    role,
    login
  } = useAuth();

  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  /*
   * If the user was redirected to login because they
   * tried to access a protected page, remember that page.
   */
  const requestedPath =
    location.state?.from?.pathname || null;

  const flash = location.state?.message;
  const flashKind =
    location.state?.kind || "info";

  /*
   * Once authentication state changes to true,
   * redirect according to the logged-in user's role.
   */
  if (isAuthenticated) {
    const destination =
      requestedPath || getRoleRedirect(role);

    return (
      <Navigate
        to={destination}
        replace
      />
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError(null);

    if (!email.trim() || !password) {
      setError({
        message:
          "Please enter your email and password."
      });

      return;
    }

    setSubmitting(true);

    try {
      /*
       * loginRequest returns the JWT.
       */
      const token = await loginRequest(
        email.trim(),
        password
      );

      /*
       * AuthContext stores the JWT and extracts:
       * email
       * role
       */
      login(token);

      /*
       * IMPORTANT:
       * Do NOT navigate here.
       *
       * login(token) updates AuthContext.
       * The component will render again.
       * The isAuthenticated block above will then
       * redirect according to the role.
       */

    } catch (err) {
      setError(err);
      setSubmitting(false);
    }
  };

  return (
    <div className="page narrow">
      <div className="card form-card">

        <h1>Login</h1>

        <Alert kind={flashKind}>
          {flash}
        </Alert>

        <Alert
          kind="error"
          error={error}
        />

        <form
          onSubmit={handleSubmit}
          noValidate
        >

          <Field
            id="login-email"
            label="Email"
            type="email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            autoComplete="email"
            autoFocus
          />

          <Field
            id="login-password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            autoComplete="current-password"
          />

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={submitting}
          >
            {submitting
              ? "Logging in..."
              : "Login"}
          </button>

        </form>

        <p className="form-footer">
          New to MarketGrid?{" "}
          <Link to="/register">
            Create an account
          </Link>
        </p>

      </div>
    </div>
  );
}