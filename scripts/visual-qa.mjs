import { chromium, devices } from "@playwright/test";

const browser = await chromium.launch();
const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const desktopPage = await desktop.newPage();
await desktopPage.goto("http://localhost:3000", { waitUntil: "networkidle" });
await desktopPage.screenshot({ path: "test-results/home-desktop.png", fullPage: true });
await desktop.close();

const mobile = await browser.newContext({ ...devices["iPhone 13"], browserName: undefined });
const mobilePage = await mobile.newPage();
await mobilePage.goto("http://localhost:3000", { waitUntil: "networkidle" });
await mobilePage.screenshot({ path: "test-results/home-mobile.png", fullPage: true });
await mobile.close();
await browser.close();
