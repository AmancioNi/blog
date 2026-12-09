import { expect, test } from '@playwright/test';

test('as fontes vêm do próprio site e a assinatura usa a Caveat', async ({ page }) => {
  const externas: string[] = [];
  page.on('request', (req) => {
    if (/fonts\.(googleapis|gstatic)\.com/.test(req.url())) externas.push(req.url());
  });

  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);

  expect(externas).toEqual([]);
  // document.fonts.check() devolve true até para fontes inexistentes; por isso a conferência
  // é pela lista de fontes que de fato carregaram.
  const carregadas = await page.evaluate(() =>
    [...document.fonts]
      .filter((f) => f.status === 'loaded')
      .map((f) => f.family.replace(/["']/g, '')),
  );
  expect(carregadas).toEqual(expect.arrayContaining(['Caveat', 'Instrument Serif', 'Manrope']));
  await expect(page.locator('.assinatura')).toHaveCSS('font-family', /Caveat/);
});
