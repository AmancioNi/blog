const formato = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  // O Astro lê "2026-12-09" como meia-noite UTC; formatar em UTC evita mostrar o dia 8 no Brasil.
  timeZone: 'UTC',
});

/** "9 de dezembro de 2026". */
export function formatarData(data: Date): string {
  return formato.format(data);
}

/** "2026-12-09", para o atributo `datetime` de `<time>`. */
export function dataIso(data: Date): string {
  return data.toISOString().slice(0, 10);
}
