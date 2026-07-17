import { defineConfig } from "vitest/config";

export default defineConfig(() => {
  return {
    test: {
      environment: "node",
      env: {
        BASE_URL: "http://localhost:3000",
        PORT: "3000"
      },
    },
  };
});
