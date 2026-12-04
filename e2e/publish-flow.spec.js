import { test, expect, devices } from "@playwright/test";

const viewports = [
  { name: "mobile", viewport: devices["iPhone 13"].viewport },
  { name: "tablet", viewport: { width: 768, height: 1024 } },
  { name: "desktop", viewport: { width: 1280, height: 800 } },
];

for (const { name, viewport } of viewports) {
  test.describe(`publish flow - ${name}`, () => {
    test.use({ viewport });

    test("a new user can register, publish, log out and log back in", async ({ page }) => {
      const runId = Date.now();
      const email = `e2e-${name}-${runId}@example.com`;
      const title = `Hello from ${name} (${runId})`;

      await page.goto("/register");
      await page.getByLabel("Display name").fill("E2E Tester");
      await page.getByLabel("Email").fill(email);
      await page.getByLabel("Password").fill("correcthorse");
      await page.getByRole("button", { name: "Register" }).click();
      await expect(page).toHaveURL("/");

      await page.getByRole("link", { name: "Write", exact: true }).click();
      await page.getByLabel("Title").fill(title);
      await page.getByLabel("Body").fill("Published end to end.");
      await page.getByRole("button", { name: "Publish" }).click();

      await expect(page).toHaveURL("/");
      const post = page.getByRole("listitem").filter({ hasText: title });
      await expect(post.getByRole("heading", { name: title })).toBeVisible();
      await expect(post.getByText(/By E2E Tester/)).toBeVisible();
      await expect(post.locator("time")).toBeVisible();
      await page.getByRole("button", { name: "Log out" }).click();
      await expect(page.getByRole("link", { name: "Write", exact: true })).toHaveCount(0);
      await page.getByRole("link", { name: "Log in" }).click();
      await page.getByLabel("Email").fill(email);
      await page.getByLabel("Password").fill("correcthorse");
      await page.getByRole("button", { name: "Log In" }).click();
      await expect(page).toHaveURL("/");
      await expect(page.getByText("Signed in as E2E Tester")).toBeVisible();
    });
  });
}
