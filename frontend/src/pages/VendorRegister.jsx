import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Alert from "../components/Alert";
import Field from "../components/Field";

import { registerVendor } from "../services/vendorService";

export default function VendorRegister() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    businessName: "",
    description: "",
    businessEmail: "",
    phone: "",
    address: ""
  });

  const [error, setError] = useState(null);

  const [submitting, setSubmitting] =
    useState(false);

  const update = (field) => (event) => {

    setForm((previous) => ({
      ...previous,
      [field]: event.target.value
    }));

  };

  const handleSubmit = async (event) => {

    event.preventDefault();

    setError(null);

    if (!form.businessName.trim()) {
      setError("Business name is required.");
      return;
    }

    if (!form.businessEmail.trim()) {
      setError("Business email is required.");
      return;
    }

    if (!form.phone.trim()) {
      setError("Phone number is required.");
      return;
    }

    if (!form.address.trim()) {
      setError("Address is required.");
      return;
    }

    try {

      setSubmitting(true);

      await registerVendor({
        businessName:
          form.businessName.trim(),

        description:
          form.description.trim(),

        businessEmail:
          form.businessEmail.trim(),

        phone:
          form.phone.trim(),

        address:
          form.address.trim()
      });

      alert(
        "Business registration submitted. Waiting for admin approval."
      );

      navigate("/vendor", {
        replace: true
      });

    }
    catch (err) {

      setError(err);

    }
    finally {

      setSubmitting(false);

    }
  };

  return (

    <div className="page narrow">

      <div className="card form-card">

        <h1>Register Your Business</h1>

        <p className="muted">
          Register your business to start
          selling products on MarketGrid.
        </p>

        <Alert
          kind="error"
          error={error}
        />

        <form
          onSubmit={handleSubmit}
          noValidate
        >

          <Field
            id="business-name"
            label="Business Name"
            type="text"
            value={form.businessName}
            onChange={update("businessName")}
            autoFocus
          />

          <div className="field">

            <label htmlFor="business-description">
              Description
            </label>

            <textarea
              id="business-description"
              value={form.description}
              onChange={update("description")}
              rows="4"
              placeholder="Describe your business"
            />

          </div>

          <Field
            id="business-email"
            label="Business Email"
            type="email"
            value={form.businessEmail}
            onChange={update("businessEmail")}
          />

          <Field
            id="business-phone"
            label="Phone"
            type="text"
            value={form.phone}
            onChange={update("phone")}
          />

          <div className="field">

            <label htmlFor="business-address">
              Address
            </label>

            <textarea
              id="business-address"
              value={form.address}
              onChange={update("address")}
              rows="4"
              placeholder="Business address"
            />

          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={submitting}
          >
            {submitting
              ? "Registering..."
              : "Register Business"}
          </button>

        </form>

      </div>

    </div>
  );
}