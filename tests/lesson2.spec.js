import { test, expect } from '@playwright/test'

async function getDocsTitle(page) {
    await page.goto('https://playwright.dev/');
    const title = await page.title();
    return title;    
}

test('check if return title is Playwright', async({page})=>{
    const title = await getDocsTitle(page);
    console.log(title);
    expect(title).toContain('Playwright');
})
test('shows Playwright in the page title', async({page})=>{
        await page.goto('https://playwright.dev/');
        await expect(page).toHaveTitle(/Playwright/);
})
