import { expect, test } from '@playwright/test';
import { POST_EXEMPLO, POSTS_FASE_6 } from './rotas';

const REPO = 'https://github.com/AmancioNi/blog';
const RASCUNHO = 'Como construí o Atlas de Dados com SDD';

test('a lista mostra o post de exemplo e não mostra o rascunho', async ({ page }) => {
  await page.goto('/posts/');
  const lista = page.locator('.lista-posts');

  const cartao = lista.getByRole('article').filter({ hasText: POST_EXEMPLO.titulo });
  await expect(cartao).toHaveCount(1);
  await expect(cartao.getByRole('link', { name: POST_EXEMPLO.titulo })).toHaveAttribute(
    'href',
    POST_EXEMPLO.caminho,
  );
  await expect(cartao.locator('time')).toHaveText('9 de dezembro de 2026');
  await expect(cartao).toContainText(/\d+ min de leitura/);
  await expect(page.getByText(RASCUNHO)).toHaveCount(0);
});

test('a página do post tem título, data, tempo de leitura e tags', async ({ page }) => {
  await page.goto(POST_EXEMPLO.caminho);

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(POST_EXEMPLO.titulo);
  const time = page.locator('.cabecalho-post time');
  await expect(time).toHaveText('9 de dezembro de 2026');
  await expect(time).toHaveAttribute('datetime', '2026-12-09');
  await expect(page.locator('.cabecalho-post')).toContainText(/\d+ min de leitura/);
  await expect(page.getByRole('list', { name: 'Tags' }).getByRole('listitem')).toHaveText([
    'sdd',
    'astro',
    'este-blog',
  ]);
  await expect(page.getByRole('link', { name: 'Ver este post no GitHub' })).toHaveAttribute(
    'href',
    `${REPO}/blob/main/${POST_EXEMPLO.arquivo}`,
  );
});

test('os trechos de spec têm legenda com link para o arquivo no GitHub', async ({ page }) => {
  await page.goto(POST_EXEMPLO.caminho);
  const trechos = page.locator('figure.trecho-spec');

  await expect(trechos).toHaveCount(5);
  const primeiro = trechos.first();
  await expect(primeiro.locator('figcaption a')).toHaveText('specs/mission.md · linha 7');
  await expect(primeiro.locator('figcaption a')).toHaveAttribute(
    'href',
    `${REPO}/blob/main/specs/mission.md#L7`,
  );
  await expect(primeiro.locator('pre')).toContainText('O próprio blog é a prova');

  for (const link of await trechos.locator('figcaption a').all()) {
    await expect(link).toHaveAttribute('href', new RegExp(`^${REPO}/blob/main/specs/.+#L\\d+`));
  }
});

test('o início mostra os três posts mais recentes e o link para todos', async ({ page }) => {
  await page.goto('/');
  const recentes = page.getByRole('region', { name: 'Posts recentes' });

  const titulos = recentes.getByRole('heading', { level: 3 });
  await expect(titulos).toHaveText(POSTS_FASE_6.slice(0, 3).map(([, titulo]) => titulo));
  await expect(recentes.getByRole('link', { name: POSTS_FASE_6[0][1] })).toHaveAttribute(
    'href',
    `/posts/${POSTS_FASE_6[0][0]}/`,
  );
  await expect(recentes.getByRole('link', { name: 'Ver todos os posts' })).toHaveAttribute(
    'href',
    '/posts/',
  );
});

test('a lista de posts tem os da Fase 6 na ordem, antes do post de 9/12', async ({ page }) => {
  await page.goto('/posts/');
  const titulos = await page.locator('.lista-posts .titulo-cartao').allTextContents();
  expect(titulos.map((t) => t.trim()).slice(0, POSTS_FASE_6.length)).toEqual(
    POSTS_FASE_6.map(([, titulo]) => titulo),
  );
  expect(titulos.map((t) => t.trim())).toContain(POST_EXEMPLO.titulo);
});

test('o rascunho não tem página publicada', async ({ page }) => {
  const resposta = await page.goto('/posts/como-construi-o-atlas-de-dados/');
  expect(resposta?.status()).toBe(404);
});

test.describe('no celular', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('trecho em prosa quebra a linha; tabela rola por dentro, sem empurrar a página', async ({
    page,
  }) => {
    await page.goto(POST_EXEMPLO.caminho);
    const medidas = await page.evaluate(() => {
      const rola = (pre: Element) => pre.scrollWidth > pre.clientWidth;
      return {
        pagina: document.documentElement.scrollWidth,
        tela: document.documentElement.clientWidth,
        prosa: [...document.querySelectorAll('.trecho-spec.quebrar pre')].map(rola),
        tabelas: [...document.querySelectorAll('.trecho-spec:not(.quebrar) pre')].map(rola),
      };
    });
    expect(medidas.pagina).toBeLessThanOrEqual(medidas.tela);
    expect(medidas.prosa).toEqual([false, false, false, false]);
    expect(medidas.tabelas).toEqual([true]);
  });
});
