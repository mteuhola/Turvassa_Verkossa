import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { courseSummaryPdf } from "./scripts/courseSummaryPdf";

// https://vite.dev/config/
const proxy = { "^/api(?!/store/?(?:[?]|$))(?:/|$)": "http://127.0.0.1:8000" };

export default defineConfig({
  plugins: [react(), tailwindcss(), courseSummaryPdf()],
  server: { proxy },
  preview: { proxy },
});
