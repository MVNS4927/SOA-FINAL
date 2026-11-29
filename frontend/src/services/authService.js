import { ApiError, post } from "./api";

// The login response is expected to contain the JWT.
// Common field names are supported.
function extractToken(data) {
  if (typeof data === "string") {
    return data.replace(/^Bearer\s+/i, "").trim();
  }

  if (!data || typeof data !== "object") {
    return null;
  }

  const token =
    data.token ??
    data.accessToken ??
    data.access_token ??
    data.jwt ??
    data.jwtToken ??
    data.data?.token ??
    null;

  return typeof token === "string"
    ? token.replace(/^Bearer\s+/i, "").trim()
    : null;
}

export async function register({
  name,
  email,
  password,
  role
}) {
  return post(
    "/api/auth/register",
    {
      name,
      email,
      password,
      role
    },
    {
      auth: false,
      messages: {
        409: "An account with this email already exists."
      }
    }
  );
}

export async function login(email, password) {

  const data = await post(
    "/api/auth/login",
    {
      email,
      password
    },
    {
      auth: false,
      messages: {
        401: "Invalid email or password."
      }
    }
  );

  const token = extractToken(data);

  if (!token) {
    throw new ApiError(
      "Login succeeded but the server did not return a token."
    );
  }

  return token;
}