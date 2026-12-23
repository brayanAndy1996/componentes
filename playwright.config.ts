import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: 4,
  timeout: 30_000,
  use: { baseURL: "http://localhost:3100", locale: "es-ES" },
  webServer: { command: "npx next dev -p 3100", url: "http://localhost:3100/vista", reuseExistingServer: true, timeout: 60_000 },
});
