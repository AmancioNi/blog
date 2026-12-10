import { describe, expect, it } from 'vitest';
import { DIRETIVAS_CSP, politicaCsp } from '../../src/lib/csp';

describe('CSP', () => {
  it('monta a política em uma linha, separada por ponto e vírgula', () => {
    expect(politicaCsp({ 'default-src': ["'self'"], 'upgrade-insecure-requests': [] })).toBe(
      "default-src 'self'; upgrade-insecure-requests",
    );
  });

  it('script só do próprio site: nada inline, nada de eval, nenhum domínio externo', () => {
    expect(DIRETIVAS_CSP['script-src']).toEqual(["'self'"]);
  });

  it('nenhuma diretiva libera outro domínio ou qualquer origem', () => {
    for (const [nome, valores] of Object.entries(DIRETIVAS_CSP)) {
      for (const v of valores) {
        expect(v, nome).not.toMatch(/^(https?:|\*|\w+\.\w+)/);
      }
    }
  });

  it('bloqueia plugins e envio de formulários', () => {
    expect(DIRETIVAS_CSP['object-src']).toEqual(["'none'"]);
    expect(DIRETIVAS_CSP['form-action']).toEqual(["'none'"]);
  });
});
