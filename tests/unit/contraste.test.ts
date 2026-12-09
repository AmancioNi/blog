import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contraste, lerTokens } from '../../src/lib/contraste';

const tokens = lerTokens(readFileSync('src/styles/tokens.css', 'utf8'));

// Pares da tabela "Contraste medido" em specs/2026-12-09-identidade-e-casca/requirements.md
const textoNormal: [string, string][] = [
  ['ameixa', 'quase'],
  ['ameixa', 'blush'],
  ['ameixa-suave', 'quase'],
  ['ameixa-suave', 'blush'],
  ['rosa-texto', 'quase'],
  ['rosa-texto', 'blush'],
  ['branco', 'rosa-botao'],
];
const textoGrande: [string, string][] = [['rosa', 'quase']];

// Abertura escura da página da palestra (specs/2026-12-09-projetos-serie-palestra/requirements.md)
const fundoEscuro: [string, string][] = [
  ['branco', 'preto'],
  ['blush', 'preto'],
  ['rosa-claro', 'preto'],
];

describe('contraste', () => {
  it('calcula os extremos', () => {
    expect(contraste('#000', '#fff')).toBeCloseTo(21, 5);
    expect(contraste('#fff', '#fff')).toBeCloseTo(1, 5);
  });

  it.each(textoNormal)('%s sobre %s tem pelo menos 4,5:1', (texto, fundo) => {
    expect(tokens[texto], `token --${texto}`).toBeDefined();
    expect(tokens[fundo], `token --${fundo}`).toBeDefined();
    expect(contraste(tokens[texto], tokens[fundo])).toBeGreaterThanOrEqual(4.5);
  });

  it.each(fundoEscuro)('%s sobre %s (fundo escuro) tem pelo menos 4,5:1', (texto, fundo) => {
    expect(contraste(tokens[texto], tokens[fundo])).toBeGreaterThanOrEqual(4.5);
  });

  it.each(textoGrande)('%s sobre %s tem pelo menos 3:1 (só títulos grandes)', (texto, fundo) => {
    expect(contraste(tokens[texto], tokens[fundo])).toBeGreaterThanOrEqual(3);
  });
});
