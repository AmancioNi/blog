import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

// A demo da palestra (exemplos/reserva-de-salas/). Os cinco cenários são os mesmos de
// reservas.test.cjs. O post "a palestra em texto" afirma 4/5 na versão inicial e 5/5 na
// ajustada: se alguém mexer na demo, este teste avisa.
const require = createRequire(import.meta.url);
type Validar = (pedido: object, existentes: object[]) => string;
const versoes = {
  inicial: (require('../../exemplos/reserva-de-salas/inicial/reservas.cjs') as { validar: Validar })
    .validar,
  ajustada: (
    require('../../exemplos/reserva-de-salas/ajustada/reservas.cjs') as { validar: Validar }
  ).validar,
};

const atual = { sala: 'A', inicio: 600, fim: 660, estado: 'ativa' };
const cenarios = [
  ['mesma sala com sobreposição', 'A', 630, 690, [atual], 'CONFLITO'],
  ['limite de 11h sem sobreposição', 'A', 660, 720, [atual], 'ACEITAR'],
  ['mesmo horário em outra sala', 'B', 630, 690, [atual], 'ACEITAR'],
  ['intervalo vazio', 'A', 660, 660, [atual], 'INVALIDO'],
  ['reserva cancelada não bloqueia', 'A', 630, 690, [{ ...atual, estado: 'cancelada' }], 'ACEITAR'],
] as const;

const aprovados = (validar: Validar) =>
  cenarios
    .filter(
      ([, sala, inicio, fim, agenda, esperado]) =>
        validar({ sala, inicio, fim }, [...agenda]) === esperado,
    )
    .map(([nome]) => nome);

describe('demo das reservas', () => {
  it('a versão inicial passa em 4 de 5 e falha só na fronteira das 11h', () => {
    const ok = aprovados(versoes.inicial);
    expect(ok).toHaveLength(4);
    expect(ok).not.toContain('limite de 11h sem sobreposição');
  });

  it('a versão ajustada passa nos 5', () => {
    expect(aprovados(versoes.ajustada)).toHaveLength(5);
  });
});
