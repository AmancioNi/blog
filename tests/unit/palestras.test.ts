import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FONTES, PALESTRA } from '../../src/data/palestras';

const todas = FONTES.flatMap((g) => g.fontes);

describe('palestra', () => {
  it('o PDF dos slides existe em public/', () => {
    const caminho = `public/${PALESTRA.pdf}`;
    expect(existsSync(caminho), caminho).toBe(true);
    expect(readFileSync(caminho).subarray(0, 5).toString()).toBe('%PDF-');
  });

  it('data no formato AAAA-MM-DD', () => {
    expect(PALESTRA.data).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe('fontes', () => {
  it('toda URL é https', () => {
    for (const f of todas) {
      if (f.url) expect(f.url, f.titulo).toMatch(/^https:\/\/[^\s]+$/);
    }
  });

  it('nenhuma fonte repetida', () => {
    const titulos = todas.map((f) => f.titulo);
    expect(new Set(titulos).size).toBe(titulos.length);
    const urls = todas.flatMap((f) => (f.url ? [f.url] : []));
    expect(new Set(urls).size).toBe(urls.length);
  });

  it('todo grupo tem fontes e toda fonte tem autoria, título, onde e data', () => {
    for (const g of FONTES) {
      expect(g.fontes.length, g.titulo).toBeGreaterThan(0);
      for (const f of g.fontes) {
        for (const campo of [f.autoria, f.titulo, f.onde, f.data]) {
          expect(campo.trim(), f.titulo).not.toBe('');
        }
      }
    }
  });

  it('todo link vem do inventário da série ou das fontes complementares', () => {
    // Lista fechada: uma URL nova aqui precisa ser conferida e acrescentada de propósito.
    const inventario = [
      'https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html',
      'https://github.com/github/spec-kit',
      'https://addyosmani.com/blog/good-spec/',
      'https://arxiv.org/abs/2602.00180',
      'https://www.kaggle.com/whitepaper-the-new-SDLC-with-vibe-coding',
      'https://luanmds.com/posts/engenharia-blog-sdd-harness/',
      'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
      'https://www.anthropic.com/engineering/building-effective-agents',
      'https://openai.com/index/harness-engineering/',
      'https://martinfowler.com/articles/exploring-gen-ai/harness-engineering.html',
      'https://www.langchain.com/blog/the-anatomy-of-an-agent-harness',
      'https://learn.chatgpt.com/docs/codex/cli',
      'https://papers.ssrn.com/abstract=6097646',
      'https://mitchellh.com/writing/my-ai-adoption-journey',
      'https://dora.dev/research/2024/dora-report/',
      // Fase 6: fontes do dossiê da palestra e do apêndice dos slides, mais as do slide 3.
      'https://www.aihero.dev/what-is-an-llm',
      'https://bbycroft.net/llm',
      'https://arxiv.org/html/2511.02817v2',
      'https://www.trychroma.com/research/context-rot',
      'https://web.stanford.edu/class/cs329z/slides/lecture02.pdf',
      'https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/',
      'https://www.linkedin.com/posts/andredourado_inteligenciaartificial-sdd-vibecoding-activity-7534190472563552257-Bxvn',
      'https://arxiv.org/abs/2602.11988v3',
      'https://ai.engineer/talks/CEvIs9y1uog-agent-skills',
      'https://agentskills.io/specification',
      'https://developers.openai.com/plugins/concepts/skills?site_locale=en',
      'https://modelcontextprotocol.io/docs/getting-started/intro',
      'https://factory.strongdm.ai/',
      'https://www.anthropic.com/research/harness-design-long-running-apps',
      'https://www.youtube.com/watch?v=2C_CefSQEAQ',
      'https://ai-harness-680476413759.us-central1.run.app/',
      'https://codelabs.developers.google.com/adk-eval/instructions',
      'https://github.com/rajesh1008/context-engineering-code',
    ];
    for (const f of todas) {
      if (f.url) expect(inventario, f.titulo).toContain(f.url);
    }
  });
});
