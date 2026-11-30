import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/Tradesense/",
  build: {
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("firebase")) {
            return "firebase";
          }
          if (id.includes("react-router-dom")) {
            return "router";
          }
          if (id.includes("recharts")) {
            return "charts";
          }
          return undefined;
        },
      },
    },
  },
});
