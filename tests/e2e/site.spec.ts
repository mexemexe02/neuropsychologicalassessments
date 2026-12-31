import { expect, test } from "@playwright/test";

const routes = [
  ["/", "Neuropsychological assessment and psychotherapy, centred on understanding."],
  ["/assessments", "Neuropsychological Assessments"],
  [
    "/assessments/child-learning",
    "Children's learning and learning-disability assessment",
  ],
  ["/assessments/adult-adhd", "Adult ADHD assessment"],
  [
    "/assessments/memory-concerns",
    "Memory concerns in adults and older adults",
  ],
  ["/clinicians", "Experienced care. A collaborative approach."],
  ["/psychotherapy", "Change can begin with being understood."],
  ["/education", "Clear information supports informed decisions."],
  ["/resources", "Practical information for preparing and finding support."],
  ["/contact", "Begin with a brief conversation."],
  ["/faq", "Common questions about assessment and psychotherapy."],
  [
    "/neuropsychology-in-tiny",
    "Neuropsychological assessment and psychotherapy in Tiny, Ontario.",
  ],
  ["/privacy", "Your information deserves careful treatment."],
] as const;

for (const [route, heading] of routes) {
  test(`${route} renders without overflow`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() !== "error") return;
      // Ignore Next.js HMR websocket noise during local `next dev`.
      if (message.text().includes("webpack-hmr")) return;
      errors.push(message.text());
    });

    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(heading);
    await expect(page.locator("body")).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflow).toBe(false);
    expect(errors).toEqual([]);
  });
}

test("mobile menu reveals all primary destinations", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile interaction only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();

  const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(mobileNav).toBeVisible();
  // Parents with children are accordion toggles; leaf items stay links.
  await expect(mobileNav.getByRole("button", { name: /Assessments/ })).toBeVisible();
  await expect(mobileNav.getByRole("button", { name: /Education/ })).toBeVisible();
  await mobileNav.getByRole("link", { name: /Clinicians/ }).click();
  await expect(page).toHaveURL(/\/clinicians\/?$/);
});

test("contact page offers call and email actions instead of a form", async ({
  page,
}) => {
  await page.goto("/contact");

  const booking = page.getByRole("region", { name: "Call, text, or email." });
  // Matches --paper / .contact-booking background in the current design system.
  await expect(booking).toHaveCSS("background-color", "rgb(245, 245, 245)");
  await expect(page.locator(".page-hero")).not.toHaveClass(/page-hero--blue/);

  await expect(page.getByRole("form")).toHaveCount(0);
  await expect(page.getByText("Request not sent yet")).toHaveCount(0);
  await expect(
    booking.getByRole("link", { name: /Call or text 705-321-8146/ }),
  ).toHaveAttribute("href", "tel:+17053218146");
  await expect(
    booking.getByRole("link", { name: "Email the practice" }),
  ).toHaveAttribute(
    "href",
    "mailto:drsauriolassociates@neuropsychologicalassessments.com",
  );
  await expect(booking).toContainText("Monday to Saturday, 8:00 a.m. to 6:00 p.m.");
  await expect(booking).toContainText("Free 15-minute consultation");
});

test("footer has no website-preview label and links YouTube", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await expect(footer.getByText("Website preview")).toHaveCount(0);
  await expect(footer.getByRole("link", { name: "YouTube" })).toHaveAttribute(
    "href",
    "https://www.youtube.com/@neuropsychologicalassessments",
  );
});

test("draft private-assessment pages expose FAQ and breadcrumb schema", async ({
  page,
}) => {
  await page.goto("/assessments/child-learning");
  await expect(
    page.getByRole("heading", { name: "Booking a private assessment" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "The fee is quoted after the free initial call, because it depends on how many tests are needed.",
    ),
  ).toBeVisible();
  await expect(page.getByText(/10–15 tests/)).toBeVisible();
  await expect(page.getByText(/8–12 hours of in-person testing/)).toBeVisible();
  await expect(page.getByText("[PLACEHOLDER: typical timeline for a private assessment]")).toBeVisible();
  await expect(page.getByText(/fee range/i)).toHaveCount(0);
  await expect(
    page.getByText(/Midland, Penetanguishene, and Barrie/),
  ).toBeVisible();

  const html = await page.content();
  expect(html).toContain('"@type":"FAQPage"');
  expect(html).toContain('"@type":"BreadcrumbList"');
  expect(html).not.toMatch(/testimonial/i);
});

test("privacy page is a finished notice without a draft label", async ({
  page,
}) => {
  await page.goto("/privacy");
  await expect(page.getByText(/Draft — practice review/i)).toHaveCount(0);
  await expect(
    page.getByText("Effective January 1, 2027", { exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Who is responsible" })).toBeVisible();
  await expect(page.getByText(/health information custodians/i)).toBeVisible();
  await expect(page.getByText("416-326-3333")).toBeVisible();
  await expect(page.getByText("10 years after the last professional contact")).toBeVisible();
  await expect(page.getByText(/do not send sensitive/i)).toBeVisible();
});

test("unknown routes use the branded not-found experience", async ({ page }) => {
  await page.goto("/this-page-does-not-exist");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "This path doesn’t lead anywhere.",
  );
  await expect(page.getByRole("link", { name: /Return home/ })).toBeVisible();
});

test("home meet-the-team section shows three click-to-load video cards", async ({
  page,
}) => {
  await page.goto("/");

  const section = page.locator("#meet-the-team");
  await expect(section.getByRole("heading", { level: 2, name: "Watch" })).toBeVisible();
  await expect(
    section.getByRole("button", { name: /Play video: Meet Sebastian Jose/i }),
  ).toBeVisible();
  await expect(
    section.getByRole("button", {
      name: /Play video: What Is a Neuropsychological Assessment/i,
    }),
  ).toBeVisible();
  await expect(
    section.getByRole("button", {
      name: /Play video: Qu'est-ce qu'une évaluation neuropsychologique/i,
    }),
  ).toBeVisible();
  await expect(section.getByText("En français", { exact: true })).toBeVisible();

  // No YouTube iframe until the visitor chooses to play.
  await expect(section.locator("iframe")).toHaveCount(0);

  await section
    .getByRole("button", { name: /Play video: Meet Sebastian Jose/i })
    .click();
  await expect(section.locator("iframe")).toHaveCount(1);
  await expect(section.locator("iframe")).toHaveAttribute(
    "src",
    /youtube-nocookie\.com\/embed\/8I0WJxkRonM/,
  );
});

test("clinicians page places videos beside each clinician bio", async ({
  page,
}) => {
  await page.goto("/clinicians");

  const sylvie = page.locator("article.clinician").nth(0);
  await expect(
    sylvie.getByRole("button", {
      name: /Play video: What Is a Neuropsychological Assessment/i,
    }),
  ).toBeVisible();
  await expect(
    sylvie.getByRole("button", {
      name: /Play video: Qu'est-ce qu'une évaluation neuropsychologique/i,
    }),
  ).toBeVisible();
  await expect(sylvie.getByText("En français", { exact: true })).toBeVisible();

  const sebastian = page.locator("article.clinician").nth(1);
  await expect(
    sebastian.getByRole("button", { name: /Play video: Meet Sebastian Jose/i }),
  ).toBeVisible();
  await expect(sebastian.locator("iframe")).toHaveCount(0);
});
