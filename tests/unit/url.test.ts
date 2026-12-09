import { describe, expect, it } from 'vitest';
import { juntarUrl, mesmaRota } from '../../src/lib/url';

describe('juntarUrl', () => {
  it('com base na raiz', () => {
    expect(juntarUrl('/', 'posts/')).toBe('/posts/');
    expect(juntarUrl('/', '')).toBe('/');
  });

  it('com base em subpasta, com ou sem barra final', () => {
    expect(juntarUrl('/blog/', 'posts/')).toBe('/blog/posts/');
    expect(juntarUrl('/blog', '/posts/')).toBe('/blog/posts/');
    expect(juntarUrl('/blog', '')).toBe('/blog/');
  });
});

describe('mesmaRota', () => {
  it('ignora a barra final', () => {
    expect(mesmaRota('/blog/posts', '/blog/posts/')).toBe(true);
    expect(mesmaRota('/', '/')).toBe(true);
    expect(mesmaRota('/blog/posts/', '/blog/')).toBe(false);
  });
});
