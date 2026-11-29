// Reusable API layer. Every request goes to the API Gateway only.

export const BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"
).replace(/\/+$/, "");

const TOKEN_KEY = "token";
export const UNAUTHORIZED_EVENT = "auth:unauthorized";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

export class ApiError extends Error {
  constructor(message, status = 0, data = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

const DEFAULT_MESSAGES = {
  400: "Invalid request. Please check the entered details.",
  401: "Please login to continue.",
  403: "You do not have permission to do that.",
  404: "The requested item was not found.",
  409: "The request conflicts with existing data (for example insufficient stock or a duplicate record).",
  500: "Something went wrong on the server. Please try again later.",
};

// Generic HTTP reason phrases add nothing for the user, so they are ignored.
const USELESS_MESSAGES = new Set([
  "",
  "no message available",
  "bad request",
  "unauthorized",
  "forbidden",
  "not found",
  "conflict",
  "internal server error",
  "service unavailable",
  "bad gateway",
  "gateway timeout",
]);

function usable(text) {
  return (
    typeof text === "string" &&
    !USELESS_MESSAGES.has(text.trim().toLowerCase()) &&
    text.length <= 300
  );
}

// Pulls the most helpful message out of typical Spring Boot error bodies.
function extractMessage(data) {
  if (!data) return null;

  if (typeof data === "string") {
    const text = data.trim();
    return text.startsWith("<") || !usable(text) ? null : text;
  }

  if (data.errors) {
    const items = Array.isArray(data.errors)
      ? data.errors.map((e) =>
          typeof e === "string" ? e : e?.defaultMessage || e?.message
        )
      : Object.values(data.errors);
    const joined = items.filter((m) => typeof m === "string" && m).join(". ");
    if (joined) return joined;
  }

  for (const candidate of [data.message, data.error, data.detail]) {
    if (usable(candidate)) return candidate;
  }
  return null;
}

async function parseBody(response) {
  if (response.status === 204) return null;
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function buildError(status, data, overrides) {
  if (overrides && overrides[status]) return new ApiError(overrides[status], status, data);
  // 401/403 always use the friendly message; other statuses prefer the backend's own text.
  if (status === 401 || status === 403) {
    return new ApiError(DEFAULT_MESSAGES[status], status, data);
  }
  const message =
    extractMessage(data) ||
    DEFAULT_MESSAGES[status] ||
    (status >= 500
      ? DEFAULT_MESSAGES[500]
      : `Request failed (status ${status}).`);
  return new ApiError(message, status, data);
}

/**
 * request(path, { method, body, auth, messages })
 *  - auth: false skips the Authorization header (login / register)
 *  - messages: { [status]: "custom message" } to override an error message
 */
export async function request(path, { method = "GET", body, auth = true, messages } = {}) {
  const token = auth ? getToken() : null;

  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(
      `Cannot reach the server at ${BASE_URL}. Make sure the API Gateway is running and CORS allows this origin.`,
      0
    );
  }

  const data = await parseBody(response);
  if (response.ok) return data;

  if (response.status === 401 && token) {
    clearToken();
    window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
  }
  throw buildError(response.status, data, messages);
}

export const get = (path, options) => request(path, { ...options, method: "GET" });
export const post = (path, body, options) => request(path, { ...options, method: "POST", body });
