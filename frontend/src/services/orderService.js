import { get, post } from "./api";
import { toList } from "../utils/format";

// Only productId, quantity and shippingAddress are sent.
// userId, vendorId, price and totalAmount are decided by the backend.
export function createOrder({ items, shippingAddress }) {
  return post("/api/orders", {
    items: items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
    })),
    shippingAddress,
  });
}

export async function getOrders() {
  const data = await get("/api/orders");
  return toList(data);
}

export function getOrder(id) {
  return get(`/api/orders/${encodeURIComponent(id)}`, {
    messages: {
      403: "You are not allowed to view this order.",
      404: "Order not found.",
    },
  });
}
