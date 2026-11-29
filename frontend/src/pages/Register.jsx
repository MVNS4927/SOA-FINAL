import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import Alert from "../components/Alert";
import Field from "../components/Field";

import { useAuth } from "../context/AuthContext";
import { register } from "../services/authService";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Register() {

  const { isAuthenticated } = useAuth();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    role: "CUSTOMER"
  });

  const [fieldErrors, setFieldErrors] = useState({});

  const [error, setError] = useState(null);

  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/products" replace />;
  }

  const update = (field) => (event) => {

    setForm((prev) => ({
      ...prev,
      [field]: event.target.value
    }));

  };

  const validate = () => {

    const errors = {};

    if (!form.name.trim()) {
      errors.name = "Name is required.";
    }

    if (!form.email.trim()) {
      errors.email = "Email is required.";
    }
    else if (!EMAIL_PATTERN.test(form.email.trim())) {
      errors.email = "Enter a valid email address.";
    }

    if (!form.password) {
      errors.password = "Password is required.";
    }
    else if (form.password.length < 6) {
      errors.password =
        "Password must be at least 6 characters.";
    }

    if (form.confirm !== form.password) {
      errors.confirm = "Passwords do not match.";
    }

    return errors;
  };

  const handleSubmit = async (event) => {

    event.preventDefault();

    setError(null);

    const errors = validate();

    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmitting(true);

    try {

      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        role: form.role
      });

      navigate("/login", {
        replace: true,
        state: {
          message:
            form.role === "VENDOR"
              ? "Vendor account created. Please login and register your business."
              : "Registration successful. Please login.",
          kind: "success"
        }
      });

    }
    catch (err) {

      setError(err);
      setSubmitting(false);

    }
  };

  return (

    <div className="page narrow">

      <div className="card form-card">

        <h1>Create an account</h1>

        <Alert
          kind="error"
          error={error}
        />

        <form
          onSubmit={handleSubmit}
          noValidate
        >

          <Field
            id="register-name"
            label="Name"
            type="text"
            value={form.name}
            onChange={update("name")}
            error={fieldErrors.name}
            autoComplete="name"
            autoFocus
          />

          <Field
            id="register-email"
            label="Email"
            type="email"
            value={form.email}
            onChange={update("email")}
            error={fieldErrors.email}
            autoComplete="email"
          />

          <Field
            id="register-password"
            label="Password"
            type="password"
            value={form.password}
            onChange={update("password")}
            error={fieldErrors.password}
            autoComplete="new-password"
          />

          <Field
            id="register-confirm"
            label="Confirm password"
            type="password"
            value={form.confirm}
            onChange={update("confirm")}
            error={fieldErrors.confirm}
            autoComplete="new-password"
          />

          <div className="field">

            <label htmlFor="register-role">
              Account Type
            </label>

            <select
              id="register-role"
              value={form.role}
              onChange={update("role")}
            >

              <option value="CUSTOMER">
                Customer
              </option>

              <option value="VENDOR">
                Vendor
              </option>

            </select>

          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={submitting}
          >
            {submitting
              ? "Creating account..."
              : "Register"}
          </button>

        </form>

        <p className="form-footer">

          Already have an account?{" "}

          <Link to="/login">
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}