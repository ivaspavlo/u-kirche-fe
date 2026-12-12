import { test, expect } from '@playwright/test';

test('keeps the mobile header controls within the viewport', async ({ page }) => {
    await page.goto('/');
    const header = page.locator('.header');
    for (const width of [320, 375, 390]) {
        await page.setViewportSize({ width, height: 844 });
        let previousRight = 0;
        for (const selector of ['.header__logo', '.ddl', '.burger']) {
            const control = header.locator(selector);
            await expect(control).toBeVisible();
            const { left, right } = await control.evaluate(element => element.getBoundingClientRect().toJSON());
            expect(left).toBeGreaterThanOrEqual(previousRight);
            expect(right).toBeLessThanOrEqual(width);
            previousRight = right;
        }
        expect(await header.evaluate(element => element.scrollWidth)).toBeLessThanOrEqual(width);
        const contentRight = await header.locator('.header__content').evaluate(element => element.getBoundingClientRect().right);
        expect(Math.abs(contentRight - previousRight)).toBeLessThan(1);
    }
    await header.locator('.burger').click();
    await expect(page.locator('.menu')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.menu')).toBeHidden();
});

test('switches between the burger and the desktop navigation at 768px', async ({ page }) => {
    await page.goto('/');
    const header = page.locator('.header');
    const burger = header.locator('.burger');
    const buttons = header.locator('.header__buttons');

    await page.setViewportSize({ width: 767, height: 844 });
    await expect(burger).toBeVisible();
    await expect(buttons).toBeHidden();

    await page.setViewportSize({ width: 768, height: 844 });
    await expect(burger).toBeHidden();
    await expect(buttons).toBeVisible();
    expect(await header.evaluate(element => element.scrollWidth)).toBeLessThanOrEqual(768);
    const { right } = await header.locator('.header__actions').evaluate(element => element.getBoundingClientRect().toJSON());
    expect(right).toBeLessThanOrEqual(768);
});
