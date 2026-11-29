const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export function formatPrice(value) {
  const number = Number(value);
  return Number.isFinite(number) ? currency.format(number) : "-";
}

export function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

// Backend may return a plain array or a paged object ({ content: [...] }).
export function toList(data) {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.content)) return data.content;
  if (data && Array.isArray(data.data)) return data.data;
  if (data && Array.isArray(data.items)) return data.items;
  return [];
}

export function isActive(product) {
  const flag = product?.active ?? product?.isActive;
  return flag !== false;
}
