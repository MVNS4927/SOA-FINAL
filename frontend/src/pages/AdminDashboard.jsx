import { useEffect, useState } from "react";
import {
  approveVendor,
  getPendingVendors,
  rejectVendor
} from "../services/adminService";

export default function AdminDashboard() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [error, setError] = useState("");

  async function loadPendingVendors() {
    try {
      setLoading(true);
      setError("");

      const data = await getPendingVendors();

      setVendors(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err?.message ||
          "Unable to load pending vendors."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPendingVendors();
  }, []);

  async function handleApprove(vendorId) {
    try {
      setActionId(vendorId);
      setError("");

      await approveVendor(vendorId);

      setVendors((prev) =>
        prev.filter((vendor) => vendor.id !== vendorId)
      );
    } catch (err) {
      setError(
        err?.message ||
          "Unable to approve vendor."
      );
    } finally {
      setActionId(null);
    }
  }

  async function handleReject(vendorId) {
    try {
      setActionId(vendorId);
      setError("");

      await rejectVendor(vendorId);

      setVendors((prev) =>
        prev.filter((vendor) => vendor.id !== vendorId)
      );
    } catch (err) {
      setError(
        err?.message ||
          "Unable to reject vendor."
      );
    } finally {
      setActionId(null);
    }
  }

  return (
    <main className="page">
      <section className="container">
        <div className="page-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>
              Review and manage vendor registrations.
            </p>
          </div>

          <button
            className="button secondary"
            onClick={loadPendingVendors}
            disabled={loading}
          >
            Refresh
          </button>
        </div>

        {error && (
          <div className="alert error">
            {error}
          </div>
        )}

        {loading ? (
          <div className="empty-state">
            Loading pending vendors...
          </div>
        ) : vendors.length === 0 ? (
          <div className="empty-state">
            <h3>No pending vendors</h3>
            <p>
              There are currently no vendor registrations
              waiting for approval.
            </p>
          </div>
        ) : (
          <div className="admin-vendor-list">
            {vendors.map((vendor) => (
              <article
                key={vendor.id}
                className="card"
              >
                <div className="card-header">
                  <div>
                    <h2>
                      {vendor.businessName}
                    </h2>

                    <span className="status pending">
                      {vendor.status}
                    </span>
                  </div>
                </div>

                <div className="vendor-details">
                  <p>
                    <strong>Business Email:</strong>{" "}
                    {vendor.businessEmail || "-"}
                  </p>

                  <p>
                    <strong>Phone:</strong>{" "}
                    {vendor.phone || "-"}
                  </p>

                  <p>
                    <strong>Address:</strong>{" "}
                    {vendor.address || "-"}
                  </p>

                  <p>
                    <strong>Description:</strong>{" "}
                    {vendor.description || "-"}
                  </p>

                  <p>
                    <strong>User ID:</strong>{" "}
                    {vendor.userId}
                  </p>
                </div>

                <div className="actions">
                  <button
                    className="button primary"
                    disabled={actionId === vendor.id}
                    onClick={() =>
                      handleApprove(vendor.id)
                    }
                  >
                    {actionId === vendor.id
                      ? "Processing..."
                      : "Approve"}
                  </button>

                  <button
                    className="button danger"
                    disabled={actionId === vendor.id}
                    onClick={() =>
                      handleReject(vendor.id)
                    }
                  >
                    Reject
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}