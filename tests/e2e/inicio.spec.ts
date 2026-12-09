import { expect, test } from '@playwright/test';

test('a página inicial abre com o nome e sem erros no console', async ({ page }) => {
  const erros: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') erros.push(msg.text());
  });
  page.on('pageerror', (err) => erros.push(err.message));

  await page.goto('/');

  await expect(page).toHaveTitle('Nikolly Amancio');
  await expect(page.getByRole('heading', { level: 1, name: 'Nikolly Amancio' })).toBeVisible();
  expect(erros).toEqual([]);
});
