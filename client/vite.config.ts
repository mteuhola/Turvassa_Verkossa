import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { courseSummaryPdf } from "./scripts/courseSummaryPdf";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), courseSummaryPdf()],
  server: { proxy: { "/api": "http://127.0.0.1:8000" } },
  preview: { proxy: { "/api": "http://127.0.0.1:8000" } },
});
