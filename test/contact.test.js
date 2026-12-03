import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const contact = html.slice(html.indexOf('<section id="contact"'));

test('연락 섹션과 메뉴가 있다', () => {
  assert.match(html, /<section id="contact"/);
  assert.match(html, /href="#contact"/);
});

test('협업 제안 · 인스타 · 블로그 링크가 있다', () => {
  assert.match(contact, /협업 제안/);
  assert.match(contact, /instagram\.com\/serendipity_jj411/);
  assert.match(contact, /blog\.naver\.com\/hoo-ji/);
});

test('새 창 링크는 모두 rel="noopener" 를 붙인다', () => {
  const blanks = html.match(/<a [^>]*target="_blank"[^>]*>/g) ?? [];
  for (const a of blanks) assert.match(a, /rel="noopener"/, a);
});
