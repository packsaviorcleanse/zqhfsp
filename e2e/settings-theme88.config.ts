// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from "@playwright/test";
import fs from "node:fs";
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
export default defineConfig({ testDir: ".", testMatch: "settings-theme88.interaction.spec.ts", outputDir: "../.artifacts/settings-theme88-results",
  reporter: "list", workers: 1, timeout: 30000,
  use: { trace: "off", screenshot: "only-on-failure", video: "off", launchOptions: fs.existsSync(chrome) ? { executablePath: chrome } : undefined },
  projects: [
    { name: "desktop", use: { browserName: "chromium", viewport: { width: 1440, height: 1000 } } },
    { name: "mobile", use: { browserName: "chromium", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } }
  ] });
