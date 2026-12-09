import { expect, test } from '@playwright/test';

test.describe('com "reduzir movimento" ligado', () => {
  test.use({ reducedMotion: 'reduce' });

  test('o botão não se move nem anima ao passar o mouse', async ({ page }) => {
    await page.goto('/');
    const botao = page.getByRole('link', { name: 'Ler os posts' });

    await expect(botao).toHaveCSS('transition-duration', '0s');
    await botao.hover();
    await expect(botao).toHaveCSS('transform', 'none');
  });
});

test('sem a preferência, o botão sobe ao passar o mouse', async ({ page }) => {
  await page.goto('/');
  const botao = page.getByRole('link', { name: 'Ler os posts' });

  await botao.hover();
  await expect(botao).not.toHaveCSS('transform', 'none');
});
