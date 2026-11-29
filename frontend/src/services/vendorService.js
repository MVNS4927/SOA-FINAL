import {
  get,
  post,
  request
} from "./api";

export async function registerVendor(vendorData) {
  return post(
    "/api/vendors/register",
    vendorData
  );
}

export async function getMyVendor() {
  return get(
    "/api/vendors/me"
  );
}

export async function getMyProducts(vendorId) {
  return get(
    `/api/products/vendor/${vendorId}`
  );
}

export async function createProduct(productData) {
  return post(
    "/api/products",
    productData
  );
}

export async function updateProduct(
  productId,
  productData
) {
  return request(
    `/api/products/${productId}`,
    {
      method: "PUT",
      body: JSON.stringify(productData)
    }
  );
}

export async function deleteProduct(productId) {
  return request(
    `/api/products/${productId}`,
    {
      method: "DELETE"
    }
  );
}