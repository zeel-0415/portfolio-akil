import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  define: {
    "import.meta.env.VITE_EMAILJS_SERVICE_ID": JSON.stringify("test-service"),
    "import.meta.env.VITE_EMAILJS_TEMPLATE_ID": JSON.stringify("test-template"),
    "import.meta.env.VITE_EMAILJS_PUBLIC_KEY": JSON.stringify("test-public-key"),
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    clearMocks: true,
    restoreMocks: true,
  },
});
