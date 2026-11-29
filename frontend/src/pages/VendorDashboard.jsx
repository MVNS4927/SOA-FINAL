import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Alert from "../components/Alert";

import {
  getMyVendor,
  getMyProducts,
  deleteProduct
} from "../services/vendorService";

export default function VendorDashboard() {

  const [vendor, setVendor] =
    useState(null);

  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(null);

  useEffect(() => {

    loadDashboard();

  }, []);

  const loadDashboard = async () => {

    try {

      setLoading(true);
      setError(null);

      const vendorData =
        await getMyVendor();

      setVendor(vendorData);

      if (vendorData?.id) {

        const productData =
          await getMyProducts(vendorData.id);

        setProducts(
          Array.isArray(productData)
            ? productData
            : []
        );

      }

    }
    catch (err) {

      /*
       * If the vendor has not registered
       * a business yet, the backend may
       * return 404.
       */
      if (err.status === 404) {

        setVendor(null);
        setProducts([]);

      }
      else {

        setError(err);

      }

    }
    finally {

      setLoading(false);

    }
  };

  const handleDelete = async (productId) => {

    const confirmed =
      window.confirm(
        "Are you sure you want to delete this product?"
      );

    if (!confirmed) {
      return;
    }

    try {

      await deleteProduct(productId);

      await loadDashboard();

    }
    catch (err) {

      setError(err);

    }
  };

  if (loading) {

    return (

      <div className="page">

        <div className="card">

          <p>
            Loading vendor dashboard...
          </p>

        </div>

      </div>
    );
  }

  return (

    <div className="page">

      <div className="page-header">

        <div>

          <h1>
            Vendor Dashboard
          </h1>

          <p className="muted">
            Manage your business and products.
          </p>

        </div>

        {vendor?.status === "APPROVED" && (

          <Link
            to="/vendor/products/new"
            className="btn btn-primary"
          >
            + Add Product
          </Link>

        )}

      </div>

      <Alert
        kind="error"
        error={error}
      />

      {!vendor && (

        <div className="card">

          <h2>
            Become a Vendor
          </h2>

          <p>
            You have not registered a business yet.
          </p>

          <Link
            to="/vendor/register"
            className="btn btn-primary"
          >
            Register Business
          </Link>

        </div>

      )}

      {vendor && (

        <>

          <div className="card">

            <h2>
              {vendor.businessName}
            </h2>

            {vendor.description && (

              <p>
                {vendor.description}
              </p>

            )}

            <p>
              <strong>
                Business Email:
              </strong>{" "}
              {vendor.businessEmail}
            </p>

            <p>
              <strong>
                Phone:
              </strong>{" "}
              {vendor.phone}
            </p>

            <p>
              <strong>
                Address:
              </strong>{" "}
              {vendor.address}
            </p>

            <p>

              <strong>
                Status:
              </strong>{" "}

              <span className="role-chip">
                {vendor.status}
              </span>

            </p>

          </div>

          {vendor.status !== "APPROVED" && (

            <div className="card">

              <h2>
                Waiting for Approval
              </h2>

              <p>
                Your vendor account is currently{" "}
                <strong>
                  {vendor.status}
                </strong>.
              </p>

              <p className="muted">
                An administrator must approve
                your business before you can
                add products.
              </p>

            </div>

          )}

          {vendor.status === "APPROVED" && (

            <div className="card">

              <div className="page-header">

                <h2>
                  My Products
                </h2>

                <Link
                  to="/vendor/products/new"
                  className="btn btn-primary"
                >
                  + Add Product
                </Link>

              </div>

              {products.length === 0 ? (

                <div>

                  <p>
                    You haven't added any
                    products yet.
                  </p>

                  <Link
                    to="/vendor/products/new"
                    className="btn btn-primary"
                  >
                    Add Your First Product
                  </Link>

                </div>

              ) : (

                <div className="product-grid">

                  {products.map((product) => (

                    <div
                      className="card product-card"
                      key={product.id}
                    >

                      {product.imageUrl && (

                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="product-image"
                        />

                      )}

                      <h3>
                        {product.name}
                      </h3>

                      <p>
                        {product.description}
                      </p>

                      <p>
                        <strong>
                          ₹
                          {Number(
                            product.price
                          ).toFixed(2)}
                        </strong>
                      </p>

                      <p>
                        Stock:{" "}
                        {product.stock}
                      </p>

                      <p>
                        Category:{" "}
                        {product.category}
                      </p>

                      <button
                        type="button"
                        className="btn"
                        onClick={() =>
                          handleDelete(
                            product.id
                          )
                        }
                      >
                        Delete
                      </button>

                    </div>

                  ))}

                </div>

              )}

            </div>

          )}

        </>

      )}

    </div>
  );
}