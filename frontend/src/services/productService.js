import { get } from "./api";
import { toList } from "../utils/format";

export async function getProducts() {
  const data = await get("/api/products");
  return toList(data);
}

export function getProduct(id) {
  return get(`/api/products/${encodeURIComponent(id)}`, {
    messages: { 404: "Product not found." },
  });
}
