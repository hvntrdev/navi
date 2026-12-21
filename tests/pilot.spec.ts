import { test, expect } from "@playwright/test";
for (const width of [1440, 1280, 768, 390, 320]) {
  test("landing and navigation at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Always on.",
    );
    await expect(page.locator(".preview section")).toBeVisible();
    expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width);
    if (width <= 820)
      await page.getByRole("button", { name: "Menu", exact: true }).click();
    await page.locator("header nav").getByText("Product").click();
    await expect(page).toHaveURL(/#product$/);
    await page.getByRole("button", { name: "Convert" }).click();
    await page.getByText("Explore the shell in the demo").click();
    await page.getByRole("button", { name: "Find a daypack" }).first().click();
    await expect(page.locator(".sampleChat .rec")).toContainText("Traverse");
    await page.locator(".sampleChat .rec").click();
    await page.getByText("Add to sample bag").click();
    await expect(
      page.getByText("This is a demo.", { exact: false }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await page.getByLabel("Close assistant").click();
    await page.getByLabel("Open assistant").click();
    await page.locator(".ask input").fill("warm layer");
    await page.locator(".ask input").press("Enter");
    await expect(page.locator(".sampleChat .rec")).toContainText(
      "Summit Fleece",
    );
    await page.getByRole("button", { name: "Loam Studio" }).click();
    await expect(page.locator(".preview section")).toContainText("pottery");
    await page.getByText("Find a workshop").click();
    await expect(page.locator(".preview main")).toContainText("hand building");
    await page.locator("body > footer").scrollIntoViewIfNeeded();
    await expect(page.getByText("Built by hvntr.")).toBeVisible();
    expect(errors).toEqual([]);
  });
}
test("setup does not scan and demo settings can be changed", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByText("See Navi on your site", { exact: true })
    .first()
    .click();
  await page.getByPlaceholder("yourstore.com").fill("http://127.0.0.1");
  await page.getByText("Continue to setup").click();
  await expect(page.locator("dialog[open] [role=alert]")).toContainText(
    "HTTPS",
  );
  await page.getByPlaceholder("yourstore.com").fill("store.example.com");
  await page.getByText("Continue to setup").click();
  await page.getByText("Explore sample dashboard").click();
  await page.getByLabel("Business name").fill("Peak Outfitters");
  await expect(page.locator(".preview section")).toContainText(
    "Peak Outfitters",
  );
  await page.getByLabel("Close shopping assistant").click();
  await page.getByLabel("Open shopping assistant").click();
  await page.getByText("Apply preview").click();
  await expect(page.getByText("Updated for this preview only.")).toBeVisible();
  await page.getByRole("button", { name: "Knowledge", exact: true }).click();
  await expect(page.getByText("Private draft · note")).toBeVisible();
  await page.goto("/");
  await page.locator(".plan").nth(1).click();
  await expect(
    page.getByText("Business is a proposed plan.", { exact: false }),
  ).toBeVisible();
});
test("credential-free API boundaries", async ({ request }) => {
  for (const path of [
    "save-config",
    "upload-doc",
    "crawl",
    "knowledge",
    "businesses",
  ]) {
    const res = await request.post("/api/" + path, {
      data: { user_id: "not-an-identity" },
    });
    expect(res.status()).toBe(401);
  }
  expect((await request.post("/api/magic-init")).status()).toBe(410);
  expect(
    (
      await request.get(
        "/api/widget-config?business_id=0d261250-fc74-4a4a-b48f-8cc1cd678d74",
      )
    ).status(),
  ).toBe(503);
  expect(
    (
      await request.post("/api/chat", {
        data: { messages: [{ role: "system" }] },
      })
    ).status(),
  ).toBe(400);
  for (const path of [
    "/login",
    "/dashboard/add",
    "/docs",
    "/privacy",
    "/terms",
  ])
    expect((await request.get(path)).ok()).toBeTruthy();
});
test("merchant embed suppresses invitations and retries incomplete streams", async ({
  page,
}) => {
  await page.clock.install();
  const shop = "https://shop.example.com";
  await page.route(shop + "/**", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<input><script src="/navi-widget.js" data-business-id="demo"></script>',
    }),
  );
  await page.route(shop + "/navi-widget.js", (r) =>
    r.fulfill({
      path: "public/navi-widget.js",
      contentType: "text/javascript",
    }),
  );
  await page.route("**/api/widget-config*", (r) =>
    r.fulfill({
      json: {
        name: "Sample",
        proactive: true,
        dwell_seconds: 15,
        theme_color: "#333333",
        greeting_message: "<img src=x>",
        token: "sample",
      },
    }),
  );
  let requests = 0;
  await page.route("**/api/chat*", (r) =>
    r.fulfill({
      body:
        '{"type":"text","value":"Rain gear"}\n' +
        (requests++
          ? '{"type":"done","action":"show_product","items":[{"title":"Shell","url":"https://shop.example.com/shell","text":"Waterproof"}]}\n'
          : ""),
    }),
  );
  await page.goto(shop + "/products/a");
  const launch = page.getByLabel("Open shopping assistant");
  await expect(launch).toBeVisible();
  await page.clock.fastForward(16000);
  await page.getByLabel("Dismiss invitation").click();
  await page.reload();
  await expect(launch).toBeVisible();
  await page.clock.fastForward(16000);
  await expect(page.getByLabel("Dismiss invitation")).toBeHidden();
  await launch.click();
  await expect(page.getByText("<img src=x>")).toBeVisible();
  await page.getByLabel("Your question").fill("shell");
  await page.getByLabel("Send message").click();
  await page.getByText("Retry").click();
  await expect(page.getByText("View on site ↗")).toHaveAttribute(
    "href",
    shop + "/shell",
  );
  await page.getByLabel("Your question").press("Escape");
  await expect(launch).toBeFocused();
  await page.evaluate(() => sessionStorage.clear());
  for (const path of ["/checkout", "/products/b"]) {
    await page.goto(shop + path);
    await expect(launch).toBeVisible();
    if (path === "/products/b") await page.locator("body>input").focus();
    await page.clock.fastForward(16000);
    await expect(page.getByLabel("Dismiss invitation")).toBeHidden();
  }
});
test("playback progresses, pauses on interaction and supports restart", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install();
  await page.goto("/#demo");
  await expect(page.locator(".moving")).toBeVisible();
  await page.clock.fastForward(9100);
  await expect(page.getByLabel("Open assistant")).toBeVisible();
  await page.clock.fastForward(1700);
  await expect(page.getByText("Need a hand choosing gear?")).toBeVisible();
  await page.clock.fastForward(2600);
  await expect(page.locator(".sampleChat")).toBeVisible();
  await page.locator(".sampleChat").getByText("Find a daypack").click();
  await page.clock.fastForward(14000);
  await expect(page.locator(".sampleChat .rec")).toContainText("Traverse");
  await page.getByLabel("Restart demo").click();
  await expect(page.getByLabel("Open assistant")).toBeVisible();
  await page.getByLabel("Pause demo").click();
  await expect(page.getByLabel("Play demo")).toBeVisible();
});
test("keyboard menu return, search, and setup links", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("header nav a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await page.getByLabel("Search Ridge").click();
  await page.getByLabel("Search by name").fill("nothing");
  await expect(page.getByText(/No match/)).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Copy code" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "/navi-widget.js",
  );
  await page.locator("body > footer").getByText("Docs").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Install Navi",
  );
});
