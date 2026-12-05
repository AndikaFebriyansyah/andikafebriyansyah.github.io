import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// "/" untuk repo bernama USERNAME.github.io.
// Untuk repo biasa (mis. "portfolio") ganti jadi "/portfolio/".
export default defineConfig({
  base: "/",
  plugins: [react()],
});