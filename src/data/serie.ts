/**
 * Série "Da intenção ao agente". Títulos e capítulos copiados do SPEC.md da série
 * (videoaula-sdd/SPEC.md, seção 5). Só episódio publicado tem `url`.
 */
export interface Episodio {
  numero: number;
  titulo: string;
  capitulos: string[];
  url?: string;
  /** Post do blog que aprofunda o assunto do episódio (slug em src/content/posts). */
  leitura: { slug: string; titulo: string };
}

export const SERIE = {
  titulo: 'Da intenção ao agente',
  descricao:
    'Série em vídeo, em português, sobre como chegamos aos agentes de programação e como trabalhar com eles usando especificações: contexto, Spec-Driven Development, harness, memória e limites.',
  episodios: [
    {
      numero: 1,
      titulo: 'Do autocomplete ao agente',
      capitulos: ['Evolução', 'Prompts isolados'],
      url: 'https://youtu.be/_nduxI8ZDSc',
      leitura: { slug: 'do-prompt-a-especificacao', titulo: 'A palestra em texto' },
    },
    {
      numero: 2,
      titulo: 'O que o modelo vê',
      capitulos: ['Context Engineering'],
      leitura: { slug: 'o-que-o-modelo-ve', titulo: 'O que o modelo vê' },
    },
    {
      numero: 3,
      titulo: 'Da intenção ao código',
      capitulos: ['SDD', 'Codex na prática'],
      leitura: { slug: 'spec-driven-development-sem-cerimonia', titulo: 'SDD sem cerimônia' },
    },
    {
      numero: 4,
      titulo: 'O ambiente que ensina',
      capitulos: ['Harness Engineering', 'Memória e dreaming'],
      leitura: { slug: 'harness-engineering', titulo: 'Harness engineering' },
    },
    {
      numero: 5,
      titulo: 'Limites e síntese',
      capitulos: ['Riscos', 'Consolidação'],
      leitura: { slug: 'ate-onde-delegar', titulo: 'Até onde delegar' },
    },
  ] satisfies Episodio[],
} as const;
