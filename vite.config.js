import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Repository GitHub Pages: https://prototipeindonesia.github.io/sahara/
  base: "/sahara/",
});
