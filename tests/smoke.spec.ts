import { expect, test } from "@playwright/test";

const MAC_ENTRY = "/?skipIntro=1&experience=mac";
const IOS_ENTRY = "/?skipIntro=1&experience=ios";

test.describe("recruiter path", () => {
  test("serves the web resume and the PDF", async ({ page }) => {
    await page.goto("/resume");

    await expect(
      page.getByRole("heading", { name: "Furqan Khan", level: 2 }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Download PDF" }),
    ).toHaveAttribute("href", "/furqan-khan-resume.pdf");
    await expect(page).toHaveTitle(/Resume \| Furqan Khan/);
  });
});

test.describe("desktop shell", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      try {
        window.sessionStorage.setItem("furqan-os-welcome-seen", "true");
      } catch {
        // Storage may be unavailable, and the page still works.
      }
    });
  });

  test("loads the desktop, dock, and menu bar", async ({ page }) => {
    await page.goto(MAC_ENTRY);

    await expect(page.locator(".os-shell")).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Application menu" })).toBeVisible();
    await expect(page.getByLabel("Dock")).toBeVisible();
    await expect(
      page.getByLabel("Dock").getByRole("button", { name: "Finder", exact: true }),
    ).toBeVisible();
  });

  test("opens a case study from Finder and closes it", async ({ page }) => {
    await page.goto(MAC_ENTRY);

    await page.getByLabel("Dock").getByRole("button", { name: "Finder", exact: true }).click();

    const finder = page.locator('.os-window[data-app="finder"]');
    await expect(finder).toBeVisible();

    await finder.getByRole("button", { name: /^PhotoSocial,/ }).dblclick();

    const project = page.locator('.os-window[data-app="project"]');
    await expect(project).toBeVisible();
    await expect(project).toContainText("PhotoSocial");

    await project.getByRole("button", { name: /^Close / }).click();
    await expect(project).toHaveCount(0);
  });

  test("opens and closes Control Center", async ({ page }) => {
    await page.goto(MAC_ENTRY);

    await page.getByRole("button", { name: "Open Control Center", exact: true }).click();

    const controlCenter = page.getByRole("dialog", { name: "Control Center" });
    await expect(controlCenter).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(controlCenter).toHaveCount(0);
  });

  test("opens and closes Mission Control", async ({ page }) => {
    await page.goto(MAC_ENTRY);

    const missionControlButton = page
      .getByLabel("Dock")
      .getByRole("button", { name: "Mission Control" });
    await missionControlButton.focus();
    await page.keyboard.press("Enter");

    const missionControl = page.getByRole("dialog", { name: "Mission Control" });
    await expect(missionControl).toBeVisible();
    await expect(
      missionControl.getByRole("button", { name: "Close Mission Control" }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(missionControl).toHaveCount(0);
  });
});

test.describe("iPhone shell", () => {
  test("switches pages, swipes to the App Library, and opens an app", async ({ page }) => {
    await page.goto(IOS_ENTRY);

    await expect(page.getByLabel("iPhone portfolio")).toBeVisible();

    await page.getByRole("tab", { name: "App Library" }).click();
    await expect(page.getByText("Every app, one place.")).toBeVisible();

    await page.getByRole("tab", { name: "Portfolio" }).click();
    await expect(page.getByLabel("Open experience. Furqan Khan, full-stack developer.")).toBeVisible();

    const home = page.locator(".ios-home");
    const box = await home.boundingBox();
    expect(box).not.toBeNull();

    if (box) {
      await page.mouse.move(box.x + box.width * 0.82, box.y + box.height * 0.55);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width * 0.18, box.y + box.height * 0.55, {
        steps: 12,
      });
      await page.mouse.up();
    }

    await expect(page.getByText(/Utilities \/ index/i)).toBeVisible();

    await page.getByRole("tab", { name: "App Library" }).click();
    await page.getByRole("button", { name: "Open Resume" }).click();
    await expect(page.locator(".ios-app-window")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.locator(".ios-app-window")).toHaveCount(0);
  });

  test("pulls down Notification Center and Control Center from the top edge", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(IOS_ENTRY);
    await expect(page.getByLabel("iPhone portfolio")).toBeVisible();

    const pullDown = async (fromRight: boolean) => {
      const x = fromRight ? 330 : 56;
      await page.mouse.move(x, 20);
      await page.mouse.down();
      await page.mouse.move(x, 150, { steps: 14 });
      await page.mouse.up();
    };

    await pullDown(false);
    await expect(page.getByRole("dialog", { name: "Notification Center" })).toBeVisible();
    await page.keyboard.press("Escape");

    await pullDown(true);
    await expect(page.getByRole("dialog", { name: "Control Center" })).toBeVisible();
    await page.keyboard.press("Escape");
  });
});
