import type { ShikiTransformer } from 'shiki';
import type { Element, ElementContent } from 'hast';

export interface AtributosTrecho {
  arquivo: string;
  linhas?: { inicio: number; fim: number };
  repo?: string;
}

/** Lê `chave="valor"` da linha de abertura de um bloco de código. */
export function lerAtributos(meta: string | undefined): Record<string, string> {
  const atributos: Record<string, string> = {};
  for (const m of (meta ?? '').matchAll(/([\w-]+)="([^"]*)"/g)) atributos[m[1]] = m[2];
  return atributos;
}

/** Valida e normaliza os atributos do trecho. Devolve `null` se não houver `arquivo`. */
export function atributosDoTrecho(meta: string | undefined): AtributosTrecho | null {
  const { arquivo, linhas, repo } = lerAtributos(meta);
  if (arquivo === undefined) return null;

  if (
    !arquivo ||
    /^[a-z]+:\/\//i.test(arquivo) ||
    arquivo.startsWith('/') ||
    arquivo.split('/').includes('..')
  ) {
    throw new Error(
      `Trecho de spec: "arquivo" precisa ser um caminho dentro do repositório, não "${arquivo}".`,
    );
  }
  if (repo !== undefined && !/^[\w.-]+\/[\w.-]+$/.test(repo)) {
    throw new Error(`Trecho de spec: "repo" precisa ser "dono/repositorio", não "${repo}".`);
  }

  let intervalo: AtributosTrecho['linhas'];
  if (linhas !== undefined) {
    const m = /^(\d+)(?:-(\d+))?$/.exec(linhas);
    const inicio = m ? Number(m[1]) : NaN;
    const fim = m?.[2] ? Number(m[2]) : inicio;
    if (!m || inicio < 1 || fim < inicio) {
      throw new Error(`Trecho de spec: "linhas" precisa ser "7" ou "7-15", não "${linhas}".`);
    }
    intervalo = { inicio, fim };
  }

  return { arquivo, linhas: intervalo, repo };
}

/** Link para o arquivo (e as linhas) no GitHub. */
export function linkDoTrecho(t: AtributosTrecho, repositorioPadrao: string): string {
  const base = t.repo ? `https://github.com/${t.repo}` : repositorioPadrao.replace(/\/+$/, '');
  const ancora = t.linhas
    ? t.linhas.inicio === t.linhas.fim
      ? `#L${t.linhas.inicio}`
      : `#L${t.linhas.inicio}-L${t.linhas.fim}`
    : '';
  return `${base}/blob/main/${t.arquivo}${ancora}`;
}

/** Texto da legenda: "specs/roadmap.md · linhas 27–32". */
export function legendaDoTrecho(t: AtributosTrecho): string {
  const repo = t.repo ? `${t.repo} · ` : '';
  if (!t.linhas) return `${repo}${t.arquivo}`;
  const { inicio, fim } = t.linhas;
  return `${repo}${t.arquivo} · ${inicio === fim ? `linha ${inicio}` : `linhas ${inicio}–${fim}`}`;
}

/**
 * Transformer do Shiki: um bloco com `arquivo="..."` vira
 * `<figure class="trecho-spec"><figcaption><a>…</a></figcaption><pre>…</pre></figure>`.
 */
export function trechoSpec(repositorioPadrao: string): ShikiTransformer {
  return {
    name: 'namancio:trecho-spec',
    root(raiz) {
      const meta = this.options.meta?.__raw;
      const trecho = atributosDoTrecho(meta);
      if (!trecho) return;

      const legenda: Element = {
        type: 'element',
        tagName: 'figcaption',
        properties: {},
        children: [
          {
            type: 'element',
            tagName: 'a',
            properties: { href: linkDoTrecho(trecho, repositorioPadrao) },
            children: [{ type: 'text', value: legendaDoTrecho(trecho) }],
          },
        ],
      };
      // Spec em prosa quebra a linha para caber na leitura; tabela mantém o alinhamento e rola.
      const temTabela = /^\s*\|/m.test(this.source);
      const figura: Element = {
        type: 'element',
        tagName: 'figure',
        properties: { className: temTabela ? ['trecho-spec'] : ['trecho-spec', 'quebrar'] },
        children: [legenda, ...(raiz.children as ElementContent[])],
      };
      raiz.children = [figura];
    },
  };
}
