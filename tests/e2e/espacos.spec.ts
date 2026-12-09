import { expect, test } from '@playwright/test';
import { ROTAS } from './rotas';

// O Astro descarta a quebra de linha entre um texto e uma tag ou entre duas expressões.
// Este teste pega palavras grudadas como "SDD.Veja" ou "2026Nikolly" no texto visível.
const caminhos = [...ROTAS.map((r) => r.caminho), '/nao-existe/'];

for (const caminho of caminhos) {
  test(`${caminho} não tem palavras grudadas por falta de espaço`, async ({ page }) => {
    await page.goto(caminho);
    const grudadas = await page.evaluate(() => {
      const achados: string[] = [];
      const inline = 'A, STRONG, EM, CODE, SPAN';
      for (const el of document.body.querySelectorAll<HTMLElement>(inline)) {
        // Só importa texto corrido: vizinhos que são nós de texto, não outros blocos.
        const texto = (n: ChildNode | null) =>
          n?.nodeType === Node.TEXT_NODE ? n.textContent : '';
        const antes = texto(el.previousSibling) ?? '';
        const depois = texto(el.nextSibling) ?? '';
        if (/[\p{L}\d.,:;]$/u.test(antes) && /^[\p{L}\d]/u.test(el.textContent ?? '')) {
          achados.push(`${antes.slice(-15)}|${el.textContent}`);
        }
        if (/[\p{L}\d]$/u.test(el.textContent ?? '') && /^[\p{L}\d(]/u.test(depois)) {
          achados.push(`${el.textContent}|${depois.slice(0, 15)}`);
        }
      }
      for (const p of document.body.querySelectorAll('p')) {
        // Texto entre aspas é citação (um post pode mostrar o defeito como exemplo).
        const semCitacoes = (p.textContent ?? '').replace(/[“"][^”"]*[”"]/g, '');
        const m = semCitacoes.match(/\d{4}\p{Lu}/u);
        if (m) achados.push(m[0]);
      }
      return achados;
    });
    expect(grudadas).toEqual([]);
  });
}
