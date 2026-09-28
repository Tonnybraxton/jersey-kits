import { expect, test } from "@playwright/test";

test("homepage to personalized sandbox checkout", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "THE NEW SEASON HAS ARRIVED" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Shop 26/27" }).click();
  await page
    .getByRole("link", { name: /Arsenal 2026\/27 Home Jersey/ })
    .first()
    .click();
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.getByRole("tab", { name: "Custom" }).click();
  await page.getByLabel("Name").fill("TONNY");
  await page.getByLabel("Number").fill("7");
  await page.getByRole("button", { name: /Add to bag/ }).click();
  await page.getByRole("link", { name: "Checkout securely" }).click();
  await page.getByLabel("Email").fill("fan@example.com");
  await page.getByLabel("Phone").fill("+254700000000");
  await page.getByLabel("First name").fill("Tonny");
  await page.getByLabel("Last name").fill("Fan");
  await page.getByLabel("Street address").fill("12 Stadium Road");
  await page.getByRole("button", { name: "Run sandbox checkout" }).click();
  await expect(
    page.getByRole("heading", { name: "Your order simulation is recorded." }),
  ).toBeVisible();
});

test("admin routes require a staff session", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/login\?next=%2Fadmin/);
  await expect(
    page.getByRole("heading", { name: "Welcome back" }),
  ).toBeVisible();
});

test("league selector holds every club and applies the chosen club theme", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  let clubLinks = page.locator("body > never");
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    const league = page
      .locator("details")
      .filter({ hasText: "Premier League" })
      .first();
    await league.locator("summary").click();
    clubLinks = league.locator('a[href^="/clubs/"]');
  } else {
    await page
      .getByRole("button", { name: "Premier League", exact: true })
      .click();
    clubLinks = page.locator("#league-club-menu").locator('a[href^="/clubs/"]');
  }
  await expect(clubLinks).toHaveCount(20);
  await clubLinks.filter({ hasText: "Arsenal" }).click();
  await expect(page).toHaveURL(/\/clubs\/arsenal/);
  await expect(
    page.getByRole("heading", { name: "Arsenal", exact: true }).first(),
  ).toBeVisible({ timeout: 15_000 });
  await expect(page.locator("main section").first()).toHaveCSS(
    "background-color",
    "rgb(215, 25, 32)",
  );
});
