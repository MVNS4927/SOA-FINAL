import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearToken, getToken, setToken, UNAUTHORIZED_EVENT } from "../services/api";
import { decodeJwt, getRoleFromClaims, isTokenExpired } from "../utils/jwt";

const AuthContext = createContext(null);

function buildSession(token) {
  if (!token) return { token: null, user: null };
  const claims = decodeJwt(token);
  return {
    token,
    // Decoded only for showing things in the UI. The backend enforces access.
    user: {
      email: claims?.email || claims?.sub || null,
      role: getRoleFromClaims(claims),
    },
  };
}

function readStoredSession() {
  const token = getToken();
  if (!token) return buildSession(null);
  if (isTokenExpired(decodeJwt(token))) {
    clearToken();
    return buildSession(null);
  }
  return buildSession(token);
}

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [session, setSession] = useState(readStoredSession);
  // Why the last session ended: null | "logout" | "expired" (used for the message on the login page)
  const [endReason, setEndReason] = useState(null);

  const login = useCallback((token) => {
    setToken(token);
    setEndReason(null);
    setSession(buildSession(token));
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setEndReason("logout");
    setSession(buildSession(null));
    navigate("/login", {
      replace: true,
      state: { message: "You have been logged out.", kind: "success" },
    });
  }, [navigate]);

  // The API layer fires this event when an authenticated request returns 401.
  useEffect(() => {
    const onUnauthorized = () => {
      setEndReason("expired");
      setSession(buildSession(null));
      navigate("/login", {
        replace: true,
        state: { message: "Your session has expired. Please login again." },
      });
    };
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
  }, [navigate]);

  const value = useMemo(
    () => ({
      token: session.token,
      user: session.user,
      role: session.user?.role ?? null,
      isAuthenticated: Boolean(session.token),
      endReason,
      login,
      logout,
    }),
    [session, endReason, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
