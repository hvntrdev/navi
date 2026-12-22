import { test, expect } from "@playwright/test";

for (const width of [1920, 1440, 1280, 768, 390, 320]) {
  test("landing and navigation at " + width, async ({ page }) => {
    const height = width === 1280 ? 720 : 850;
    await page.setViewportSize({ width, height });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.locator("h1")).toHaveText(
      "An AI salesperson for your online store.",
    );
    await expect(page.locator(".launch")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const video = page.locator("video");
    await expect(video).toHaveAttribute(
      "poster",
      width < 701 ? "/launch-phone.webp" : "/launch-wide.webp",
    );
    await expect(video).not.toHaveAttribute("src", /.+/);
    await expect(video).toBeInViewport();
    expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width);
    if (width <= 760)
      await page.getByRole("button", { name: "Menu", exact: true }).click();
    await page.locator("header nav").getByText("Product").click();
    await expect(page).toHaveURL(/#product$/);
    await expect(page.locator("#product")).toBeInViewport();
    await page.locator("#product button").click();
    await expect(page.getByLabel("Your question")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.locator("#product button")).toBeFocused();
    await page.locator(".end button").click();
    await expect(page.getByText("Sample catalog")).toBeVisible();
    await page.getByLabel("Close shopping assistant").click();
    await expect(page.locator(".end .brand")).toBeVisible();
    expect(errors).toEqual([]);
  });
}
test("sample catalog, product details, bag and conversation survive reopening", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("/api/chat")) requests.push(r.url());
  });
  await page.goto("/");
  const trigger = page.locator(".intro button"),
    input = page.getByLabel("Your question");
  await expect(page.locator(".launch")).toBeVisible();
  await trigger.click();
  await expect(input).toBeFocused();
  await expect(page.getByText("Sample catalog")).toBeVisible();
  await expect(page.locator(".prompts button")).toHaveCount(2);
  await page
    .getByRole("button", { name: "Which one will keep me dry?" })
    .click();
  await expect(page.getByLabel("Navi is typing")).toBeVisible();
  await expect(page.getByRole("log")).toContainText("sealed seams");
  await expect(page.locator(".product")).toContainText("$189");
  await expect(page.getByAltText("Blue hooded shell")).toHaveJSProperty(
    "complete",
    true,
  );
  await page.getByLabel("View Alpine Shell").click();
  await page.getByRole("combobox", { name: "Size" }).selectOption("L");
  await page.getByLabel("Add to sample bag").click();
  await expect(
    page.getByRole("status").filter({ hasText: "added" }),
  ).toContainText("L · $189");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.getByLabel("Open shopping assistant").click();
  await expect(input).toBeFocused();
  await page.getByLabel("Remove from sample bag").click();
  await input.fill("I need a warm layer");
  await input.press("Enter");
  await expect(page.getByLabel("View Summit Fleece")).toBeVisible();
  await expect(page.locator(".product").last()).toContainText("$129");
  await input.fill("Compare both");
  await input.press("Enter");
  await expect(page.locator(".product")).toHaveCount(4);
  await expect(input).toBeInViewport({ ratio: 1 });
  await page.getByLabel("Close shopping assistant").click();
  await expect(page.getByLabel("Open shopping assistant")).toBeFocused();
  expect(requests).toEqual([]);
});
test("mobile keyboard viewport keeps the sheet and composer accessible", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    isMobile: true,
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  await page.goto("/");
  await page.getByLabel("Open shopping assistant").tap();
  const input = page.getByLabel("Your question");
  await expect(input).toBeFocused();
  await page.setViewportSize({ width: 390, height: 412 });
  await expect
    .poll(async () =>
      page
        .locator("#assistant section")
        .evaluate((el) => Math.round(el.getBoundingClientRect().bottom)),
    )
    .toBe(412);
  await expect(input).toBeInViewport({ ratio: 1 });
  await input.fill("How much do the jackets cost?");
  await input.press("Enter");
  await expect(page.locator(".product")).toHaveCount(2);
  await expect(input).toBeInViewport({ ratio: 1 });
  await expect(page.getByLabel("Close shopping assistant")).toBeInViewport({
    ratio: 1,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(input).toBeInViewport({ ratio: 1 });
  await input.press("Escape");
  await expect(page.locator(".launch")).toBeVisible();
  await page.close();
});
test("pill returns on scroll, Back, Home and cross-route anchors", async ({
  page,
}) => {
  await page.goto("/");
  const pill = page.locator(".nav");
  await expect(page.locator(".launch")).toBeVisible();
  await page.mouse.wheel(0, 700);
  await expect(pill).not.toBeInViewport();
  await page.mouse.wheel(0, -110);
  await expect(pill).toBeInViewport();
  await page.mouse.wheel(0, 8000);
  await expect(pill).not.toBeInViewport();
  await page.locator(".end").getByText("Docs").click();
  await expect(page.locator("h1")).toHaveText("Install Navi");
  await page.goBack();
  await expect(pill).toBeInViewport();
  await expect(page.locator(".end")).toBeInViewport();
  await pill.getByLabel("Home").click();
  await expect(page.locator("h1")).toBeInViewport();
  await pill.getByText("Sign in").click();
  await page.getByLabel("Navi home").click();
  await expect(page.locator(".intro")).toBeInViewport();
  await expect(pill).toBeInViewport();
  await page.goto("/docs");
  await page.getByLabel("Navi home").click();
  await expect(page.locator(".intro")).toBeInViewport();
  await page.goto("/login");
  await page.getByText("Watch the launch film").click();
  await expect(page).toHaveURL(/#film$/);
  await expect(page.locator("video")).toBeInViewport();
  await expect(pill).toBeInViewport();
  await pill.getByText("Pricing").click();
  await expect(page.locator("#pricing")).toBeInViewport();
});
for (const width of [1280, 390]) {
  test(
    "launch film plays inline, loops and pauses offscreen at " + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.goto("/");
      await page.getByText("Watch the launch", { exact: true }).click();
      const video = page.locator("video");
      await expect(page).toHaveURL(/#film$/);
      await expect(video).toHaveAttribute(
        "src",
        width < 701 ? "/launch-phone.mp4" : "/launch-wide.mp4",
      );
      await expect
        .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime), {
          timeout: 12000,
        })
        .toBeGreaterThan(0.1);
      expect(
        await video.evaluate((v: HTMLVideoElement) => [
          v.duration,
          v.controls,
          v.muted,
          v.loop,
          v.playsInline,
          v.autoplay,
          v.paused,
        ]),
      ).toEqual([15, false, true, true, true, true, false]);
      await video.evaluate((v: HTMLVideoElement) => {
        v.currentTime = v.duration - 0.65;
      });
      await expect
        .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
        .toBeLessThan(3);
      await expect(video).toHaveJSProperty("paused", false);
      await page.evaluate(() =>
        scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
      );
      await expect(video).toHaveJSProperty("paused", true);
      await page.evaluate(() =>
        document
          .querySelector("video")!
          .scrollIntoView({ behavior: "instant" }),
      );
      await expect(video).toHaveJSProperty("paused", false);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await expect(video).toHaveJSProperty("paused", true);
      await expect(video).not.toHaveAttribute("src", /.+/);
    },
  );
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
  await expect(page.locator(".preview section")).toBeVisible();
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
test("keyboard menu return and setup links", async ({ page, context }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("header nav a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await page.getByRole("button", { name: "Copy code" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "/navi-widget.js",
  );
  await page.locator("body > footer").getByText("Docs").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Install Navi",
  );
});
test("embed script uses the canonical HTTPS origin", async ({ page }) => {
  await page.goto("/docs");
  const host = process.env.NEXT_PUBLIC_APP_URL || page.url();
  const expected = host.startsWith("https://")
    ? new URL(host).origin
    : "https://YOUR-NAVI-HOST";
  await expect(page.locator(".snippet pre")).toContainText(
    'src="' + expected + '/navi-widget.js"',
  );
});
test("blocked autoplay leaves the jacket poster without player controls", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    HTMLMediaElement.prototype.play = function () {
      this.autoplay = false;
      return Promise.reject(
        new DOMException("Autoplay disabled", "NotAllowedError"),
      );
    };
  });
  await page.goto("/");
  const film = page.locator("video");
  await expect(film).toHaveAttribute("src", "/launch-wide.mp4");
  await expect(film).toHaveJSProperty("paused", true);
  await expect(film).toHaveJSProperty("controls", false);
  await expect(film).toHaveAttribute("poster", "/launch-wide.webp");
  expect(
    await film.evaluate(async (v: HTMLVideoElement) => {
      const image = new Image();
      image.src = v.poster;
      await image.decode();
      return image.naturalWidth;
    }),
  ).toBe(1440);
});
