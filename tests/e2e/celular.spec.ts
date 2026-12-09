import { expect, test } from '@playwright/test';
import { ROTAS } from './rotas';

test.use({ viewport: { width: 390, height: 844 } });

for (const rota of ROTAS) {
  test(`${rota.caminho} não tem rolagem horizontal em 390 px`, async ({ page }) => {
    await page.goto(rota.caminho);
    const larguras = await page.evaluate(() => ({
      conteudo: document.documentElement.scrollWidth,
      tela: document.documentElement.clientWidth,
    }));
    expect(larguras.conteudo).toBeLessThanOrEqual(larguras.tela);
  });
}

test('o botão "Menu" abre e fecha o menu', async ({ page }) => {
  await page.goto('/');
  const botao = page.getByRole('button', { name: 'Menu' });
  const posts = page.getByRole('navigation', { name: 'Principal' }).getByRole('link', {
    name: 'Posts',
  });

  await expect(botao).toBeVisible();
  await expect(botao).toHaveAttribute('aria-expanded', 'false');
  await expect(posts).toBeHidden();

  await botao.click();
  await expect(botao).toHaveAttribute('aria-expanded', 'true');
  await expect(posts).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(botao).toHaveAttribute('aria-expanded', 'false');
  await expect(posts).toBeHidden();
  await expect(botao).toBeFocused();
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('os links do menu continuam visíveis', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();
    await expect(
      page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Posts' }),
    ).toBeVisible();
  });
});
