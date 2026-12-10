import { expect, test } from '@playwright/test';
import { ROTAS } from './rotas';

for (const rota of ROTAS) {
  test(`${rota.caminho} tem CSP e nada é bloqueado por ela`, async ({ page }) => {
    const violacoes: string[] = [];
    page.on('console', (msg) => {
      if (/Content Security Policy/i.test(msg.text())) violacoes.push(msg.text());
    });

    await page.goto(rota.caminho, { waitUntil: 'networkidle' });

    const csp = page.locator('meta[http-equiv="Content-Security-Policy"]');
    await expect(csp).toHaveCount(1);
    await expect(csp).toHaveAttribute('content', /script-src 'self';/);
    await expect(page.locator('script:not([src])')).toHaveCount(0);
    expect(violacoes).toEqual([]);
  });
}

test('o menu do celular continua funcionando com a CSP', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const botao = page.getByRole('button', { name: /menu/i });
  await botao.click();
  await expect(botao).toHaveAttribute('aria-expanded', 'true');
});
