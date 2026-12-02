import { test, expect, Page } from "@playwright/test";
const key = "gic-marketplace-v1";
async function start(p: Page) {
  await p.goto("/");
  await expect(
    p.getByRole("heading", {
      name: "Extraordinary spaces. Endless inspiration.",
    }),
  ).toBeVisible();
  await p.getByRole("button", { name: "Demo access" }).click();
}
async function demo(p: Page, role: string) {
  if (
    (await p
      .getByRole("button", { name: "Demo access" })
      .getAttribute("aria-expanded")) !== "true"
  )
    await p.getByRole("button", { name: "Demo access" }).click();
  await p.getByRole("button", { name: `${role} Demo`, exact: true }).click();
  await expect(p).toHaveURL(new RegExp(`/${role.toLowerCase()}/dashboard/`));
}
async function revealHome(p: Page) {
  await expect(p.getByRole("button", { name: "Demo access" })).toBeEnabled();
  await p.locator(".category-section").scrollIntoViewIfNeeded();
  await expect(p.locator(".category-section .section-heading")).toHaveCSS(
    "opacity",
    "1",
  );
  await p.locator(".editorial-copy").scrollIntoViewIfNeeded();
  await expect(p.locator(".editorial-copy")).toHaveCSS("opacity", "1");
  await p.evaluate(() => window.scrollTo(0, 0));
  await expect(p.locator(".header")).toHaveClass(/on-hero/);
}
async function seed(p: Page) {
  return p.evaluate((k) => JSON.parse(localStorage.getItem(k)!), key);
}
test("complete customer enquiry and two-way vendor messaging", async ({
  page,
}) => {
  await start(page);
  await page
    .getByRole("button", { name: "Customer Demo", exact: true })
    .click();
  await expect(page).toHaveURL(/customer\/dashboard/);
  await page.goto("/design/nordic-oak-kitchen/");
  await page
    .getByRole("button", { name: "Contact designer", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Phone number" })
    .fill("+91 9876543210");
  await page
    .getByRole("textbox", { name: "Message", exact: true })
    .fill("We would love to discuss a kitchen for our new home.");
  await page
    .getByRole("textbox", { name: "Project requirements" })
    .fill("A 30 square metre kitchen in warm oak.");
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Send enquiry", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("Enquiry sent");
  let s = await seed(page);
  const enquiry = s.enquiries[0];
  expect(enquiry.vendorId).toBe("v2");
  expect(enquiry.customerId).toBe("c1");
  await demo(page, "Vendor");
  await page.goto("/vendor/messages/");
  await page
    .getByRole("button")
    .filter({ hasText: "Alex Morgan" })
    .first()
    .click();
  await page
    .getByRole("textbox", { name: "Message", exact: true })
    .fill("We can arrange a consultation on Friday.");
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(
    page
      .getByText("We can arrange a consultation on Friday.", { exact: true })
      .first(),
  ).toBeVisible();
  await demo(page, "Customer");
  await page.goto(`/customer/messages/?enquiry=${enquiry.id}`);
  await expect(
    page
      .getByText("We can arrange a consultation on Friday.", { exact: true })
      .last(),
  ).toBeVisible();
  await page
    .getByRole("textbox", { name: "Message", exact: true })
    .fill("Friday works perfectly, thank you.");
  await page.getByRole("button", { name: "Send message" }).click();
  s = await seed(page);
  expect(s.enquiries[0].status).toBe("In Discussion");
  expect(s.enquiries[0].messages.at(-1).body).toContain("Friday works");
});
test("vendor submission, admin approval, suspension and reactivation", async ({
  page,
}) => {
  await start(page);
  await page.getByRole("button", { name: "Vendor Demo", exact: true }).click();
  await page.goto("/vendor/portfolio/add/");
  await page
    .getByRole("textbox", { name: "Design / project title" })
    .fill("The Browser Test Residence");
  await page
    .getByRole("textbox", { name: "Project description" })
    .fill(
      "A beautifully considered test residence in warm oak and natural stone, composed around light and proportion.",
    );
  await page
    .getByRole("textbox", { name: "Materials", exact: true })
    .fill("Oak, marble, linen");
  await page
    .getByRole("button", { name: "Submit for approval", exact: true })
    .click();
  await expect(page).toHaveURL(/vendor\/portfolio\/$/);
  let s = await seed(page);
  const id = s.designs[0].id;
  expect(s.designs[0].status).toBe("pending");
  await demo(page, "Admin");
  await page.goto("/admin/designs/");
  await page
    .getByRole("textbox", { name: "Search listings" })
    .fill("The Browser Test Residence");
  let row = page
    .getByRole("row")
    .filter({ hasText: "The Browser Test Residence" });
  await row.getByRole("button", { name: "Approve", exact: true }).click();
  await page.getByRole("button", { name: "Confirm", exact: true }).click();
  await expect(row).toContainText("approved");
  await page.goto(`/design/view/?id=${id}`);
  await expect(
    page.getByRole("heading", {
      name: "The Browser Test Residence",
      exact: true,
    }),
  ).toBeVisible();
  await page.goto("/admin/vendors/");
  await page
    .getByRole("textbox", { name: "Search vendors" })
    .fill("Maison Atelier");
  row = page.getByRole("row").filter({ hasText: "Maison Atelier" });
  await row.getByRole("button", { name: "Suspend", exact: true }).click();
  await page.getByRole("button", { name: "Confirm", exact: true }).click();
  await page.goto("/designers/");
  await expect(
    page.getByRole("heading", {
      name: "Maison Atelier Interiors",
      exact: true,
    }),
  ).toHaveCount(0);
  await page.goto("/admin/vendors/");
  await page
    .getByRole("textbox", { name: "Search vendors" })
    .fill("Maison Atelier");
  await page
    .getByRole("row")
    .filter({ hasText: "Maison Atelier" })
    .getByRole("button", { name: "Activate", exact: true })
    .click();
  await page.getByRole("button", { name: "Confirm", exact: true }).click();
  await page.goto("/designers/");
  await expect(
    page.getByRole("heading", {
      name: "Maison Atelier Interiors",
      exact: true,
    }),
  ).toBeVisible();
});
test("vendor registration approval and static-compatible profile", async ({
  page,
}) => {
  await page.goto("/become-a-vendor/");
  await page
    .getByRole("textbox", { name: "Business / designer name" })
    .fill("New Perspective Studio");
  await page
    .getByRole("textbox", { name: "Contact person" })
    .fill("Taylor Sample");
  await page
    .getByRole("textbox", { name: "Email address" })
    .fill("perspective@demo.example");
  await page
    .getByRole("textbox", { name: "Phone number" })
    .fill("+44 7700 900123");
  await page.getByLabel("Password", { exact: true }).fill("Sample@123");
  await page.getByLabel("Confirm password").fill("Sample@123");
  await page
    .getByRole("textbox", { name: "About your studio" })
    .fill(
      "A new independent studio creating beautiful interiors from natural materials and meaningful design details.",
    );
  await page
    .getByRole("textbox", { name: "Location", exact: true })
    .fill("London, UK");
  await page
    .getByRole("textbox", { name: "Service areas" })
    .fill("London and international");
  await page.getByRole("checkbox").last().check();
  await page.getByRole("button", { name: "Submit studio application" }).click();
  await expect(
    page.getByRole("heading", { name: "Your application is in." }),
  ).toBeVisible();
  let s = await seed(page);
  const v = s.vendors.at(-1);
  expect(v.status).toBe("pending");
  await demo(page, "Admin");
  await page.goto("/admin/vendors/");
  await page
    .getByRole("textbox", { name: "Search vendors" })
    .fill("New Perspective Studio");
  await page
    .getByRole("row")
    .filter({ hasText: "New Perspective Studio" })
    .getByRole("button", { name: "Approve", exact: true })
    .click();
  await page.getByRole("button", { name: "Confirm", exact: true }).click();
  await page.goto("/designers/");
  await page
    .getByRole("heading", { name: "New Perspective Studio", exact: true })
    .getByRole("link")
    .click();
  await expect(page).toHaveURL(/designer\/view\/\?id=/);
  await expect(
    page.getByRole("heading", { name: "New Perspective Studio", exact: true }),
  ).toBeVisible();
});
test("admin category creation reflects in navigation, profile edit persists", async ({
  page,
}) => {
  await start(page);
  await page.getByRole("button", { name: "Admin Demo", exact: true }).click();
  await page.goto("/admin/categories/");
  await page.getByRole("button", { name: "Add category", exact: true }).click();
  await page
    .getByRole("textbox", { name: "Category name" })
    .fill("Reading Rooms");
  await page
    .getByRole("textbox", { name: "Description", exact: true })
    .fill("A considered collection of quiet spaces and reading nooks.");
  await page.getByRole("button", { name: "Save category" }).click();
  await page.goto("/");
  await page.getByRole("link", { name: "Reading Rooms", exact: true }).click();
  await expect(page).toHaveURL(/category\/view\/\?id=reading-rooms/);
  await expect(
    page.getByRole("heading", { name: "Reading Rooms", exact: true }),
  ).toBeVisible();
  await demo(page, "Vendor");
  await page.goto("/vendor/profile/");
  await page
    .getByRole("textbox", { name: "Studio description" })
    .fill(
      "A refreshed studio perspective with timeless natural materials and a personal approach to every home.",
    );
  await page.getByRole("button", { name: "Save studio profile" }).click();
  await page.getByRole("link", { name: "View public profile" }).click();
  await expect(
    page.getByText(
      "A refreshed studio perspective with timeless natural materials and a personal approach to every home.",
      { exact: true },
    ),
  ).toBeVisible();
});
test("desktop/mobile screenshots, search and image health", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await revealHome(page);
  await page.screenshot({ path: "artifacts/home-desktop.png", fullPage: true });
  expect(
    await page
      .locator("img")
      .evaluateAll((imgs) =>
        imgs
          .filter((img: any) => img.complete && img.naturalWidth === 0)
          .map((i: any) => i.src),
      ),
  ).toEqual([]);
  await page.goto("/explore/");
  await page
    .getByLabel("Search designs", { exact: true })
    .fill("Nordic Oak Kitchen");
  await expect(page.getByRole("article")).toHaveCount(1);
  await page.goto("/login/");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL(/customer\/dashboard/);
  await page.goto("/admin/login/");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL(/admin\/dashboard/);
  await expect(
    page.getByRole("heading", { name: "Welcome back, Alex." }),
  ).toBeVisible();
  await page.screenshot({
    path: "artifacts/admin-desktop.png",
    fullPage: true,
  });
  await page.goto("/vendor/login/");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL(/vendor\/dashboard/);
  await expect(
    page.getByRole("heading", { name: "Welcome back, Maison." }),
  ).toBeVisible();
  await page.screenshot({
    path: "artifacts/vendor-desktop.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await revealHome(page);
  await page.screenshot({ path: "artifacts/home-mobile-top.png" });
  await page.screenshot({ path: "artifacts/home-mobile.png", fullPage: true });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(
    page.getByRole("link", { name: "Find Designers", exact: true }),
  ).toBeVisible();
  await page.goto("/vendor/dashboard/");
  await expect(
    page.getByRole("heading", { name: "Welcome back, Maison." }),
  ).toBeVisible();
  await page.screenshot({
    path: "artifacts/vendor-mobile.png",
    fullPage: true,
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("button", { name: "Open sidebar" }).click();
  await expect(page.getByRole("link", { name: "My portfolio" })).toBeVisible();
  expect(errors).toEqual([]);
});
test("customer registration persists account and profile, saved designs survive reload", async ({
  page,
}) => {
  await page.goto("/register/");
  await page
    .getByRole("textbox", { name: "Full name", exact: true })
    .fill("Jamie Demo");
  await page
    .getByRole("textbox", { name: "Email address" })
    .fill("jamie@demo.example");
  await page
    .getByRole("textbox", { name: "Phone number" })
    .fill("+44 7700 900999");
  await page.getByLabel("Password", { exact: true }).fill("Example@123");
  await page.getByLabel("Confirm password").fill("Example@123");
  await page.getByRole("checkbox").check();
  await page
    .getByRole("button", { name: "Create account", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Welcome back, Jamie." }),
  ).toBeVisible();
  let s = await seed(page);
  expect(s.customers.some((c: any) => c.email === "jamie@demo.example")).toBe(
    true,
  );
  await page.goto("/explore/");
  await page
    .getByRole("button", { name: "Save Aurelia Marble Kitchen", exact: true })
    .click();
  await page.reload();
  await expect(
    page.getByRole("button", {
      name: "Unsave Aurelia Marble Kitchen",
      exact: true,
    }),
  ).toBeVisible();
  await page.goto("/customer/saved/");
  await expect(
    page.getByRole("heading", { name: "Aurelia Marble Kitchen", exact: true }),
  ).toBeVisible();
  await page.goto("/customer/profile/");
  await page.getByRole("textbox", { name: "Full name" }).fill("Jamie Updated");
  await page.getByRole("button", { name: "Save profile" }).click();
  await page.reload();
  await expect(page.getByRole("textbox", { name: "Full name" })).toHaveValue(
    "Jamie Updated",
  );
});
test("image upload, draft submission, rejection feedback and category protection", async ({
  page,
}) => {
  await start(page);
  await page.getByRole("button", { name: "Vendor Demo", exact: true }).click();
  await page.goto("/vendor/portfolio/add/");
  await page
    .getByRole("textbox", { name: "Design / project title" })
    .fill("Uploaded Reading Nook");
  await page
    .getByRole("textbox", { name: "Project description" })
    .fill(
      "An intimate reading space featuring tactile natural finishes, warm light and considered architectural details.",
    );
  await page
    .getByRole("textbox", { name: "Materials", exact: true })
    .fill("Oak and linen");
  await page
    .locator("input[type=file]")
    .first()
    .setInputFiles("public/images/hero/living.webp");
  await page
    .getByRole("button", { name: "Save as draft", exact: true })
    .click();
  await expect(page).toHaveURL(/vendor\/portfolio\/$/);
  let s = await seed(page);
  expect(s.designs[0].image.startsWith("data:image/webp")).toBe(true);
  expect(s.designs[0].status).toBe("draft");
  let row = page.getByRole("row").filter({ hasText: "Uploaded Reading Nook" });
  await row.getByRole("button", { name: "Submit", exact: true }).click();
  await demo(page, "Admin");
  await page.goto("/admin/designs/");
  await page
    .getByRole("textbox", { name: "Search listings" })
    .fill("Uploaded Reading Nook");
  row = page.getByRole("row").filter({ hasText: "Uploaded Reading Nook" });
  await row.getByRole("button", { name: "Reject", exact: true }).click();
  await page
    .getByRole("textbox", { name: "Reason for rejection" })
    .fill("Please add material specifications and additional gallery images.");
  await page.getByRole("button", { name: "Reject with feedback" }).click();
  await expect(row).toContainText("rejected");
  await page.goto("/admin/categories/");
  await page
    .getByRole("row")
    .filter({ hasText: "Kitchen" })
    .getByRole("button", { name: "Remove Kitchen", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("Reassign");
  await demo(page, "Vendor");
  await page.goto("/vendor/portfolio/");
  await expect(
    page.getByRole("row").filter({ hasText: "Uploaded Reading Nook" }),
  ).toContainText("Please add material specifications");
});
