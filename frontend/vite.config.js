import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// No dev proxy on purpose: the app calls the API Gateway directly
// (VITE_API_BASE_URL) and relies on CORS being enabled in the Gateway.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
