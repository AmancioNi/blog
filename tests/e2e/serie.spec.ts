import { expect, test } from '@playwright/test';

test('a série lista os cinco episódios, com o E1 no YouTube e os outros em breve', async ({
  page,
}) => {
  await page.goto('/serie/');
  const episodios = page.locator('[data-episodio]');
  await expect(episodios).toHaveCount(5);
  expect(await episodios.evaluateAll((els) => els.map((e) => e.dataset.episodio))).toEqual([
    '1',
    '2',
    '3',
    '4',
    '5',
  ]);

  const e1 = episodios.nth(0);
  await expect(e1.getByRole('link', { name: 'Do autocomplete ao agente' })).toHaveAttribute(
    'href',
    'https://youtu.be/_nduxI8ZDSc',
  );
  for (let i = 1; i < 5; i++) {
    await expect(episodios.nth(i).locator('.titulo-ep a')).toHaveCount(0);
    await expect(episodios.nth(i)).toContainText('Em breve');
  }
});

test('cada episódio aponta um post para ler, e o post existe', async ({ page, request }) => {
  await page.goto('/serie/');
  const leituras = page.locator('[data-episodio] .leitura-ep a');
  await expect(leituras).toHaveCount(5);
  for (const href of await leituras.evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
    expect(href).toMatch(/^\/posts\/[a-z-]+\/$/);
    expect((await request.get(href!)).status(), href!).toBe(200);
  }
});

test('a série não embute vídeo', async ({ page }) => {
  await page.goto('/serie/');
  await expect(page.locator('iframe, video')).toHaveCount(0);
});
