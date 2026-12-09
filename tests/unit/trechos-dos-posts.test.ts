import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { atributosDoTrecho } from '../../src/lib/trecho-spec';

// Cada trecho de spec deste repositório (sem `repo`) precisa ser idêntico às linhas citadas.
// Se uma spec mudar e o post ficar desatualizado, este teste quebra.
const PASTA = 'src/content/posts';
const bloco = /^(`{3,})\w*[ \t]+([^\n]*arquivo="[^\n]*)\n([\s\S]*?)\n\1[ \t]*$/gm;

const trechos = readdirSync(PASTA)
  .filter((f) => f.endsWith('.md'))
  .flatMap((f) =>
    [...readFileSync(`${PASTA}/${f}`, 'utf8').matchAll(bloco)].map((m) => ({
      post: f,
      meta: m[2],
      conteudo: m[3],
    })),
  );

describe('trechos de spec dos posts', () => {
  it('existe pelo menos um trecho para conferir', () => {
    expect(trechos.length).toBeGreaterThan(0);
  });

  it.each(trechos.map((t) => [`${t.post}: ${t.meta}`, t] as const))('%s', (_nome, t) => {
    const atributos = atributosDoTrecho(t.meta);
    expect(atributos).not.toBeNull();
    if (!atributos || atributos.repo) return; // outro repositório: não dá para conferir aqui

    const linhas = readFileSync(atributos.arquivo, 'utf8').replace(/\r\n/g, '\n').split('\n');
    const esperado = atributos.linhas
      ? linhas.slice(atributos.linhas.inicio - 1, atributos.linhas.fim).join('\n')
      : linhas.join('\n').trimEnd();
    expect(t.conteudo.replace(/\r\n/g, '\n')).toBe(esperado);
  });
});
