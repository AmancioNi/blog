import { describe, expect, it } from 'vitest';
import { dataIso, formatarData } from '../../src/lib/datas';

// Datas como o Astro entrega a partir do frontmatter "AAAA-MM-DD": meia-noite UTC.
const d = (iso: string) => new Date(`${iso}T00:00:00Z`);

describe('formatarData', () => {
  it('escreve por extenso, em português', () => {
    expect(formatarData(d('2026-12-09'))).toBe('9 de dezembro de 2026');
  });

  it('primeiro e último dia do mês', () => {
    expect(formatarData(d('2026-03-01'))).toBe('1 de março de 2026');
    expect(formatarData(d('2026-01-31'))).toBe('31 de janeiro de 2026');
  });

  it('não recua um dia na virada do ano', () => {
    expect(formatarData(d('2027-01-01'))).toBe('1 de janeiro de 2027');
  });
});

describe('dataIso', () => {
  it('devolve AAAA-MM-DD', () => {
    expect(dataIso(d('2026-12-09'))).toBe('2026-12-09');
  });
});
