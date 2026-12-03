import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { KINDS, WORKS, filterWorks, countByKind } from '../js/works.js';

test('모든 작업은 정해진 묶음 · 제목 · https 주소를 가진다', () => {
  const ids = KINDS.map((k) => k.id);
  for (const w of WORKS) {
    assert.ok(ids.includes(w.kind) && w.kind !== 'all', w.title);
    assert.ok(w.title.trim(), '제목이 비었다');
    assert.match(w.url, /^https:\/\//, w.title);
  }
});

test('주소에 추적용 꼬리표(utm, igsh, si)가 남아 있지 않다', () => {
  for (const w of WORKS) assert.doesNotMatch(w.url, /[?&](utm_|igsh|si=|hvrq)/, w.title);
});

test('묶음으로 거르면 그 묶음만 나온다', () => {
  const books = filterWorks(WORKS, 'book');
  assert.equal(books.length, 3);
  assert.ok(books.every((w) => w.kind === 'book'));
});

test('전부 · 모르는 탭이면 전체를 돌려준다', () => {
  assert.equal(filterWorks(WORKS, 'all').length, WORKS.length);
  assert.equal(filterWorks(WORKS, '없는탭').length, WORKS.length);
});

test('빈 목록도 안전하게 거르고 센다', () => {
  assert.deepEqual(filterWorks([], 'play'), []);
  assert.deepEqual(countByKind([]), { all: 0 });
});

test('묶음별 개수를 센다', () => {
  const c = countByKind(WORKS);
  assert.equal(c.all, WORKS.length);
  assert.equal(c.play + c.story + c.book, WORKS.length);
});

test('화면에 모음 섹션 · 탭 · 카드 자리 · 메뉴가 있다', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<section id="works"/);
  assert.match(html, /id="work-tabs"/);
  assert.match(html, /id="work-grid"/);
  assert.match(html, /href="#works"/);
});
