import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { mockApi } from "./mocks/mockApi";
import { fileURLToPath, URL } from "node:url";
import { commonMockApi } from "@kosme/common/mock";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");

  return {
    plugins: [react(), commonMockApi(), mockApi()],

    server: {
      port: Number(env.VITE_PORT || 5173),
      strictPort: true,
    },

    resolve: {
      dedupe: ["react", "react-dom", "@tanstack/react-query"],
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  };
});
