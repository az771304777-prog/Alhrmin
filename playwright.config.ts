import { defineConfig, devices } from "@playwright/test";

const appOrigin = process.env.APP_ORIGIN ?? "http://localhost:3000";
process.env.FINANCE_MFA_STEP_UP_MINUTES ??= "15";

export default defineConfig({
  testDir: "./tests/browser",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? "github" : "html",
  use: {
    baseURL: appOrigin,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "corepack pnpm start",
    url: `${appOrigin}/login`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
