import type { ThemeRegistration } from 'shiki';

/**
 * Tema claro para os blocos de código, com as cores da identidade namancio.
 * Vinho e champanhe escuro vêm do estudo de logo (namancio_conceitos_logo.html), escurecidos
 * para texto. O contraste de cada cor sobre o fundo é conferido em tests/unit/tema-shiki.test.ts.
 */
export const CORES_CODIGO = {
  fundo: '#F8EAEF', // --blush-2
  texto: '#482F3A', // --ameixa
  comentario: '#6B505D', // --ameixa-suave
  palavraChave: '#97486A', // --rosa-texto
  textoLiteral: '#6E5427', // champanhe escuro
  nome: '#7A3B53', // vinho
} as const;

const c = CORES_CODIGO;

export const temaNamancio: ThemeRegistration = {
  name: 'namancio',
  type: 'light',
  colors: {
    'editor.background': c.fundo,
    'editor.foreground': c.texto,
  },
  tokenColors: [
    { settings: { foreground: c.texto } },
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: c.comentario, fontStyle: 'italic' },
    },
    {
      scope: ['keyword', 'storage', 'storage.type', 'keyword.operator.new', 'variable.language'],
      settings: { foreground: c.palavraChave },
    },
    {
      scope: ['string', 'string.quoted', 'markup.inline.raw', 'markup.fenced_code'],
      settings: { foreground: c.textoLiteral },
    },
    {
      scope: [
        'entity.name.function',
        'support.function',
        'entity.name.type',
        'support.type',
        'entity.name.tag',
        'entity.other.attribute-name',
        'constant.numeric',
        'constant.language',
        'support.type.property-name',
      ],
      settings: { foreground: c.nome },
    },
    { scope: ['punctuation', 'meta.brace'], settings: { foreground: c.comentario } },
    {
      scope: ['markup.heading', 'entity.name.section', 'punctuation.definition.heading'],
      settings: { foreground: c.palavraChave, fontStyle: 'bold' },
    },
    { scope: ['markup.bold'], settings: { fontStyle: 'bold' } },
    { scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
    {
      scope: [
        'markup.list',
        'punctuation.definition.list',
        'beginning.punctuation.definition.list',
      ],
      settings: { foreground: c.palavraChave },
    },
    {
      scope: ['markup.underline.link', 'string.other.link'],
      settings: { foreground: c.nome },
    },
  ],
};
