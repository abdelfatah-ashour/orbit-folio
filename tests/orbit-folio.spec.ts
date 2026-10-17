import { test, expect, type Locator, type Page } from "@playwright/test";

const EMAIL = "hello@orbit.example";
const HEADLINE = "Orbit is a design studio for identities, products and places.";

const viewports = [
  { width: 1440, height: 1000, screenshot: "public/preview.png" },
  { width: 390, height: 844, screenshot: "docs/mobile-preview.png" },
];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

async function expectIdentityTransform(element: Locator) {
  await expect
    .poll(() => element.evaluate((node) => getComputedStyle(node).transform))
    .toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
}

for (const viewport of viewports) {
  const isDesktop = viewport.width > 900;

  test(`Orbit Folio studio flow at ${viewport.width}px`, async ({
    page,
    context,
  }) => {
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    });
    const errors = collectErrors(page);
    await page.goto("/");

    // Identity and landmarks
    await expect(page).toHaveTitle(/Orbit Folio/);
    await expect(
      page.getByRole("heading", { level: 1, name: HEADLINE }),
    ).toBeVisible();
    await expect(page.locator("html")).toHaveClass(/lenis/);
    await expect(page.locator('a[href^="http"]')).toHaveCount(0);
    await expect(page.locator("img")).toHaveCount(0);

    // Let the intro settle before capturing the preview
    await page.waitForTimeout(1800);
    await page.screenshot({ path: viewport.screenshot });

    // Skip link is the first tab stop and becomes visible on focus
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to main content" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();

    // Orbit browser: counter, prev/next with wrap-around, aria-live details
    const featured = page.getByRole("region", { name: "Featured project" });
    const featuredName = featured.getByRole("heading", { level: 2 });
    await expect(featured).toHaveAttribute("aria-live", "polite");
    await expect(featuredName).toHaveText("Tidewell Ferries");
    await expect(featured).toContainText("01");
    await expect(featured).toContainText("19");

    const next = page.getByRole("button", { name: "Next project", exact: true });
    const previous = page.getByRole("button", { name: "Previous project" });
    await next.click();
    await expect(featuredName).toHaveText("Quillstone Press");
    await expect(featured).toContainText("02");
    await previous.click();
    await previous.click();
    await expect(featuredName).toHaveText("Small Hours");
    await next.click();
    await next.click();
    await expect(featuredName).toHaveText("Quillstone Press");

    const orbit = page.getByRole("group", { name: "Project orbit" });
    await expect(orbit.getByRole("button")).toHaveCount(19);

    if (isDesktop) {
      // Tilt follows the pointer and resets when it leaves
      const box = await orbit.boundingBox();
      if (!box) throw new Error("orbit has no box");
      await page.mouse.move(box.x + box.width * 0.85, box.y + box.height * 0.2);
      await page.mouse.move(box.x + box.width * 0.9, box.y + box.height * 0.15);
      await expect
        .poll(() => orbit.evaluate((node) => getComputedStyle(node).transform))
        .not.toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
      await page.mouse.move(2, viewport.height - 2);
      await expectIdentityTransform(orbit);

      // Neighbouring orbit tiles bring their project to the front
      await orbit.getByRole("button", { name: "Show Marrow & Pine" }).click();
      await expect(featuredName).toHaveText("Marrow & Pine");
      await previous.click();
      await expect(featuredName).toHaveText("Quillstone Press");
    }

    // Project dialog: labelled, next project, Escape closes, focus returns
    const openDetails = page.getByRole("button", {
      name: "Open project details",
    });
    await openDetails.click();
    const dialog = page.getByRole("dialog", { name: "Quillstone Press" });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("aria-modal", "true");
    await expect(dialog.getByText("Client")).toBeVisible();
    await dialog.getByRole("button", { name: "Next project" }).click();
    await expect(
      page.getByRole("dialog", { name: "Marrow & Pine" }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(openDetails).toBeFocused();

    // Index: discipline filters, empty state, grid/list toggle
    const index = page.getByRole("list", { name: "Project index" });
    const filters = page.getByRole("group", { name: "Filter by discipline" });
    const allFilter = filters.getByRole("button", { name: /^All/ });
    await index.scrollIntoViewIfNeeded();
    await expect(index.getByRole("listitem")).toHaveCount(19);
    await expect(allFilter).toHaveAttribute("aria-pressed", "true");

    const editorial = filters.getByRole("button", { name: /^Editorial/ });
    await editorial.click();
    await expect(editorial).toHaveAttribute("aria-pressed", "true");
    await expect(allFilter).toHaveAttribute("aria-pressed", "false");
    await expect(index.getByRole("listitem")).toHaveCount(4);
    await expect(page.getByText("Showing 4 of 19 projects")).toBeVisible();

    await filters.getByRole("button", { name: /^Sound/ }).click();
    await expect(index.getByRole("listitem")).toHaveCount(0);
    await expect(page.getByText("No sound projects yet.")).toBeVisible();
    await page.getByRole("button", { name: "Show all work" }).click();
    await expect(index.getByRole("listitem")).toHaveCount(19);
    await expect(allFilter).toHaveAttribute("aria-pressed", "true");
    await expect(allFilter).toBeFocused();

    const gridView = page.getByRole("button", { name: "Grid view" });
    const listView = page.getByRole("button", { name: "List view" });
    await expect(gridView).toHaveAttribute("aria-pressed", "true");
    await listView.click();
    await expect(listView).toHaveAttribute("aria-pressed", "true");
    await expect(gridView).toHaveAttribute("aria-pressed", "false");
    await expect(index).toHaveAttribute("data-view", "list");

    const card = index.getByRole("button", { name: "Tidewell Ferries" });
    await card.click();
    const cardDialog = page.getByRole("dialog", { name: "Tidewell Ferries" });
    await expect(cardDialog).toBeVisible();
    await cardDialog.getByRole("button", { name: "Close project" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(card).toBeFocused();
    await gridView.click();
    await expect(index).toHaveAttribute("data-view", "grid");

    // Practice: accordion with the first capability open by default
    const identity = page.getByRole("button", { name: "Identity systems" });
    await expect(identity).toHaveAttribute("aria-expanded", "true");
    const identityPanel = await identity.getAttribute("aria-controls");
    await expect(page.locator(`[id="${identityPanel}"]`)).toBeVisible();
    const motion = page.getByRole("button", { name: "Motion and sequencing" });
    await expect(motion).toHaveAttribute("aria-expanded", "false");
    await motion.click();
    await expect(motion).toHaveAttribute("aria-expanded", "true");
    await expect(identity).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(`[id="${identityPanel}"]`)).toBeHidden();
    await expect(
      page.getByText("Title sequences, launch films and interface motion"),
    ).toBeVisible();

    // Lab: three arrangements cycle, cards open the dialog
    const lab = page.getByRole("group", { name: "Lab canvas" });
    const rearrange = page.getByRole("button", { name: "Rearrange the lab" });
    await lab.scrollIntoViewIfNeeded();
    await expect(lab).toHaveAttribute("data-arrangement", "scatter");
    await rearrange.click();
    await expect(lab).toHaveAttribute("data-arrangement", "stack");
    await expect(page.getByText("Arrangement 2 of 3: stack")).toBeVisible();
    await rearrange.click();
    await expect(lab).toHaveAttribute("data-arrangement", "line");
    await rearrange.click();
    await expect(lab).toHaveAttribute("data-arrangement", "scatter");
    await lab
      .getByRole("button", { name: "Open Kestrel Bikes from the lab" })
      .click();
    await expect(
      page.getByRole("dialog", { name: "Kestrel Bikes" }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // Navigation: inline on desktop, toggle menu on mobile
    const menu = page.getByRole("button", { name: "Menu" });
    const nav = page.getByRole("navigation", { name: "Primary" });
    if (isDesktop) {
      await expect(menu).toBeHidden();
      await expect(nav.getByRole("link", { name: "Practice" })).toBeVisible();
    } else {
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await expect(menu).toHaveAttribute("aria-expanded", "false");
      await menu.click();
      await expect(menu).toHaveAttribute("aria-expanded", "true");
      await nav.getByRole("link", { name: "Practice" }).click();
      await expect(menu).toHaveAttribute("aria-expanded", "false");
    }

    // Contact: copy email with success and failure messages
    const contact = page.getByRole("region", { name: "Start a project" });
    await contact.scrollIntoViewIfNeeded();
    const copy = contact.getByRole("button", { name: /hello@orbit\.example/ });
    const status = contact.getByRole("status");
    await expect(copy).toContainText(EMAIL);
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await copy.click();
    await expect(status).toHaveText("Email address copied to clipboard.");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      EMAIL,
    );
    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: () => Promise.reject(new Error("blocked")) },
      });
    });
    await copy.click();
    await expect(status).toHaveText(
      `Copying was blocked by the browser. Select ${EMAIL} and copy it manually.`,
    );

    // Layout integrity
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    expect(errors).toEqual([]);
  });
}

test("reduced motion skips smooth scrolling and the intro", async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: HEADLINE }),
  ).toBeVisible();
  await expect(page.locator("html")).not.toHaveClass(/lenis/);
  const featured = page.getByRole("region", { name: "Featured project" });
  await page.getByRole("button", { name: "Next project", exact: true }).click();
  await expect(featured.getByRole("heading", { level: 2 })).toHaveText(
    "Quillstone Press",
  );
  expect(errors).toEqual([]);
});
