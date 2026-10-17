import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: "http://127.0.0.1:3104",
    browserName: "chromium",
    channel: "chrome",
  },
  webServer: {
    command: "npm run start -- --port 3104",
    url: "http://127.0.0.1:3104",
    reuseExistingServer: true,
  },
  reporter: "list",
});
