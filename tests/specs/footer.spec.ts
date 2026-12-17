import { test, expect } from '@playwright/test';

test('switches the footer between the mobile and desktop blocks at 768px', async ({ page }) => {
    await page.goto('/');
    const mobile = page.locator('.footer-mobile');
    const desktop = page.locator('.footer-desktop');

    for (const width of [375, 767]) {
        await page.setViewportSize({ width, height: 900 });
        await expect(mobile).toBeVisible();
        await expect(desktop).toBeHidden();
    }

    for (const width of [768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await expect(desktop).toBeVisible();
        await expect(mobile).toBeHidden();
    }
});
