/**
 * Palestras e as fontes citadas.
 * Fontes copiadas de videoaula-sdd/SOURCES.md (seções 2, 3 e 7) e de
 * palestra_devconverge/_trabalho/fontes_complementares.md. Fonte sem URL no inventário
 * fica sem `url`: o endereço só entra quando a Nikolly confirmar.
 */
export interface Fonte {
  autoria: string;
  titulo: string;
  onde: string;
  data: string;
  url?: string;
  /** Quando a própria fonte é de quem vende o produto ou não passou por revisão. */
  nota?: string;
}

export interface GrupoDeFontes {
  titulo: string;
  fontes: Fonte[];
}

export const PALESTRA = {
  titulo: 'Do Prompt à Especificação: dominando SDD com Codex e Claude Code',
  evento: 'DevConverge LATAM HER',
  data: '2026-12-12',
  horario: '10h',
  pdf: 'palestras/do-prompt-a-especificacao.pdf',
  paginasPdf: 35,
  resumo:
    'Do modelo ao agente, do contexto ao harness, do prompt à especificação: como sair do pedido solto e chegar a um trabalho com agentes que dá para revisar, testar e repetir. Termina com uma demonstração de Spec-Driven Development.',
} as const;

export const FONTES: GrupoDeFontes[] = [
  {
    titulo: 'Palestras que deram origem à série',
    fontes: [
      {
        autoria: 'Birgitta Böckeler (Thoughtworks)',
        titulo: 'State of Play: AI Coding Assistants',
        onde: 'AI Native DevCon',
        data: 'jun. 2026',
      },
      {
        autoria: 'Lamis Mukta (Anthropic)',
        titulo: 'Learning while you sleep: Beyond memory to dreaming',
        onde: 'AI Native DevCon',
        data: 'jun. 2026',
        nota: 'Palestra de fornecedor',
      },
      {
        autoria: 'Ryan Lopopolo (OpenAI)',
        titulo: 'Harness Engineering: How to Build Software When Humans Steer and Agents Execute',
        onde: 'AI Native DevCon',
        data: 'jun. 2026',
        nota: 'Palestra de fornecedor',
      },
    ],
  },
  {
    titulo: 'Spec-Driven Development',
    fontes: [
      {
        autoria: 'Birgitta Böckeler',
        titulo: 'Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl',
        onde: 'martinfowler.com',
        data: '15 out. 2025',
        url: 'https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html',
      },
      {
        autoria: 'Den Delimarsky (GitHub)',
        titulo: 'Spec-driven development with AI: Get started with a new open source toolkit',
        onde: 'GitHub Blog',
        data: '2 set. 2025',
      },
      {
        autoria: 'GitHub',
        titulo: 'Spec Kit',
        onde: 'Repositório no GitHub',
        data: 'acesso em 24 nov. 2026',
        url: 'https://github.com/github/spec-kit',
      },
      {
        autoria: 'Guy Podjarny',
        titulo: "How Tessl's Products Pioneer Spec-Driven Development",
        onde: 'Tessl',
        data: '16 set. 2025',
        nota: 'Texto de fornecedor',
      },
      {
        autoria: 'Addy Osmani',
        titulo: 'How to write a good spec for AI agents',
        onde: 'addyosmani.com',
        data: '13 jan. 2026',
        url: 'https://addyosmani.com/blog/good-spec/',
      },
      {
        autoria: 'Deepak Babu Piskala',
        titulo: 'Spec-Driven Development: From Code to Contract in the Age of AI Coding Assistants',
        onde: 'arXiv:2602.00180',
        data: '30 jan. 2026',
        url: 'https://arxiv.org/abs/2602.00180',
        nota: 'Relatório técnico sem revisão por pares',
      },
      {
        autoria: 'Osmani, Saboo e Kartakis',
        titulo: 'The New SDLC With Vibe Coding',
        onde: 'Google/Kaggle, whitepaper',
        data: 'maio 2026',
        url: 'https://www.kaggle.com/whitepaper-the-new-SDLC-with-vibe-coding',
        nota: 'Texto de fornecedor',
      },
      {
        autoria: 'Luan Mello',
        titulo: 'A Engenharia por trás deste blog: SDD e Harness em um workflow 100% IA',
        onde: 'luanmds.com',
        data: '9 maio 2026',
        url: 'https://luanmds.com/posts/engenharia-blog-sdd-harness/',
        nota: 'Relato individual',
      },
    ],
  },
  {
    titulo: 'Contexto, agentes e harness',
    fontes: [
      {
        autoria: 'Anthropic',
        titulo: 'Effective context engineering for AI agents',
        onde: 'anthropic.com',
        data: '29 set. 2025',
        url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
        nota: 'Texto de fornecedor',
      },
      {
        autoria: 'Anthropic',
        titulo: 'Building effective agents',
        onde: 'anthropic.com',
        data: '19 dez. 2024',
        url: 'https://www.anthropic.com/engineering/building-effective-agents',
        nota: 'Texto de fornecedor',
      },
      {
        autoria: 'Ryan Lopopolo',
        titulo: 'Harness engineering: leveraging Codex in an agent-first world',
        onde: 'OpenAI',
        data: '11 fev. 2026',
        url: 'https://openai.com/index/harness-engineering/',
        nota: 'Texto de fornecedor',
      },
      {
        autoria: 'Birgitta Böckeler',
        titulo: 'Harness engineering for coding agent users',
        onde: 'martinfowler.com',
        data: '2 abr. 2026',
        url: 'https://martinfowler.com/articles/exploring-gen-ai/harness-engineering.html',
      },
      {
        autoria: 'Trivedy',
        titulo: 'The Anatomy of an Agent Harness',
        onde: 'LangChain blog',
        data: '10 mar. 2026',
        url: 'https://www.langchain.com/blog/the-anatomy-of-an-agent-harness',
        nota: 'Texto de fornecedor',
      },
      {
        autoria: 'OpenAI',
        titulo: 'Codex documentation',
        onde: 'Documentação oficial',
        data: 'acesso em 24 nov. 2026',
        url: 'https://learn.chatgpt.com/docs/codex/cli',
      },
    ],
  },
  {
    titulo: 'Riscos e prática',
    fontes: [
      {
        autoria: 'Steven D. Shaw e Gideon Nave',
        titulo:
          'Thinking—Fast, Slow, and Artificial: How AI is Reshaping Human Reasoning and the Rise of Cognitive Surrender',
        onde: 'SSRN',
        data: '2026',
        url: 'https://papers.ssrn.com/abstract=6097646',
        nota: 'Preprint',
      },
      {
        autoria: 'Mitchell Hashimoto',
        titulo: 'My AI Adoption Journey',
        onde: 'mitchellh.com',
        data: '5 fev. 2026',
        url: 'https://mitchellh.com/writing/my-ai-adoption-journey',
      },
      {
        autoria: 'DORA',
        titulo: 'Accelerate State of DevOps Report 2024',
        onde: 'dora.dev',
        data: '2024',
        url: 'https://dora.dev/research/2024/dora-report/',
      },
    ],
  },
];
