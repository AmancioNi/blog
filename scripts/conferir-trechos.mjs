// Confere os trechos de spec que citam outro repositório (`repo="dono/nome"`): baixa o arquivo
// de raw.githubusercontent.com (branch main) e compara com as linhas citadas.
// Os trechos deste repositório são conferidos pelo npm test (tests/unit/trechos-dos-posts.test.ts).
// Precisa de internet. Fica fora do npm test de propósito.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const PASTAS = ['src/content/posts', 'src/content/projetos'];
const bloco = /^(`{3,})\w*[ \t]+([^\n]*arquivo="[^\n]*)\n([\s\S]*?)\n\1[ \t]*$/gm;
const atributo = (meta, nome) => new RegExp(`${nome}="([^"]*)"`).exec(meta)?.[1];

const trechos = PASTAS.flatMap((pasta) =>
  readdirSync(pasta)
    .filter((f) => f.endsWith('.md'))
    .flatMap((f) =>
      [...readFileSync(join(pasta, f), 'utf8').matchAll(bloco)].map((m) => ({
        origem: join(pasta, f),
        repo: atributo(m[2], 'repo'),
        arquivo: atributo(m[2], 'arquivo'),
        linhas: atributo(m[2], 'linhas'),
        conteudo: m[3].replace(/\r\n/g, '\n'),
      })),
    )
    .filter((t) => t.repo),
);

const cache = new Map();
async function linhasDe(repo, arquivo) {
  const chave = `${repo}/${arquivo}`;
  if (!cache.has(chave)) {
    const r = await fetch(`https://raw.githubusercontent.com/${repo}/main/${arquivo}`);
    cache.set(chave, r.ok ? (await r.text()).replace(/\r\n/g, '\n').split('\n') : r.status);
  }
  return cache.get(chave);
}

let erros = 0;
for (const t of trechos) {
  const nome = `${t.repo}/${t.arquivo}${t.linhas ? `:${t.linhas}` : ''}`;
  const linhas = await linhasDe(t.repo, t.arquivo);
  if (typeof linhas === 'number') {
    erros++;
    console.log(`!! ${nome}: o GitHub respondeu ${linhas} (em ${t.origem})`);
    continue;
  }
  const [ini, fim = ini] = (t.linhas ?? '').split('-').map(Number);
  const esperado = t.linhas ? linhas.slice(ini - 1, fim).join('\n') : linhas.join('\n').trimEnd();
  if (esperado === t.conteudo) {
    console.log(`ok ${nome}`);
  } else {
    erros++;
    console.log(`!! ${nome}: o trecho não bate com o arquivo (em ${t.origem})`);
  }
}
console.log(`\n${trechos.length} trechos de outros repositórios, ${erros} com problema.`);
process.exitCode = erros ? 1 : 0;
