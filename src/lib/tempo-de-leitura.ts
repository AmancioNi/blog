/** Palavras por minuto usadas para estimar o tempo de leitura. */
export const PALAVRAS_POR_MINUTO = 200;

/** Minutos de leitura de um texto: palavras ÷ 200, arredondado para cima, no mínimo 1. */
export function tempoDeLeitura(texto: string): number {
  const palavras = texto.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(palavras / PALAVRAS_POR_MINUTO));
}

/** Remove os blocos de código cercados (``` ou ~~~, com 3 ou mais) de um Markdown. */
export function textoSemCodigo(markdown: string): string {
  return markdown.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, '');
}
