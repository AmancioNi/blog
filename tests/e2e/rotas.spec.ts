import { expect, test } from '@playwright/test';
import { ROTAS } from './rotas';

for (const rota of ROTAS) {
  test(`${rota.caminho} abre com um só h1, o título certo e sem erros`, async ({ page }) => {
    const erros: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') erros.push(msg.text());
    });
    page.on('pageerror', (err) => erros.push(err.message));

    const resposta = await page.goto(rota.caminho);

    expect(resposta?.status()).toBe(200);
    await expect(page).toHaveTitle(rota.titulo);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/favicon.svg');
    expect(erros).toEqual([]);
  });
}

test('endereço inexistente mostra a página 404', async ({ page }) => {
  const resposta = await page.goto('/nao-existe/');

  expect(resposta?.status()).toBe(404);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Página não encontrada' }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'início', exact: true })).toHaveAttribute(
    'href',
    '/',
  );
});
