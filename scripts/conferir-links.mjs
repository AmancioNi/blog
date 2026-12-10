// Confere os links externos do site gerado: lê todo HTML de dist/, junta os href https://
// que não são do próprio site e acessa cada um. Lista os que não respondem com 2xx.
// Precisa de internet e de um build antes (npm run build). Fica fora do npm test de propósito.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const PASTA = 'dist';
const PROPRIO = [/^https:\/\/amancioni\.github\.io/, /^https:\/\/namancio\.com\.br/];

function htmls(pasta) {
  return readdirSync(pasta).flatMap((nome) => {
    const caminho = join(pasta, nome);
    if (statSync(caminho).isDirectory()) return htmls(caminho);
    return nome.endsWith('.html') ? [caminho] : [];
  });
}

const paginasPorLink = new Map();
for (const arquivo of htmls(PASTA)) {
  const html = readFileSync(arquivo, 'utf8');
  for (const [, href] of html.matchAll(/href="(https:\/\/[^"]+)"/g)) {
    const link = href.replaceAll('&amp;', '&');
    if (PROPRIO.some((re) => re.test(link))) continue;
    if (!paginasPorLink.has(link)) paginasPorLink.set(link, new Set());
    paginasPorLink.get(link).add(arquivo.slice(PASTA.length + 1));
  }
}

async function status(link) {
  const opcoes = {
    redirect: 'follow',
    signal: AbortSignal.timeout(20000),
    headers: { 'user-agent': 'Mozilla/5.0 (conferir-links do blog)' },
  };
  try {
    let r = await fetch(link, { ...opcoes, method: 'HEAD' });
    // Alguns sites não aceitam HEAD; tenta GET antes de dar o link como quebrado.
    if (!r.ok) r = await fetch(link, { ...opcoes, method: 'GET' });
    return r.status;
  } catch (erro) {
    return `erro: ${erro.cause?.code ?? erro.name}`;
  }
}

const links = [...paginasPorLink.keys()].sort();
const resultados = await Promise.all(links.map(async (l) => [l, await status(l)]));
const ruins = resultados.filter(([, s]) => typeof s !== 'number' || s < 200 || s >= 300);

for (const [link, s] of resultados) {
  console.log(`${typeof s === 'number' && s < 300 ? 'ok ' : '!! '} ${s}  ${link}`);
}
console.log(`\n${links.length} links externos, ${ruins.length} sem resposta 2xx.`);
for (const [link] of ruins) {
  console.log(`  ${link}\n    em: ${[...paginasPorLink.get(link)].join(', ')}`);
}
process.exitCode = ruins.length ? 1 : 0;
