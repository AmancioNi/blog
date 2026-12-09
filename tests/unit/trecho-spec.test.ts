import { codeToHtml } from 'shiki';
import { describe, expect, it } from 'vitest';
import { temaNamancio } from '../../src/lib/tema-shiki';
import {
  atributosDoTrecho,
  legendaDoTrecho,
  linkDoTrecho,
  trechoSpec,
} from '../../src/lib/trecho-spec';

const REPO = 'https://github.com/AmancioNi/blog-nikolly';

const destacar = (meta?: string, codigo = '### Fase 2 — Posts') =>
  codeToHtml(codigo, {
    lang: 'md',
    theme: temaNamancio,
    meta: meta ? { __raw: meta } : undefined,
    transformers: [trechoSpec(REPO)],
  });

describe('atributosDoTrecho', () => {
  it('sem arquivo, não é trecho de spec', () => {
    expect(atributosDoTrecho(undefined)).toBeNull();
    expect(atributosDoTrecho('title="x"')).toBeNull();
  });

  it('lê arquivo, linhas e repo', () => {
    expect(
      atributosDoTrecho('arquivo="specs/roadmap.md" linhas="7-15" repo="AmancioNi/atlas-dados"'),
    ).toEqual({
      arquivo: 'specs/roadmap.md',
      linhas: { inicio: 7, fim: 15 },
      repo: 'AmancioNi/atlas-dados',
    });
  });

  it('linha única', () => {
    expect(atributosDoTrecho('arquivo="a.md" linhas="9"')?.linhas).toEqual({ inicio: 9, fim: 9 });
  });

  it.each([
    'arquivo="../segredo.md"',
    'arquivo="specs/../../x.md"',
    'arquivo="/etc/passwd"',
    'arquivo="https://exemplo.com/x.md"',
    'arquivo=""',
  ])('recusa caminho fora do repositório: %s', (meta) => {
    expect(() => atributosDoTrecho(meta)).toThrow(/arquivo/);
  });

  it.each(['linhas="15-7"', 'linhas="0"', 'linhas="a-b"'])('recusa %s', (linhas) => {
    expect(() => atributosDoTrecho(`arquivo="a.md" ${linhas}`)).toThrow(/linhas/);
  });

  it('recusa repo fora do formato dono/repositorio', () => {
    expect(() => atributosDoTrecho('arquivo="a.md" repo="https://github.com/x/y"')).toThrow(/repo/);
  });
});

describe('linkDoTrecho e legendaDoTrecho', () => {
  it('sem repo, aponta para o repositório do blog', () => {
    const t = atributosDoTrecho('arquivo="specs/roadmap.md" linhas="27-32"')!;
    expect(linkDoTrecho(t, REPO)).toBe(`${REPO}/blob/main/specs/roadmap.md#L27-L32`);
    expect(legendaDoTrecho(t)).toBe('specs/roadmap.md · linhas 27–32');
  });

  it('com repo, aponta para o outro repositório', () => {
    const t = atributosDoTrecho('arquivo="specs/mission.md" repo="AmancioNi/atlas-dados"')!;
    expect(linkDoTrecho(t, REPO)).toBe(
      'https://github.com/AmancioNi/atlas-dados/blob/main/specs/mission.md',
    );
    expect(legendaDoTrecho(t)).toBe('AmancioNi/atlas-dados · specs/mission.md');
  });

  it('linha única usa #L9', () => {
    const t = atributosDoTrecho('arquivo="a.md" linhas="9"')!;
    expect(linkDoTrecho(t, `${REPO}/`)).toBe(`${REPO}/blob/main/a.md#L9`);
    expect(legendaDoTrecho(t)).toBe('a.md · linha 9');
  });
});

describe('trechoSpec no Shiki', () => {
  it('bloco comum não muda', async () => {
    const html = await destacar();
    expect(html).not.toContain('<figure');
    expect(html.startsWith('<pre')).toBe(true);
  });

  it('bloco com arquivo vira figura com legenda e link', async () => {
    const html = await destacar('arquivo="specs/roadmap.md" linhas="27-32"');
    expect(html).toMatch(/^<figure class="trecho-spec quebrar"><figcaption><a href="[^"]+">/);
    expect(html).toContain(`href="${REPO}/blob/main/specs/roadmap.md#L27-L32"`);
    expect(html).toContain('specs/roadmap.md · linhas 27–32</a></figcaption><pre');
    expect(html.endsWith('</pre></figure>')).toBe(true);
  });

  it('trecho com tabela não quebra linha, para manter as colunas alinhadas', async () => {
    const html = await destacar('arquivo="a.md"', '| Texto | Fundo |\n| --- | --- |');
    expect(html).toMatch(/^<figure class="trecho-spec">/);
  });
});
