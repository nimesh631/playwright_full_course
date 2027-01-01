import { test, expect } from '@playwright/test';

async function openDocs(page) {
  await page.goto('/');
  return page.getByRole('link', { name: 'Get started' });
}

test('open the installation',async ({page})=>{
const getStartedLink = await openDocs(page);
await getStartedLink.click();

await expect(page.getByRole('heading',{name: 'Installation'})).toBeVisible();

}) 