import { test, expect } from '@playwright/test';

test('Inspeccionar links', async ({ page }) => {
  await page.goto('https://unicen.edu.bo/', { waitUntil: 'networkidle' });

  // Imprime todos los links visibles en consola
  const links = await page.getByRole('link').all();
  for (const link of links) {
    const text = await link.textContent();
    const href = await link.getAttribute('href');
    console.log(`LINK: "${text?.trim()}" → ${href}`);
  }
});