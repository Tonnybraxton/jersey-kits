import { mkdir } from "node:fs/promises";
import { chromium, devices } from "@playwright/test";

const baseURL = process.env.SCREENSHOT_BASE_URL ?? "http://localhost:3001";
await mkdir("docs/screenshots", { recursive: true });
const browser = await chromium.launch();
try {
  for (const [name, options] of [
    ["desktop", { viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 }],
    ["mobile", devices["iPhone 13"]],
  ]) {
    const context = await browser.newContext(options);
    const page = await context.newPage();
    await page.goto(baseURL, { waitUntil: "networkidle", timeout: 120_000 });
    await page.getByRole("link", { name: "Jersey Kits home", exact: true }).waitFor();
    await page.evaluate(async () => {
      await document.fonts.ready;
      const images = Array.from(document.images);
      images.forEach((image) => { image.loading = "eager"; });
      await Promise.all(images.map((image) => image.decode().catch(() => {})));
    });
    await page.screenshot({ path: `docs/screenshots/home-${name}.png`, fullPage: true });
    console.log(`${name}: ${await page.title()}`);
    await context.close();
  }
} finally {
  await browser.close();
}
