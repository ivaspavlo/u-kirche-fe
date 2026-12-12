import { test, expect } from '@playwright/test';

test('stacks mobile hero controls only below 400px', async ({ page }) => {
    await page.goto('/');
    const controls = page.locator('.hero-mobile-controls');

    for (const width of [320, 399, 400, 767]) {
        await page.setViewportSize({ width, height: 900 });
        await expect(controls).toBeVisible();
        await expect(controls).toHaveCSS('flex-direction', width < 400 ? 'column' : 'row');
        await expect(controls).toHaveCSS('gap', width < 400 ? '24px' : '0px');
    }
});

test('renders the white outlined button variation only where requested', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const white = page.locator('.hero-mobile-controls .p-button.button-white').first();
    await expect(white).toHaveCSS('color', 'rgb(255, 255, 255)');
    await expect(white).toHaveCSS('border-top-color', 'rgb(255, 255, 255)');
    await expect(white).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await white.hover();
    await expect(white).toHaveCSS('background-color', 'rgba(255, 255, 255, 0.12)');

    const other = page.locator('.header .p-button:not(.button-white)').first();
    await expect(other).not.toHaveCSS('color', 'rgb(255, 255, 255)');
});

test('clamps the mobile news headline to two lines', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 1100 });
    await page.goto('/');
    const link = page.locator('.mobile-news-headline__link');
    const { height, lineHeight, overflow, scrollHeight } = await link.evaluate(element => ({
        height: element.getBoundingClientRect().height,
        lineHeight: parseFloat(getComputedStyle(element).lineHeight),
        overflow: getComputedStyle(element).overflow,
        scrollHeight: element.scrollHeight
    }));
    expect(overflow).toBe('hidden');
    expect(Math.abs(height - lineHeight * 2)).toBeLessThan(1);
    expect(scrollHeight).toBeGreaterThan(height);
});

test('formats the mobile news headline date per language', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 1100 });
    await page.goto('/');
    const date = page.locator('.mobile-news-headline__date');
    await expect(date).toHaveText(/^\d{1,2} [а-яіїєґ]+ \d{4}$/);

    const selectLanguage = async (code: string): Promise<void> => {
        await page.locator('.header .ddl').click();
        await page.getByRole('option', { name: code, exact: true }).click();
        // The next click must not land while the previous overlay is still closing
        await expect(page.getByRole('listbox')).toBeHidden();
        await expect(page.locator('.header .ddl')).toContainText(code);
    };

    await selectLanguage('DE');
    await expect(date).toHaveText(/^\d{1,2}\. [A-Za-zä]+ \d{4}$/);

    await selectLanguage('EN');
    await expect(date).toHaveText(/^[A-Z][a-z]+ \d{1,2}, \d{4}$/);
});

test('shows the social links in the burger menu and after the mobile news', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 1100 });
    await page.goto('/');

    const heroSocial = page.locator('.hero-mobile app-social');
    await expect(heroSocial.locator('a')).toHaveCount(3);
    const newsBottom = await page.locator('.hero-mobile-news').evaluate(el => el.getBoundingClientRect().bottom);
    const socialTop = await heroSocial.evaluate(el => el.getBoundingClientRect().top);
    expect(socialTop).toBeGreaterThanOrEqual(newsBottom);

    await page.locator('.header .burger').click();
    const menuSocial = page.locator('.menu app-social');
    await expect(menuSocial.locator('a')).toHaveCount(3);
    await expect(menuSocial.locator('.social')).toHaveCSS('border-top-width', '1px');
});

