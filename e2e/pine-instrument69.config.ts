// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from "@playwright/test";
import runtime from "./pine-runtime.config";

const browser = runtime.projects![0].use;
export default defineConfig({
  testDir: ".",
  testMatch: "pine-instrument69.interaction.spec.ts",
  outputDir: "../.artifacts/pine-instrument69/browser/results",
  reporter: "list",
  workers: 1,
  timeout: 30_000,
  use: { ...browser, serviceWorkers: "allow", trace: "off", screenshot: "only-on-failure", video: "off" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "tablet", use: { viewport: { width: 834, height: 1112 }, deviceScaleFactor: 2, hasTouch: true } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});
