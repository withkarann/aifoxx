import { expect, test } from "../../playwright-fixture";
import type { Page } from "@playwright/test";

const PAGES = [
  "/",
  "/ai/chatgpt",
  "/category/coding",
  "/trust",
  "/trust/basecamp",
  "/skills",
  "/mcp",
  "/news",
  "/best",
  "/compare",
  "/compare/chatgpt/vs/claude",
  "/submit",
  "/privacy",
];

/** The page is shown once, with its content. */
async function expectWholePage(page: Page) {
  await expect(page.getByRole("link", { name: "AIFOXX home" })).toHaveCount(1);
  await expect(page.locator("main")).toHaveCount(1);
  await expect(page.locator("h1").first()).toBeVisible();
  await expect(page.locator("body")).not.toContainText("SOMETHING_WENT_WRONG");
}

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

for (const path of PAGES) {
  test(`${path} opens`, async ({ page }) => {
    const errors = collectErrors(page);
    const response = await page.goto(path, { waitUntil: "load" });
    expect(response?.status()).toBe(200);

    // The page is only live once a button works, so faults that appear after
    // the first view are seen too.
    const theme = () => page.locator("html").getAttribute("data-theme");
    await expect(async () => {
      const before = await theme();
      await page.getByRole("button", { name: /^Switch theme/ }).click({ timeout: 1_000 });
      expect(await theme()).not.toBe(before);
    }).toPass({ timeout: 8_000 });

    await expectWholePage(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("an unknown address shows the not found page", async ({ page }) => {
  const response = await page.goto("/no-such-page", { waitUntil: "load" });
  expect(response?.status()).toBe(404);
  await expectWholePage(page);
});

test("search, open a tool, open its trust report, and go back", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/", { waitUntil: "load" });
  const search = page.locator("main input").first();
  await expect(async () => {
    await search.fill("");
    await search.fill("chatgpt");
    await expect(page).toHaveURL(/chatgpt/, { timeout: 2_000 });
  }).toPass({ timeout: 10_000 });

  await page.locator('main a[href="/ai/chatgpt"]').first().click();
  await expect(page).toHaveURL(/\/ai\/chatgpt$/);
  await expectWholePage(page);

  await page.locator('main a[href="/trust/chatgpt"]').first().click();
  await expect(page).toHaveURL(/\/trust\/chatgpt$/);
  await expectWholePage(page);
  await expect(page.locator("main")).not.toContainText("REPORT_NOT_FOUND");

  await page.goBack();
  await expect(page).toHaveURL(/\/ai\/chatgpt$/);
  await expectWholePage(page);
  expect(errors).toEqual([]);
});

test("a pricing filter in the address narrows the list", async ({ page }) => {
  await page.goto("/", { waitUntil: "load" });
  const count = page.getByText(/SHOWING .* OF \d+/).first();
  const all = await count.innerText();
  await page.goto("/?pricing=Free", { waitUntil: "load" });
  await expect(count).not.toHaveText(all);
});