test('keeps the desktop hero info in one row with a nested responsive video', async ({ page }) => {
    await page.goto('/');

    const desktop = page.locator('.hero-desktop');
    const mobile = page.locator('.hero-mobile');
    const content = desktop.locator('.desktop-info-block__content');
    const location = content.locator(':scope > .hero-desktop__location');
    const divider = content.locator(':scope > .hero-desktop__divider-container');
    const event = content.locator(':scope > .hero-desktop__event');
    const video = page.locator('.hero-desktop > .hero-desktop__video');

    await expect(location).toHaveCount(1);
    await expect(divider).toHaveCount(1);
    await expect(event).toHaveCount(1);

    for (const width of [768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await expect(desktop).toBeVisible();
        await expect(mobile).toBeHidden();
        await expect(video).toBeVisible();
        await expect(location).toBeVisible();
        await expect(event).toBeVisible();

        const locationRect = await location.evaluate(element => element.getBoundingClientRect().toJSON());
        const eventRect = await event.evaluate(element => element.getBoundingClientRect().toJSON());
        expect(Math.abs(locationRect.top - eventRect.top)).toBeLessThan(1);
        expect(eventRect.left).toBeGreaterThanOrEqual(locationRect.right);
    }

    for (const width of [375, 640, 767]) {
        await page.setViewportSize({ width, height: 900 });
        await expect(mobile).toBeVisible();
        await expect(desktop).toBeHidden();
        await expect(video).toBeHidden();
        await expect(content).toBeHidden();
    }
});

test('keeps the mobile location selector compact above the two event columns', async ({ page }) => {
    await page.goto('/');
    const event = page.locator('.hero-mobile-event');
    const select = event.getByRole('combobox');
    const columns = event.locator('.hero-mobile-event__column');
    const divider = event.locator('.hero-mobile-event__divider');
    for (const width of [320, 399, 400, 767]) {
        await page.setViewportSize({ width, height: 900 });
        await expect(select).toBeVisible();
        const dropdown = await event.locator('p-select').evaluate(el => el.getBoundingClientRect().toJSON());
        const eventRect = await event.evaluate(el => el.getBoundingClientRect().toJSON());
        const [left, right] = await columns.evaluateAll(els => els.map(el => el.getBoundingClientRect().toJSON()));
        expect(dropdown.bottom).toBeLessThanOrEqual(left.top);
        expect(dropdown.width).toBeLessThan(eventRect.width);
        expect(right.right).toBeLessThanOrEqual(eventRect.right + 1);
        await expect(divider).toBeVisible();
        await expect(divider).toHaveCSS('background-color', 'rgb(238, 215, 111)');
        const line = await divider.evaluate(el => el.getBoundingClientRect().toJSON());
        if (width < 400) {
            expect(line.top).toBeGreaterThanOrEqual(left.bottom);
            expect(line.bottom).toBeLessThanOrEqual(right.top);
            expect(right.left).toBe(left.left);
            expect(line.height).toBe(1);
            expect(line.width).toBeLessThan(right.width);
            continue;
        }
        expect(left.top).toBe(right.top);
        if (width === 767) {
            expect(Math.abs(left.width - right.width)).toBeGreaterThan(1);
        }
        expect(line.left).toBeGreaterThanOrEqual(left.right);
        expect(line.right).toBeLessThanOrEqual(right.left);
        expect(line.width).toBe(1);
        expect(line.height).toBe(left.height);
    }
});

test('keeps the selected hero location when switching layouts', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const mobileSelect = page.locator('.hero-mobile p-select');
    await mobileSelect.click();
    const option = page.getByRole('option').nth(1);
    const label = (await option.innerText()).trim();
    await option.click();
    await page.setViewportSize({ width: 768, height: 900 });
    await expect(page.locator('.hero-desktop .p-select-label')).toHaveText(label);
    await expect(page.locator('.hero-desktop-address__title--de')).toHaveText('Graz Adresse');
});

test('fills the remaining mobile hero height below the saints image', async ({ page }) => {
    await page.goto('/');

    const hero = page.locator('.hero');
    const content = page.locator('.hero-mobile__content');
    const saints = content.locator('.hero-mobile__saints');
    const info = content.locator('.mobile-info-block');

    for (const viewport of [{ width: 390, height: 1300 }, { width: 640, height: 1024 }, { width: 767, height: 1000 }]) {
        await page.setViewportSize(viewport);
        await expect(info).toBeVisible();
        await saints.evaluate(async element => {
            if (element instanceof HTMLImageElement) {
                await element.decode();
            }
        });

        const heroRect = await hero.evaluate(element => element.getBoundingClientRect().toJSON());
        const headerBottom = await page.locator('.header').evaluate(element => element.getBoundingClientRect().bottom);
        const saintsRect = await saints.evaluate(element => element.getBoundingClientRect().toJSON());
        const infoRect = await info.evaluate(element => element.getBoundingClientRect().toJSON());
        const bottomPadding = await page.locator('.hero-mobile').evaluate(element => parseFloat(getComputedStyle(element).paddingBottom));
        const infoMargin = await info.evaluate(element => parseFloat(getComputedStyle(element).marginTop));

        expect(Math.abs(heroRect.height - viewport.height)).toBeLessThan(1);
        expect(saintsRect.top).toBeGreaterThan(headerBottom);
        expect(Math.abs(infoRect.top - saintsRect.bottom - infoMargin)).toBeLessThan(1);
        expect(Math.abs(infoRect.bottom + bottomPadding - heroRect.bottom)).toBeLessThan(1);
        expect(infoRect.height).toBeGreaterThan(0);
    }

    await info.evaluate(element => {
        const child = document.createElement('div');
        child.style.minHeight = '1200px';
        element.appendChild(child);
    });

    const infoHeight = await info.evaluate(element => element.getBoundingClientRect().height);
    const heroHeight = await hero.evaluate(element => element.getBoundingClientRect().height);
    expect(infoHeight).toBeGreaterThanOrEqual(1200);
    expect(heroHeight).toBeGreaterThan(infoHeight);
});

