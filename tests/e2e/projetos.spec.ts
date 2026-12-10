import { expect, test } from '@playwright/test';

const ATLAS = '/projetos/atlas-de-dados/';

test('a lista de projetos leva ao Atlas de Dados', async ({ page }) => {
  await page.goto('/projetos/');
  const link = page.getByRole('link', { name: 'Atlas de Dados' });
  await expect(link).toHaveAttribute('href', ATLAS);
  await link.click();
  await expect(page).toHaveURL(ATLAS);
});

test('a página do Atlas tem os links do site e do repositório', async ({ page }) => {
  await page.goto(ATLAS);
  await expect(page.getByRole('link', { name: 'Abrir o Atlas de Dados' })).toHaveAttribute(
    'href',
    'https://amancioni.github.io/atlas-dados/',
  );
  await expect(page.getByRole('link', { name: 'Repositório no GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/AmancioNi/atlas-dados',
  );
});

test('os trechos do Atlas apontam para as linhas no repositório atlas-dados', async ({ page }) => {
  await page.goto(ATLAS);
  const legendas = page.locator('figure.trecho-spec figcaption a');
  await expect(legendas).toHaveCount(7);
  for (const href of await legendas.evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
    expect(href).toMatch(
      /^https:\/\/github\.com\/AmancioNi\/atlas-dados\/blob\/main\/specs\/.+\.md#L\d+(-L\d+)?$/,
    );
  }
  await expect(legendas.first()).toHaveText(/^AmancioNi\/atlas-dados · specs\/mission\.md/);
});
