import {
  get,
  request
} from "./api";

export async function getPendingVendors() {
  return get("/api/vendors/pending");
}

export async function approveVendor(vendorId) {
  return request(
    `/api/vendors/${vendorId}/approve`,
    {
      method: "PUT"
    }
  );
}

export async function rejectVendor(vendorId) {
  return request(
    `/api/vendors/${vendorId}/reject`,
    {
      method: "PUT"
    }
  );
}