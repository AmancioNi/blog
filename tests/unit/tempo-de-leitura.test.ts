import { describe, expect, it } from 'vitest';
import { tempoDeLeitura, textoSemCodigo } from '../../src/lib/tempo-de-leitura';

const palavras = (n: number) => Array.from({ length: n }, () => 'spec').join(' ');

describe('tempoDeLeitura', () => {
  it('texto vazio conta como 1 minuto', () => {
    expect(tempoDeLeitura('')).toBe(1);
    expect(tempoDeLeitura('   \n ')).toBe(1);
  });

  it('400 palavras levam 2 minutos', () => {
    expect(tempoDeLeitura(palavras(400))).toBe(2);
  });

  it('401 palavras arredondam para 3 minutos', () => {
    expect(tempoDeLeitura(palavras(401))).toBe(3);
  });
});

describe('textoSemCodigo', () => {
  const bloco = (n: number, cerca = '```') => `${cerca}ts arquivo="x.ts"\n${palavras(n)}\n${cerca}`;

  it('um post só de código conta como 1 minuto', () => {
    expect(tempoDeLeitura(textoSemCodigo(bloco(1000)))).toBe(1);
  });

  it('conta só o texto fora dos blocos', () => {
    const md = `${palavras(400)}\n\n${bloco(800)}\n\n${bloco(800, '~~~')}\n`;
    expect(tempoDeLeitura(textoSemCodigo(md))).toBe(2);
  });

  it('mantém o texto entre dois blocos', () => {
    const md = `${bloco(5)}\nentre os blocos\n${bloco(5)}`;
    expect(textoSemCodigo(md).trim()).toBe('entre os blocos');
  });

  it('bloco com quatro crases envolvendo um de três é removido inteiro', () => {
    const md = '````md\n```js\ncodigo\n```\n````\nfim';
    expect(textoSemCodigo(md).trim()).toBe('fim');
  });
});
