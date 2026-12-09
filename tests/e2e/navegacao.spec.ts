import { expect, test } from '@playwright/test';
import { ROTAS } from './rotas';

test('o primeiro Tab foca "Pular para o conteúdo", que leva ao <main>', async ({ page }) => {
  await page.goto('/posts/');
  await page.keyboard.press('Tab');

  const pular = page.getByRole('link', { name: 'Pular para o conteúdo' });
  await expect(pular).toBeFocused();
  await expect(pular).toBeInViewport();

  await page.keyboard.press('Enter');
  await expect(page.locator('main#conteudo')).toBeFocused();
});

test('o foco do teclado é visível nos links do menu', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab'); // pular
  await page.keyboard.press('Tab'); // assinatura
  await page.keyboard.press('Tab'); // Início

  const focado = page.getByRole('navigation', { name: 'Principal' }).getByRole('link', {
    name: 'Início',
  });
  await expect(focado).toBeFocused();
  const contorno = await focado.evaluate((el) => {
    const s = getComputedStyle(el);
    return { estilo: s.outlineStyle, largura: parseFloat(s.outlineWidth) };
  });
  expect(contorno.estilo).toBe('solid');
  expect(contorno.largura).toBeGreaterThanOrEqual(2);
});

for (const rota of ROTAS) {
  test(`o menu tem os 6 links e marca ${rota.menu} em ${rota.caminho}`, async ({ page }) => {
    await page.goto(rota.caminho);
    const menu = page.getByRole('navigation', { name: 'Principal' });

    await expect(menu.getByRole('link')).toHaveText(ROTAS.map((r) => r.menu));
    await expect(menu.locator('[aria-current="page"]')).toHaveCount(1);
    await expect(menu.locator('[aria-current="page"]')).toHaveText(rota.menu);
  });
}
