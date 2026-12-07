import { expect, test } from "@playwright/test";

const units = [
  { slot: "468x60", key: "fe1350520f72731b199637f4072e2bc5", width: 468, height: 60 },
  { slot: "300x250", key: "6ca0eb7cef4d6ffeffb5931635074db2", width: 300, height: 250 },
  { slot: "160x300", key: "2312b4e46c622f1b1d134abf40c6a6c0", width: 160, height: 300 },
  { slot: "320x50", key: "86fd5f8de8c01b63f7f2275b35f715f3", width: 320, height: 50 },
  { slot: "728x90", key: "1f406d46940a7c58b37d598138ffddd8", width: 728, height: 90 },
  { slot: "160x600", key: "daf294790afe605ba6ae1c824cadfca5", width: 160, height: 600 },
];

// Serve the real application on its production origin while replacing only ad/GA providers.
// No paid ad impressions, ad clicks, or advertiser navigations occur in these tests.
test("ads start before analytics consent, keep each banner configuration, and fit the screen", async ({ page, baseURL }, testInfo) => {
  test.setTimeout(60_000); // Four locale/game navigations, screenshots, and a consent reload.
  const requested: string[] = [];
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.hostname === "thechoicervoicer.me") {
      const response = await route.fetch({ url: `${baseURL}${url.pathname}${url.search}` });
      await route.fulfill({ response });
      return;
    }
    if (url.protocol === "data:" || url.protocol === "blob:") {
      await route.continue();
      return;
    }
    requested.push(url.href);
    const unit = units.find(({ key }) => url.pathname === `/22/${key}`);
    const body = unit
      ? `const o=window.atOptions;if(!o||o.key!==${JSON.stringify(unit.key)}||o.width!==${unit.width}||o.height!==${unit.height})throw new Error('Incorrect banner options');const ad=document.createElement('iframe');ad.title='Provider test creative';ad.width=o.width;ad.height=o.height;document.body.append(ad);`
      : "/* External provider replaced for application verification. */";
    await route.fulfill({ contentType: "application/javascript", body });
  });

  for (const path of ["/", "/games/", "/zh/", "/zh/games/"]) {
    requested.length = 0;
    await page.goto(`https://thechoicervoicer.me${path}`);
    await expect(page.locator("[data-analytics-consent]")).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem("the-choicer-voicer:analytics-consent"))).toBeNull();
    await expect(page.locator('[data-adsterra-slot="popunder"]')).toHaveAttribute("src", "https://abscloud.org/1/d72f3fddaee2f6ce6a982ca1c467c4db");
    await expect(page.locator('[data-adsterra-slot="social-bar"]')).toHaveAttribute("src", "https://bauval.org/14/2d87868027239001262173826fa2197e");
    await expect(page.locator('[data-adsterra-slot="native-banner"]')).toHaveAttribute("src", "https://bauval.org/21/1f9d17503219073c8503247d8589db43");
    await expect(page.locator("[data-adsterra-smart-link]")).toHaveAttribute("href", "https://araplhn.org/4/7f5e5731ca40999902193ee46eedbf61");

    for (const unit of units) {
      const banner = page.locator(`[data-adsterra-banner="${unit.slot}"]`);
      const available = await banner.evaluate((element) => element.parentElement!.clientWidth);
      if (unit.width > available) {
        await expect(banner).toBeHidden();
        expect(requested.some((url) => url.includes(unit.key))).toBe(false);
        continue;
      }
      await expect(banner).toBeVisible();
      const frame = banner.locator("iframe");
      await expect(frame).toHaveAttribute("width", String(unit.width));
      await expect(frame).toHaveAttribute("height", String(unit.height));
      await expect(frame.contentFrame().locator('iframe[title="Provider test creative"]')).toHaveCount(1);
      expect(requested.filter((url) => url.includes(unit.key))).toHaveLength(1);
    }

    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    await page.locator("[data-adsterra-display-ads]").screenshot({ path: testInfo.outputPath(`ads-${path.replaceAll("/", "-")}.png`) });
  }

  await page.locator('[data-analytics-choice="denied"]').click();
  requested.length = 0;
  await page.reload();
  await expect(page.locator("[data-analytics-consent]")).toHaveCount(0);
  await expect.poll(() => requested.some((url) => url.includes("d72f3fddaee2f6ce6a982ca1c467c4db"))).toBe(true);
  await expect(page.locator('[data-adsterra-banner="300x250"] iframe')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test("local development never calls advertising providers", async ({ page }) => {
  const ads: string[] = [];
  page.on("request", (request) => {
    if (/bauval\.org|abscloud\.org|araplhn\.org|incompatibletorchvulture\.com/.test(request.url())) ads.push(request.url());
  });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("[data-adsterra-display-ads]")).toHaveCount(0);
  expect(ads).toEqual([]);
});
