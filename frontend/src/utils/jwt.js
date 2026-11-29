// Decodes the payload of a JWT so the UI can show the user's role/email.
// This is for display only. The backend is responsible for real authorization.

export function decodeJwt(token) {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}

export function isTokenExpired(claims) {
  if (!claims || typeof claims.exp !== "number") return false;
  return claims.exp * 1000 <= Date.now();
}

// Roles may appear as "role", "roles" or "authorities", with or without the
// "ROLE_" prefix. Returns e.g. "CUSTOMER", "VENDOR", "ADMIN" or null.
export function getRoleFromClaims(claims) {
  if (!claims) return null;
  let raw = claims.role ?? claims.roles ?? claims.authorities ?? null;
  if (Array.isArray(raw)) raw = raw[0];
  if (raw && typeof raw === "object") raw = raw.authority ?? raw.name ?? null;
  if (typeof raw !== "string" || !raw) return null;
  return raw.replace(/^ROLE_/i, "").toUpperCase();
}
