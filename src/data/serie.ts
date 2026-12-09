/**
 * Série "Da intenção ao agente". Títulos e capítulos copiados do SPEC.md da série
 * (videoaula-sdd/SPEC.md, seção 5). Só episódio publicado tem `url`.
 */
export interface Episodio {
  numero: number;
  titulo: string;
  capitulos: string[];
  url?: string;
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
    },
    { numero: 2, titulo: 'O que o modelo vê', capitulos: ['Context Engineering'] },
    { numero: 3, titulo: 'Da intenção ao código', capitulos: ['SDD', 'Codex na prática'] },
    {
      numero: 4,
      titulo: 'O ambiente que ensina',
      capitulos: ['Harness Engineering', 'Memória e dreaming'],
    },
    { numero: 5, titulo: 'Limites e síntese', capitulos: ['Riscos', 'Consolidação'] },
  ] satisfies Episodio[],
} as const;
