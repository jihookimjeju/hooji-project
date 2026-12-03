import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { KINDS, WORKS, filterWorks, countByKind } from '../js/works.js';
import { POSTS } from '../js/posts.js';

test('모든 작업은 정해진 묶음 · 제목과, https 주소나 사이트 안 게시글 중 하나를 가진다', () => {
  const ids = KINDS.map((k) => k.id);
  const codes = POSTS.map((p) => p.code);
  for (const w of WORKS) {
    assert.ok(ids.includes(w.kind) && w.kind !== 'all', w.title);
    assert.ok(w.title.trim(), '제목이 비었다');
    assert.ok(Boolean(w.url) !== Boolean(w.post), `${w.title}: url 과 post 중 하나만`);
    if (w.url) assert.match(w.url, /^https:\/\//, w.title);
    if (w.post) assert.ok(codes.includes(w.post), `${w.title}: 없는 게시글 ${w.post}`);
  }
});

test('주소에 추적용 꼬리표(utm, igsh, si)가 남아 있지 않다', () => {
  for (const w of WORKS.filter((x) => x.url)) {
    assert.doesNotMatch(w.url, /[?&](utm_|igsh|si=|hvrq)/, w.title);
  }
});

test('비공개로 바뀌는 @serendipity_jj411 인스타로 가는 카드가 없다', () => {
  for (const w of WORKS.filter((x) => x.url)) {
    assert.doesNotMatch(w.url, /instagram\.com\/serendipity_jj411/, w.title);
  }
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
