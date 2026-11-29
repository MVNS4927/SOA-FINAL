import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Alert from "../components/Alert";
import Field from "../components/Field";

import { createProduct } from "../services/vendorService";

export default function AddProduct() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    imageUrl: ""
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

    if (!form.name.trim()) {
      setError("Product name is required.");
      return;
    }

    if (
      !form.price ||
      Number(form.price) <= 0
    ) {
      setError("Price must be greater than zero.");
      return;
    }

    if (
      form.stock === "" ||
      Number(form.stock) < 0
    ) {
      setError("Stock cannot be negative.");
      return;
    }

    try {

      setSubmitting(true);

      await createProduct({

        name:
          form.name.trim(),

        description:
          form.description.trim(),

        price:
          Number(form.price),

        stock:
          Number(form.stock),

        category:
          form.category.trim(),

        imageUrl:
          form.imageUrl.trim()

      });

      alert(
        "Product created successfully!"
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

        <h1>Add Product</h1>

        <Alert
          kind="error"
          error={error}
        />

        <form
          onSubmit={handleSubmit}
          noValidate
        >

          <Field
            id="product-name"
            label="Product Name"
            type="text"
            value={form.name}
            onChange={update("name")}
            autoFocus
          />

          <div className="field">

            <label htmlFor="product-description">
              Description
            </label>

            <textarea
              id="product-description"
              value={form.description}
              onChange={update("description")}
              rows="4"
              placeholder="Product description"
            />

          </div>

          <Field
            id="product-price"
            label="Price"
            type="number"
            value={form.price}
            onChange={update("price")}
            min="0.01"
            step="0.01"
          />

          <Field
            id="product-stock"
            label="Stock"
            type="number"
            value={form.stock}
            onChange={update("stock")}
            min="0"
          />

          <Field
            id="product-category"
            label="Category"
            type="text"
            value={form.category}
            onChange={update("category")}
          />

          <Field
            id="product-image"
            label="Image URL"
            type="url"
            value={form.imageUrl}
            onChange={update("imageUrl")}
            placeholder="https://example.com/product.jpg"
          />

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={submitting}
          >
            {submitting
              ? "Creating..."
              : "Create Product"}
          </button>

        </form>

      </div>

    </div>
  );
}