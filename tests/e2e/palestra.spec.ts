import { expect, test } from '@playwright/test';
import { ROTAS } from './rotas';

test('a palestra mostra título, evento, data e o link dos slides', async ({ page, request }) => {
  await page.goto('/palestras/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Do Prompt à Especificação: dominando SDD com Codex e Claude Code',
  );
  await expect(page.locator('.abertura')).toContainText('DevConverge LATAM HER');
  await expect(page.locator('.abertura time')).toHaveAttribute('datetime', '2026-12-12');

  const pdf = page.getByRole('link', { name: /Slides em PDF/ });
  const href = await pdf.getAttribute('href');
  expect(href).toBe('/palestras/do-prompt-a-especificacao.pdf');

  const resposta = await request.get(href!);
  expect(resposta.status()).toBe(200);
  expect(resposta.headers()['content-type']).toContain('application/pdf');
});

test('a palestra lista as fontes, e todo link de fonte é https', async ({ page }) => {
  await page.goto('/palestras/');
  const fontes = page.locator('.fontes li');
  expect(await fontes.count()).toBeGreaterThanOrEqual(15);
  for (const href of await page
    .locator('.fontes a')
    .evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
    expect(href).toMatch(/^https:\/\//);
  }
});

test('"Por onde continuar" leva a páginas que existem', async ({ page, request }) => {
  await page.goto('/palestras/');
  const links = page.locator('.continuar a');
  await expect(links).toHaveCount(9);
  await expect(links.first()).toHaveText('A palestra em texto');
  for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
    expect((await request.get(href!)).status(), href!).toBe(200);
  }
});

for (const rota of ROTAS) {
  test(`${rota.caminho} não carrega nada de outro domínio`, async ({ page, baseURL }) => {
    const externos: string[] = [];
    page.on('request', (req) => {
      const u = new URL(req.url());
      if (u.protocol.startsWith('http') && u.origin !== new URL(baseURL!).origin) {
        externos.push(req.url());
      }
    });
    await page.goto(rota.caminho, { waitUntil: 'networkidle' });
    expect(externos).toEqual([]);
  });
}
